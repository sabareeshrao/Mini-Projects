window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m02-page-aware-pdf-ingestion-1",
  "palette": {
    "Reuse the benchmark environment": "#65c9a8",
    "Define page records and fixtures": "#efb675",
    "Extract physical pages": "#8aa9ef",
    "Clean recurring edge lines": "#d2a1e6",
    "Preserve evidence and export": "#ffab86",
    "Build and run the CLI": "#77c7b8",
    "Verify the ingestion contract": "#a3d5ef",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Reuse the benchmark environment": "Reuse the benchmark environment",
    "Define page records and fixtures": "Define page records and fixtures",
    "Extract physical pages": "Extract physical pages",
    "Clean recurring edge lines": "Clean recurring edge lines",
    "Preserve evidence and export": "Preserve evidence and export",
    "Build and run the CLI": "Build and run the CLI",
    "Verify the ingestion contract": "Verify the ingestion contract",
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
    "Configuration": "Pinned package metadata and upstream dependency",
    "Fixtures": "Synthetic PDF identity",
    "Records": "Immutable provenance and audit contracts",
    "Application": "PDF ingestion, cleanup and export",
    "Testing": "Executable integration and regression checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Reuse the benchmark environment",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Reuse the package backend and pin dependencies",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Reuse the benchmark environment",
          "kind": "config",
          "comment": "Reuse the package backend and pin dependencies"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Expose the CLI and link the actual sibling project",
          "start": 11,
          "end": 18,
          "highlight": [
            [
              11,
              18
            ]
          ],
          "domain": "Reuse the benchmark environment",
          "kind": "config",
          "comment": "Expose the CLI and link the actual sibling project"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Pin the automated test dependency",
          "start": 20,
          "end": 21,
          "highlight": [
            [
              20,
              21
            ]
          ],
          "domain": "Reuse the benchmark environment",
          "kind": "config",
          "comment": "Pin the automated test dependency"
        }
      ]
    },
    "src/page_ingest/__init__.py": {
      "primary": "Reuse the benchmark environment",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/page_ingest/__init__.py#block1",
          "name": "Publish the package version constant",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Reuse the benchmark environment",
          "kind": "type",
          "comment": "Publish the package version constant"
        }
      ]
    },
    "fixtures/corpus.json": {
      "primary": "Define page records and fixtures",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "fixtures/corpus.json#block1",
          "name": "Pin the four-page synthetic handbook",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Define page records and fixtures",
          "kind": "config",
          "comment": "Pin the four-page synthetic handbook"
        }
      ]
    },
    "src/page_ingest/records.py": {
      "primary": "Define page records and fixtures",
      "layer": "Records",
      "blocks": [
        {
          "id": "src/page_ingest/records.py#block1",
          "name": "Record an auditable removed edge",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Define page records and fixtures",
          "kind": "type",
          "comment": "Record an auditable removed edge"
        },
        {
          "id": "src/page_ingest/records.py#block2",
          "name": "Define stable physical page metadata",
          "start": 11,
          "end": 17,
          "highlight": [
            [
              11,
              17
            ]
          ],
          "domain": "Define page records and fixtures",
          "kind": "type",
          "comment": "Define stable physical page metadata"
        },
        {
          "id": "src/page_ingest/records.py#block3",
          "name": "Keep original text and cleanup evidence separately",
          "start": 18,
          "end": 21,
          "highlight": [
            [
              18,
              21
            ]
          ],
          "domain": "Define page records and fixtures",
          "kind": "type",
          "comment": "Keep original text and cleanup evidence separately"
        }
      ]
    },
    "src/page_ingest/extract.py": {
      "primary": "Extract physical pages",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/page_ingest/extract.py#block1",
          "name": "Import the PDF reader and immutable page contract",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Extract physical pages",
          "kind": "import",
          "comment": "Import the PDF reader and immutable page contract"
        },
        {
          "id": "src/page_ingest/extract.py#block2",
          "name": "Initialize the physical label fallback",
          "start": 6,
          "end": 9,
          "highlight": [
            [
              6,
              9
            ]
          ],
          "domain": "Extract physical pages",
          "kind": "method",
          "comment": "Initialize the physical label fallback"
        },
        {
          "id": "src/page_ingest/extract.py#block3",
          "name": "Use genuine PDF page-label metadata when valid",
          "start": 10,
          "end": 17,
          "highlight": [
            [
              10,
              17
            ]
          ],
          "domain": "Extract physical pages",
          "kind": "method",
          "comment": "Use genuine PDF page-label metadata when valid"
        },
        {
          "id": "src/page_ingest/extract.py#block4",
          "name": "Extract one text page at a time",
          "start": 18,
          "end": 25,
          "highlight": [
            [
              18,
              25
            ]
          ],
          "domain": "Extract physical pages",
          "kind": "method",
          "comment": "Extract one text page at a time"
        },
        {
          "id": "src/page_ingest/extract.py#block5",
          "name": "Distinguish image-only, no-text and unreadable pages",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Extract physical pages",
          "kind": "method",
          "comment": "Distinguish image-only, no-text and unreadable pages"
        },
        {
          "id": "src/page_ingest/extract.py#block6",
          "name": "Append immutable page records in physical order",
          "start": 32,
          "end": 38,
          "highlight": [
            [
              32,
              38
            ]
          ],
          "domain": "Extract physical pages",
          "kind": "method",
          "comment": "Append immutable page records in physical order"
        }
      ]
    },
    "src/page_ingest/cleanup.py": {
      "primary": "Clean recurring edge lines",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/page_ingest/cleanup.py#block1",
          "name": "Import counting and immutable replacement tools",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Clean recurring edge lines",
          "kind": "import",
          "comment": "Import counting and immutable replacement tools"
        },
        {
          "id": "src/page_ingest/cleanup.py#block2",
          "name": "Select only first and last nonblank lines",
          "start": 10,
          "end": 15,
          "highlight": [
            [
              10,
              15
            ]
          ],
          "domain": "Clean recurring edge lines",
          "kind": "method",
          "comment": "Select only first and last nonblank lines"
        },
        {
          "id": "src/page_ingest/cleanup.py#block3",
          "name": "Collect readable pages for one document",
          "start": 18,
          "end": 23,
          "highlight": [
            [
              18,
              23
            ]
          ],
          "domain": "Clean recurring edge lines",
          "kind": "method",
          "comment": "Collect readable pages for one document"
        },
        {
          "id": "src/page_ingest/cleanup.py#block4",
          "name": "Count eligible first and last line candidates",
          "start": 24,
          "end": 30,
          "highlight": [
            [
              24,
              30
            ]
          ],
          "domain": "Clean recurring edge lines",
          "kind": "method",
          "comment": "Count eligible first and last line candidates"
        },
        {
          "id": "src/page_ingest/cleanup.py#block5",
          "name": "Apply a conservative occurrence threshold",
          "start": 31,
          "end": 38,
          "highlight": [
            [
              31,
              38
            ]
          ],
          "domain": "Clean recurring edge lines",
          "kind": "method",
          "comment": "Apply a conservative occurrence threshold"
        },
        {
          "id": "src/page_ingest/cleanup.py#block6",
          "name": "Capture each actually removed boundary line",
          "start": 39,
          "end": 44,
          "highlight": [
            [
              39,
              44
            ]
          ],
          "domain": "Clean recurring edge lines",
          "kind": "method",
          "comment": "Capture each actually removed boundary line"
        },
        {
          "id": "src/page_ingest/cleanup.py#block7",
          "name": "Create cleaned text without changing raw text",
          "start": 45,
          "end": 48,
          "highlight": [
            [
              45,
              48
            ]
          ],
          "domain": "Clean recurring edge lines",
          "kind": "method",
          "comment": "Create cleaned text without changing raw text"
        }
      ]
    },
    "src/page_ingest/pipeline.py": {
      "primary": "Preserve evidence and export",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/page_ingest/pipeline.py#block1",
          "name": "Import the extraction, cleanup and serialization pipeline",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Preserve evidence and export",
          "kind": "import",
          "comment": "Import the extraction, cleanup and serialization pipeline"
        },
        {
          "id": "src/page_ingest/pipeline.py#block2",
          "name": "Process verified documents independently",
          "start": 12,
          "end": 16,
          "highlight": [
            [
              12,
              16
            ]
          ],
          "domain": "Preserve evidence and export",
          "kind": "method",
          "comment": "Process verified documents independently"
        },
        {
          "id": "src/page_ingest/pipeline.py#block3",
          "name": "Resolve gold evidence by physical page identity",
          "start": 19,
          "end": 26,
          "highlight": [
            [
              19,
              26
            ]
          ],
          "domain": "Preserve evidence and export",
          "kind": "method",
          "comment": "Resolve gold evidence by physical page identity"
        },
        {
          "id": "src/page_ingest/pipeline.py#block4",
          "name": "Fail closed if any gold anchor disappears",
          "start": 27,
          "end": 32,
          "highlight": [
            [
              27,
              32
            ]
          ],
          "domain": "Preserve evidence and export",
          "kind": "method",
          "comment": "Fail closed if any gold anchor disappears"
        },
        {
          "id": "src/page_ingest/pipeline.py#block5",
          "name": "Export page records as non-overwriting JSON Lines",
          "start": 35,
          "end": 38,
          "highlight": [
            [
              35,
              38
            ]
          ],
          "domain": "Preserve evidence and export",
          "kind": "method",
          "comment": "Export page records as non-overwriting JSON Lines"
        }
      ]
    },
    "src/page_ingest/cli.py": {
      "primary": "Build and run the CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/page_ingest/cli.py#block1",
          "name": "Import command and upstream validation dependencies",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "import",
          "comment": "Import command and upstream validation dependencies"
        },
        {
          "id": "src/page_ingest/cli.py#block2",
          "name": "Connect the CLI to the new pipeline",
          "start": 11,
          "end": 11,
          "highlight": [
            [
              11,
              11
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "import",
          "comment": "Connect the CLI to the new pipeline"
        },
        {
          "id": "src/page_ingest/cli.py#block3",
          "name": "Define local fixture and full-corpus CLI options",
          "start": 14,
          "end": 20,
          "highlight": [
            [
              14,
              20
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "method",
          "comment": "Define local fixture and full-corpus CLI options"
        },
        {
          "id": "src/page_ingest/cli.py#block4",
          "name": "Require one input mode and verify the fixture",
          "start": 21,
          "end": 26,
          "highlight": [
            [
              21,
              26
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "method",
          "comment": "Require one input mode and verify the fixture"
        },
        {
          "id": "src/page_ingest/cli.py#block5",
          "name": "Reuse the frozen corpus and protect its gold anchors",
          "start": 27,
          "end": 34,
          "highlight": [
            [
              27,
              34
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "method",
          "comment": "Reuse the frozen corpus and protect its gold anchors"
        },
        {
          "id": "src/page_ingest/cli.py#block6",
          "name": "Report controlled failures and actual extraction statuses",
          "start": 35,
          "end": 40,
          "highlight": [
            [
              35,
              40
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "method",
          "comment": "Report controlled failures and actual extraction statuses"
        },
        {
          "id": "src/page_ingest/cli.py#block7",
          "name": "Display cleanup totals and optional before-after metadata",
          "start": 41,
          "end": 47,
          "highlight": [
            [
              41,
              47
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "method",
          "comment": "Display cleanup totals and optional before-after metadata"
        },
        {
          "id": "src/page_ingest/cli.py#block8",
          "name": "Allow direct module execution",
          "start": 50,
          "end": 51,
          "highlight": [
            [
              50,
              51
            ]
          ],
          "domain": "Build and run the CLI",
          "kind": "method",
          "comment": "Allow direct module execution"
        }
      ]
    },
    "tests/test_ingestion.py": {
      "primary": "Verify the ingestion contract",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_ingestion.py#block1",
          "name": "Import the test runner and real previous loader",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "import",
          "comment": "Import the test runner and real previous loader"
        },
        {
          "id": "tests/test_ingestion.py#block2",
          "name": "Link the tests to the application modules",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "import",
          "comment": "Link the tests to the application modules"
        },
        {
          "id": "tests/test_ingestion.py#block3",
          "name": "Create fresh verified readers and page records",
          "start": 16,
          "end": 23,
          "highlight": [
            [
              16,
              23
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Create fresh verified readers and page records"
        },
        {
          "id": "tests/test_ingestion.py#block4",
          "name": "Assert physical page identity and metadata labels",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Assert physical page identity and metadata labels"
        },
        {
          "id": "tests/test_ingestion.py#block5",
          "name": "Verify exact raw extraction preservation",
          "start": 34,
          "end": 36,
          "highlight": [
            [
              34,
              36
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Verify exact raw extraction preservation"
        },
        {
          "id": "tests/test_ingestion.py#block6",
          "name": "Verify actual recurring header and footer removal",
          "start": 39,
          "end": 42,
          "highlight": [
            [
              39,
              42
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Verify actual recurring header and footer removal"
        },
        {
          "id": "tests/test_ingestion.py#block7",
          "name": "Protect meaningful repeated body text",
          "start": 45,
          "end": 47,
          "highlight": [
            [
              45,
              47
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Protect meaningful repeated body text"
        },
        {
          "id": "tests/test_ingestion.py#block8",
          "name": "Prove removed-edge audits can reconstruct raw text",
          "start": 50,
          "end": 56,
          "highlight": [
            [
              50,
              56
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Prove removed-edge audits can reconstruct raw text"
        },
        {
          "id": "tests/test_ingestion.py#block9",
          "name": "Verify no-text and image-only pages stay in place",
          "start": 59,
          "end": 62,
          "highlight": [
            [
              59,
              62
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Verify no-text and image-only pages stay in place"
        },
        {
          "id": "tests/test_ingestion.py#block10",
          "name": "Provide lightweight controlled page and reader doubles",
          "start": 65,
          "end": 70,
          "highlight": [
            [
              65,
              70
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Provide lightweight controlled page and reader doubles"
        },
        {
          "id": "tests/test_ingestion.py#block11",
          "name": "Fallback labels preserve absent extraction",
          "start": 73,
          "end": 78,
          "highlight": [
            [
              73,
              78
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Fallback labels preserve absent extraction"
        },
        {
          "id": "tests/test_ingestion.py#block12",
          "name": "Unreadable pages remain visible",
          "start": 81,
          "end": 88,
          "highlight": [
            [
              81,
              88
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Unreadable pages remain visible"
        },
        {
          "id": "tests/test_ingestion.py#block13",
          "name": "Never combine votes across documents",
          "start": 91,
          "end": 96,
          "highlight": [
            [
              91,
              96
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Never combine votes across documents"
        },
        {
          "id": "tests/test_ingestion.py#block14",
          "name": "Retain very short page content",
          "start": 99,
          "end": 102,
          "highlight": [
            [
              99,
              102
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Retain very short page content"
        },
        {
          "id": "tests/test_ingestion.py#block15",
          "name": "Retain unique numbered edge lines",
          "start": 105,
          "end": 108,
          "highlight": [
            [
              105,
              108
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Retain unique numbered edge lines"
        },
        {
          "id": "tests/test_ingestion.py#block16",
          "name": "Enforce the required recurrence share",
          "start": 111,
          "end": 115,
          "highlight": [
            [
              111,
              115
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Enforce the required recurrence share"
        },
        {
          "id": "tests/test_ingestion.py#block17",
          "name": "Create minimal temporary reference labels",
          "start": 118,
          "end": 120,
          "highlight": [
            [
              118,
              120
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Create minimal temporary reference labels"
        },
        {
          "id": "tests/test_ingestion.py#block18",
          "name": "Verify body evidence survives cleanup",
          "start": 123,
          "end": 126,
          "highlight": [
            [
              123,
              126
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Verify body evidence survives cleanup"
        },
        {
          "id": "tests/test_ingestion.py#block19",
          "name": "Refuse cleanup that drops required evidence",
          "start": 129,
          "end": 133,
          "highlight": [
            [
              129,
              133
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Refuse cleanup that drops required evidence"
        },
        {
          "id": "tests/test_ingestion.py#block20",
          "name": "Reject an anchor missing from original text",
          "start": 136,
          "end": 140,
          "highlight": [
            [
              136,
              140
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Reject an anchor missing from original text"
        },
        {
          "id": "tests/test_ingestion.py#block21",
          "name": "Reject a missing original page identity",
          "start": 143,
          "end": 147,
          "highlight": [
            [
              143,
              147
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Reject a missing original page identity"
        },
        {
          "id": "tests/test_ingestion.py#block22",
          "name": "Verify JSONL retains provenance and before-after fields",
          "start": 150,
          "end": 157,
          "highlight": [
            [
              150,
              157
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Verify JSONL retains provenance and before-after fields"
        },
        {
          "id": "tests/test_ingestion.py#block23",
          "name": "Prevent accidental overwrite of earlier ingestion output",
          "start": 158,
          "end": 159,
          "highlight": [
            [
              158,
              159
            ]
          ],
          "domain": "Verify the ingestion contract",
          "kind": "method",
          "comment": "Prevent accidental overwrite of earlier ingestion output"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Reuse the benchmark environment",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "src/page_ingest/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define page records and fixtures",
      "ids": [
        "fixtures/corpus.json#block1",
        "src/page_ingest/records.py#block1",
        "src/page_ingest/records.py#block2",
        "src/page_ingest/records.py#block3"
      ]
    },
    {
      "name": "03 · Extract physical pages",
      "ids": [
        "src/page_ingest/extract.py#block1",
        "src/page_ingest/extract.py#block2",
        "src/page_ingest/extract.py#block3",
        "src/page_ingest/extract.py#block4",
        "src/page_ingest/extract.py#block5",
        "src/page_ingest/extract.py#block6"
      ]
    },
    {
      "name": "04 · Clean recurring edge lines",
      "ids": [
        "src/page_ingest/cleanup.py#block1",
        "src/page_ingest/cleanup.py#block2",
        "src/page_ingest/cleanup.py#block3",
        "src/page_ingest/cleanup.py#block4",
        "src/page_ingest/cleanup.py#block5",
        "src/page_ingest/cleanup.py#block6",
        "src/page_ingest/cleanup.py#block7"
      ]
    },
    {
      "name": "05 · Preserve evidence and export",
      "ids": [
        "src/page_ingest/pipeline.py#block1",
        "src/page_ingest/pipeline.py#block2",
        "src/page_ingest/pipeline.py#block3",
        "src/page_ingest/pipeline.py#block4",
        "src/page_ingest/pipeline.py#block5"
      ]
    },
    {
      "name": "06 · Build and run the CLI",
      "ids": [
        "src/page_ingest/cli.py#block1",
        "src/page_ingest/cli.py#block2",
        "src/page_ingest/cli.py#block3",
        "src/page_ingest/cli.py#block4",
        "src/page_ingest/cli.py#block5",
        "src/page_ingest/cli.py#block6",
        "src/page_ingest/cli.py#block7",
        "src/page_ingest/cli.py#block8"
      ]
    },
    {
      "name": "07 · Verify the ingestion contract",
      "ids": [
        "tests/test_ingestion.py#block1",
        "tests/test_ingestion.py#block2",
        "tests/test_ingestion.py#block3",
        "tests/test_ingestion.py#block4",
        "tests/test_ingestion.py#block5",
        "tests/test_ingestion.py#block6",
        "tests/test_ingestion.py#block7",
        "tests/test_ingestion.py#block8",
        "tests/test_ingestion.py#block9",
        "tests/test_ingestion.py#block10",
        "tests/test_ingestion.py#block11",
        "tests/test_ingestion.py#block12",
        "tests/test_ingestion.py#block13",
        "tests/test_ingestion.py#block14",
        "tests/test_ingestion.py#block15",
        "tests/test_ingestion.py#block16",
        "tests/test_ingestion.py#block17",
        "tests/test_ingestion.py#block18",
        "tests/test_ingestion.py#block19",
        "tests/test_ingestion.py#block20",
        "tests/test_ingestion.py#block21",
        "tests/test_ingestion.py#block22",
        "tests/test_ingestion.py#block23"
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
        "Reuse the benchmark environment",
        "Define page records and fixtures",
        "Extract physical pages",
        "Clean recurring edge lines",
        "Preserve evidence and export",
        "Build and run the CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify the ingestion contract"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the repository root",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the separate ingestion project",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m02-page-aware-pdf-ingestion/project",
      "output": "Expected: new project folder created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the ingestion project",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": null,
      "command": "cd ai-d02-m02-page-aware-pdf-ingestion/project",
      "output": "Expected: working directory is the ingestion project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.16 or another compatible 3.12 release."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create src/page_ingest folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": null,
      "command": "mkdir -p src/page_ingest",
      "output": "Expected: folder created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create fixtures folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: folder created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create tests folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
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
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Reuse the package backend and pin dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"page-aware-ingestion\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\", \"corpus-benchmark==0.1.0\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Expose the CLI and link the actual sibling project",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"page-aware-ingestion\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\", \"corpus-benchmark==0.1.0\"]\n\n[project.scripts]\npdf-ingest = \"page_ingest.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Pin the automated test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"page-aware-ingestion\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\", \"corpus-benchmark==0.1.0\"]\n\n[project.scripts]\npdf-ingest = \"page_ingest.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/page_ingest/__init__.py",
      "kind": "file",
      "title": "Create src/page_ingest/__init__.py",
      "path": "src/page_ingest/__init__.py",
      "blockId": null,
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": "",
      "command": "touch src/page_ingest/__init__.py",
      "output": "Expected: empty src/page_ingest/__init__.py created."
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Publish the package version constant",
      "path": "src/page_ingest/__init__.py",
      "blockId": "src/page_ingest/__init__.py#block1",
      "phase": "01 · Reuse the benchmark environment",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/corpus.json",
      "kind": "file",
      "title": "Create fixtures/corpus.json",
      "path": "fixtures/corpus.json",
      "blockId": null,
      "phase": "02 · Define page records and fixtures",
      "snapshot": "",
      "command": "touch fixtures/corpus.json",
      "output": "Expected: empty fixtures/corpus.json created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Pin the four-page synthetic handbook",
      "path": "fixtures/corpus.json",
      "blockId": "fixtures/corpus.json#block1",
      "phase": "02 · Define page records and fixtures",
      "snapshot": "[\n  {\n    \"file\": \"handbook.pdf\",\n    \"pages\": 4,\n    \"sha256\": \"28945d6aa945fe4cf8b968de903fc6f9c123db26255b46a564747b339e7beb79\",\n    \"url\": null\n  }\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:17",
      "kind": "setup",
      "title": "Obtain the supplied handbook fixture",
      "path": null,
      "blockId": null,
      "phase": "02 · Define page records and fixtures",
      "snapshot": null,
      "command": "curl -fL https://raw.githubusercontent.com/sabareeshrao/Mini-Projects/main/ai-d02-m02-page-aware-pdf-ingestion/project/fixtures/handbook.pdf -o fixtures/handbook.pdf",
      "output": "Expected: supplied handbook.pdf saved."
    },
    {
      "id": "step:18",
      "kind": "setup",
      "title": "Inspect the fixture manifest",
      "path": null,
      "blockId": null,
      "phase": "02 · Define page records and fixtures",
      "snapshot": null,
      "command": "cat fixtures/corpus.json",
      "output": "Expected: the handbook.pdf record, four pages and its pinned digest."
    },
    {
      "id": "file:src/page_ingest/records.py",
      "kind": "file",
      "title": "Create src/page_ingest/records.py",
      "path": "src/page_ingest/records.py",
      "blockId": null,
      "phase": "02 · Define page records and fixtures",
      "snapshot": "",
      "command": "touch src/page_ingest/records.py",
      "output": "Expected: empty src/page_ingest/records.py created."
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Record an auditable removed edge",
      "path": "src/page_ingest/records.py",
      "blockId": "src/page_ingest/records.py#block1",
      "phase": "02 · Define page records and fixtures",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass RemovedEdge:\n    edge: str\n    line: int\n    text: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define stable physical page metadata",
      "path": "src/page_ingest/records.py",
      "blockId": "src/page_ingest/records.py#block2",
      "phase": "02 · Define page records and fixtures",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass RemovedEdge:\n    edge: str\n    line: int\n    text: str\n\n\n@dataclass(frozen=True)\nclass PageRecord:\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    status: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Keep original text and cleanup evidence separately",
      "path": "src/page_ingest/records.py",
      "blockId": "src/page_ingest/records.py#block3",
      "phase": "02 · Define page records and fixtures",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass RemovedEdge:\n    edge: str\n    line: int\n    text: str\n\n\n@dataclass(frozen=True)\nclass PageRecord:\n    file: str\n    page: int\n    page_label: str\n    label_source: str\n    status: str\n    raw_text: str | None\n    cleaned_text: str | None\n    removed_edges: tuple[RemovedEdge, ...] = ()\n    error: str | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/page_ingest/extract.py",
      "kind": "file",
      "title": "Create src/page_ingest/extract.py",
      "path": "src/page_ingest/extract.py",
      "blockId": null,
      "phase": "03 · Extract physical pages",
      "snapshot": "",
      "command": "touch src/page_ingest/extract.py",
      "output": "Expected: empty src/page_ingest/extract.py created."
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Import the PDF reader and immutable page contract",
      "path": "src/page_ingest/extract.py",
      "blockId": "src/page_ingest/extract.py#block1",
      "phase": "03 · Extract physical pages",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Initialize the physical label fallback",
      "path": "src/page_ingest/extract.py",
      "blockId": "src/page_ingest/extract.py#block2",
      "phase": "03 · Extract physical pages",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Use genuine PDF page-label metadata when valid",
      "path": "src/page_ingest/extract.py",
      "blockId": "src/page_ingest/extract.py#block3",
      "phase": "03 · Extract physical pages",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Extract one text page at a time",
      "path": "src/page_ingest/extract.py",
      "blockId": "src/page_ingest/extract.py#block4",
      "phase": "03 · Extract physical pages",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n    records = []\n    for index, page in enumerate(reader.pages):\n        raw = None\n        error = None\n        try:\n            raw = page.extract_text()\n            if raw and raw.strip():\n                status = \"text\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Distinguish image-only, no-text and unreadable pages",
      "path": "src/page_ingest/extract.py",
      "blockId": "src/page_ingest/extract.py#block5",
      "phase": "03 · Extract physical pages",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n    records = []\n    for index, page in enumerate(reader.pages):\n        raw = None\n        error = None\n        try:\n            raw = page.extract_text()\n            if raw and raw.strip():\n                status = \"text\"\n            elif len(page.images):\n                status = \"image_only\"\n            else:\n                status = \"no_text\"\n        except Exception as exc:\n            status, error = \"unreadable\", type(exc).__name__\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Append immutable page records in physical order",
      "path": "src/page_ingest/extract.py",
      "blockId": "src/page_ingest/extract.py#block6",
      "phase": "03 · Extract physical pages",
      "snapshot": "from pypdf import PdfReader\n\nfrom .records import PageRecord\n\n\ndef extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:\n    count = len(reader.pages)\n    labels = [str(index) for index in range(1, count + 1)]\n    label_source = \"physical_index\"\n    try:\n        if \"/PageLabels\" in reader.trailer[\"/Root\"]:\n            supplied = reader.page_labels\n            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):\n                labels, label_source = supplied, \"pdf_metadata\"\n    except Exception:\n        # Broken label metadata cannot change one-based physical identities.\n        pass\n    records = []\n    for index, page in enumerate(reader.pages):\n        raw = None\n        error = None\n        try:\n            raw = page.extract_text()\n            if raw and raw.strip():\n                status = \"text\"\n            elif len(page.images):\n                status = \"image_only\"\n            else:\n                status = \"no_text\"\n        except Exception as exc:\n            status, error = \"unreadable\", type(exc).__name__\n        record = PageRecord(\n            file=filename, page=index + 1, page_label=labels[index],\n            label_source=label_source, status=status, raw_text=raw,\n            cleaned_text=raw, error=error,\n        )\n        records.append(record)\n    return records\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/page_ingest/cleanup.py",
      "kind": "file",
      "title": "Create src/page_ingest/cleanup.py",
      "path": "src/page_ingest/cleanup.py",
      "blockId": null,
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "",
      "command": "touch src/page_ingest/cleanup.py",
      "output": "Expected: empty src/page_ingest/cleanup.py created."
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Import counting and immutable replacement tools",
      "path": "src/page_ingest/cleanup.py",
      "blockId": "src/page_ingest/cleanup.py#block1",
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Select only first and last nonblank lines",
      "path": "src/page_ingest/cleanup.py",
      "blockId": "src/page_ingest/cleanup.py#block2",
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Collect readable pages for one document",
      "path": "src/page_ingest/cleanup.py",
      "blockId": "src/page_ingest/cleanup.py#block3",
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Count eligible first and last line candidates",
      "path": "src/page_ingest/cleanup.py",
      "blockId": "src/page_ingest/cleanup.py#block4",
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Apply a conservative occurrence threshold",
      "path": "src/page_ingest/cleanup.py",
      "blockId": "src/page_ingest/cleanup.py#block5",
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n    threshold = max(2, ceil(len(eligible) * 0.6))\n    repeated_headers = {text for text, count in headers.items() if count >= threshold}\n    repeated_footers = {text for text, count in footers.items() if count >= threshold}\n    output = []\n    for index, record in enumerate(records):\n        if index not in eligible:\n            output.append(record)\n            continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Capture each actually removed boundary line",
      "path": "src/page_ingest/cleanup.py",
      "blockId": "src/page_ingest/cleanup.py#block6",
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n    threshold = max(2, ceil(len(eligible) * 0.6))\n    repeated_headers = {text for text, count in headers.items() if count >= threshold}\n    repeated_footers = {text for text, count in footers.items() if count >= threshold}\n    output = []\n    for index, record in enumerate(records):\n        if index not in eligible:\n            output.append(record)\n            continue\n        lines, first, last = eligible[index]\n        removed = []\n        if normalize(lines[first]) in repeated_headers:\n            removed.append(RemovedEdge(\"header\", first + 1, lines[first]))\n        if normalize(lines[last]) in repeated_footers:\n            removed.append(RemovedEdge(\"footer\", last + 1, lines[last]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Create cleaned text without changing raw text",
      "path": "src/page_ingest/cleanup.py",
      "blockId": "src/page_ingest/cleanup.py#block7",
      "phase": "04 · Clean recurring edge lines",
      "snapshot": "from collections import Counter\nfrom dataclasses import replace\nfrom math import ceil\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .records import PageRecord, RemovedEdge\n\n\ndef edge_candidates(raw: str) -> tuple[list[str], int, int] | None:\n    lines = raw.splitlines(keepends=True)\n    nonblank = [index for index, line in enumerate(lines) if line.strip()]\n    if len(nonblank) < 4:\n        return None\n    return lines, nonblank[0], nonblank[-1]\n\n\ndef clean_document(records: list[PageRecord]) -> list[PageRecord]:\n    eligible = {}\n    headers, footers = Counter(), Counter()\n    for index, record in enumerate(records):\n        if record.status != \"text\" or record.raw_text is None:\n            continue\n        candidate = edge_candidates(record.raw_text)\n        if candidate is None:\n            continue\n        lines, first, last = candidate\n        eligible[index] = candidate\n        headers[normalize(lines[first])] += 1\n        footers[normalize(lines[last])] += 1\n    threshold = max(2, ceil(len(eligible) * 0.6))\n    repeated_headers = {text for text, count in headers.items() if count >= threshold}\n    repeated_footers = {text for text, count in footers.items() if count >= threshold}\n    output = []\n    for index, record in enumerate(records):\n        if index not in eligible:\n            output.append(record)\n            continue\n        lines, first, last = eligible[index]\n        removed = []\n        if normalize(lines[first]) in repeated_headers:\n            removed.append(RemovedEdge(\"header\", first + 1, lines[first]))\n        if normalize(lines[last]) in repeated_footers:\n            removed.append(RemovedEdge(\"footer\", last + 1, lines[last]))\n        removed_indices = {edge.line - 1 for edge in removed}\n        clean = \"\".join(line for number, line in enumerate(lines) if number not in removed_indices)\n        output.append(replace(record, cleaned_text=clean, removed_edges=tuple(removed)))\n    return output\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/page_ingest/pipeline.py",
      "kind": "file",
      "title": "Create src/page_ingest/pipeline.py",
      "path": "src/page_ingest/pipeline.py",
      "blockId": null,
      "phase": "05 · Preserve evidence and export",
      "snapshot": "",
      "command": "touch src/page_ingest/pipeline.py",
      "output": "Expected: empty src/page_ingest/pipeline.py created."
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Import the extraction, cleanup and serialization pipeline",
      "path": "src/page_ingest/pipeline.py",
      "blockId": "src/page_ingest/pipeline.py#block1",
      "phase": "05 · Preserve evidence and export",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Process verified documents independently",
      "path": "src/page_ingest/pipeline.py",
      "blockId": "src/page_ingest/pipeline.py#block2",
      "phase": "05 · Preserve evidence and export",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Resolve gold evidence by physical page identity",
      "path": "src/page_ingest/pipeline.py",
      "blockId": "src/page_ingest/pipeline.py#block3",
      "phase": "05 · Preserve evidence and export",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n\n\ndef verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:\n    index = {(record.file, record.page): record for record in records}\n    verified = 0\n    for line in qa_path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        for evidence in row[\"gold\"]:\n            record = index.get((evidence[\"file\"], evidence[\"page\"]))\n            anchor = normalize(evidence[\"anchor\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Fail closed if any gold anchor disappears",
      "path": "src/page_ingest/pipeline.py",
      "blockId": "src/page_ingest/pipeline.py#block4",
      "phase": "05 · Preserve evidence and export",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n\n\ndef verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:\n    index = {(record.file, record.page): record for record in records}\n    verified = 0\n    for line in qa_path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        for evidence in row[\"gold\"]:\n            record = index.get((evidence[\"file\"], evidence[\"page\"]))\n            anchor = normalize(evidence[\"anchor\"])\n            if record is None or anchor not in normalize(record.raw_text or \"\"):\n                raise ValueError(f\"Original evidence missing: {row['id']}\")\n            if anchor not in normalize(record.cleaned_text or \"\"):\n                raise ValueError(f\"Cleanup removed gold evidence: {row['id']}\")\n            verified += 1\n    return verified\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Export page records as non-overwriting JSON Lines",
      "path": "src/page_ingest/pipeline.py",
      "blockId": "src/page_ingest/pipeline.py#block5",
      "phase": "05 · Preserve evidence and export",
      "snapshot": "import json\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import normalize\n\nfrom .cleanup import clean_document\nfrom .extract import extract_pages\nfrom .records import PageRecord\n\n\ndef ingest_corpus(readers: dict) -> list[PageRecord]:\n    records = []\n    for filename, reader in readers.items():\n        records.extend(clean_document(extract_pages(filename, reader)))\n    return records\n\n\ndef verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:\n    index = {(record.file, record.page): record for record in records}\n    verified = 0\n    for line in qa_path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line)\n        for evidence in row[\"gold\"]:\n            record = index.get((evidence[\"file\"], evidence[\"page\"]))\n            anchor = normalize(evidence[\"anchor\"])\n            if record is None or anchor not in normalize(record.raw_text or \"\"):\n                raise ValueError(f\"Original evidence missing: {row['id']}\")\n            if anchor not in normalize(record.cleaned_text or \"\"):\n                raise ValueError(f\"Cleanup removed gold evidence: {row['id']}\")\n            verified += 1\n    return verified\n\n\ndef write_records(records: list[PageRecord], output: Path) -> None:\n    with output.open(\"x\", encoding=\"utf-8\") as handle:\n        for record in records:\n            handle.write(json.dumps(asdict(record), ensure_ascii=False) + \"\\n\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/page_ingest/cli.py",
      "kind": "file",
      "title": "Create src/page_ingest/cli.py",
      "path": "src/page_ingest/cli.py",
      "blockId": null,
      "phase": "06 · Build and run the CLI",
      "snapshot": "",
      "command": "touch src/page_ingest/cli.py",
      "output": "Expected: empty src/page_ingest/cli.py created."
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Import command and upstream validation dependencies",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block1",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Connect the CLI to the new pipeline",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block2",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Define local fixture and full-corpus CLI options",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block3",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Require one input mode and verify the fixture",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block4",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Reuse the frozen corpus and protect its gold anchors",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block5",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Report controlled failures and actual extraction statuses",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block6",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    statuses = Counter(record.status for record in records)\n    print(f\"Pages: {len(records)} across {len(readers)} PDFs\")\n    print(f\"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Display cleanup totals and optional before-after metadata",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block7",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    statuses = Counter(record.status for record in records)\n    print(f\"Pages: {len(records)} across {len(readers)} PDFs\")\n    print(f\"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}\")\n    print(f\"Removed edge lines: {sum(len(record.removed_edges) for record in records)}\")\n    if qa_path:\n        print(f\"Gold anchors preserved in raw and cleaned pages: {gold_count}\")\n    if args.preview:\n        print(json.dumps(asdict(records[0]), ensure_ascii=False, indent=2))\n    print(f\"Output: {args.output}\")\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Allow direct module execution",
      "path": "src/page_ingest/cli.py",
      "blockId": "src/page_ingest/cli.py#block8",
      "phase": "06 · Build and run the CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom collections import Counter\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom pypdf.errors import PdfReadError\n\nfrom .pipeline import ingest_corpus, verify_gold_preserved, write_records\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")\n    parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")\n    parser.add_argument(\"--corpus-project\", type=Path)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    parser.add_argument(\"--preview\", action=\"store_true\")\n    args = parser.parse_args()\n    if (args.fixture is None) == (args.corpus_project is None):\n        parser.error(\"Select exactly one of --fixture or --corpus-project.\")\n    try:\n        if args.fixture is not None:\n            readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)\n            qa_path = None\n        else:\n            root = args.corpus_project\n            readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)\n            qa_path = root / \"evals/qa.jsonl\"\n            validate_dataset(qa_path, readers, False)\n        records = ingest_corpus(readers)\n        gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0\n        write_records(records, args.output)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    statuses = Counter(record.status for record in records)\n    print(f\"Pages: {len(records)} across {len(readers)} PDFs\")\n    print(f\"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}\")\n    print(f\"Removed edge lines: {sum(len(record.removed_edges) for record in records)}\")\n    if qa_path:\n        print(f\"Gold anchors preserved in raw and cleaned pages: {gold_count}\")\n    if args.preview:\n        print(json.dumps(asdict(records[0]), ensure_ascii=False, indent=2))\n    print(f\"Output: {args.output}\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "setup",
      "title": "Inspect page ingestion modules",
      "path": null,
      "blockId": null,
      "phase": "06 · Build and run the CLI",
      "snapshot": null,
      "command": "find src -type f",
      "output": "Expected: __init__.py, records.py, extract.py, cleanup.py, pipeline.py and cli.py."
    },
    {
      "id": "step:54",
      "kind": "setup",
      "title": "Generate the locked dependency graph",
      "path": null,
      "blockId": null,
      "phase": "06 · Build and run the CLI",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: generated uv.lock with the local benchmark dependency."
    },
    {
      "id": "step:55",
      "kind": "setup",
      "title": "Install both package contracts",
      "path": null,
      "blockId": null,
      "phase": "06 · Build and run the CLI",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: page-aware-ingestion, corpus-benchmark, pypdf and pytest installed."
    },
    {
      "id": "step:56",
      "kind": "setup",
      "title": "Ingest the synthetic handbook and preview a record",
      "path": null,
      "blockId": null,
      "phase": "06 · Build and run the CLI",
      "snapshot": null,
      "command": "uv run --locked pdf-ingest --fixture fixtures --output fixture-records.jsonl --preview",
      "output": "Pages: 4 across 1 PDFs\nExtraction: text=2, no_text=1, image_only=1, unreadable=0\nRemoved edge lines: 4\n{\n  \"file\": \"handbook.pdf\",\n  \"page\": 1,\n  \"page_label\": \"i\",\n  \"label_source\": \"pdf_metadata\",\n  \"status\": \"text\",\n  \"raw_text\": \"DEMO HANDBOOK\\nRecord E1 has twelve pages.\\nAlways retain this body sentence.\\nThe first section is about records.\\nTRAINING SAMPLE FOOTER\\n\",\n  \"cleaned_text\": \"Record E1 has twelve pages.\\nAlways retain this body sentence.\\nThe first section is about records.\\n\",\n  \"removed_edges\": [\n    {\n      \"edge\": \"header\",\n      \"line\": 1,\n      \"text\": \"DEMO HANDBOOK\\n\"\n    },\n    {\n      \"edge\": \"footer\",\n      \"line\": 5,\n      \"text\": \"TRAINING SAMPLE FOOTER\\n\"\n    }\n  ],\n  \"error\": null\n}\nOutput: fixture-records.jsonl"
    },
    {
      "id": "step:57",
      "kind": "setup",
      "title": "Ingest the previously verified 366-page corpus",
      "path": null,
      "blockId": null,
      "phase": "06 · Build and run the CLI",
      "snapshot": null,
      "command": "uv run --locked pdf-ingest --corpus-project ../../ai-d02-m01-document-corpus/project --output records.jsonl",
      "output": "Pages: 366 across 3 PDFs\nExtraction: text=366, no_text=0, image_only=0, unreadable=0\nRemoved edge lines: 362\nGold anchors preserved in raw and cleaned pages: 30\nOutput: records.jsonl"
    },
    {
      "id": "step:58",
      "kind": "setup",
      "title": "Inspect the first exported JSONL record",
      "path": null,
      "blockId": null,
      "phase": "06 · Build and run the CLI",
      "snapshot": null,
      "command": "head -n 1 fixture-records.jsonl",
      "output": "Expected: one complete JSON object with file, page, page_label, raw_text, cleaned_text, status and removed_edges."
    },
    {
      "id": "file:tests/test_ingestion.py",
      "kind": "file",
      "title": "Create tests/test_ingestion.py",
      "path": "tests/test_ingestion.py",
      "blockId": null,
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "",
      "command": "touch tests/test_ingestion.py",
      "output": "Expected: empty tests/test_ingestion.py created."
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Import the test runner and real previous loader",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block1",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Link the tests to the application modules",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block2",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Create fresh verified readers and page records",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block3",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Assert physical page identity and metadata labels",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block4",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Verify exact raw extraction preservation",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block5",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Verify actual recurring header and footer removal",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block6",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Protect meaningful repeated body text",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block7",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Prove removed-edge audits can reconstruct raw text",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block8",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Verify no-text and image-only pages stay in place",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block9",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Provide lightweight controlled page and reader doubles",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block10",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Fallback labels preserve absent extraction",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block11",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Unreadable pages remain visible",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block12",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Never combine votes across documents",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block13",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Retain very short page content",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block14",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Retain unique numbered edge lines",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block15",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Enforce the required recurrence share",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block16",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Create minimal temporary reference labels",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block17",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Verify body evidence survives cleanup",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block18",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Refuse cleanup that drops required evidence",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block19",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Reject an anchor missing from original text",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block20",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Reject a missing original page identity",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block21",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_missing_page_fails_gold_check(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records[1:], path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Verify JSONL retains provenance and before-after fields",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block22",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_missing_page_fails_gold_check(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records[1:], path)\n\n\ndef test_write_records_preserves_metadata_and_refuses_overwrite(tmp_path, records):\n    path = tmp_path / \"records.jsonl\"\n    write_records(records, path)\n    data = [json.loads(line) for line in path.read_text().splitlines()]\n    assert len(data) == 4\n    assert data[0][\"raw_text\"] == records[0].raw_text\n    assert data[0][\"page_label\"] == \"i\" and data[0][\"page\"] == 1\n    assert data[0][\"removed_edges\"][0][\"edge\"] == \"header\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Prevent accidental overwrite of earlier ingestion output",
      "path": "tests/test_ingestion.py",
      "blockId": "tests/test_ingestion.py#block23",
      "phase": "07 · Verify the ingestion contract",
      "snapshot": "import json\nfrom pathlib import Path\nfrom types import SimpleNamespace\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus\n\nfrom page_ingest.cleanup import clean_document\nfrom page_ingest.extract import extract_pages\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef records(readers):\n    return ingest_corpus(readers)\n\n\ndef test_physical_identity_and_labels(records):\n    assert [(r.file, r.page, r.page_label) for r in records] == [\n        (\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),\n        (\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),\n    ]\n    assert all(r.label_source == \"pdf_metadata\" for r in records)\n\n\ndef test_raw_extraction_preserved(readers, records):\n    for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):\n        assert record.raw_text == page.extract_text()\n\n\ndef test_recurring_header_and_footer_removed(records):\n    assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]\n    assert \"DEMO HANDBOOK\" not in records[0].cleaned_text\n    assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text\n\n\ndef test_repeated_body_preserved(records):\n    assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])\n    assert \"DEMO HANDBOOK\" in records[1].cleaned_text\n\n\ndef test_removed_edge_audit_can_reconstruct_raw(records):\n    for record in records[:2]:\n        clean = iter(record.cleaned_text.splitlines(keepends=True))\n        removed = {edge.line: edge.text for edge in record.removed_edges}\n        original = [removed[i] if i in removed else next(clean)\n                    for i in range(1, len(record.raw_text.splitlines()) + 1)]\n        assert \"\".join(original) == record.raw_text\n\n\ndef test_blank_and_image_only_flags(records):\n    assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]\n    assert all(not r.removed_edges for r in records[2:])\n    assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])\n\n\ndef fake_page(raw):\n    return SimpleNamespace(extract_text=lambda: raw, images=[])\n\n\ndef fake_reader(pages):\n    return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})\n\n\ndef test_fallback_labels_and_absent_text():\n    records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))\n    assert records[0].page_label == \"1\"\n    assert records[0].label_source == \"physical_index\"\n    assert records[0].status == \"no_text\"\n    assert records[0].raw_text is None\n\n\ndef test_unreadable_page_is_not_silently_dropped():\n    def broken():\n        raise ValueError(\"broken stream\")\n    page = SimpleNamespace(extract_text=broken, images=[])\n    record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]\n    assert record.status == \"unreadable\"\n    assert record.raw_text is None and record.cleaned_text is None\n    assert record.error == \"ValueError\"\n\n\ndef test_no_cross_document_header_votes():\n    text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"\n    readers = {\"one.pdf\": fake_reader([fake_page(text)]),\n               \"two.pdf\": fake_reader([fake_page(text)])}\n    records = ingest_corpus(readers)\n    assert all(r.cleaned_text == text and not r.removed_edges for r in records)\n\n\ndef test_short_pages_are_not_cleaned():\n    text = \"Heading\\nOne body line\\n\"\n    records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))\n    assert clean_document(records) == records\n\n\ndef test_nonrecurring_boundaries_stay():\n    pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]\n    records = extract_pages(\"numbered.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef test_requires_sixty_percent_of_eligible_pages():\n    pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")\n             for i in range(4)]\n    records = extract_pages(\"threshold.pdf\", fake_reader(pages))\n    assert clean_document(records) == records\n\n\ndef write_gold(path, anchor):\n    label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}\n    path.write_text(json.dumps(label) + \"\\n\")\n\n\ndef test_gold_body_survives_cleanup(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    assert verify_gold_preserved(records, path) == 1\n\n\ndef test_removed_gold_anchor_fails_closed(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"DEMO HANDBOOK\")\n    with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_original_gold_anchor_must_exist(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"nonexistent evidence\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records, path)\n\n\ndef test_missing_page_fails_gold_check(tmp_path, records):\n    path = tmp_path / \"qa.jsonl\"\n    write_gold(path, \"Record E1 has twelve pages.\")\n    with pytest.raises(ValueError, match=\"Original evidence missing\"):\n        verify_gold_preserved(records[1:], path)\n\n\ndef test_write_records_preserves_metadata_and_refuses_overwrite(tmp_path, records):\n    path = tmp_path / \"records.jsonl\"\n    write_records(records, path)\n    data = [json.loads(line) for line in path.read_text().splitlines()]\n    assert len(data) == 4\n    assert data[0][\"raw_text\"] == records[0].raw_text\n    assert data[0][\"page_label\"] == \"i\" and data[0][\"page\"] == 1\n    assert data[0][\"removed_edges\"][0][\"edge\"] == \"header\"\n    with pytest.raises(FileExistsError):\n        write_records(records, path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Run the complete ingestion regression suite",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the ingestion contract",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Expected: 17 passed."
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Inspect all output files",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the ingestion contract",
      "snapshot": null,
      "command": "ls -lh fixture-records.jsonl records.jsonl",
      "output": "Expected: both local JSONL outputs are present."
    },
    {
      "id": "step:85",
      "kind": "result",
      "title": "Your finished page-aware ingestion pipeline",
      "path": null,
      "blockId": null,
      "phase": "08 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "review",
      "title": "Learning and confidence checklist",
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
      "from": "src/page_ingest/extract.py#block6",
      "to": "src/page_ingest/records.py#block2",
      "evidence": "extract_pages constructs PageRecord."
    },
    {
      "from": "src/page_ingest/extract.py#block6",
      "to": "src/page_ingest/records.py#block3",
      "evidence": "The constructed PageRecord stores original and initial cleaned text."
    },
    {
      "from": "src/page_ingest/cleanup.py#block4",
      "to": "src/page_ingest/cleanup.py#block2",
      "evidence": "clean_document invokes edge_candidates."
    },
    {
      "from": "src/page_ingest/cleanup.py#block6",
      "to": "src/page_ingest/records.py#block1",
      "evidence": "Cleanup constructs RemovedEdge instances."
    },
    {
      "from": "src/page_ingest/cleanup.py#block7",
      "to": "src/page_ingest/records.py#block3",
      "evidence": "dataclasses.replace updates cleaned_text and removed_edges."
    },
    {
      "from": "src/page_ingest/pipeline.py#block2",
      "to": "src/page_ingest/extract.py#block4",
      "evidence": "ingest_corpus calls extract_pages."
    },
    {
      "from": "src/page_ingest/pipeline.py#block2",
      "to": "src/page_ingest/cleanup.py#block3",
      "evidence": "ingest_corpus calls clean_document for each source."
    },
    {
      "from": "src/page_ingest/pipeline.py#block3",
      "to": "src/page_ingest/records.py#block2",
      "evidence": "Gold lookup uses PageRecord.file and PageRecord.page."
    },
    {
      "from": "src/page_ingest/pipeline.py#block4",
      "to": "src/page_ingest/records.py#block3",
      "evidence": "Gold preservation checks raw_text and cleaned_text."
    },
    {
      "from": "src/page_ingest/pipeline.py#block5",
      "to": "src/page_ingest/records.py#block2",
      "evidence": "asdict serializes the PageRecord."
    },
    {
      "from": "src/page_ingest/cli.py#block5",
      "to": "src/page_ingest/pipeline.py#block2",
      "evidence": "CLI calls ingest_corpus."
    },
    {
      "from": "src/page_ingest/cli.py#block5",
      "to": "src/page_ingest/pipeline.py#block3",
      "evidence": "CLI calls verify_gold_preserved."
    },
    {
      "from": "src/page_ingest/cli.py#block5",
      "to": "src/page_ingest/pipeline.py#block5",
      "evidence": "CLI calls write_records."
    },
    {
      "from": "pyproject.toml#block2",
      "to": "src/page_ingest/cli.py#block3",
      "evidence": "The console command resolves page_ingest.cli:main."
    },
    {
      "from": "src/page_ingest/cli.py#block4",
      "to": "fixtures/corpus.json#block1",
      "evidence": "Fixture mode loads the source manifest."
    },
    {
      "from": "tests/test_ingestion.py#block3",
      "to": "src/page_ingest/pipeline.py#block2",
      "evidence": "The records fixture uses the production pipeline."
    },
    {
      "from": "tests/test_ingestion.py#block19",
      "to": "src/page_ingest/pipeline.py#block3",
      "evidence": "The test invokes verify_gold_preserved."
    },
    {
      "from": "tests/test_ingestion.py#block22",
      "to": "src/page_ingest/pipeline.py#block5",
      "evidence": "The test invokes write_records."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
