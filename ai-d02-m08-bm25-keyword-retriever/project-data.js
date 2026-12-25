window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m08-bm25-keyword-retriever-1",
  "palette": {
    "Set up the keyword package": "#65c9a8",
    "Build the lexical retriever": "#efb675",
    "Compare exact codes and paraphrases": "#8aa9ef",
    "Compare the frozen corpus": "#d2a1e6",
    "Expose the keyword command": "#a3d5ef",
    "Test lexical behavior": "#fa8d7d",
    "Run real retrieval": "#77c7b8",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Set up the keyword package": "Set up the keyword package",
    "Build the lexical retriever": "Build the lexical retriever",
    "Compare exact codes and paraphrases": "Compare exact codes and paraphrases",
    "Compare the frozen corpus": "Compare the frozen corpus",
    "Expose the keyword command": "Expose the keyword command",
    "Test lexical behavior": "Test lexical behavior",
    "Run real retrieval": "Run real retrieval",
    "Final output": "Final output",
    "Learning review": "Learning review"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Retrieval": "#efb675",
    "Experiment": "#8aa9ef",
    "Application": "#83cbb3",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Locked dependencies",
    "Retrieval": "Lexical node conversion and ranking",
    "Experiment": "Actual fixture and frozen corpus",
    "Application": "CLI command and report",
    "Testing": "Keyword and identity regressions"
  },
  "manifest": {
    ".gitignore": {
      "primary": "Set up the keyword package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": ".gitignore#block1",
          "name": "Exclude generated local files",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Set up the keyword package",
          "kind": "method",
          "comment": "Exclude generated local files"
        }
      ]
    },
    "pyproject.toml": {
      "primary": "Set up the keyword package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Define the package build and identity",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Set up the keyword package",
          "kind": "configuration",
          "comment": "Define the package build and identity"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Pin BM25 and register the console command",
          "start": 10,
          "end": 18,
          "highlight": [
            [
              10,
              18
            ]
          ],
          "domain": "Set up the keyword package",
          "kind": "configuration",
          "comment": "Pin BM25 and register the console command"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Link the actual preceding projects",
          "start": 20,
          "end": 27,
          "highlight": [
            [
              20,
              27
            ]
          ],
          "domain": "Set up the keyword package",
          "kind": "configuration",
          "comment": "Link the actual preceding projects"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Pin the test runner",
          "start": 29,
          "end": 30,
          "highlight": [
            [
              29,
              30
            ]
          ],
          "domain": "Set up the keyword package",
          "kind": "configuration",
          "comment": "Pin the test runner"
        }
      ]
    },
    "src/bm25_keyword_retriever/__init__.py": {
      "primary": "Set up the keyword package",
      "layer": "Retrieval",
      "blocks": [
        {
          "id": "src/bm25_keyword_retriever/__init__.py#block1",
          "name": "Describe the package purpose",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Set up the keyword package",
          "kind": "method",
          "comment": "Describe the package purpose"
        }
      ]
    },
    "src/bm25_keyword_retriever/retriever.py": {
      "primary": "Build the lexical retriever",
      "layer": "Retrieval",
      "blocks": [
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block1",
          "name": "Import existing records and the BM25 library",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Import existing records and the BM25 library"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block2",
          "name": "Keep compound identifiers as exact terms",
          "start": 10,
          "end": 11,
          "highlight": [
            [
              10,
              11
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Keep compound identifiers as exact terms"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block3",
          "name": "Validate original chunk provenance",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              14,
              18
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Validate original chunk provenance"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block4",
          "name": "Reuse the original point ID without indexing metadata",
          "start": 19,
          "end": 22,
          "highlight": [
            [
              19,
              22
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Reuse the original point ID without indexing metadata"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block5",
          "name": "Define the typed keyword search response",
          "start": 25,
          "end": 29,
          "highlight": [
            [
              25,
              29
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Define the typed keyword search response"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block6",
          "name": "Construct and validate the lexical node set",
          "start": 32,
          "end": 37,
          "highlight": [
            [
              32,
              37
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Construct and validate the lexical node set"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block7",
          "name": "Build the real BM25 index over all nodes",
          "start": 38,
          "end": 41,
          "highlight": [
            [
              38,
              41
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Build the real BM25 index over all nodes"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block8",
          "name": "Validate search input and handle an empty index",
          "start": 43,
          "end": 49,
          "highlight": [
            [
              43,
              49
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Validate search input and handle an empty index"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block9",
          "name": "Obtain real BM25 scores and discard zero matches",
          "start": 50,
          "end": 55,
          "highlight": [
            [
              50,
              55
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Obtain real BM25 scores and discard zero matches"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block10",
          "name": "Recover the exact original passage and metadata",
          "start": 56,
          "end": 60,
          "highlight": [
            [
              56,
              60
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Recover the exact original passage and metadata"
        },
        {
          "id": "src/bm25_keyword_retriever/retriever.py#block11",
          "name": "Sort evidence, limit k and return ranked hits",
          "start": 61,
          "end": 65,
          "highlight": [
            [
              61,
              65
            ]
          ],
          "domain": "Build the lexical retriever",
          "kind": "method",
          "comment": "Sort evidence, limit k and return ranked hits"
        }
      ]
    },
    "src/bm25_keyword_retriever/experiment.py": {
      "primary": "Compare exact codes and paraphrases",
      "layer": "Experiment",
      "blocks": [
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block1",
          "name": "Import the existing frozen experiment utilities",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Import the existing frozen experiment utilities"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block2",
          "name": "Import the real dense retrieval dependencies",
          "start": 9,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Import the real dense retrieval dependencies"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block3",
          "name": "Define a teaching fixture with codes and paraphrases",
          "start": 17,
          "end": 25,
          "highlight": [
            [
              17,
              25
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Define a teaching fixture with codes and paraphrases"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block4",
          "name": "Choose the four teaching questions",
          "start": 26,
          "end": 26,
          "highlight": [
            [
              26,
              26
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Choose the four teaching questions"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block5",
          "name": "Create the original page-aware fixture chunks",
          "start": 29,
          "end": 32,
          "highlight": [
            [
              29,
              32
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Create the original page-aware fixture chunks"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block6",
          "name": "Serialize comparable ranked references",
          "start": 35,
          "end": 37,
          "highlight": [
            [
              35,
              37
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Serialize comparable ranked references"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block7",
          "name": "Build both indexes on the same fixture chunks",
          "start": 40,
          "end": 47,
          "highlight": [
            [
              40,
              47
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Build both indexes on the same fixture chunks"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block8",
          "name": "Assert identical point IDs and compare actual search rankings",
          "start": 48,
          "end": 55,
          "highlight": [
            [
              48,
              55
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Assert identical point IDs and compare actual search rankings"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block9",
          "name": "Close the temporary index and return observed comparisons",
          "start": 56,
          "end": 58,
          "highlight": [
            [
              56,
              58
            ]
          ],
          "domain": "Compare exact codes and paraphrases",
          "kind": "method",
          "comment": "Close the temporary index and return observed comparisons"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block10",
          "name": "Load and validate the frozen dense report",
          "start": 61,
          "end": 68,
          "highlight": [
            [
              61,
              68
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Load and validate the frozen dense report"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block11",
          "name": "Reject a different benchmark report",
          "start": 69,
          "end": 69,
          "highlight": [
            [
              69,
              69
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Reject a different benchmark report"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block12",
          "name": "Rebuild the same 256-token chunks",
          "start": 70,
          "end": 75,
          "highlight": [
            [
              70,
              75
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Rebuild the same 256-token chunks"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block13",
          "name": "Join each frozen question to the recorded gold page",
          "start": 76,
          "end": 80,
          "highlight": [
            [
              76,
              80
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Join each frozen question to the recorded gold page"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block14",
          "name": "Validate recorded dense IDs and provenance",
          "start": 81,
          "end": 86,
          "highlight": [
            [
              81,
              86
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Validate recorded dense IDs and provenance"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block15",
          "name": "Calculate dense and lexical outcomes for every question",
          "start": 87,
          "end": 93,
          "highlight": [
            [
              87,
              93
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Calculate dense and lexical outcomes for every question"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block16",
          "name": "Use the identical denominator and verify baseline arithmetic",
          "start": 94,
          "end": 98,
          "highlight": [
            [
              94,
              98
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Use the identical denominator and verify baseline arithmetic"
        },
        {
          "id": "src/bm25_keyword_retriever/experiment.py#block17",
          "name": "Return reproducible corpus comparison evidence",
          "start": 99,
          "end": 103,
          "highlight": [
            [
              99,
              103
            ]
          ],
          "domain": "Compare the frozen corpus",
          "kind": "method",
          "comment": "Return reproducible corpus comparison evidence"
        }
      ]
    },
    "src/bm25_keyword_retriever/cli.py": {
      "primary": "Expose the keyword command",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/bm25_keyword_retriever/cli.py#block1",
          "name": "Import the command tools and retrieval functions",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Expose the keyword command",
          "kind": "method",
          "comment": "Import the command tools and retrieval functions"
        },
        {
          "id": "src/bm25_keyword_retriever/cli.py#block2",
          "name": "Describe the fixture search command",
          "start": 11,
          "end": 16,
          "highlight": [
            [
              11,
              16
            ]
          ],
          "domain": "Expose the keyword command",
          "kind": "method",
          "comment": "Describe the fixture search command"
        },
        {
          "id": "src/bm25_keyword_retriever/cli.py#block3",
          "name": "Add real fixture and corpus comparison commands",
          "start": 17,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Expose the keyword command",
          "kind": "method",
          "comment": "Add real fixture and corpus comparison commands"
        },
        {
          "id": "src/bm25_keyword_retriever/cli.py#block4",
          "name": "Dispatch the selected search or experiment",
          "start": 24,
          "end": 31,
          "highlight": [
            [
              24,
              31
            ]
          ],
          "domain": "Expose the keyword command",
          "kind": "method",
          "comment": "Dispatch the selected search or experiment"
        },
        {
          "id": "src/bm25_keyword_retriever/cli.py#block5",
          "name": "Persist the real comparison and print its summary",
          "start": 32,
          "end": 37,
          "highlight": [
            [
              32,
              37
            ]
          ],
          "domain": "Expose the keyword command",
          "kind": "method",
          "comment": "Persist the real comparison and print its summary"
        },
        {
          "id": "src/bm25_keyword_retriever/cli.py#block6",
          "name": "Return explicit command failures and success status",
          "start": 38,
          "end": 41,
          "highlight": [
            [
              38,
              41
            ]
          ],
          "domain": "Expose the keyword command",
          "kind": "method",
          "comment": "Return explicit command failures and success status"
        }
      ]
    },
    "tests/test_keyword.py": {
      "primary": "Test lexical behavior",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_keyword.py#block1",
          "name": "Import regression helpers and actual retrieval code",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Import regression helpers and actual retrieval code"
        },
        {
          "id": "tests/test_keyword.py#block2",
          "name": "Share the four-node test index",
          "start": 11,
          "end": 13,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Share the four-node test index"
        },
        {
          "id": "tests/test_keyword.py#block3",
          "name": "Test exact code and acronym matches",
          "start": 16,
          "end": 20,
          "highlight": [
            [
              16,
              20
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Test exact code and acronym matches"
        },
        {
          "id": "tests/test_keyword.py#block4",
          "name": "Test name retrieval, stable ties and top-k",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Test name retrieval, stable ties and top-k"
        },
        {
          "id": "tests/test_keyword.py#block5",
          "name": "Test missing terms and metadata exclusion",
          "start": 31,
          "end": 33,
          "highlight": [
            [
              31,
              33
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Test missing terms and metadata exclusion"
        },
        {
          "id": "tests/test_keyword.py#block6",
          "name": "Test invalid limits and blank questions",
          "start": 36,
          "end": 45,
          "highlight": [
            [
              36,
              45
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Test invalid limits and blank questions"
        },
        {
          "id": "tests/test_keyword.py#block7",
          "name": "Test empty indexes and duplicate chunks",
          "start": 48,
          "end": 55,
          "highlight": [
            [
              48,
              55
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Test empty indexes and duplicate chunks"
        },
        {
          "id": "tests/test_keyword.py#block8",
          "name": "Test exact ID, page, offsets and searchable text",
          "start": 58,
          "end": 65,
          "highlight": [
            [
              58,
              65
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Test exact ID, page, offsets and searchable text"
        },
        {
          "id": "tests/test_keyword.py#block9",
          "name": "Prove that only passage text is indexed",
          "start": 66,
          "end": 66,
          "highlight": [
            [
              66,
              66
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Prove that only passage text is indexed"
        },
        {
          "id": "tests/test_keyword.py#block10",
          "name": "Test rejected invalid source records",
          "start": 69,
          "end": 73,
          "highlight": [
            [
              69,
              73
            ]
          ],
          "domain": "Test lexical behavior",
          "kind": "method",
          "comment": "Test rejected invalid source records"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Set up the keyword package",
      "ids": [
        ".gitignore#block1",
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "src/bm25_keyword_retriever/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Build the lexical retriever",
      "ids": [
        "src/bm25_keyword_retriever/retriever.py#block1",
        "src/bm25_keyword_retriever/retriever.py#block2",
        "src/bm25_keyword_retriever/retriever.py#block3",
        "src/bm25_keyword_retriever/retriever.py#block4",
        "src/bm25_keyword_retriever/retriever.py#block5",
        "src/bm25_keyword_retriever/retriever.py#block6",
        "src/bm25_keyword_retriever/retriever.py#block7",
        "src/bm25_keyword_retriever/retriever.py#block8",
        "src/bm25_keyword_retriever/retriever.py#block9",
        "src/bm25_keyword_retriever/retriever.py#block10",
        "src/bm25_keyword_retriever/retriever.py#block11"
      ]
    },
    {
      "name": "03 · Compare exact codes and paraphrases",
      "ids": [
        "src/bm25_keyword_retriever/experiment.py#block1",
        "src/bm25_keyword_retriever/experiment.py#block2",
        "src/bm25_keyword_retriever/experiment.py#block3",
        "src/bm25_keyword_retriever/experiment.py#block4",
        "src/bm25_keyword_retriever/experiment.py#block5",
        "src/bm25_keyword_retriever/experiment.py#block6",
        "src/bm25_keyword_retriever/experiment.py#block7",
        "src/bm25_keyword_retriever/experiment.py#block8",
        "src/bm25_keyword_retriever/experiment.py#block9"
      ]
    },
    {
      "name": "04 · Compare the frozen corpus",
      "ids": [
        "src/bm25_keyword_retriever/experiment.py#block10",
        "src/bm25_keyword_retriever/experiment.py#block11",
        "src/bm25_keyword_retriever/experiment.py#block12",
        "src/bm25_keyword_retriever/experiment.py#block13",
        "src/bm25_keyword_retriever/experiment.py#block14",
        "src/bm25_keyword_retriever/experiment.py#block15",
        "src/bm25_keyword_retriever/experiment.py#block16",
        "src/bm25_keyword_retriever/experiment.py#block17"
      ]
    },
    {
      "name": "05 · Expose the keyword command",
      "ids": [
        "src/bm25_keyword_retriever/cli.py#block1",
        "src/bm25_keyword_retriever/cli.py#block2",
        "src/bm25_keyword_retriever/cli.py#block3",
        "src/bm25_keyword_retriever/cli.py#block4",
        "src/bm25_keyword_retriever/cli.py#block5",
        "src/bm25_keyword_retriever/cli.py#block6"
      ]
    },
    {
      "name": "06 · Test lexical behavior",
      "ids": [
        "tests/test_keyword.py#block1",
        "tests/test_keyword.py#block2",
        "tests/test_keyword.py#block3",
        "tests/test_keyword.py#block4",
        "tests/test_keyword.py#block5",
        "tests/test_keyword.py#block6",
        "tests/test_keyword.py#block7",
        "tests/test_keyword.py#block8",
        "tests/test_keyword.py#block9",
        "tests/test_keyword.py#block10"
      ]
    },
    {
      "name": "07 · Run real retrieval",
      "ids": []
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
      "Build",
      [
        "Set up the keyword package",
        "Build the lexical retriever",
        "Compare exact codes and paraphrases",
        "Compare the frozen corpus",
        "Expose the keyword command"
      ]
    ],
    [
      "Verify and measure",
      [
        "Test lexical behavior",
        "Run real retrieval"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the Mini-Projects checkout",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the keyword retrieval project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m08-bm25-keyword-retriever/project",
      "output": "Expected: directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the keyword project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "cd ai-d02-m08-bm25-keyword-retriever/project",
      "output": "Expected: in project directory."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python version",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "python --version",
      "output": "Observed: Python 3.12.16."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Confirm uv version",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "uv --version",
      "output": "Observed: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create src/bm25_keyword_retriever",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "mkdir -p src/bm25_keyword_retriever",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: directory created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create results",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "mkdir -p results",
      "output": "Expected: directory created."
    },
    {
      "id": "file:.gitignore",
      "kind": "file",
      "title": "Create .gitignore",
      "path": ".gitignore",
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": "",
      "command": "touch .gitignore",
      "output": "Expected: empty .gitignore created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Exclude generated local files",
      "path": ".gitignore",
      "blockId": ".gitignore#block1",
      "phase": "01 · Set up the keyword package",
      "snapshot": "__pycache__/\n.venv/\n.pytest_cache/\n*.egg-info/\nbm25-report.json\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create pyproject.toml",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Define the package build and identity",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Set up the keyword package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin BM25 and register the console command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Set up the keyword package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"chunk-size-benchmark==0.1.0\",\n    \"llama-index-retrievers-bm25==0.9.0\",\n]\n\n[project.scripts]\nkeyword-search = \"bm25_keyword_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Link the actual preceding projects",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Set up the keyword package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"chunk-size-benchmark==0.1.0\",\n    \"llama-index-retrievers-bm25==0.9.0\",\n]\n\n[project.scripts]\nkeyword-search = \"bm25_keyword_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nchunk-size-benchmark = { path = \"../../ai-d02-m07-chunk-size-benchmark/project\", editable = true }\ndense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }\nqdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Pin the test runner",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Set up the keyword package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bm25-keyword-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"chunk-size-benchmark==0.1.0\",\n    \"llama-index-retrievers-bm25==0.9.0\",\n]\n\n[project.scripts]\nkeyword-search = \"bm25_keyword_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nchunk-size-benchmark = { path = \"../../ai-d02-m07-chunk-size-benchmark/project\", editable = true }\ndense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }\nqdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "setup",
      "title": "Inspect the package settings",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected: distribution, console entry point, BM25 version, sibling paths and pytest."
    },
    {
      "id": "file:src/bm25_keyword_retriever/__init__.py",
      "kind": "file",
      "title": "Create src/bm25_keyword_retriever/__init__.py",
      "path": "src/bm25_keyword_retriever/__init__.py",
      "blockId": null,
      "phase": "01 · Set up the keyword package",
      "snapshot": "",
      "command": "touch src/bm25_keyword_retriever/__init__.py",
      "output": "Expected: empty src/bm25_keyword_retriever/__init__.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Describe the package purpose",
      "path": "src/bm25_keyword_retriever/__init__.py",
      "blockId": "src/bm25_keyword_retriever/__init__.py#block1",
      "phase": "01 · Set up the keyword package",
      "snapshot": "\"\"\"Keyword retrieval over the earlier page-aware chunks.\"\"\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/bm25_keyword_retriever/retriever.py",
      "kind": "file",
      "title": "Create src/bm25_keyword_retriever/retriever.py",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": null,
      "phase": "02 · Build the lexical retriever",
      "snapshot": "",
      "command": "touch src/bm25_keyword_retriever/retriever.py",
      "output": "Expected: empty src/bm25_keyword_retriever/retriever.py created."
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Import existing records and the BM25 library",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block1",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Keep compound identifiers as exact terms",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block2",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Validate original chunk provenance",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block3",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Reuse the original point ID without indexing metadata",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block4",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Define the typed keyword search response",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block5",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Construct and validate the lexical node set",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block6",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Build the real BM25 index over all nodes",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block7",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Validate search input and handle an empty index",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block8",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Obtain real BM25 scores and discard zero matches",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block9",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n        matches = []\n        for scored in self.engine.retrieve(question):\n            if scored.score is None or not math.isfinite(scored.score):\n                raise ValueError(\"Invalid lexical score.\")\n            if scored.score <= 0:\n                continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Recover the exact original passage and metadata",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block10",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n        matches = []\n        for scored in self.engine.retrieve(question):\n            if scored.score is None or not math.isfinite(scored.score):\n                raise ValueError(\"Invalid lexical score.\")\n            if scored.score <= 0:\n                continue\n            node = self.by_id[scored.node.node_id]\n            if scored.node.text != node.text or scored.node.metadata != node.metadata:\n                raise ValueError(\"Returned chunk provenance mismatch.\")\n            m = node.metadata\n            matches.append((float(scored.score), node.node_id, m, node.text))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Sort evidence, limit k and return ranked hits",
      "path": "src/bm25_keyword_retriever/retriever.py",
      "blockId": "src/bm25_keyword_retriever/retriever.py#block11",
      "phase": "02 · Build the lexical retriever",
      "snapshot": "import math\nfrom dataclasses import asdict, dataclass\n\nfrom dense_vector_retriever.retriever import RankedHit, validate_k\nfrom document_chunker.chunk import Chunk\nfrom llama_index.core.schema import TextNode\nfrom llama_index.retrievers.bm25 import BM25Retriever\nfrom qdrant_document_index.index import point_id\n\nTOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"\nPOLICY = \"en-stopwords-lower-no-stem-compound-v1\"\n\n\ndef lexical_node(chunk: Chunk) -> TextNode:\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    excluded_embed_metadata_keys=list(metadata))\n\n\n@dataclass(frozen=True)\nclass KeywordResponse:\n    question: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass KeywordRetriever:\n    def __init__(self, chunks: list[Chunk]):\n        self.nodes = [lexical_node(chunk) for chunk in chunks]\n        self.by_id = {node.node_id: node for node in self.nodes}\n        if len(self.by_id) != len(self.nodes):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        self.engine = BM25Retriever.from_defaults(\n            nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",\n            skip_stemming=True, token_pattern=TOKEN_PATTERN,\n        ) if self.nodes else None\n\n    def search(self, question: str, k: int = 3) -> KeywordResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        if self.engine is None:\n            return KeywordResponse(question, k, ())\n        matches = []\n        for scored in self.engine.retrieve(question):\n            if scored.score is None or not math.isfinite(scored.score):\n                raise ValueError(\"Invalid lexical score.\")\n            if scored.score <= 0:\n                continue\n            node = self.by_id[scored.node.node_id]\n            if scored.node.text != node.text or scored.node.metadata != node.metadata:\n                raise ValueError(\"Returned chunk provenance mismatch.\")\n            m = node.metadata\n            matches.append((float(scored.score), node.node_id, m, node.text))\n        matches.sort(key=lambda row: (-row[0], row[1]))\n        hits = tuple(RankedHit(identifier, m[\"node_id\"], m[\"file\"], m[\"page\"],\n                               m[\"page_label\"], m[\"start\"], m[\"end\"], text, score, rank)\n                     for rank, (score, identifier, m, text) in enumerate(matches[:k], 1))\n        return KeywordResponse(question, k, hits)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/bm25_keyword_retriever/experiment.py",
      "kind": "file",
      "title": "Create src/bm25_keyword_retriever/experiment.py",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": null,
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "",
      "command": "touch src/bm25_keyword_retriever/experiment.py",
      "output": "Expected: empty src/bm25_keyword_retriever/experiment.py created."
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Import the existing frozen experiment utilities",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block1",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Import the real dense retrieval dependencies",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block2",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Define a teaching fixture with codes and paraphrases",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block3",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Choose the four teaching questions",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block4",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Create the original page-aware fixture chunks",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block5",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Serialize comparable ranked references",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block6",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Build both indexes on the same fixture chunks",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block7",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Assert identical point IDs and compare actual search rankings",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block8",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Close the temporary index and return observed comparisons",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block9",
      "phase": "03 · Compare exact codes and paraphrases",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Load and validate the frozen dense report",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block10",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Reject a different benchmark report",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block11",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Rebuild the same 256-token chunks",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block12",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Join each frozen question to the recorded gold page",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block13",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Validate recorded dense IDs and provenance",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block14",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Calculate dense and lexical outcomes for every question",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block15",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n        dense_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in ranked], K)\n        if dense_hit != dense[\"hit\"]:\n            raise ValueError(\"Dense baseline hit label is inconsistent.\")\n        lexical = references(sparse.search(q.question, K).hits)\n        lexical_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in lexical], K)\n        rows.append({\"id\": q.id, \"gold\": gold, \"lexical_hit\": lexical_hit, \"dense_hit\": dense_hit,\n                     \"lexical\": lexical, \"dense\": ranked})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Use the identical denominator and verify baseline arithmetic",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block16",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n        dense_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in ranked], K)\n        if dense_hit != dense[\"hit\"]:\n            raise ValueError(\"Dense baseline hit label is inconsistent.\")\n        lexical = references(sparse.search(q.question, K).hits)\n        lexical_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in lexical], K)\n        rows.append({\"id\": q.id, \"gold\": gold, \"lexical_hit\": lexical_hit, \"dense_hit\": dense_hit,\n                     \"lexical\": lexical, \"dense\": ranked})\n    ids = {q.id for q in questions}\n    rates = {kind: hit_rate(ids, {r[\"id\"]: r[kind + \"_hit\"] for r in rows})\n             for kind in (\"lexical\", \"dense\")}\n    if rates[\"dense\"] != config[\"hit_rate_at_5\"]:\n        raise ValueError(\"Dense baseline rate is inconsistent.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Return reproducible corpus comparison evidence",
      "path": "src/bm25_keyword_retriever/experiment.py",
      "blockId": "src/bm25_keyword_retriever/experiment.py#block17",
      "phase": "04 · Compare the frozen corpus",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom chunk_size_benchmark.benchmark import freeze_corpus\nfrom chunk_size_benchmark.metrics import hit_at_k, hit_rate\nfrom chunk_size_benchmark.window import WindowEncoder\nfrom dense_vector_retriever.retriever import DenseRetriever\nfrom document_chunker.chunk import ChunkConfig, chunk_pages\nfrom local_text_embedding.bge import BgeEncoder\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.records import PageRecord\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import KeywordRetriever, POLICY\n\nSIZE, K = 256, 5\nPASSAGES = (\n    \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n    \"Northstar Gateway reports ERR-43 when a disk fills up.\",\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nQUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")\n\n\ndef fixture_chunks():\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(SIZE))\n\n\ndef references(hits):\n    return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,\n             \"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]\n\n\ndef compare_fixture(model_dir: Path) -> dict:\n    chunks = fixture_chunks()\n    sparse = KeywordRetriever(chunks)\n    encoder = WindowEncoder(BgeEncoder(model_dir))\n    embedded = embed_chunks(chunks, encoder)\n    contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)\n    with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:\n        client = QdrantClient(path=folder)\n        try:\n            index = DocumentIndex(client, \"keyword_demo\", contract, create=True)\n            point_ids = index.add(embedded)\n            if set(point_ids) != set(sparse.by_id):\n                raise ValueError(\"Dense and lexical point IDs differ.\")\n            dense = DenseRetriever(index, encoder)\n            rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),\n                     \"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]\n        finally:\n            client.close()\n    return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}\n\n\ndef compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:\n    pages, questions, fingerprint = freeze_corpus(corpus_dir)\n    raw = baseline_path.read_bytes()\n    baseline = json.loads(raw)\n    if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint\n            or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K\n            or SIZE not in baseline[\"winning_sizes\"]\n            or baseline[\"query_ids\"] != [q.id for q in questions]):\n        raise ValueError(\"Dense baseline does not match the frozen experiment.\")\n    config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)\n    chunks = chunk_pages(pages, ChunkConfig(SIZE))\n    by_id = {chunk.node_id: chunk for chunk in chunks}\n    if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:\n        raise ValueError(\"Chunk population differs from the dense baseline.\")\n    sparse = KeywordRetriever(chunks)\n    rows = []\n    for q, dense in zip(questions, config[\"questions\"], strict=True):\n        gold = {\"file\": q.file, \"page\": q.page}\n        if dense[\"id\"] != q.id or dense[\"gold\"] != gold:\n            raise ValueError(\"Frozen question or gold reference changed.\")\n        ranked = dense[\"retrieved\"]\n        if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K\n                or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id\n                       or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)\n                       for i, h in enumerate(ranked, 1))):\n            raise ValueError(\"Dense ranking does not match the original chunk identities.\")\n        dense_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in ranked], K)\n        if dense_hit != dense[\"hit\"]:\n            raise ValueError(\"Dense baseline hit label is inconsistent.\")\n        lexical = references(sparse.search(q.question, K).hits)\n        lexical_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in lexical], K)\n        rows.append({\"id\": q.id, \"gold\": gold, \"lexical_hit\": lexical_hit, \"dense_hit\": dense_hit,\n                     \"lexical\": lexical, \"dense\": ranked})\n    ids = {q.id for q in questions}\n    rates = {kind: hit_rate(ids, {r[\"id\"]: r[kind + \"_hit\"] for r in rows})\n             for kind in (\"lexical\", \"dense\")}\n    if rates[\"dense\"] != config[\"hit_rate_at_5\"]:\n        raise ValueError(\"Dense baseline rate is inconsistent.\")\n    return {\"schema\": \"d02-m08-v1\", \"policy\": POLICY, \"fingerprint\": fingerprint,\n            \"baseline_sha256\": hashlib.sha256(raw).hexdigest(), \"model_id\": baseline[\"model_id\"],\n            \"page_count\": len(pages), \"chunk_size\": SIZE, \"target_overlap\": SIZE // 8,\n            \"point_count\": len(chunks), \"ids_sha256\": hashlib.sha256(\"\\n\".join(sorted(by_id)).encode()).hexdigest(),\n            \"k\": K, \"query_count\": len(questions), \"hit_rate_at_5\": rates, \"questions\": rows}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/bm25_keyword_retriever/cli.py",
      "kind": "file",
      "title": "Create src/bm25_keyword_retriever/cli.py",
      "path": "src/bm25_keyword_retriever/cli.py",
      "blockId": null,
      "phase": "05 · Expose the keyword command",
      "snapshot": "",
      "command": "touch src/bm25_keyword_retriever/cli.py",
      "output": "Expected: empty src/bm25_keyword_retriever/cli.py created."
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Import the command tools and retrieval functions",
      "path": "src/bm25_keyword_retriever/cli.py",
      "blockId": "src/bm25_keyword_retriever/cli.py#block1",
      "phase": "05 · Expose the keyword command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Describe the fixture search command",
      "path": "src/bm25_keyword_retriever/cli.py",
      "blockId": "src/bm25_keyword_retriever/cli.py#block2",
      "phase": "05 · Expose the keyword command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Add real fixture and corpus comparison commands",
      "path": "src/bm25_keyword_retriever/cli.py",
      "blockId": "src/bm25_keyword_retriever/cli.py#block3",
      "phase": "05 · Expose the keyword command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Dispatch the selected search or experiment",
      "path": "src/bm25_keyword_retriever/cli.py",
      "blockId": "src/bm25_keyword_retriever/cli.py#block4",
      "phase": "05 · Expose the keyword command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.mode == \"fixture\":\n            result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))\n        elif args.mode == \"compare-fixture\":\n            result = compare_fixture(args.model_dir)\n        else:\n            if args.output.exists():\n                raise ValueError(\"Output already exists; choose a new report path.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Persist the real comparison and print its summary",
      "path": "src/bm25_keyword_retriever/cli.py",
      "blockId": "src/bm25_keyword_retriever/cli.py#block5",
      "phase": "05 · Expose the keyword command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.mode == \"fixture\":\n            result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))\n        elif args.mode == \"compare-fixture\":\n            result = compare_fixture(args.model_dir)\n        else:\n            if args.output.exists():\n                raise ValueError(\"Output already exists; choose a new report path.\")\n            result = compare_corpus(args.corpus_project, args.dense_report)\n            with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n                json.dump(result, handle, indent=2, ensure_ascii=False)\n                handle.write(\"\\n\")\n            result = {k: v for k, v in result.items() if k != \"questions\"}\n        print(json.dumps(result, indent=2, ensure_ascii=False))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Return explicit command failures and success status",
      "path": "src/bm25_keyword_retriever/cli.py",
      "blockId": "src/bm25_keyword_retriever/cli.py#block6",
      "phase": "05 · Expose the keyword command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .experiment import compare_corpus, compare_fixture, fixture_chunks\nfrom .retriever import KeywordRetriever\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")\n    sub = parser.add_subparsers(dest=\"mode\", required=True)\n    search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")\n    search.add_argument(\"question\")\n    search.add_argument(\"--k\", type=int, default=3)\n    compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")\n    compare.add_argument(\"--model-dir\", type=Path, required=True)\n    corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")\n    corpus.add_argument(\"--corpus-project\", type=Path, required=True)\n    corpus.add_argument(\"--dense-report\", type=Path, required=True)\n    corpus.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.mode == \"fixture\":\n            result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))\n        elif args.mode == \"compare-fixture\":\n            result = compare_fixture(args.model_dir)\n        else:\n            if args.output.exists():\n                raise ValueError(\"Output already exists; choose a new report path.\")\n            result = compare_corpus(args.corpus_project, args.dense_report)\n            with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n                json.dump(result, handle, indent=2, ensure_ascii=False)\n                handle.write(\"\\n\")\n            result = {k: v for k, v in result.items() if k != \"questions\"}\n        print(json.dumps(result, indent=2, ensure_ascii=False))\n    except (ValueError, OSError, KeyError, TypeError, StopIteration) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_keyword.py",
      "kind": "file",
      "title": "Create tests/test_keyword.py",
      "path": "tests/test_keyword.py",
      "blockId": null,
      "phase": "06 · Test lexical behavior",
      "snapshot": "",
      "command": "touch tests/test_keyword.py",
      "output": "Expected: empty tests/test_keyword.py created."
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Import regression helpers and actual retrieval code",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block1",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Share the four-node test index",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block2",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Test exact code and acronym matches",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block3",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Test name retrieval, stable ties and top-k",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block4",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Test missing terms and metadata exclusion",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block5",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Test invalid limits and blank questions",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block6",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Test empty indexes and duplicate chunks",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block7",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Test exact ID, page, offsets and searchable text",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block8",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n\n\ndef test_preserve_identity_and_exclude_metadata(retriever):\n    chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}\n    hit = retriever.search(\"ERR-42\").hits[0]\n    chunk = chunks[hit.node_id]\n    assert hit.point_id == point_id(chunk.node_id)\n    assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (\n        chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)\n    node = lexical_node(chunk)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Prove that only passage text is indexed",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block9",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n\n\ndef test_preserve_identity_and_exclude_metadata(retriever):\n    chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}\n    hit = retriever.search(\"ERR-42\").hits[0]\n    chunk = chunks[hit.node_id]\n    assert hit.point_id == point_id(chunk.node_id)\n    assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (\n        chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)\n    node = lexical_node(chunk)\n    assert node.get_content(metadata_mode=MetadataMode.EMBED) == chunk.text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Test rejected invalid source records",
      "path": "tests/test_keyword.py",
      "blockId": "tests/test_keyword.py#block10",
      "phase": "06 · Test lexical behavior",
      "snapshot": "from dataclasses import replace\n\nimport pytest\nfrom llama_index.core.schema import MetadataMode\n\nfrom bm25_keyword_retriever.experiment import fixture_chunks\nfrom bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node\nfrom qdrant_document_index.index import point_id\n\n\n@pytest.fixture(scope=\"module\")\ndef retriever():\n    return KeywordRetriever(fixture_chunks())\n\n\n@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])\ndef test_exact_compound_and_acronym(retriever, query, page):\n    hits = retriever.search(query, 3).hits\n    assert len(hits) == 1 and hits[0].page == page\n    assert hits[0].rank == 1 and hits[0].score > 0\n\n\ndef test_exact_name_and_k(retriever):\n    both = retriever.search(\"Northstar\", 5).hits\n    assert {hit.page for hit in both} == {1, 2}\n    assert both[0].score == both[1].score\n    assert both[0].point_id < both[1].point_id\n    assert retriever.search(\"Northstar\", 1).hits == both[:1]\n\n\n@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])\ndef test_no_positive_evidence(retriever, query):\n    assert retriever.search(query, 5).hits == ()\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])\ndef test_invalid_k(retriever, k):\n    with pytest.raises(ValueError, match=\"k must be an integer\"):\n        retriever.search(\"TLS\", k)\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])\ndef test_empty_question(retriever, query):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        retriever.search(query)\n\n\ndef test_empty_collection():\n    assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()\n\n\ndef test_duplicate_chunk_rejected():\n    chunks = fixture_chunks()\n    with pytest.raises(ValueError, match=\"Duplicate chunk\"):\n        KeywordRetriever(chunks + chunks)\n\n\ndef test_preserve_identity_and_exclude_metadata(retriever):\n    chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}\n    hit = retriever.search(\"ERR-42\").hits[0]\n    chunk = chunks[hit.node_id]\n    assert hit.point_id == point_id(chunk.node_id)\n    assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (\n        chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)\n    node = lexical_node(chunk)\n    assert node.get_content(metadata_mode=MetadataMode.EMBED) == chunk.text\n\n\n@pytest.mark.parametrize(\"changes\", [{\"page\": 0}, {\"end\": 10000}, {\"node_id\": \"bad\"}])\ndef test_bad_chunk_rejected(changes):\n    chunk = replace(fixture_chunks()[0], **changes)\n    with pytest.raises(ValueError):\n        lexical_node(chunk)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "setup",
      "title": "List the saved project files",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: .gitignore (hidden), pyproject.toml, src, tests, results, and supplied README.md and uv.lock."
    },
    {
      "id": "step:68",
      "kind": "setup",
      "title": "Inspect the source and test hierarchy",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "find src tests -type f -name '*.py'",
      "output": "Expected:\nsrc/bm25_keyword_retriever/__init__.py\nsrc/bm25_keyword_retriever/retriever.py\nsrc/bm25_keyword_retriever/experiment.py\nsrc/bm25_keyword_retriever/cli.py\ntests/test_keyword.py"
    },
    {
      "id": "step:69",
      "kind": "setup",
      "title": "Install the locked package",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Observed: environment installed with llama-index-retrievers-bm25 0.9.0, bm25s 0.3.17, and prior sibling packages."
    },
    {
      "id": "step:70",
      "kind": "setup",
      "title": "Run the actual lexical regression tests",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": ".......................                                                  [100%]\n23 passed in 4.74s"
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Search the exact identifier ERR-42",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "uv run --locked keyword-search fixture ERR-42 --k 3",
      "output": "{\n  \"question\": \"ERR-42\",\n  \"k\": 3,\n  \"hits\": [\n    {\n      \"point_id\": \"d52626e8-afbc-5a2e-b794-9ca9d834612f\",\n      \"node_id\": \"06bedf9572ea99ea840d28219527e0add308a8522caccba3fededbe498c4dcda\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 66,\n      \"text\": \"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",\n      \"score\": 0.4946836829185486,\n      \"rank\": 1\n    }\n  ]\n}"
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Observe the lexical paraphrase miss",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "uv run --locked keyword-search fixture \"speedy lookups\"",
      "output": "{\n  \"question\": \"speedy lookups\",\n  \"k\": 3,\n  \"hits\": []\n}"
    },
    {
      "id": "step:73",
      "kind": "setup",
      "title": "Reject an invalid top-k selection",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "uv run --locked keyword-search fixture TLS --k 0",
      "output": "Error: k must be an integer from 1 to 50."
    },
    {
      "id": "step:74",
      "kind": "setup",
      "title": "Locate the existing BGE artifacts",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
      "output": "Expected: path to pinned tokenizer.json and model.onnx."
    },
    {
      "id": "step:75",
      "kind": "setup",
      "title": "Run real BM25 and BGE/Qdrant over the same four chunks",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "uv run --locked keyword-search compare-fixture --model-dir \"$model_dir\"",
      "output": "Observed actual output (abridged to ranks by page and raw scores):\n[\n  {\n    \"question\": \"ERR-42\",\n    \"lexical\": [\n      {\n        \"page\": 1,\n        \"score\": 0.4946836829185486\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.7052044026660612\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.6512167422588538\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.5346102400576485\n      }\n    ]\n  },\n  {\n    \"question\": \"Northstar\",\n    \"lexical\": [\n      {\n        \"page\": 2,\n        \"score\": 0.28479763865470886\n      },\n      {\n        \"page\": 1,\n        \"score\": 0.28479763865470886\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.649212565008206\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.6131416135698056\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.4198661328669919\n      }\n    ]\n  },\n  {\n    \"question\": \"TLS\",\n    \"lexical\": [\n      {\n        \"page\": 1,\n        \"score\": 0.4946836829185486\n      }\n    ],\n    \"dense\": [\n      {\n        \"page\": 1,\n        \"score\": 0.6860430247011052\n      },\n      {\n        \"page\": 3,\n        \"score\": 0.47591822984032844\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.4661644169985276\n      }\n    ]\n  },\n  {\n    \"question\": \"speedy lookups\",\n    \"lexical\": [],\n    \"dense\": [\n      {\n        \"page\": 3,\n        \"score\": 0.7034766134942695\n      },\n      {\n        \"page\": 2,\n        \"score\": 0.540510013209327\n      },\n      {\n        \"page\": 1,\n        \"score\": 0.5015064817468474\n      }\n    ]\n  }\n]"
    },
    {
      "id": "step:76",
      "kind": "setup",
      "title": "Locate the previously frozen corpus",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "corpus_dir=../../ai-d02-m01-document-corpus/project",
      "output": "Expected: same three source PDFs and original QA labels."
    },
    {
      "id": "step:77",
      "kind": "setup",
      "title": "Locate the measured M07 dense report",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "dense_report=../../ai-d02-m07-chunk-size-benchmark/project/results/full-benchmark.json",
      "output": "Expected: path to the measured 256/512/1024 comparison report."
    },
    {
      "id": "step:78",
      "kind": "setup",
      "title": "Measure BM25 on the frozen 366-page corpus",
      "path": null,
      "blockId": null,
      "phase": "07 · Run real retrieval",
      "snapshot": null,
      "command": "uv run --locked keyword-search compare-corpus --corpus-project \"$corpus_dir\" --dense-report \"$dense_report\" --output bm25-report.json",
      "output": "{\n  \"schema\": \"d02-m08-v1\",\n  \"policy\": \"en-stopwords-lower-no-stem-compound-v1\",\n  \"fingerprint\": {\n    \"manifest_sha256\": \"ce01811938302f6ee4c4e096443dbd9c69bbe0f219db101902a545b4b3db253f\",\n    \"labels_sha256\": \"c3b5debc479df87a3673e9ca83b965aa4dfe5939c6ff3513779194fed9c55077\"\n  },\n  \"baseline_sha256\": \"4656586ad98321a74b0d26f9a743b7770f5b977fffc5c9653d6e4ed308559e1c\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1:nonoverlap-window480-unit-mean-v1\",\n  \"page_count\": 366,\n  \"chunk_size\": 256,\n  \"target_overlap\": 32,\n  \"point_count\": 1146,\n  \"ids_sha256\": \"23bd3dac5dcdb6ef4fb1a285fc8e73dc0cce19f97861a4496031c8fa1a3e6f51\",\n  \"k\": 5,\n  \"query_count\": 20,\n  \"hit_rate_at_5\": {\n    \"lexical\": 0.45,\n    \"dense\": 0.4\n  }\n}"
    },
    {
      "id": "step:79",
      "kind": "result",
      "title": "Compare measured lexical and semantic evidence",
      "path": null,
      "blockId": null,
      "phase": "08 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "review",
      "title": "Review your keyword retrieval skills",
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
      "from": "src/bm25_keyword_retriever/retriever.py#block6",
      "to": "src/bm25_keyword_retriever/retriever.py#block4",
      "evidence": "KeywordRetriever creates each node via lexical_node(chunk)."
    },
    {
      "from": "src/bm25_keyword_retriever/retriever.py#block7",
      "to": "src/bm25_keyword_retriever/retriever.py#block2",
      "evidence": "BM25Retriever receives TOKEN_PATTERN and skip_stemming."
    },
    {
      "from": "src/bm25_keyword_retriever/retriever.py#block9",
      "to": "src/bm25_keyword_retriever/retriever.py#block7",
      "evidence": "search calls self.engine.retrieve(question)."
    },
    {
      "from": "src/bm25_keyword_retriever/retriever.py#block11",
      "to": "src/bm25_keyword_retriever/retriever.py#block10",
      "evidence": "RankedHit uses the verified candidates and metadata."
    },
    {
      "from": "src/bm25_keyword_retriever/experiment.py#block7",
      "to": "src/bm25_keyword_retriever/retriever.py#block6",
      "evidence": "compare_fixture constructs KeywordRetriever(chunks)."
    },
    {
      "from": "src/bm25_keyword_retriever/experiment.py#block8",
      "to": "src/bm25_keyword_retriever/retriever.py#block11",
      "evidence": "compare_fixture calls sparse.search and dense.search."
    },
    {
      "from": "src/bm25_keyword_retriever/experiment.py#block12",
      "to": "src/bm25_keyword_retriever/retriever.py#block6",
      "evidence": "compare_corpus constructs KeywordRetriever from reconstructed M03 chunks."
    },
    {
      "from": "src/bm25_keyword_retriever/experiment.py#block15",
      "to": "src/bm25_keyword_retriever/retriever.py#block11",
      "evidence": "compare_corpus calls sparse.search for each frozen question."
    },
    {
      "from": "src/bm25_keyword_retriever/cli.py#block4",
      "to": "src/bm25_keyword_retriever/experiment.py#block5",
      "evidence": "CLI calls fixture_chunks for its standalone search."
    },
    {
      "from": "src/bm25_keyword_retriever/cli.py#block4",
      "to": "src/bm25_keyword_retriever/experiment.py#block7",
      "evidence": "CLI calls compare_fixture."
    },
    {
      "from": "src/bm25_keyword_retriever/cli.py#block5",
      "to": "src/bm25_keyword_retriever/experiment.py#block10",
      "evidence": "CLI calls compare_corpus."
    },
    {
      "from": "pyproject.toml#block2",
      "to": "src/bm25_keyword_retriever/cli.py#block2",
      "evidence": "Console entry point resolves cli.main."
    },
    {
      "from": "tests/test_keyword.py#block3",
      "to": "src/bm25_keyword_retriever/retriever.py#block11",
      "evidence": "Test calls production search."
    },
    {
      "from": "tests/test_keyword.py#block8",
      "to": "src/bm25_keyword_retriever/retriever.py#block4",
      "evidence": "Tests actual lexical_node and shared point_id."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
