window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m03-token-based-document-chunker-1",
  "palette": {
    "Set up the reusable package": "#65c9a8",
    "Define tokens and chunk records": "#efb675",
    "Split and preserve page spans": "#8aa9ef",
    "Build the long-page fixture": "#d2a1e6",
    "Export JSONL and compare settings": "#ffab86",
    "Audit the real PDF corpus": "#77c7b8",
    "Verify chunking and integration": "#a3d5ef",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Set up the reusable package": "Set up the reusable package",
    "Define tokens and chunk records": "Define tokens and chunk records",
    "Split and preserve page spans": "Split and preserve page spans",
    "Build the long-page fixture": "Build the long-page fixture",
    "Export JSONL and compare settings": "Export JSONL and compare settings",
    "Audit the real PDF corpus": "Audit the real PDF corpus",
    "Verify chunking and integration": "Verify chunking and integration",
    "Final output": "Final output",
    "Learning review": "Learning review"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Fixtures": "#83cbb3",
    "Records": "#8aa9ef",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned dependencies and local package mappings",
    "Fixtures": "Deterministic synthetic page records",
    "Records": "Token budgets, stable chunks and spans",
    "Application": "CLI, audit and package API",
    "Testing": "Executable regression and integration checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Set up the reusable package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Define the package and interpreter",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "config",
          "comment": "Define the package and interpreter"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Pin the splitter, tokenizer and prior package",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "config",
          "comment": "Pin the splitter, tokenizer and prior package"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Expose an installed command and source layout",
          "start": 15,
          "end": 19,
          "highlight": [
            [
              15,
              19
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "config",
          "comment": "Expose an installed command and source layout"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Connect both sibling dependencies and pin tests",
          "start": 21,
          "end": 26,
          "highlight": [
            [
              21,
              26
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "config",
          "comment": "Connect both sibling dependencies and pin tests"
        }
      ]
    },
    "src/document_chunker/__init__.py": {
      "primary": "Set up the reusable package",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/document_chunker/__init__.py#block1",
          "name": "Publish the package interface version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "type",
          "comment": "Publish the package interface version"
        }
      ]
    },
    "src/document_chunker/chunk.py": {
      "primary": "Define tokens and chunk records",
      "layer": "Records",
      "blocks": [
        {
          "id": "src/document_chunker/chunk.py#block1",
          "name": "Import token counting and the real page type",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "import",
          "comment": "Import token counting and the real page type"
        },
        {
          "id": "src/document_chunker/chunk.py#block2",
          "name": "Select a token encoding and cache its instance",
          "start": 10,
          "end": 16,
          "highlight": [
            [
              10,
              16
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "config",
          "comment": "Select a token encoding and cache its instance"
        },
        {
          "id": "src/document_chunker/chunk.py#block3",
          "name": "Count tokens and normalize whitespace",
          "start": 19,
          "end": 24,
          "highlight": [
            [
              19,
              24
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "method",
          "comment": "Count tokens and normalize whitespace"
        },
        {
          "id": "src/document_chunker/chunk.py#block4",
          "name": "Validate the three experiment sizes",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "type",
          "comment": "Validate the three experiment sizes"
        },
        {
          "id": "src/document_chunker/chunk.py#block5",
          "name": "Calculate a 12.5 percent overlap target",
          "start": 35,
          "end": 37,
          "highlight": [
            [
              35,
              37
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "method",
          "comment": "Calculate a 12.5 percent overlap target"
        },
        {
          "id": "src/document_chunker/chunk.py#block6",
          "name": "Define the stable chunk identity and citation fields",
          "start": 40,
          "end": 47,
          "highlight": [
            [
              40,
              47
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "type",
          "comment": "Define the stable chunk identity and citation fields"
        },
        {
          "id": "src/document_chunker/chunk.py#block7",
          "name": "Store actual span, token count and overlap settings",
          "start": 48,
          "end": 55,
          "highlight": [
            [
              48,
              55
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "type",
          "comment": "Store actual span, token count and overlap settings"
        },
        {
          "id": "src/document_chunker/chunk.py#block8",
          "name": "Hash the content and configuration into a stable ID",
          "start": 58,
          "end": 63,
          "highlight": [
            [
              58,
              63
            ]
          ],
          "domain": "Define tokens and chunk records",
          "kind": "method",
          "comment": "Hash the content and configuration into a stable ID"
        },
        {
          "id": "src/document_chunker/chunk.py#block9",
          "name": "Align chunks to progressively expanding page spans",
          "start": 66,
          "end": 71,
          "highlight": [
            [
              66,
              71
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Align chunks to progressively expanding page spans"
        },
        {
          "id": "src/document_chunker/chunk.py#block10",
          "name": "Reject evidence gaps and report actual overlap",
          "start": 72,
          "end": 78,
          "highlight": [
            [
              72,
              78
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Reject evidence gaps and report actual overlap"
        },
        {
          "id": "src/document_chunker/chunk.py#block11",
          "name": "Run the real sentence-aware splitter",
          "start": 81,
          "end": 87,
          "highlight": [
            [
              81,
              87
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Run the real sentence-aware splitter"
        },
        {
          "id": "src/document_chunker/chunk.py#block12",
          "name": "Recount emitted chunks and retry oversize results",
          "start": 88,
          "end": 92,
          "highlight": [
            [
              88,
              92
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Recount emitted chunks and retry oversize results"
        },
        {
          "id": "src/document_chunker/chunk.py#block13",
          "name": "Skip unreadable and empty pages before splitting",
          "start": 95,
          "end": 102,
          "highlight": [
            [
              95,
              102
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Skip unreadable and empty pages before splitting"
        },
        {
          "id": "src/document_chunker/chunk.py#block14",
          "name": "Combine each piece with its verified span and count",
          "start": 103,
          "end": 107,
          "highlight": [
            [
              103,
              107
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Combine each piece with its verified span and count"
        },
        {
          "id": "src/document_chunker/chunk.py#block15",
          "name": "Emit immutable provenance-preserving chunks",
          "start": 108,
          "end": 114,
          "highlight": [
            [
              108,
              114
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Emit immutable provenance-preserving chunks"
        },
        {
          "id": "src/document_chunker/chunk.py#block16",
          "name": "Reject duplicate page identities and keep chunks page-local",
          "start": 117,
          "end": 121,
          "highlight": [
            [
              117,
              121
            ]
          ],
          "domain": "Split and preserve page spans",
          "kind": "method",
          "comment": "Reject duplicate page identities and keep chunks page-local"
        }
      ]
    },
    "src/document_chunker/fixture.py": {
      "primary": "Build the long-page fixture",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "src/document_chunker/fixture.py#block1",
          "name": "Define a known evidence anchor",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Build the long-page fixture",
          "kind": "config",
          "comment": "Define a known evidence anchor"
        },
        {
          "id": "src/document_chunker/fixture.py#block2",
          "name": "Create a long deterministic page with a boundary sentence",
          "start": 6,
          "end": 12,
          "highlight": [
            [
              6,
              12
            ]
          ],
          "domain": "Build the long-page fixture",
          "kind": "method",
          "comment": "Create a long deterministic page with a boundary sentence"
        },
        {
          "id": "src/document_chunker/fixture.py#block3",
          "name": "Include a no-text page using the same contract",
          "start": 13,
          "end": 16,
          "highlight": [
            [
              13,
              16
            ]
          ],
          "domain": "Build the long-page fixture",
          "kind": "method",
          "comment": "Include a no-text page using the same contract"
        }
      ]
    },
    "src/document_chunker/cli.py": {
      "primary": "Export JSONL and compare settings",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/document_chunker/cli.py#block1",
          "name": "Import command parsing, JSONL and the package API",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Export JSONL and compare settings",
          "kind": "import",
          "comment": "Import command parsing, JSONL and the package API"
        },
        {
          "id": "src/document_chunker/cli.py#block2",
          "name": "Reconstruct original ingestion records from JSON Lines",
          "start": 13,
          "end": 19,
          "highlight": [
            [
              13,
              19
            ]
          ],
          "domain": "Export JSONL and compare settings",
          "kind": "method",
          "comment": "Reconstruct original ingestion records from JSON Lines"
        },
        {
          "id": "src/document_chunker/cli.py#block3",
          "name": "Define mutually exclusive input modes and settings",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              22,
              29
            ]
          ],
          "domain": "Export JSONL and compare settings",
          "kind": "method",
          "comment": "Define mutually exclusive input modes and settings"
        },
        {
          "id": "src/document_chunker/cli.py#block4",
          "name": "Run chunking and write non-overwriting JSONL",
          "start": 30,
          "end": 36,
          "highlight": [
            [
              30,
              36
            ]
          ],
          "domain": "Export JSONL and compare settings",
          "kind": "method",
          "comment": "Run chunking and write non-overwriting JSONL"
        },
        {
          "id": "src/document_chunker/cli.py#block5",
          "name": "Report clear errors and actual bounded token lengths",
          "start": 37,
          "end": 44,
          "highlight": [
            [
              37,
              44
            ]
          ],
          "domain": "Export JSONL and compare settings",
          "kind": "method",
          "comment": "Report clear errors and actual bounded token lengths"
        },
        {
          "id": "src/document_chunker/cli.py#block6",
          "name": "Enable direct module execution",
          "start": 47,
          "end": 48,
          "highlight": [
            [
              47,
              48
            ]
          ],
          "domain": "Export JSONL and compare settings",
          "kind": "method",
          "comment": "Enable direct module execution"
        }
      ]
    },
    "src/document_chunker/audit.py": {
      "primary": "Audit the real PDF corpus",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/document_chunker/audit.py#block1",
          "name": "Bring the real corpus and ingestion contracts into the audit",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Audit the real PDF corpus",
          "kind": "import",
          "comment": "Bring the real corpus and ingestion contracts into the audit"
        },
        {
          "id": "src/document_chunker/audit.py#block2",
          "name": "Verify original PDFs, page records and gold anchors",
          "start": 13,
          "end": 18,
          "highlight": [
            [
              13,
              18
            ]
          ],
          "domain": "Audit the real PDF corpus",
          "kind": "method",
          "comment": "Verify original PDFs, page records and gold anchors"
        },
        {
          "id": "src/document_chunker/audit.py#block3",
          "name": "Collect the required evidence references",
          "start": 19,
          "end": 21,
          "highlight": [
            [
              19,
              21
            ]
          ],
          "domain": "Audit the real PDF corpus",
          "kind": "method",
          "comment": "Collect the required evidence references"
        },
        {
          "id": "src/document_chunker/audit.py#block4",
          "name": "Index the generated chunks by original page",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Audit the real PDF corpus",
          "kind": "method",
          "comment": "Index the generated chunks by original page"
        },
        {
          "id": "src/document_chunker/audit.py#block5",
          "name": "Independently check every normalized source span",
          "start": 29,
          "end": 35,
          "highlight": [
            [
              29,
              35
            ]
          ],
          "domain": "Audit the real PDF corpus",
          "kind": "method",
          "comment": "Independently check every normalized source span"
        },
        {
          "id": "src/document_chunker/audit.py#block6",
          "name": "Check trailing coverage and count intact evidence anchors",
          "start": 36,
          "end": 41,
          "highlight": [
            [
              36,
              41
            ]
          ],
          "domain": "Audit the real PDF corpus",
          "kind": "method",
          "comment": "Check trailing coverage and count intact evidence anchors"
        },
        {
          "id": "src/document_chunker/audit.py#block7",
          "name": "Expose the full-corpus audit command",
          "start": 44,
          "end": 47,
          "highlight": [
            [
              44,
              47
            ]
          ],
          "domain": "Audit the real PDF corpus",
          "kind": "method",
          "comment": "Expose the full-corpus audit command"
        }
      ]
    },
    "tests/test_chunker.py": {
      "primary": "Verify chunking and integration",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_chunker.py#block1",
          "name": "Import test utilities and actual upstream interfaces",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "import",
          "comment": "Import test utilities and actual upstream interfaces"
        },
        {
          "id": "tests/test_chunker.py#block2",
          "name": "Import the tested chunking and fixture functions",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "import",
          "comment": "Import the tested chunking and fixture functions"
        },
        {
          "id": "tests/test_chunker.py#block3",
          "name": "Parameterize the three required size and overlap settings",
          "start": 16,
          "end": 23,
          "highlight": [
            [
              16,
              23
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Parameterize the three required size and overlap settings"
        },
        {
          "id": "tests/test_chunker.py#block4",
          "name": "Prepare a coverage check for every size",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Prepare a coverage check for every size"
        },
        {
          "id": "tests/test_chunker.py#block5",
          "name": "Prove page identity, span consistency and increasing coverage",
          "start": 32,
          "end": 39,
          "highlight": [
            [
              32,
              39
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Prove page identity, span consistency and increasing coverage"
        },
        {
          "id": "tests/test_chunker.py#block6",
          "name": "Require full page coverage",
          "start": 40,
          "end": 40,
          "highlight": [
            [
              40,
              40
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Require full page coverage"
        },
        {
          "id": "tests/test_chunker.py#block7",
          "name": "Verify the boundary anchor appears in neighboring chunks",
          "start": 43,
          "end": 46,
          "highlight": [
            [
              43,
              46
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Verify the boundary anchor appears in neighboring chunks"
        },
        {
          "id": "tests/test_chunker.py#block8",
          "name": "Prove repeated runs and different settings have stable distinct IDs",
          "start": 49,
          "end": 54,
          "highlight": [
            [
              49,
              54
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Prove repeated runs and different settings have stable distinct IDs"
        },
        {
          "id": "tests/test_chunker.py#block9",
          "name": "Distinguish identical text on different physical pages",
          "start": 57,
          "end": 61,
          "highlight": [
            [
              57,
              61
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Distinguish identical text on different physical pages"
        },
        {
          "id": "tests/test_chunker.py#block10",
          "name": "Test non-text extraction states",
          "start": 64,
          "end": 66,
          "highlight": [
            [
              64,
              66
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Test non-text extraction states"
        },
        {
          "id": "tests/test_chunker.py#block11",
          "name": "Verify Unicode, whitespace and literal special-looking tokens",
          "start": 69,
          "end": 74,
          "highlight": [
            [
              69,
              74
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Verify Unicode, whitespace and literal special-looking tokens"
        },
        {
          "id": "tests/test_chunker.py#block12",
          "name": "Reject unsupported chunk sizes",
          "start": 77,
          "end": 80,
          "highlight": [
            [
              77,
              80
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Reject unsupported chunk sizes"
        },
        {
          "id": "tests/test_chunker.py#block13",
          "name": "Reject repeated physical page identities",
          "start": 83,
          "end": 85,
          "highlight": [
            [
              83,
              85
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Reject repeated physical page identities"
        },
        {
          "id": "tests/test_chunker.py#block14",
          "name": "Detect an omitted middle span",
          "start": 88,
          "end": 90,
          "highlight": [
            [
              88,
              90
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Detect an omitted middle span"
        },
        {
          "id": "tests/test_chunker.py#block15",
          "name": "Detect omitted content at the end of a page",
          "start": 93,
          "end": 95,
          "highlight": [
            [
              93,
              95
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Detect omitted content at the end of a page"
        },
        {
          "id": "tests/test_chunker.py#block16",
          "name": "Read real D02-M02 fixture PDFs through the original pipeline",
          "start": 98,
          "end": 102,
          "highlight": [
            [
              98,
              102
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Read real D02-M02 fixture PDFs through the original pipeline"
        },
        {
          "id": "tests/test_chunker.py#block17",
          "name": "Round-trip the actual page JSONL and verify evidence locations",
          "start": 103,
          "end": 109,
          "highlight": [
            [
              103,
              109
            ]
          ],
          "domain": "Verify chunking and integration",
          "kind": "method",
          "comment": "Round-trip the actual page JSONL and verify evidence locations"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Set up the reusable package",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "src/document_chunker/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define tokens and chunk records",
      "ids": [
        "src/document_chunker/chunk.py#block1",
        "src/document_chunker/chunk.py#block2",
        "src/document_chunker/chunk.py#block3",
        "src/document_chunker/chunk.py#block4",
        "src/document_chunker/chunk.py#block5",
        "src/document_chunker/chunk.py#block6",
        "src/document_chunker/chunk.py#block7",
        "src/document_chunker/chunk.py#block8"
      ]
    },
    {
      "name": "03 · Split and preserve page spans",
      "ids": [
        "src/document_chunker/chunk.py#block9",
        "src/document_chunker/chunk.py#block10",
        "src/document_chunker/chunk.py#block11",
        "src/document_chunker/chunk.py#block12",
        "src/document_chunker/chunk.py#block13",
        "src/document_chunker/chunk.py#block14",
        "src/document_chunker/chunk.py#block15",
        "src/document_chunker/chunk.py#block16"
      ]
    },
    {
      "name": "04 · Build the long-page fixture",
      "ids": [
        "src/document_chunker/fixture.py#block1",
        "src/document_chunker/fixture.py#block2",
        "src/document_chunker/fixture.py#block3"
      ]
    },
    {
      "name": "05 · Export JSONL and compare settings",
      "ids": [
        "src/document_chunker/cli.py#block1",
        "src/document_chunker/cli.py#block2",
        "src/document_chunker/cli.py#block3",
        "src/document_chunker/cli.py#block4",
        "src/document_chunker/cli.py#block5",
        "src/document_chunker/cli.py#block6"
      ]
    },
    {
      "name": "06 · Audit the real PDF corpus",
      "ids": [
        "src/document_chunker/audit.py#block1",
        "src/document_chunker/audit.py#block2",
        "src/document_chunker/audit.py#block3",
        "src/document_chunker/audit.py#block4",
        "src/document_chunker/audit.py#block5",
        "src/document_chunker/audit.py#block6",
        "src/document_chunker/audit.py#block7"
      ]
    },
    {
      "name": "07 · Verify chunking and integration",
      "ids": [
        "tests/test_chunker.py#block1",
        "tests/test_chunker.py#block2",
        "tests/test_chunker.py#block3",
        "tests/test_chunker.py#block4",
        "tests/test_chunker.py#block5",
        "tests/test_chunker.py#block6",
        "tests/test_chunker.py#block7",
        "tests/test_chunker.py#block8",
        "tests/test_chunker.py#block9",
        "tests/test_chunker.py#block10",
        "tests/test_chunker.py#block11",
        "tests/test_chunker.py#block12",
        "tests/test_chunker.py#block13",
        "tests/test_chunker.py#block14",
        "tests/test_chunker.py#block15",
        "tests/test_chunker.py#block16",
        "tests/test_chunker.py#block17"
      ]
    },
    {
      "name": "08 · Final output",
      "ids": []
    },
    {
      "name": "09 · Learning review",
      "ids": []
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Set up the reusable package",
        "Define tokens and chunk records",
        "Split and preserve page spans",
        "Build the long-page fixture",
        "Export JSONL and compare settings",
        "Audit the real PDF corpus"
      ]
    ],
    [
      "Verify",
      [
        "Verify chunking and integration"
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
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the chunker project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m03-token-based-document-chunker/project",
      "output": "Expected: project folder created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the chunker directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "cd ai-d02-m03-token-based-document-chunker/project",
      "output": "Expected: inside the chunker project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "python --version",
      "output": "Python 3.12.16 (compatible 3.12 releases work)."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "uv --version",
      "output": "uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create src/document_chunker",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "mkdir -p src/document_chunker",
      "output": "Expected: folder created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: folder created."
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create pyproject.toml",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Define the package and interpreter",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-chunker\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Pin the splitter, tokenizer and prior package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-chunker\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"llama-index-core==0.14.26\",\n    \"tiktoken==0.12.0\",\n    \"page-aware-ingestion==0.1.0\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Expose an installed command and source layout",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-chunker\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"llama-index-core==0.14.26\",\n    \"tiktoken==0.12.0\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\ndocument-chunker = \"document_chunker.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Connect both sibling dependencies and pin tests",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-chunker\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"llama-index-core==0.14.26\",\n    \"tiktoken==0.12.0\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\ndocument-chunker = \"document_chunker.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/document_chunker/__init__.py",
      "kind": "file",
      "title": "Create src/document_chunker/__init__.py",
      "path": "src/document_chunker/__init__.py",
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": "",
      "command": "touch src/document_chunker/__init__.py",
      "output": "Expected: empty src/document_chunker/__init__.py created."
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Publish the package interface version",
      "path": "src/document_chunker/__init__.py",
      "blockId": "src/document_chunker/__init__.py#block1",
      "phase": "01 · Set up the reusable package",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "setup",
      "title": "Install the locked local environment",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Expected: locked dependencies and editable sibling packages installed."
    },
    {
      "id": "file:src/document_chunker/chunk.py",
      "kind": "file",
      "title": "Create src/document_chunker/chunk.py",
      "path": "src/document_chunker/chunk.py",
      "blockId": null,
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "",
      "command": "touch src/document_chunker/chunk.py",
      "output": "Expected: empty src/document_chunker/chunk.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Import token counting and the real page type",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block1",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Select a token encoding and cache its instance",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block2",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Count tokens and normalize whitespace",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block3",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Validate the three experiment sizes",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block4",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Calculate a 12.5 percent overlap target",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block5",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Define the stable chunk identity and citation fields",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block6",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Store actual span, token count and overlap settings",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block7",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Hash the content and configuration into a stable ID",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block8",
      "phase": "02 · Define tokens and chunk records",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Align chunks to progressively expanding page spans",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block9",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Reject evidence gaps and report actual overlap",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block10",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n        if start == -1 or (start > covered and text[covered:start].strip()):\n            raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")\n        end = start + len(piece)\n        yield start, end, max(0, covered - start)\n        previous_start, covered = start, end\n    if text[covered:].strip():\n        raise ValueError(\"Splitter did not cover the full page.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Run the real sentence-aware splitter",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block11",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n        if start == -1 or (start > covered and text[covered:start].strip()):\n            raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")\n        end = start + len(piece)\n        yield start, end, max(0, covered - start)\n        previous_start, covered = start, end\n    if text[covered:].strip():\n        raise ValueError(\"Splitter did not cover the full page.\")\n\n\ndef split_with_budget(text: str, config: ChunkConfig) -> list[str]:\n    budget = config.size\n    while budget > config.overlap:\n        splitter = SentenceSplitter(\n            chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,\n        )\n        pieces = splitter.split_text(text)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Recount emitted chunks and retry oversize results",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block12",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n        if start == -1 or (start > covered and text[covered:start].strip()):\n            raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")\n        end = start + len(piece)\n        yield start, end, max(0, covered - start)\n        previous_start, covered = start, end\n    if text[covered:].strip():\n        raise ValueError(\"Splitter did not cover the full page.\")\n\n\ndef split_with_budget(text: str, config: ChunkConfig) -> list[str]:\n    budget = config.size\n    while budget > config.overlap:\n        splitter = SentenceSplitter(\n            chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,\n        )\n        pieces = splitter.split_text(text)\n        largest = max((len(tokens(piece)) for piece in pieces), default=0)\n        if largest <= config.size:\n            return pieces\n        budget -= max(1, largest - config.size)\n    raise ValueError(\"Cannot satisfy the token budget with this overlap.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Skip unreadable and empty pages before splitting",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block13",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n        if start == -1 or (start > covered and text[covered:start].strip()):\n            raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")\n        end = start + len(piece)\n        yield start, end, max(0, covered - start)\n        previous_start, covered = start, end\n    if text[covered:].strip():\n        raise ValueError(\"Splitter did not cover the full page.\")\n\n\ndef split_with_budget(text: str, config: ChunkConfig) -> list[str]:\n    budget = config.size\n    while budget > config.overlap:\n        splitter = SentenceSplitter(\n            chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,\n        )\n        pieces = splitter.split_text(text)\n        largest = max((len(tokens(piece)) for piece in pieces), default=0)\n        if largest <= config.size:\n            return pieces\n        budget -= max(1, largest - config.size)\n    raise ValueError(\"Cannot satisfy the token budget with this overlap.\")\n\n\ndef chunk_page(page: PageRecord, config: ChunkConfig) -> list[Chunk]:\n    if page.status != \"text\":\n        return []\n    text = normalize(page.cleaned_text or \"\")\n    if not text:\n        return []\n    pieces = split_with_budget(text, config)\n    chunks = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Combine each piece with its verified span and count",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block14",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n        if start == -1 or (start > covered and text[covered:start].strip()):\n            raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")\n        end = start + len(piece)\n        yield start, end, max(0, covered - start)\n        previous_start, covered = start, end\n    if text[covered:].strip():\n        raise ValueError(\"Splitter did not cover the full page.\")\n\n\ndef split_with_budget(text: str, config: ChunkConfig) -> list[str]:\n    budget = config.size\n    while budget > config.overlap:\n        splitter = SentenceSplitter(\n            chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,\n        )\n        pieces = splitter.split_text(text)\n        largest = max((len(tokens(piece)) for piece in pieces), default=0)\n        if largest <= config.size:\n            return pieces\n        budget -= max(1, largest - config.size)\n    raise ValueError(\"Cannot satisfy the token budget with this overlap.\")\n\n\ndef chunk_page(page: PageRecord, config: ChunkConfig) -> list[Chunk]:\n    if page.status != \"text\":\n        return []\n    text = normalize(page.cleaned_text or \"\")\n    if not text:\n        return []\n    pieces = split_with_budget(text, config)\n    chunks = []\n    for i, (piece, span) in enumerate(zip(pieces, aligned_spans(text, pieces), strict=True)):\n        start, end, overlap = span\n        count = len(tokens(piece))\n        if not 0 < count <= config.size:\n            raise ValueError(\"Chunk exceeds the configured token budget.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Emit immutable provenance-preserving chunks",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block15",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n        if start == -1 or (start > covered and text[covered:start].strip()):\n            raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")\n        end = start + len(piece)\n        yield start, end, max(0, covered - start)\n        previous_start, covered = start, end\n    if text[covered:].strip():\n        raise ValueError(\"Splitter did not cover the full page.\")\n\n\ndef split_with_budget(text: str, config: ChunkConfig) -> list[str]:\n    budget = config.size\n    while budget > config.overlap:\n        splitter = SentenceSplitter(\n            chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,\n        )\n        pieces = splitter.split_text(text)\n        largest = max((len(tokens(piece)) for piece in pieces), default=0)\n        if largest <= config.size:\n            return pieces\n        budget -= max(1, largest - config.size)\n    raise ValueError(\"Cannot satisfy the token budget with this overlap.\")\n\n\ndef chunk_page(page: PageRecord, config: ChunkConfig) -> list[Chunk]:\n    if page.status != \"text\":\n        return []\n    text = normalize(page.cleaned_text or \"\")\n    if not text:\n        return []\n    pieces = split_with_budget(text, config)\n    chunks = []\n    for i, (piece, span) in enumerate(zip(pieces, aligned_spans(text, pieces), strict=True)):\n        start, end, overlap = span\n        count = len(tokens(piece))\n        if not 0 < count <= config.size:\n            raise ValueError(\"Chunk exceeds the configured token budget.\")\n        chunks.append(Chunk(\n            stable_id(page, config, start, end, piece),\n            page.file, page.page, page.page_label, page.label_source,\n            i, start, end, piece, count, overlap,\n            config.size, config.overlap, ENCODING,\n        ))\n    return chunks\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Reject duplicate page identities and keep chunks page-local",
      "path": "src/document_chunker/chunk.py",
      "blockId": "src/document_chunker/chunk.py#block16",
      "phase": "03 · Split and preserve page spans",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import dataclass\nfrom functools import lru_cache\n\nimport tiktoken\nfrom llama_index.core.node_parser import SentenceSplitter\nfrom page_ingest.records import PageRecord\n\nSIZES = (256, 512, 1024)\nENCODING = \"cl100k_base\"\n\n\n@lru_cache(maxsize=1)\ndef tokenizer():\n    return tiktoken.get_encoding(ENCODING)\n\n\ndef tokens(text: str) -> list[int]:\n    return tokenizer().encode(text, disallowed_special=())\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.split())\n\n\n@dataclass(frozen=True)\nclass ChunkConfig:\n    size: int\n\n    def __post_init__(self):\n        if self.size not in SIZES:\n            raise ValueError(\"Size must be 256, 512 or 1024.\")\n\n    @property\n    def overlap(self) -> int:\n        return self.size // 8\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    ordinal: int\n    start: int\n    end: int\n    text: str\n    tokens: int\n    overlap_chars: int\n    size: int\n    target_overlap: int\n    encoding: str\n\n\ndef stable_id(page: PageRecord, config: ChunkConfig, start: int,\n              end: int, text: str) -> str:\n    identity = [page.file, page.page, ENCODING, config.size,\n                config.overlap, start, end, text]\n    payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef aligned_spans(text: str, pieces: list[str]):\n    previous_start, covered = -1, 0\n    for piece in pieces:\n        start = text.find(piece, previous_start + 1)\n        while start != -1 and start + len(piece) <= covered:\n            start = text.find(piece, start + 1)\n        if start == -1 or (start > covered and text[covered:start].strip()):\n            raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")\n        end = start + len(piece)\n        yield start, end, max(0, covered - start)\n        previous_start, covered = start, end\n    if text[covered:].strip():\n        raise ValueError(\"Splitter did not cover the full page.\")\n\n\ndef split_with_budget(text: str, config: ChunkConfig) -> list[str]:\n    budget = config.size\n    while budget > config.overlap:\n        splitter = SentenceSplitter(\n            chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,\n        )\n        pieces = splitter.split_text(text)\n        largest = max((len(tokens(piece)) for piece in pieces), default=0)\n        if largest <= config.size:\n            return pieces\n        budget -= max(1, largest - config.size)\n    raise ValueError(\"Cannot satisfy the token budget with this overlap.\")\n\n\ndef chunk_page(page: PageRecord, config: ChunkConfig) -> list[Chunk]:\n    if page.status != \"text\":\n        return []\n    text = normalize(page.cleaned_text or \"\")\n    if not text:\n        return []\n    pieces = split_with_budget(text, config)\n    chunks = []\n    for i, (piece, span) in enumerate(zip(pieces, aligned_spans(text, pieces), strict=True)):\n        start, end, overlap = span\n        count = len(tokens(piece))\n        if not 0 < count <= config.size:\n            raise ValueError(\"Chunk exceeds the configured token budget.\")\n        chunks.append(Chunk(\n            stable_id(page, config, start, end, piece),\n            page.file, page.page, page.page_label, page.label_source,\n            i, start, end, piece, count, overlap,\n            config.size, config.overlap, ENCODING,\n        ))\n    return chunks\n\n\ndef chunk_pages(pages: list[PageRecord], config: ChunkConfig) -> list[Chunk]:\n    identities = [(page.file, page.page) for page in pages]\n    if len(set(identities)) != len(pages):\n        raise ValueError(\"Duplicate physical page identity.\")\n    return [chunk for page in pages for chunk in chunk_page(page, config)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/document_chunker/fixture.py",
      "kind": "file",
      "title": "Create src/document_chunker/fixture.py",
      "path": "src/document_chunker/fixture.py",
      "blockId": null,
      "phase": "04 · Build the long-page fixture",
      "snapshot": "",
      "command": "touch src/document_chunker/fixture.py",
      "output": "Expected: empty src/document_chunker/fixture.py created."
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Define a known evidence anchor",
      "path": "src/document_chunker/fixture.py",
      "blockId": "src/document_chunker/fixture.py#block1",
      "phase": "04 · Build the long-page fixture",
      "snapshot": "from page_ingest.records import PageRecord\n\nANCHOR = \"The emergency recovery key is stored in the blue cabinet.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Create a long deterministic page with a boundary sentence",
      "path": "src/document_chunker/fixture.py",
      "blockId": "src/document_chunker/fixture.py#block2",
      "phase": "04 · Build the long-page fixture",
      "snapshot": "from page_ingest.records import PageRecord\n\nANCHOR = \"The emergency recovery key is stored in the blue cabinet.\"\n\n\ndef fixture() -> list[PageRecord]:\n    sentences = [\n        f\"Section {i:03d} describes a backup check for the laboratory database.\"\n        for i in range(120)\n    ]\n    sentences.insert(18, ANCHOR)\n    text = \" \".join(sentences)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Include a no-text page using the same contract",
      "path": "src/document_chunker/fixture.py",
      "blockId": "src/document_chunker/fixture.py#block3",
      "phase": "04 · Build the long-page fixture",
      "snapshot": "from page_ingest.records import PageRecord\n\nANCHOR = \"The emergency recovery key is stored in the blue cabinet.\"\n\n\ndef fixture() -> list[PageRecord]:\n    sentences = [\n        f\"Section {i:03d} describes a backup check for the laboratory database.\"\n        for i in range(120)\n    ]\n    sentences.insert(18, ANCHOR)\n    text = \" \".join(sentences)\n    return [\n        PageRecord(\"demo.pdf\", 1, \"i\", \"pdf_metadata\", \"text\", text, text),\n        PageRecord(\"demo.pdf\", 2, \"ii\", \"pdf_metadata\", \"no_text\", None, None),\n    ]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/document_chunker/cli.py",
      "kind": "file",
      "title": "Create src/document_chunker/cli.py",
      "path": "src/document_chunker/cli.py",
      "blockId": null,
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": "",
      "command": "touch src/document_chunker/cli.py",
      "output": "Expected: empty src/document_chunker/cli.py created."
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Import command parsing, JSONL and the package API",
      "path": "src/document_chunker/cli.py",
      "blockId": "src/document_chunker/cli.py#block1",
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom page_ingest.records import PageRecord, RemovedEdge\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages\nfrom .fixture import fixture\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Reconstruct original ingestion records from JSON Lines",
      "path": "src/document_chunker/cli.py",
      "blockId": "src/document_chunker/cli.py#block2",
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom page_ingest.records import PageRecord, RemovedEdge\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages\nfrom .fixture import fixture\n\n\ndef load_pages(path: Path) -> list[PageRecord]:\n    pages = []\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        row[\"removed_edges\"] = tuple(RemovedEdge(**edge) for edge in row[\"removed_edges\"])\n        pages.append(PageRecord(**row))\n    return pages\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Define mutually exclusive input modes and settings",
      "path": "src/document_chunker/cli.py",
      "blockId": "src/document_chunker/cli.py#block3",
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom page_ingest.records import PageRecord, RemovedEdge\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages\nfrom .fixture import fixture\n\n\ndef load_pages(path: Path) -> list[PageRecord]:\n    pages = []\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        row[\"removed_edges\"] = tuple(RemovedEdge(**edge) for edge in row[\"removed_edges\"])\n        pages.append(PageRecord(**row))\n    return pages\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Split verified cleaned page records.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--fixture\", action=\"store_true\")\n    inputs.add_argument(\"--pages\", type=Path)\n    parser.add_argument(\"--size\", type=int, choices=SIZES, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Run chunking and write non-overwriting JSONL",
      "path": "src/document_chunker/cli.py",
      "blockId": "src/document_chunker/cli.py#block4",
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom page_ingest.records import PageRecord, RemovedEdge\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages\nfrom .fixture import fixture\n\n\ndef load_pages(path: Path) -> list[PageRecord]:\n    pages = []\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        row[\"removed_edges\"] = tuple(RemovedEdge(**edge) for edge in row[\"removed_edges\"])\n        pages.append(PageRecord(**row))\n    return pages\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Split verified cleaned page records.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--fixture\", action=\"store_true\")\n    inputs.add_argument(\"--pages\", type=Path)\n    parser.add_argument(\"--size\", type=int, choices=SIZES, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        pages = fixture() if args.fixture else load_pages(args.pages)\n        config = ChunkConfig(args.size)\n        chunks = chunk_pages(pages, config)\n        with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n            for chunk in chunks:\n                handle.write(json.dumps(asdict(chunk), ensure_ascii=False) + \"\\n\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Report clear errors and actual bounded token lengths",
      "path": "src/document_chunker/cli.py",
      "blockId": "src/document_chunker/cli.py#block5",
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom page_ingest.records import PageRecord, RemovedEdge\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages\nfrom .fixture import fixture\n\n\ndef load_pages(path: Path) -> list[PageRecord]:\n    pages = []\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        row[\"removed_edges\"] = tuple(RemovedEdge(**edge) for edge in row[\"removed_edges\"])\n        pages.append(PageRecord(**row))\n    return pages\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Split verified cleaned page records.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--fixture\", action=\"store_true\")\n    inputs.add_argument(\"--pages\", type=Path)\n    parser.add_argument(\"--size\", type=int, choices=SIZES, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        pages = fixture() if args.fixture else load_pages(args.pages)\n        config = ChunkConfig(args.size)\n        chunks = chunk_pages(pages, config)\n        with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n            for chunk in chunks:\n                handle.write(json.dumps(asdict(chunk), ensure_ascii=False) + \"\\n\")\n    except (OSError, ValueError, TypeError, KeyError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Pages: {len(pages)}; chunks: {len(chunks)}\")\n    print(f\"Token budget: {config.size}; target overlap: {config.overlap} (12.5%)\")\n    print(f\"Largest chunk: {max((c.tokens for c in chunks), default=0)} tokens\")\n    print(f\"Output: {args.output}\")\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Enable direct module execution",
      "path": "src/document_chunker/cli.py",
      "blockId": "src/document_chunker/cli.py#block6",
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom page_ingest.records import PageRecord, RemovedEdge\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages\nfrom .fixture import fixture\n\n\ndef load_pages(path: Path) -> list[PageRecord]:\n    pages = []\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        row[\"removed_edges\"] = tuple(RemovedEdge(**edge) for edge in row[\"removed_edges\"])\n        pages.append(PageRecord(**row))\n    return pages\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Split verified cleaned page records.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--fixture\", action=\"store_true\")\n    inputs.add_argument(\"--pages\", type=Path)\n    parser.add_argument(\"--size\", type=int, choices=SIZES, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        pages = fixture() if args.fixture else load_pages(args.pages)\n        config = ChunkConfig(args.size)\n        chunks = chunk_pages(pages, config)\n        with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n            for chunk in chunks:\n                handle.write(json.dumps(asdict(chunk), ensure_ascii=False) + \"\\n\")\n    except (OSError, ValueError, TypeError, KeyError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Pages: {len(pages)}; chunks: {len(chunks)}\")\n    print(f\"Token budget: {config.size}; target overlap: {config.overlap} (12.5%)\")\n    print(f\"Largest chunk: {max((c.tokens for c in chunks), default=0)} tokens\")\n    print(f\"Output: {args.output}\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "setup",
      "title": "Inspect the new source tree",
      "path": null,
      "blockId": null,
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": null,
      "command": "find src -type f",
      "output": "Expected: package source files (and any generated cache files)."
    },
    {
      "id": "step:45",
      "kind": "setup",
      "title": "Inspect pinned configuration",
      "path": null,
      "blockId": null,
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected: the package declaration, three pinned runtime requirements, actual sibling paths and pytest."
    },
    {
      "id": "step:46",
      "kind": "setup",
      "title": "Run the 256-token fixture",
      "path": null,
      "blockId": null,
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": null,
      "command": "uv run --locked document-chunker --fixture --size 256 --output fixture-256.jsonl",
      "output": "Pages: 2; chunks: 7\nToken budget: 256; target overlap: 32 (12.5%)\nLargest chunk: 228 tokens\nOutput: fixture-256.jsonl"
    },
    {
      "id": "step:47",
      "kind": "setup",
      "title": "Run the 512-token fixture",
      "path": null,
      "blockId": null,
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": null,
      "command": "uv run --locked document-chunker --fixture --size 512 --output fixture-512.jsonl",
      "output": "Pages: 2; chunks: 4\nToken budget: 512; target overlap: 64 (12.5%)\nLargest chunk: 468 tokens\nOutput: fixture-512.jsonl"
    },
    {
      "id": "step:48",
      "kind": "setup",
      "title": "Run the 1024-token fixture",
      "path": null,
      "blockId": null,
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": null,
      "command": "uv run --locked document-chunker --fixture --size 1024 --output fixture-1024.jsonl",
      "output": "Pages: 2; chunks: 2\nToken budget: 1024; target overlap: 128 (12.5%)\nLargest chunk: 935 tokens\nOutput: fixture-1024.jsonl"
    },
    {
      "id": "step:49",
      "kind": "setup",
      "title": "Inspect the JSONL output files",
      "path": null,
      "blockId": null,
      "phase": "05 · Export JSONL and compare settings",
      "snapshot": null,
      "command": "ls fixture-*.jsonl",
      "output": "fixture-1024.jsonl  fixture-256.jsonl  fixture-512.jsonl"
    },
    {
      "id": "file:src/document_chunker/audit.py",
      "kind": "file",
      "title": "Create src/document_chunker/audit.py",
      "path": "src/document_chunker/audit.py",
      "blockId": null,
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "",
      "command": "touch src/document_chunker/audit.py",
      "output": "Expected: empty src/document_chunker/audit.py created."
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Bring the real corpus and ingestion contracts into the audit",
      "path": "src/document_chunker/audit.py",
      "blockId": "src/document_chunker/audit.py#block1",
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "import argparse\nimport json\nfrom collections import defaultdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom corpus_benchmark.validate import normalize as gold_text\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages, normalize\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Verify original PDFs, page records and gold anchors",
      "path": "src/document_chunker/audit.py",
      "blockId": "src/document_chunker/audit.py#block2",
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "import argparse\nimport json\nfrom collections import defaultdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom corpus_benchmark.validate import normalize as gold_text\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages, normalize\n\n\ndef audit(root: Path) -> None:\n    readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n    qa = root / \"evals/qa.jsonl\"\n    validate_dataset(qa, readers, False)\n    pages = ingest_corpus(readers)\n    gold_count = verify_gold_preserved(pages, qa)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Collect the required evidence references",
      "path": "src/document_chunker/audit.py",
      "blockId": "src/document_chunker/audit.py#block3",
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "import argparse\nimport json\nfrom collections import defaultdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom corpus_benchmark.validate import normalize as gold_text\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages, normalize\n\n\ndef audit(root: Path) -> None:\n    readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n    qa = root / \"evals/qa.jsonl\"\n    validate_dataset(qa, readers, False)\n    pages = ingest_corpus(readers)\n    gold_count = verify_gold_preserved(pages, qa)\n    evidence = [item for line in qa.read_text(encoding=\"utf-8\").splitlines()\n                for item in json.loads(line)[\"gold\"]]\n    print(f\"Verified physical pages: {len(pages)}; gold references: {gold_count}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Index the generated chunks by original page",
      "path": "src/document_chunker/audit.py",
      "blockId": "src/document_chunker/audit.py#block4",
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "import argparse\nimport json\nfrom collections import defaultdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom corpus_benchmark.validate import normalize as gold_text\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages, normalize\n\n\ndef audit(root: Path) -> None:\n    readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n    qa = root / \"evals/qa.jsonl\"\n    validate_dataset(qa, readers, False)\n    pages = ingest_corpus(readers)\n    gold_count = verify_gold_preserved(pages, qa)\n    evidence = [item for line in qa.read_text(encoding=\"utf-8\").splitlines()\n                for item in json.loads(line)[\"gold\"]]\n    print(f\"Verified physical pages: {len(pages)}; gold references: {gold_count}\")\n    for size in SIZES:\n        chunks = chunk_pages(pages, ChunkConfig(size))\n        if len({c.node_id for c in chunks}) != len(chunks):\n            raise ValueError(\"Duplicate node IDs.\")\n        by_page = defaultdict(list)\n        for chunk in chunks:\n            by_page[chunk.file, chunk.page].append(chunk)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Independently check every normalized source span",
      "path": "src/document_chunker/audit.py",
      "blockId": "src/document_chunker/audit.py#block5",
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "import argparse\nimport json\nfrom collections import defaultdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom corpus_benchmark.validate import normalize as gold_text\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages, normalize\n\n\ndef audit(root: Path) -> None:\n    readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n    qa = root / \"evals/qa.jsonl\"\n    validate_dataset(qa, readers, False)\n    pages = ingest_corpus(readers)\n    gold_count = verify_gold_preserved(pages, qa)\n    evidence = [item for line in qa.read_text(encoding=\"utf-8\").splitlines()\n                for item in json.loads(line)[\"gold\"]]\n    print(f\"Verified physical pages: {len(pages)}; gold references: {gold_count}\")\n    for size in SIZES:\n        chunks = chunk_pages(pages, ChunkConfig(size))\n        if len({c.node_id for c in chunks}) != len(chunks):\n            raise ValueError(\"Duplicate node IDs.\")\n        by_page = defaultdict(list)\n        for chunk in chunks:\n            by_page[chunk.file, chunk.page].append(chunk)\n        for page in pages:\n            text = normalize(page.cleaned_text or \"\")\n            covered = 0\n            for chunk in by_page[page.file, page.page]:\n                if text[chunk.start:chunk.end] != chunk.text or text[covered:chunk.start].strip():\n                    raise ValueError(\"Chunk span mismatch.\")\n                covered = chunk.end\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Check trailing coverage and count intact evidence anchors",
      "path": "src/document_chunker/audit.py",
      "blockId": "src/document_chunker/audit.py#block6",
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "import argparse\nimport json\nfrom collections import defaultdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom corpus_benchmark.validate import normalize as gold_text\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages, normalize\n\n\ndef audit(root: Path) -> None:\n    readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n    qa = root / \"evals/qa.jsonl\"\n    validate_dataset(qa, readers, False)\n    pages = ingest_corpus(readers)\n    gold_count = verify_gold_preserved(pages, qa)\n    evidence = [item for line in qa.read_text(encoding=\"utf-8\").splitlines()\n                for item in json.loads(line)[\"gold\"]]\n    print(f\"Verified physical pages: {len(pages)}; gold references: {gold_count}\")\n    for size in SIZES:\n        chunks = chunk_pages(pages, ChunkConfig(size))\n        if len({c.node_id for c in chunks}) != len(chunks):\n            raise ValueError(\"Duplicate node IDs.\")\n        by_page = defaultdict(list)\n        for chunk in chunks:\n            by_page[chunk.file, chunk.page].append(chunk)\n        for page in pages:\n            text = normalize(page.cleaned_text or \"\")\n            covered = 0\n            for chunk in by_page[page.file, page.page]:\n                if text[chunk.start:chunk.end] != chunk.text or text[covered:chunk.start].strip():\n                    raise ValueError(\"Chunk span mismatch.\")\n                covered = chunk.end\n            if text[covered:].strip():\n                raise ValueError(\"Uncovered source text.\")\n        single = sum(any(gold_text(e[\"anchor\"]) in gold_text(c.text)\n                         for c in by_page[e[\"file\"], e[\"page\"]]) for e in evidence)\n        largest = max(c.tokens for c in chunks)\n        print(f\"{size}: {len(chunks)} chunks; max={largest}; single-chunk gold={single}/{gold_count}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Expose the full-corpus audit command",
      "path": "src/document_chunker/audit.py",
      "blockId": "src/document_chunker/audit.py#block7",
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": "import argparse\nimport json\nfrom collections import defaultdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom corpus_benchmark.validate import normalize as gold_text\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\n\nfrom .chunk import ChunkConfig, SIZES, chunk_pages, normalize\n\n\ndef audit(root: Path) -> None:\n    readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n    qa = root / \"evals/qa.jsonl\"\n    validate_dataset(qa, readers, False)\n    pages = ingest_corpus(readers)\n    gold_count = verify_gold_preserved(pages, qa)\n    evidence = [item for line in qa.read_text(encoding=\"utf-8\").splitlines()\n                for item in json.loads(line)[\"gold\"]]\n    print(f\"Verified physical pages: {len(pages)}; gold references: {gold_count}\")\n    for size in SIZES:\n        chunks = chunk_pages(pages, ChunkConfig(size))\n        if len({c.node_id for c in chunks}) != len(chunks):\n            raise ValueError(\"Duplicate node IDs.\")\n        by_page = defaultdict(list)\n        for chunk in chunks:\n            by_page[chunk.file, chunk.page].append(chunk)\n        for page in pages:\n            text = normalize(page.cleaned_text or \"\")\n            covered = 0\n            for chunk in by_page[page.file, page.page]:\n                if text[chunk.start:chunk.end] != chunk.text or text[covered:chunk.start].strip():\n                    raise ValueError(\"Chunk span mismatch.\")\n                covered = chunk.end\n            if text[covered:].strip():\n                raise ValueError(\"Uncovered source text.\")\n        single = sum(any(gold_text(e[\"anchor\"]) in gold_text(c.text)\n                         for c in by_page[e[\"file\"], e[\"page\"]]) for e in evidence)\n        largest = max(c.tokens for c in chunks)\n        print(f\"{size}: {len(chunks)} chunks; max={largest}; single-chunk gold={single}/{gold_count}\")\n\n\nif __name__ == \"__main__\":\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"corpus_project\", type=Path)\n    audit(parser.parse_args().corpus_project)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "setup",
      "title": "Audit the real 366-page corpus at all three sizes",
      "path": null,
      "blockId": null,
      "phase": "06 · Audit the real PDF corpus",
      "snapshot": null,
      "command": "uv run --locked python -m document_chunker.audit ../../ai-d02-m01-document-corpus/project",
      "output": "Verified physical pages: 366; gold references: 30\n256: 1146 chunks; max=256; single-chunk gold=30/30\n512: 611 chunks; max=511; single-chunk gold=30/30\n1024: 373 chunks; max=1012; single-chunk gold=30/30"
    },
    {
      "id": "file:tests/test_chunker.py",
      "kind": "file",
      "title": "Create tests/test_chunker.py",
      "path": "tests/test_chunker.py",
      "blockId": null,
      "phase": "07 · Verify chunking and integration",
      "snapshot": "",
      "command": "touch tests/test_chunker.py",
      "output": "Expected: empty tests/test_chunker.py created."
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Import test utilities and actual upstream interfaces",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block1",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Import the tested chunking and fixture functions",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block2",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Parameterize the three required size and overlap settings",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block3",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Prepare a coverage check for every size",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block4",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Prove page identity, span consistency and increasing coverage",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block5",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Require full page coverage",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block6",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Verify the boundary anchor appears in neighboring chunks",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block7",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Prove repeated runs and different settings have stable distinct IDs",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block8",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Distinguish identical text on different physical pages",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block9",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Test non-text extraction states",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block10",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Verify Unicode, whitespace and literal special-looking tokens",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block11",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n\n\ndef test_whitespace_and_literal_special_token():\n    page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",\n                      \"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")\n    chunks = chunk_page(page, ChunkConfig(256))\n    assert chunks[0].text == \"Café <|endoftext|>\"\n    assert chunks[0].tokens == len(tokens(chunks[0].text))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Reject unsupported chunk sizes",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block12",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n\n\ndef test_whitespace_and_literal_special_token():\n    page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",\n                      \"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")\n    chunks = chunk_page(page, ChunkConfig(256))\n    assert chunks[0].text == \"Café <|endoftext|>\"\n    assert chunks[0].tokens == len(tokens(chunks[0].text))\n\n\n@pytest.mark.parametrize(\"size\", [0, 128, 257])\ndef test_invalid_size(size):\n    with pytest.raises(ValueError, match=\"Size must\"):\n        ChunkConfig(size)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Reject repeated physical page identities",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block13",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n\n\ndef test_whitespace_and_literal_special_token():\n    page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",\n                      \"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")\n    chunks = chunk_page(page, ChunkConfig(256))\n    assert chunks[0].text == \"Café <|endoftext|>\"\n    assert chunks[0].tokens == len(tokens(chunks[0].text))\n\n\n@pytest.mark.parametrize(\"size\", [0, 128, 257])\ndef test_invalid_size(size):\n    with pytest.raises(ValueError, match=\"Size must\"):\n        ChunkConfig(size)\n\n\ndef test_duplicate_page_rejected():\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        chunk_pages([fixture()[0]] * 2, ChunkConfig(256))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Detect an omitted middle span",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block14",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n\n\ndef test_whitespace_and_literal_special_token():\n    page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",\n                      \"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")\n    chunks = chunk_page(page, ChunkConfig(256))\n    assert chunks[0].text == \"Café <|endoftext|>\"\n    assert chunks[0].tokens == len(tokens(chunks[0].text))\n\n\n@pytest.mark.parametrize(\"size\", [0, 128, 257])\ndef test_invalid_size(size):\n    with pytest.raises(ValueError, match=\"Size must\"):\n        ChunkConfig(size)\n\n\ndef test_duplicate_page_rejected():\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        chunk_pages([fixture()[0]] * 2, ChunkConfig(256))\n\n\ndef test_missing_content_rejected():\n    with pytest.raises(ValueError, match=\"without losing\"):\n        list(aligned_spans(\"first omitted last\", [\"first\", \"last\"]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Detect omitted content at the end of a page",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block15",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n\n\ndef test_whitespace_and_literal_special_token():\n    page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",\n                      \"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")\n    chunks = chunk_page(page, ChunkConfig(256))\n    assert chunks[0].text == \"Café <|endoftext|>\"\n    assert chunks[0].tokens == len(tokens(chunks[0].text))\n\n\n@pytest.mark.parametrize(\"size\", [0, 128, 257])\ndef test_invalid_size(size):\n    with pytest.raises(ValueError, match=\"Size must\"):\n        ChunkConfig(size)\n\n\ndef test_duplicate_page_rejected():\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        chunk_pages([fixture()[0]] * 2, ChunkConfig(256))\n\n\ndef test_missing_content_rejected():\n    with pytest.raises(ValueError, match=\"without losing\"):\n        list(aligned_spans(\"first omitted last\", [\"first\", \"last\"]))\n\n\ndef test_tail_loss_rejected():\n    with pytest.raises(ValueError, match=\"full page\"):\n        list(aligned_spans(\"first omitted\", [\"first\"]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Read real D02-M02 fixture PDFs through the original pipeline",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block16",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n\n\ndef test_whitespace_and_literal_special_token():\n    page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",\n                      \"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")\n    chunks = chunk_page(page, ChunkConfig(256))\n    assert chunks[0].text == \"Café <|endoftext|>\"\n    assert chunks[0].tokens == len(tokens(chunks[0].text))\n\n\n@pytest.mark.parametrize(\"size\", [0, 128, 257])\ndef test_invalid_size(size):\n    with pytest.raises(ValueError, match=\"Size must\"):\n        ChunkConfig(size)\n\n\ndef test_duplicate_page_rejected():\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        chunk_pages([fixture()[0]] * 2, ChunkConfig(256))\n\n\ndef test_missing_content_rejected():\n    with pytest.raises(ValueError, match=\"without losing\"):\n        list(aligned_spans(\"first omitted last\", [\"first\", \"last\"]))\n\n\ndef test_tail_loss_rejected():\n    with pytest.raises(ValueError, match=\"full page\"):\n        list(aligned_spans(\"first omitted\", [\"first\"]))\n\n\ndef test_real_ingestion_roundtrip(tmp_path):\n    upstream = Path(__file__).resolve().parents[3] / \"ai-d02-m02-page-aware-pdf-ingestion/project/fixtures\"\n    readers = load_corpus(upstream / \"corpus.json\", upstream, True)\n    records = ingest_corpus(readers)\n    path = tmp_path / \"pages.jsonl\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Round-trip the actual page JSONL and verify evidence locations",
      "path": "tests/test_chunker.py",
      "blockId": "tests/test_chunker.py#block17",
      "phase": "07 · Verify chunking and integration",
      "snapshot": "from dataclasses import replace\nfrom pathlib import Path\n\nimport pytest\nfrom page_ingest.records import PageRecord\nfrom page_ingest.pipeline import ingest_corpus, write_records\nfrom corpus_benchmark.validate import load_corpus\n\nfrom document_chunker.chunk import (\n    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,\n)\nfrom document_chunker.cli import load_pages\nfrom document_chunker.fixture import ANCHOR, fixture\n\n\n@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])\ndef test_three_settings(size, overlap, count):\n    config = ChunkConfig(size)\n    chunks = chunk_pages(fixture(), config)\n    assert config.overlap == overlap\n    assert len(chunks) == count\n    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)\n    assert all(c.target_overlap == overlap for c in chunks)\n\n\n@pytest.mark.parametrize(\"size\", [256, 512, 1024])\ndef test_page_coverage(size):\n    page = fixture()[0]\n    original = normalize(page.cleaned_text)\n    chunks = chunk_page(page, ChunkConfig(size))\n    covered = 0\n    for chunk in chunks:\n        assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")\n        assert chunk.label_source == page.label_source\n        assert original[chunk.start:chunk.end] == chunk.text\n        assert not original[covered:chunk.start].strip()\n        assert chunk.overlap_chars == max(0, covered - chunk.start)\n        assert chunk.end > covered\n        covered = chunk.end\n    assert covered == len(original)\n\n\ndef test_boundary_anchor_appears_in_two_chunks():\n    chunks = chunk_pages(fixture(), ChunkConfig(256))\n    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text\n    assert chunks[1].overlap_chars > 0\n\n\ndef test_deterministic_ids_and_disjoint_settings():\n    pages = fixture()\n    a = chunk_pages(pages, ChunkConfig(256))\n    b = chunk_pages(pages, ChunkConfig(512))\n    assert a == chunk_pages(pages, ChunkConfig(256))\n    assert len({c.node_id for c in a + b}) == len(a + b)\n\n\ndef test_same_text_different_page_id():\n    page = fixture()[0]\n    other = replace(page, page=2)\n    chunks = chunk_pages([page, other], ChunkConfig(1024))\n    assert len({c.node_id for c in chunks}) == len(chunks)\n\n\n@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])\ndef test_missing_text_has_no_chunks(status):\n    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []\n\n\ndef test_whitespace_and_literal_special_token():\n    page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",\n                      \"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")\n    chunks = chunk_page(page, ChunkConfig(256))\n    assert chunks[0].text == \"Café <|endoftext|>\"\n    assert chunks[0].tokens == len(tokens(chunks[0].text))\n\n\n@pytest.mark.parametrize(\"size\", [0, 128, 257])\ndef test_invalid_size(size):\n    with pytest.raises(ValueError, match=\"Size must\"):\n        ChunkConfig(size)\n\n\ndef test_duplicate_page_rejected():\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        chunk_pages([fixture()[0]] * 2, ChunkConfig(256))\n\n\ndef test_missing_content_rejected():\n    with pytest.raises(ValueError, match=\"without losing\"):\n        list(aligned_spans(\"first omitted last\", [\"first\", \"last\"]))\n\n\ndef test_tail_loss_rejected():\n    with pytest.raises(ValueError, match=\"full page\"):\n        list(aligned_spans(\"first omitted\", [\"first\"]))\n\n\ndef test_real_ingestion_roundtrip(tmp_path):\n    upstream = Path(__file__).resolve().parents[3] / \"ai-d02-m02-page-aware-pdf-ingestion/project/fixtures\"\n    readers = load_corpus(upstream / \"corpus.json\", upstream, True)\n    records = ingest_corpus(readers)\n    path = tmp_path / \"pages.jsonl\"\n    write_records(records, path)\n    loaded = load_pages(path)\n    assert loaded == records\n    chunks = chunk_pages(loaded, ChunkConfig(256))\n    assert {c.page for c in chunks} == {1, 2}\n    assert {c.page_label for c in chunks} == {\"i\", \"ii\"}\n    assert all(c.file == \"handbook.pdf\" for c in chunks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "setup",
      "title": "Run the 20 automated regression cases",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify chunking and integration",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "....................                                                     [100%]\n20 passed"
    },
    {
      "id": "step:78",
      "kind": "result",
      "title": "Inspect the finished chunk comparison",
      "path": null,
      "blockId": null,
      "phase": "08 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "review",
      "title": "Review your chunking skills",
      "path": null,
      "blockId": null,
      "phase": "09 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "src/document_chunker/chunk.py#block11",
      "to": "src/document_chunker/chunk.py#block3",
      "evidence": "SentenceSplitter receives tokens as tokenizer."
    },
    {
      "from": "src/document_chunker/chunk.py#block13",
      "to": "src/document_chunker/chunk.py#block11",
      "evidence": "chunk_page calls split_with_budget."
    },
    {
      "from": "src/document_chunker/chunk.py#block14",
      "to": "src/document_chunker/chunk.py#block9",
      "evidence": "zip combines pieces and aligned_spans."
    },
    {
      "from": "src/document_chunker/chunk.py#block15",
      "to": "src/document_chunker/chunk.py#block8",
      "evidence": "Chunk constructor uses stable_id."
    },
    {
      "from": "src/document_chunker/chunk.py#block15",
      "to": "src/document_chunker/chunk.py#block6",
      "evidence": "Chunk constructs the immutable result record."
    },
    {
      "from": "src/document_chunker/chunk.py#block16",
      "to": "src/document_chunker/chunk.py#block13",
      "evidence": "chunk_pages calls chunk_page for every record."
    },
    {
      "from": "src/document_chunker/cli.py#block4",
      "to": "src/document_chunker/chunk.py#block16",
      "evidence": "CLI calls chunk_pages."
    },
    {
      "from": "src/document_chunker/cli.py#block4",
      "to": "src/document_chunker/fixture.py#block2",
      "evidence": "Fixture mode invokes fixture()."
    },
    {
      "from": "src/document_chunker/cli.py#block4",
      "to": "src/document_chunker/cli.py#block2",
      "evidence": "Page file mode invokes load_pages."
    },
    {
      "from": "src/document_chunker/audit.py#block4",
      "to": "src/document_chunker/chunk.py#block16",
      "evidence": "Audit uses production chunk_pages for each setting."
    },
    {
      "from": "tests/test_chunker.py#block3",
      "to": "src/document_chunker/chunk.py#block5",
      "evidence": "Test checks configured overlap values."
    },
    {
      "from": "tests/test_chunker.py#block7",
      "to": "src/document_chunker/fixture.py#block1",
      "evidence": "The test asserts the exact ANCHOR in adjacent pieces."
    },
    {
      "from": "tests/test_chunker.py#block17",
      "to": "src/document_chunker/cli.py#block2",
      "evidence": "The integration test calls load_pages."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
