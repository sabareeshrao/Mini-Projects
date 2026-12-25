window.MINI_REPLAY_DATA = {
  "revision": "ai-d03-m02-local-embedding-retrieval-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Page-aware source records": "#efb675",
    "Local embedding adapter": "#8aa9ef",
    "Bound vector index and retrieval": "#d2a1e6",
    "CLI and examples": "#ffab86",
    "Contract tests": "#94cbe9"
  },
  "descriptions": {
    "Package foundations": "Locked dependencies",
    "Page-aware source records": "Stable source records",
    "Local embedding adapter": "Compatible embedding vectors",
    "Bound vector index and retrieval": "Real vector store and ranking",
    "CLI and examples": "Installed command and examples",
    "Contract tests": "Fixture and wire tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned dependencies and synthetic source records",
    "Application": "Local embedding and retrieval pipeline",
    "Testing": "Offline contract and SDK wire checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Reuse the pinned build backend",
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
          "comment": "Reuse the pinned build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Define the package identity",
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
          "comment": "Define the package identity"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Pin the existing chat and vector tools",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin the existing chat and vector tools"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve the actual upstream source",
          "start": 17,
          "end": 19,
          "highlight": [
            [
              18,
              19
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Resolve the actual upstream source"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Install a CLI and pin development checks",
          "start": 20,
          "end": 28,
          "highlight": [
            [
              21,
              28
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Install a CLI and pin development checks"
        }
      ]
    },
    "src/local_retrieval/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_retrieval/__init__.py#block1",
          "name": "Expose a version for downstream reuse",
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
          "comment": "Expose a version for downstream reuse"
        }
      ]
    },
    "src/local_retrieval/records.py": {
      "primary": "Page-aware source records",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_retrieval/records.py#block1",
          "name": "Import JSON and typed record utilities",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "code",
          "comment": "Import JSON and typed record utilities"
        },
        {
          "id": "src/local_retrieval/records.py#block2",
          "name": "Define a controlled retrieval error",
          "start": 4,
          "end": 9,
          "highlight": [
            [
              6,
              9
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "code",
          "comment": "Define a controlled retrieval error"
        },
        {
          "id": "src/local_retrieval/records.py#block3",
          "name": "Define stable source and page metadata",
          "start": 10,
          "end": 17,
          "highlight": [
            [
              12,
              17
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "code",
          "comment": "Define stable source and page metadata"
        },
        {
          "id": "src/local_retrieval/records.py#block4",
          "name": "Require a nonempty array of chunk records",
          "start": 18,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "code",
          "comment": "Require a nonempty array of chunk records"
        },
        {
          "id": "src/local_retrieval/records.py#block5",
          "name": "Validate fields before reading them",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "code",
          "comment": "Validate fields before reading them"
        },
        {
          "id": "src/local_retrieval/records.py#block6",
          "name": "Preserve stable identities and reject duplicates",
          "start": 32,
          "end": 36,
          "highlight": [
            [
              32,
              36
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "code",
          "comment": "Preserve stable identities and reject duplicates"
        },
        {
          "id": "src/local_retrieval/records.py#block7",
          "name": "Load the local JSON file safely",
          "start": 37,
          "end": 45,
          "highlight": [
            [
              39,
              45
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "code",
          "comment": "Load the local JSON file safely"
        }
      ]
    },
    "fixtures/chunks.json": {
      "primary": "Page-aware source records",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/chunks.json#block1",
          "name": "Add the first labeled fixture passages",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add the first labeled fixture passages"
        },
        {
          "id": "fixtures/chunks.json#block2",
          "name": "Add vector and source-reference passages",
          "start": 4,
          "end": 5,
          "highlight": [
            [
              4,
              5
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add vector and source-reference passages"
        },
        {
          "id": "fixtures/chunks.json#block3",
          "name": "Add search, model, backup and final lookup passages",
          "start": 6,
          "end": 10,
          "highlight": [
            [
              6,
              10
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add search, model, backup and final lookup passages"
        }
      ]
    },
    "fixtures/qa.jsonl": {
      "primary": "Page-aware source records",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/qa.jsonl#block1",
          "name": "Add fixture questions 1–5",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add fixture questions 1–5"
        },
        {
          "id": "fixtures/qa.jsonl#block2",
          "name": "Add fixture questions 6–10",
          "start": 6,
          "end": 10,
          "highlight": [
            [
              6,
              10
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add fixture questions 6–10"
        },
        {
          "id": "fixtures/qa.jsonl#block3",
          "name": "Add fixture questions 11–15",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add fixture questions 11–15"
        },
        {
          "id": "fixtures/qa.jsonl#block4",
          "name": "Add fixture questions 16–20",
          "start": 16,
          "end": 20,
          "highlight": [
            [
              16,
              20
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add fixture questions 16–20"
        },
        {
          "id": "fixtures/qa.jsonl#block5",
          "name": "Add fixture questions 21–25",
          "start": 21,
          "end": 25,
          "highlight": [
            [
              21,
              25
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add fixture questions 21–25"
        },
        {
          "id": "fixtures/qa.jsonl#block6",
          "name": "Add fixture questions 26–30",
          "start": 26,
          "end": 30,
          "highlight": [
            [
              26,
              30
            ]
          ],
          "domain": "Page-aware source records",
          "kind": "config",
          "comment": "Add fixture questions 26–30"
        }
      ]
    },
    "src/local_retrieval/embeddings.py": {
      "primary": "Local embedding adapter",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_retrieval/embeddings.py#block1",
          "name": "Import numerical and SDK tools",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Import numerical and SDK tools"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block2",
          "name": "Define the fixed synthetic vocabulary",
          "start": 9,
          "end": 17,
          "highlight": [
            [
              11,
              17
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Define the fixed synthetic vocabulary"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block3",
          "name": "Reuse one transformation for every document",
          "start": 18,
          "end": 19,
          "highlight": [
            [
              18,
              19
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Reuse one transformation for every document"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block4",
          "name": "Bind an embedding provider to an identity",
          "start": 20,
          "end": 26,
          "highlight": [
            [
              22,
              26
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Bind an embedding provider to an identity"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block5",
          "name": "Validate vector count before indexing",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              28,
              33
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Validate vector count before indexing"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block6",
          "name": "Reject nonnumeric, nonfinite and zero vectors",
          "start": 34,
          "end": 39,
          "highlight": [
            [
              34,
              39
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Reject nonnumeric, nonfinite and zero vectors"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block7",
          "name": "Enforce a single vector dimension",
          "start": 40,
          "end": 46,
          "highlight": [
            [
              40,
              46
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Enforce a single vector dimension"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block8",
          "name": "Wrap document embedding calls safely",
          "start": 47,
          "end": 54,
          "highlight": [
            [
              48,
              54
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Wrap document embedding calls safely"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block9",
          "name": "Wrap query embedding with the same checks",
          "start": 55,
          "end": 62,
          "highlight": [
            [
              56,
              62
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Wrap query embedding with the same checks"
        },
        {
          "id": "src/local_retrieval/embeddings.py#block10",
          "name": "Select the fixture or the real local model",
          "start": 63,
          "end": 72,
          "highlight": [
            [
              65,
              72
            ]
          ],
          "domain": "Local embedding adapter",
          "kind": "code",
          "comment": "Select the fixture or the real local model"
        }
      ]
    },
    "src/local_retrieval/retrieval.py": {
      "primary": "Bound vector index and retrieval",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_retrieval/retrieval.py#block1",
          "name": "Import the vector store and the actual chat contract",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Import the vector store and the actual chat contract"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block2",
          "name": "Define an immutable index binding",
          "start": 11,
          "end": 20,
          "highlight": [
            [
              13,
              20
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Define an immutable index binding"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block3",
          "name": "Define ranked evidence and retrieval output",
          "start": 21,
          "end": 29,
          "highlight": [
            [
              23,
              29
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Define ranked evidence and retrieval output"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block4",
          "name": "Keep chat selection and embedding identity separate",
          "start": 30,
          "end": 38,
          "highlight": [
            [
              32,
              38
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Keep chat selection and embedding identity separate"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block5",
          "name": "Fingerprint the validated corpus",
          "start": 39,
          "end": 43,
          "highlight": [
            [
              41,
              43
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Fingerprint the validated corpus"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block6",
          "name": "Build metadata-rich LangChain documents",
          "start": 44,
          "end": 51,
          "highlight": [
            [
              46,
              51
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Build metadata-rich LangChain documents"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block7",
          "name": "Index the documents and record the vector width",
          "start": 52,
          "end": 56,
          "highlight": [
            [
              52,
              56
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Index the documents and record the vector width"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block8",
          "name": "Validate the query and its embedding binding",
          "start": 57,
          "end": 64,
          "highlight": [
            [
              59,
              64
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Validate the query and its embedding binding"
        },
        {
          "id": "src/local_retrieval/retrieval.py#block9",
          "name": "Score and deterministically select the top six",
          "start": 65,
          "end": 71,
          "highlight": [
            [
              65,
              71
            ]
          ],
          "domain": "Bound vector index and retrieval",
          "kind": "code",
          "comment": "Score and deterministically select the top six"
        }
      ]
    },
    "src/local_retrieval/cli.py": {
      "primary": "CLI and examples",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_retrieval/cli.py#block1",
          "name": "Import command and project interfaces",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "CLI and examples",
          "kind": "code",
          "comment": "Import command and project interfaces"
        },
        {
          "id": "src/local_retrieval/cli.py#block2",
          "name": "Import the retrieval pipeline",
          "start": 8,
          "end": 11,
          "highlight": [
            [
              9,
              11
            ]
          ],
          "domain": "CLI and examples",
          "kind": "code",
          "comment": "Import the retrieval pipeline"
        },
        {
          "id": "src/local_retrieval/cli.py#block3",
          "name": "Declare the query, corpus and fixture options",
          "start": 12,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "CLI and examples",
          "kind": "code",
          "comment": "Declare the query, corpus and fixture options"
        },
        {
          "id": "src/local_retrieval/cli.py#block4",
          "name": "Load real chat settings but never invoke chat",
          "start": 20,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "CLI and examples",
          "kind": "code",
          "comment": "Load real chat settings but never invoke chat"
        },
        {
          "id": "src/local_retrieval/cli.py#block5",
          "name": "Report controlled errors and ranked evidence",
          "start": 26,
          "end": 33,
          "highlight": [
            [
              26,
              33
            ]
          ],
          "domain": "CLI and examples",
          "kind": "code",
          "comment": "Report controlled errors and ranked evidence"
        }
      ]
    },
    "tests/test_retrieval.py": {
      "primary": "Contract tests",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_retrieval.py#block1",
          "name": "Import test and HTTP helpers",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Import test and HTTP helpers"
        },
        {
          "id": "tests/test_retrieval.py#block2",
          "name": "Import the tested public retrieval interfaces",
          "start": 8,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Import the tested public retrieval interfaces"
        },
        {
          "id": "tests/test_retrieval.py#block3",
          "name": "Create a reusable real-index test fixture",
          "start": 16,
          "end": 22,
          "highlight": [
            [
              18,
              22
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Create a reusable real-index test fixture"
        },
        {
          "id": "tests/test_retrieval.py#block4",
          "name": "Verify the hand-checkable top-six ranking",
          "start": 23,
          "end": 31,
          "highlight": [
            [
              25,
              31
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Verify the hand-checkable top-six ranking"
        },
        {
          "id": "tests/test_retrieval.py#block5",
          "name": "Test independent chat configurations with one index",
          "start": 32,
          "end": 40,
          "highlight": [
            [
              34,
              40
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Test independent chat configurations with one index"
        },
        {
          "id": "tests/test_retrieval.py#block6",
          "name": "Compare exact retrieval results across backend labels",
          "start": 41,
          "end": 45,
          "highlight": [
            [
              41,
              45
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Compare exact retrieval results across backend labels"
        },
        {
          "id": "tests/test_retrieval.py#block7",
          "name": "Reject different embedding instances and identifiers",
          "start": 46,
          "end": 55,
          "highlight": [
            [
              48,
              55
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Reject different embedding instances and identifiers"
        },
        {
          "id": "tests/test_retrieval.py#block8",
          "name": "Reject malformed vector outputs",
          "start": 56,
          "end": 64,
          "highlight": [
            [
              58,
              64
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Reject malformed vector outputs"
        },
        {
          "id": "tests/test_retrieval.py#block9",
          "name": "Reject blank queries before invoking embeddings",
          "start": 65,
          "end": 71,
          "highlight": [
            [
              67,
              71
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Reject blank queries before invoking embeddings"
        },
        {
          "id": "tests/test_retrieval.py#block10",
          "name": "Check malformed or duplicate source records",
          "start": 72,
          "end": 79,
          "highlight": [
            [
              74,
              79
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Check malformed or duplicate source records"
        },
        {
          "id": "tests/test_retrieval.py#block11",
          "name": "Verify synthetic evaluation labels and corpus links",
          "start": 80,
          "end": 88,
          "highlight": [
            [
              82,
              88
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Verify synthetic evaluation labels and corpus links"
        },
        {
          "id": "tests/test_retrieval.py#block12",
          "name": "Use a real Ollama embedding SDK with mock HTTP",
          "start": 89,
          "end": 97,
          "highlight": [
            [
              91,
              97
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Use a real Ollama embedding SDK with mock HTTP"
        },
        {
          "id": "tests/test_retrieval.py#block13",
          "name": "Return synthetic wire vectors and inject the transport",
          "start": 98,
          "end": 105,
          "highlight": [
            [
              98,
              105
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Return synthetic wire vectors and inject the transport"
        },
        {
          "id": "tests/test_retrieval.py#block14",
          "name": "Verify real SDK indexing and query paths",
          "start": 106,
          "end": 112,
          "highlight": [
            [
              106,
              112
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Verify real SDK indexing and query paths"
        },
        {
          "id": "tests/test_retrieval.py#block15",
          "name": "Simulate absence of the local daemon",
          "start": 113,
          "end": 121,
          "highlight": [
            [
              115,
              121
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Simulate absence of the local daemon"
        },
        {
          "id": "tests/test_retrieval.py#block16",
          "name": "Confirm no fallback after the SDK failure",
          "start": 122,
          "end": 125,
          "highlight": [
            [
              122,
              125
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Confirm no fallback after the SDK failure"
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
        "src/local_retrieval/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Page-aware source records",
      "ids": [
        "src/local_retrieval/records.py#block1",
        "src/local_retrieval/records.py#block2",
        "src/local_retrieval/records.py#block3",
        "src/local_retrieval/records.py#block4",
        "src/local_retrieval/records.py#block5",
        "src/local_retrieval/records.py#block6",
        "src/local_retrieval/records.py#block7",
        "fixtures/chunks.json#block1",
        "fixtures/chunks.json#block2",
        "fixtures/chunks.json#block3",
        "fixtures/qa.jsonl#block1",
        "fixtures/qa.jsonl#block2",
        "fixtures/qa.jsonl#block3",
        "fixtures/qa.jsonl#block4",
        "fixtures/qa.jsonl#block5",
        "fixtures/qa.jsonl#block6"
      ]
    },
    {
      "name": "03 · Local embedding adapter",
      "ids": [
        "src/local_retrieval/embeddings.py#block1",
        "src/local_retrieval/embeddings.py#block2",
        "src/local_retrieval/embeddings.py#block3",
        "src/local_retrieval/embeddings.py#block4",
        "src/local_retrieval/embeddings.py#block5",
        "src/local_retrieval/embeddings.py#block6",
        "src/local_retrieval/embeddings.py#block7",
        "src/local_retrieval/embeddings.py#block8",
        "src/local_retrieval/embeddings.py#block9",
        "src/local_retrieval/embeddings.py#block10"
      ]
    },
    {
      "name": "04 · Bound vector index and retrieval",
      "ids": [
        "src/local_retrieval/retrieval.py#block1",
        "src/local_retrieval/retrieval.py#block2",
        "src/local_retrieval/retrieval.py#block3",
        "src/local_retrieval/retrieval.py#block4",
        "src/local_retrieval/retrieval.py#block5",
        "src/local_retrieval/retrieval.py#block6",
        "src/local_retrieval/retrieval.py#block7",
        "src/local_retrieval/retrieval.py#block8",
        "src/local_retrieval/retrieval.py#block9"
      ]
    },
    {
      "name": "05 · CLI and examples",
      "ids": [
        "src/local_retrieval/cli.py#block1",
        "src/local_retrieval/cli.py#block2",
        "src/local_retrieval/cli.py#block3",
        "src/local_retrieval/cli.py#block4",
        "src/local_retrieval/cli.py#block5"
      ]
    },
    {
      "name": "06 · Contract tests",
      "ids": [
        "tests/test_retrieval.py#block1",
        "tests/test_retrieval.py#block2",
        "tests/test_retrieval.py#block3",
        "tests/test_retrieval.py#block4",
        "tests/test_retrieval.py#block5",
        "tests/test_retrieval.py#block6",
        "tests/test_retrieval.py#block7",
        "tests/test_retrieval.py#block8",
        "tests/test_retrieval.py#block9",
        "tests/test_retrieval.py#block10",
        "tests/test_retrieval.py#block11",
        "tests/test_retrieval.py#block12",
        "tests/test_retrieval.py#block13",
        "tests/test_retrieval.py#block14",
        "tests/test_retrieval.py#block15",
        "tests/test_retrieval.py#block16"
      ]
    }
  ],
  "sections": [
    [
      "Build the retrieval pipeline",
      [
        "Package foundations",
        "Page-aware source records",
        "Local embedding adapter",
        "Bound vector index and retrieval",
        "CLI and examples"
      ]
    ],
    [
      "Verify the pipeline",
      [
        "Contract tests"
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
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects repository directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the retrieval project folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d03-m02-local-embedding-retrieval/project",
      "output": "Expected: new project folder created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the runnable project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d03-m02-local-embedding-retrieval/project",
      "output": "Expected: shell in the runnable project directory."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Verify Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Python 3.12.16 (verified environment)"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Verify uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "uv 0.13.15 (verified environment)"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the source directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/local_retrieval",
      "output": "Expected: src/local_retrieval created.",
      "folder": "src/local_retrieval"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the fixture directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures created.",
      "folder": "fixtures"
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create the test directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create the package metadata",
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
      "title": "Reuse the pinned build backend",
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
      "title": "Define the package identity",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Pin the existing chat and vector tools",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve the actual upstream source",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n\n[tool.uv.sources]\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Install a CLI and pin development checks",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n\n[tool.uv.sources]\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nlocal-retrieve = \"local_retrieval.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_retrieval/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/local_retrieval/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/local_retrieval/__init__.py",
      "output": "Expected: empty src/local_retrieval/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Expose a version for downstream reuse",
      "path": "src/local_retrieval/__init__.py",
      "blockId": "src/local_retrieval/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_retrieval/records.py",
      "kind": "file",
      "title": "Create the page-aware records module",
      "path": "src/local_retrieval/records.py",
      "blockId": null,
      "phase": "02 · Page-aware source records",
      "snapshot": "",
      "command": "touch src/local_retrieval/records.py",
      "output": "Expected: empty src/local_retrieval/records.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Import JSON and typed record utilities",
      "path": "src/local_retrieval/records.py",
      "blockId": "src/local_retrieval/records.py#block1",
      "phase": "02 · Page-aware source records",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define a controlled retrieval error",
      "path": "src/local_retrieval/records.py",
      "blockId": "src/local_retrieval/records.py#block2",
      "phase": "02 · Page-aware source records",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define stable source and page metadata",
      "path": "src/local_retrieval/records.py",
      "blockId": "src/local_retrieval/records.py#block3",
      "phase": "02 · Page-aware source records",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Require a nonempty array of chunk records",
      "path": "src/local_retrieval/records.py",
      "blockId": "src/local_retrieval/records.py#block4",
      "phase": "02 · Page-aware source records",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Validate fields before reading them",
      "path": "src/local_retrieval/records.py",
      "blockId": "src/local_retrieval/records.py#block5",
      "phase": "02 · Page-aware source records",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n        if not isinstance(item, dict) or set(item) != {\"id\", \"file\", \"page\", \"text\"}:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk fields must be id, file, page and text.\")\n        if any(not isinstance(item[k], str) or not item[k].strip() for k in (\"id\", \"file\", \"text\")):\n            raise RetrievalError(\"invalid_corpus\", \"Chunk id, file and text must be nonempty.\")\n        if type(item[\"page\"]) is not int or item[\"page\"] < 1:\n            raise RetrievalError(\"invalid_corpus\", \"Page must be a positive integer.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Preserve stable identities and reject duplicates",
      "path": "src/local_retrieval/records.py",
      "blockId": "src/local_retrieval/records.py#block6",
      "phase": "02 · Page-aware source records",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n        if not isinstance(item, dict) or set(item) != {\"id\", \"file\", \"page\", \"text\"}:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk fields must be id, file, page and text.\")\n        if any(not isinstance(item[k], str) or not item[k].strip() for k in (\"id\", \"file\", \"text\")):\n            raise RetrievalError(\"invalid_corpus\", \"Chunk id, file and text must be nonempty.\")\n        if type(item[\"page\"]) is not int or item[\"page\"] < 1:\n            raise RetrievalError(\"invalid_corpus\", \"Page must be a positive integer.\")\n        if item[\"id\"] != item[\"id\"].strip() or item[\"id\"] in seen:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk IDs must be unique and trimmed.\")\n        seen.add(item[\"id\"])\n        chunks.append(Chunk(**item))\n    return tuple(sorted(chunks, key=lambda chunk: chunk.id))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Load the local JSON file safely",
      "path": "src/local_retrieval/records.py",
      "blockId": "src/local_retrieval/records.py#block7",
      "phase": "02 · Page-aware source records",
      "snapshot": "import json\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\nclass RetrievalError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Chunk:\n    id: str\n    file: str\n    page: int\n    text: str\n\n\ndef parse_chunks(raw: object) -> tuple[Chunk, ...]:\n    if not isinstance(raw, list) or not raw:\n        raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")\n    chunks = []\n    seen = set()\n    for item in raw:\n        if not isinstance(item, dict) or set(item) != {\"id\", \"file\", \"page\", \"text\"}:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk fields must be id, file, page and text.\")\n        if any(not isinstance(item[k], str) or not item[k].strip() for k in (\"id\", \"file\", \"text\")):\n            raise RetrievalError(\"invalid_corpus\", \"Chunk id, file and text must be nonempty.\")\n        if type(item[\"page\"]) is not int or item[\"page\"] < 1:\n            raise RetrievalError(\"invalid_corpus\", \"Page must be a positive integer.\")\n        if item[\"id\"] != item[\"id\"].strip() or item[\"id\"] in seen:\n            raise RetrievalError(\"invalid_corpus\", \"Chunk IDs must be unique and trimmed.\")\n        seen.add(item[\"id\"])\n        chunks.append(Chunk(**item))\n    return tuple(sorted(chunks, key=lambda chunk: chunk.id))\n\n\ndef load_chunks(path: Path) -> tuple[Chunk, ...]:\n    try:\n        with path.open(encoding=\"utf-8\") as handle:\n            raw = json.load(handle)\n    except (OSError, ValueError):\n        raise RetrievalError(\"invalid_corpus\", \"Cannot read the corpus JSON.\") from None\n    return parse_chunks(raw)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/chunks.json",
      "kind": "file",
      "title": "Create the synthetic page-aware corpus",
      "path": "fixtures/chunks.json",
      "blockId": null,
      "phase": "02 · Page-aware source records",
      "snapshot": "",
      "command": "touch fixtures/chunks.json",
      "output": "Expected: empty fixtures/chunks.json created."
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Add the first labeled fixture passages",
      "path": "fixtures/chunks.json",
      "blockId": "fixtures/chunks.json#block1",
      "phase": "02 · Page-aware source records",
      "snapshot": "[\n{\"id\": \"E1\", \"file\": \"fixture-cache.pdf\", \"page\": 1, \"text\": \"Cache stores repeated query results in memory.\"},\n{\"id\": \"E2\", \"file\": \"fixture-index.pdf\", \"page\": 2, \"text\": \"Index maps keys to fast lookup.\"},\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Add vector and source-reference passages",
      "path": "fixtures/chunks.json",
      "blockId": "fixtures/chunks.json#block2",
      "phase": "02 · Page-aware source records",
      "snapshot": "[\n{\"id\": \"E1\", \"file\": \"fixture-cache.pdf\", \"page\": 1, \"text\": \"Cache stores repeated query results in memory.\"},\n{\"id\": \"E2\", \"file\": \"fixture-index.pdf\", \"page\": 2, \"text\": \"Index maps keys to fast lookup.\"},\n{\"id\": \"E3\", \"file\": \"fixture-embedding.pdf\", \"page\": 3, \"text\": \"Embedding converts text into a vector of numbers.\"},\n{\"id\": \"E4\", \"file\": \"fixture-evidence.pdf\", \"page\": 4, \"text\": \"Page references connect a passage to its original file.\"},\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Add search, model, backup and final lookup passages",
      "path": "fixtures/chunks.json",
      "blockId": "fixtures/chunks.json#block3",
      "phase": "02 · Page-aware source records",
      "snapshot": "[\n{\"id\": \"E1\", \"file\": \"fixture-cache.pdf\", \"page\": 1, \"text\": \"Cache stores repeated query results in memory.\"},\n{\"id\": \"E2\", \"file\": \"fixture-index.pdf\", \"page\": 2, \"text\": \"Index maps keys to fast lookup.\"},\n{\"id\": \"E3\", \"file\": \"fixture-embedding.pdf\", \"page\": 3, \"text\": \"Embedding converts text into a vector of numbers.\"},\n{\"id\": \"E4\", \"file\": \"fixture-evidence.pdf\", \"page\": 4, \"text\": \"Page references connect a passage to its original file.\"},\n{\"id\": \"E5\", \"file\": \"fixture-vector.pdf\", \"page\": 5, \"text\": \"Vector search compares candidates against a query.\"},\n{\"id\": \"E6\", \"file\": \"fixture-model.pdf\", \"page\": 6, \"text\": \"Model identity must match the embedding used at indexing time.\"},\n{\"id\": \"E7\", \"file\": \"fixture-backup.pdf\", \"page\": 7, \"text\": \"Backup copies protect data from accidental deletion.\"},\n{\"id\": \"E8\", \"file\": \"fixture-search.pdf\", \"page\": 8, \"text\": \"Index lookup narrows the query to relevant records.\"}\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/qa.jsonl",
      "kind": "file",
      "title": "Create a separate synthetic evaluation question set",
      "path": "fixtures/qa.jsonl",
      "blockId": null,
      "phase": "02 · Page-aware source records",
      "snapshot": "",
      "command": "touch fixtures/qa.jsonl",
      "output": "Expected: empty fixtures/qa.jsonl created."
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Add fixture questions 1–5",
      "path": "fixtures/qa.jsonl",
      "blockId": "fixtures/qa.jsonl#block1",
      "phase": "02 · Page-aware source records",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Add fixture questions 6–10",
      "path": "fixtures/qa.jsonl",
      "blockId": "fixtures/qa.jsonl#block2",
      "phase": "02 · Page-aware source records",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Add fixture questions 11–15",
      "path": "fixtures/qa.jsonl",
      "blockId": "fixtures/qa.jsonl#block3",
      "phase": "02 · Page-aware source records",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Add fixture questions 16–20",
      "path": "fixtures/qa.jsonl",
      "blockId": "fixtures/qa.jsonl#block4",
      "phase": "02 · Page-aware source records",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What protects data from accidental deletion?\", \"reference_answer\": \"Backup copies\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What risk do backup copies protect against?\", \"reference_answer\": \"Accidental deletion\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What narrows the query to relevant records?\", \"reference_answer\": \"Index lookup\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"What does index lookup narrow?\", \"reference_answer\": \"The query\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What are the target records in index lookup?\", \"reference_answer\": \"Relevant records\", \"gold_ids\": [\"E8\"]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Add fixture questions 21–25",
      "path": "fixtures/qa.jsonl",
      "blockId": "fixtures/qa.jsonl#block5",
      "phase": "02 · Page-aware source records",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What protects data from accidental deletion?\", \"reference_answer\": \"Backup copies\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What risk do backup copies protect against?\", \"reference_answer\": \"Accidental deletion\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What narrows the query to relevant records?\", \"reference_answer\": \"Index lookup\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"What does index lookup narrow?\", \"reference_answer\": \"The query\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What are the target records in index lookup?\", \"reference_answer\": \"Relevant records\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"What stores repeated results and what maps keys?\", \"reference_answer\": \"Cache stores repeated query results; index maps keys.\", \"gold_ids\": [\"E1\", \"E2\"]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"What converts text and what compares candidates?\", \"reference_answer\": \"Embedding converts text; vector search compares candidates.\", \"gold_ids\": [\"E3\", \"E5\"]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"What connects the passage and what must match the embedding?\", \"reference_answer\": \"Page references connect the source; model identity must match.\", \"gold_ids\": [\"E4\", \"E6\"]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"What protects data and what stores repeated results?\", \"reference_answer\": \"Backup copies protect data; cache stores repeated results.\", \"gold_ids\": [\"E7\", \"E1\"]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"What maps keys and what narrows queries?\", \"reference_answer\": \"Index maps keys; index lookup narrows the query.\", \"gold_ids\": [\"E2\", \"E8\"]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Add fixture questions 26–30",
      "path": "fixtures/qa.jsonl",
      "blockId": "fixtures/qa.jsonl#block6",
      "phase": "02 · Page-aware source records",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What protects data from accidental deletion?\", \"reference_answer\": \"Backup copies\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What risk do backup copies protect against?\", \"reference_answer\": \"Accidental deletion\", \"gold_ids\": [\"E7\"]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What narrows the query to relevant records?\", \"reference_answer\": \"Index lookup\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"What does index lookup narrow?\", \"reference_answer\": \"The query\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What are the target records in index lookup?\", \"reference_answer\": \"Relevant records\", \"gold_ids\": [\"E8\"]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"What stores repeated results and what maps keys?\", \"reference_answer\": \"Cache stores repeated query results; index maps keys.\", \"gold_ids\": [\"E1\", \"E2\"]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"What converts text and what compares candidates?\", \"reference_answer\": \"Embedding converts text; vector search compares candidates.\", \"gold_ids\": [\"E3\", \"E5\"]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"What connects the passage and what must match the embedding?\", \"reference_answer\": \"Page references connect the source; model identity must match.\", \"gold_ids\": [\"E4\", \"E6\"]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"What protects data and what stores repeated results?\", \"reference_answer\": \"Backup copies protect data; cache stores repeated results.\", \"gold_ids\": [\"E7\", \"E1\"]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"What maps keys and what narrows queries?\", \"reference_answer\": \"Index maps keys; index lookup narrows the query.\", \"gold_ids\": [\"E2\", \"E8\"]}\n{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"Which database version is installed?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"What is the model download size?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What port does Qdrant use?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q29\", \"kind\": \"unanswerable\", \"question\": \"What is the latency of the production search service?\", \"reference_answer\": null, \"gold_ids\": []}\n{\"id\": \"Q30\", \"kind\": \"unanswerable\", \"question\": \"Which actual PDF contains a security policy?\", \"reference_answer\": null, \"gold_ids\": []}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_retrieval/embeddings.py",
      "kind": "file",
      "title": "Create the local embedding adapter",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": null,
      "phase": "03 · Local embedding adapter",
      "snapshot": "",
      "command": "touch src/local_retrieval/embeddings.py",
      "output": "Expected: empty src/local_retrieval/embeddings.py created."
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Import numerical and SDK tools",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block1",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Define the fixed synthetic vocabulary",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block2",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Reuse one transformation for every document",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block3",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Bind an embedding provider to an identity",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block4",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Validate vector count before indexing",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block5",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Reject nonnumeric, nonfinite and zero vectors",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block6",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Enforce a single vector dimension",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block7",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Wrap document embedding calls safely",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block8",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        try:\n            with tracing_context(enabled=False):\n                vectors = self.raw.embed_documents(texts)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate(vectors, len(texts))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Wrap query embedding with the same checks",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block9",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        try:\n            with tracing_context(enabled=False):\n                vectors = self.raw.embed_documents(texts)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate(vectors, len(texts))\n\n    def embed_query(self, text: str) -> list[float]:\n        try:\n            with tracing_context(enabled=False):\n                vector = self.raw.embed_query(text)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate([vector], 1)[0]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Select the fixture or the real local model",
      "path": "src/local_retrieval/embeddings.py",
      "blockId": "src/local_retrieval/embeddings.py#block10",
      "phase": "03 · Local embedding adapter",
      "snapshot": "import math\nimport re\n\nfrom langchain_core.embeddings import Embeddings\nfrom langchain_ollama import OllamaEmbeddings\nfrom langsmith import tracing_context\n\nfrom .records import RetrievalError\n\n\nVOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")\n\n\nclass KeywordFixture(Embeddings):\n    def embed_query(self, text: str) -> list[float]:\n        words = re.findall(r\"[a-z]+\", text.lower())\n        return [float(words.count(word)) for word in VOCABULARY]\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        return [self.embed_query(text) for text in texts]\n\n\nclass CheckedEmbeddings(Embeddings):\n    def __init__(self, identity: str, raw: Embeddings):\n        self.identity = identity\n        self.raw = raw\n        self.dimension: int | None = None\n\n    def _validate(self, vectors: object, count: int) -> list[list[float]]:\n        if not isinstance(vectors, list) or len(vectors) != count:\n            raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")\n        output = []\n        dimension = self.dimension\n        for vector in vectors:\n            if not isinstance(vector, list) or not vector:\n                raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")\n            if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):\n                raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")\n            if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:\n                raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")\n            if dimension is None:\n                dimension = len(vector)\n            if len(vector) != dimension:\n                raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")\n            output.append([float(n) for n in vector])\n        self.dimension = dimension\n        return output\n\n    def embed_documents(self, texts: list[str]) -> list[list[float]]:\n        try:\n            with tracing_context(enabled=False):\n                vectors = self.raw.embed_documents(texts)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate(vectors, len(texts))\n\n    def embed_query(self, text: str) -> list[float]:\n        try:\n            with tracing_context(enabled=False):\n                vector = self.raw.embed_query(text)\n        except Exception:\n            raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None\n        return self._validate([vector], 1)[0]\n\n\ndef get_embeddings(*, fixture: bool = False) -> CheckedEmbeddings:\n    if fixture:\n        return CheckedEmbeddings(\"fixture:keywords-v1\", KeywordFixture())\n    raw = OllamaEmbeddings(\n        model=\"nomic-embed-text\", base_url=\"http://127.0.0.1:11434\",\n        client_kwargs={\"timeout\": 30, \"trust_env\": False},\n    )\n    return CheckedEmbeddings(\"ollama:nomic-embed-text\", raw)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_retrieval/retrieval.py",
      "kind": "file",
      "title": "Create the retrieval and vector index module",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": null,
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "",
      "command": "touch src/local_retrieval/retrieval.py",
      "output": "Expected: empty src/local_retrieval/retrieval.py created."
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Import the vector store and the actual chat contract",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block1",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Define an immutable index binding",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block2",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Define ranked evidence and retrieval output",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block3",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Keep chat selection and embedding identity separate",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block4",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Fingerprint the validated corpus",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block5",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Build metadata-rich LangChain documents",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block6",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Index the documents and record the vector width",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block7",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n    store = InMemoryVectorStore(embedder)\n    store.add_documents(documents, ids=[c.id for c in chunks])\n    if embedder.dimension is None:\n        raise RetrievalError(\"invalid_vector\", \"No embedding dimension established.\")\n    return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Validate the query and its embedding binding",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block8",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n    store = InMemoryVectorStore(embedder)\n    store.add_documents(documents, ids=[c.id for c in chunks])\n    if embedder.dimension is None:\n        raise RetrievalError(\"invalid_vector\", \"No embedding dimension established.\")\n    return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))\n\n\ndef retrieve(index: Index, query: str, embedder: CheckedEmbeddings, chat: Settings) -> SearchReply:\n    if not query.strip():\n        raise RetrievalError(\"empty_query\", \"Query cannot be empty.\")\n    if embedder is not index.embedder or embedder.identity != index.embedding_id or embedder.dimension != index.dimension:\n        raise RetrievalError(\"embedding_mismatch\", \"Use the original index embedding provider.\")\n    vector = embedder.embed_query(query)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Score and deterministically select the top six",
      "path": "src/local_retrieval/retrieval.py",
      "blockId": "src/local_retrieval/retrieval.py#block9",
      "phase": "04 · Bound vector index and retrieval",
      "snapshot": "import hashlib\nimport json\nfrom dataclasses import asdict, dataclass\n\nfrom langchain_core.documents import Document\nfrom langchain_core.vectorstores import InMemoryVectorStore\nfrom switchable_llm.config import Settings\n\nfrom .embeddings import CheckedEmbeddings\nfrom .records import Chunk, RetrievalError, parse_chunks\n\n\n@dataclass(frozen=True)\nclass Index:\n    store: InMemoryVectorStore\n    embedder: CheckedEmbeddings\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    count: int\n\n\n@dataclass(frozen=True)\nclass Hit:\n    id: str\n    file: str\n    page: int\n    text: str\n    score: float\n\n\n@dataclass(frozen=True)\nclass SearchReply:\n    chat_backend: str\n    embedding_id: str\n    dimension: int\n    corpus_sha256: str\n    hits: tuple[Hit, ...]\n\n\ndef corpus_hash(chunks: tuple[Chunk, ...]) -> str:\n    payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)\n    return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()\n\n\ndef build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:\n    chunks = parse_chunks([asdict(chunk) for chunk in chunks])\n    documents = [\n        Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})\n        for c in chunks\n    ]\n    store = InMemoryVectorStore(embedder)\n    store.add_documents(documents, ids=[c.id for c in chunks])\n    if embedder.dimension is None:\n        raise RetrievalError(\"invalid_vector\", \"No embedding dimension established.\")\n    return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))\n\n\ndef retrieve(index: Index, query: str, embedder: CheckedEmbeddings, chat: Settings) -> SearchReply:\n    if not query.strip():\n        raise RetrievalError(\"empty_query\", \"Query cannot be empty.\")\n    if embedder is not index.embedder or embedder.identity != index.embedding_id or embedder.dimension != index.dimension:\n        raise RetrievalError(\"embedding_mismatch\", \"Use the original index embedding provider.\")\n    vector = embedder.embed_query(query)\n    scored = index.store.similarity_search_with_score_by_vector(vector, k=index.count)\n    ranked = sorted(scored, key=lambda pair: (-float(pair[1]), pair[0].metadata[\"id\"]))[:6]\n    hits = tuple(\n        Hit(doc.metadata[\"id\"], doc.metadata[\"file\"], doc.metadata[\"page\"], doc.page_content, float(score))\n        for doc, score in ranked\n    )\n    return SearchReply(chat.backend, index.embedding_id, index.dimension, index.corpus_sha256, hits)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_retrieval/cli.py",
      "kind": "file",
      "title": "Create the installed command module",
      "path": "src/local_retrieval/cli.py",
      "blockId": null,
      "phase": "05 · CLI and examples",
      "snapshot": "",
      "command": "touch src/local_retrieval/cli.py",
      "output": "Expected: empty src/local_retrieval/cli.py created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import command and project interfaces",
      "path": "src/local_retrieval/cli.py",
      "blockId": "src/local_retrieval/cli.py#block1",
      "phase": "05 · CLI and examples",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Import the retrieval pipeline",
      "path": "src/local_retrieval/cli.py",
      "blockId": "src/local_retrieval/cli.py#block2",
      "phase": "05 · CLI and examples",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Declare the query, corpus and fixture options",
      "path": "src/local_retrieval/cli.py",
      "blockId": "src/local_retrieval/cli.py#block3",
      "phase": "05 · CLI and examples",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve page-linked chunks with local embeddings.\")\n    parser.add_argument(\"query\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Load real chat settings but never invoke chat",
      "path": "src/local_retrieval/cli.py",
      "blockId": "src/local_retrieval/cli.py#block4",
      "phase": "05 · CLI and examples",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve page-linked chunks with local embeddings.\")\n    parser.add_argument(\"query\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        chat = load_settings()\n        chunks = load_chunks(args.corpus)\n        embeddings = get_embeddings(fixture=args.fixture)\n        index = build_index(chunks, embeddings)\n        reply = retrieve(index, args.query, embeddings, chat)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Report controlled errors and ranked evidence",
      "path": "src/local_retrieval/cli.py",
      "blockId": "src/local_retrieval/cli.py#block5",
      "phase": "05 · CLI and examples",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom switchable_llm.config import BackendError, load_settings\n\nfrom .embeddings import get_embeddings\nfrom .records import RetrievalError, load_chunks\nfrom .retrieval import build_index, retrieve\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve page-linked chunks with local embeddings.\")\n    parser.add_argument(\"query\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        chat = load_settings()\n        chunks = load_chunks(args.corpus)\n        embeddings = get_embeddings(fixture=args.fixture)\n        index = build_index(chunks, embeddings)\n        reply = retrieve(index, args.query, embeddings, chat)\n    except (RetrievalError, BackendError) as error:\n        print(f\"Error [{error.code}]: {error}\", file=sys.stderr)\n        return 1\n    payload = asdict(reply)\n    for hit in payload[\"hits\"]:\n        hit[\"score\"] = round(hit[\"score\"], 6)\n    print(json.dumps(payload, ensure_ascii=False, indent=2))\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_retrieval.py",
      "kind": "file",
      "title": "Create independent retrieval contract tests",
      "path": "tests/test_retrieval.py",
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": "",
      "command": "touch tests/test_retrieval.py",
      "output": "Expected: empty tests/test_retrieval.py created."
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Import test and HTTP helpers",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block1",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Import the tested public retrieval interfaces",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block2",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Create a reusable real-index test fixture",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block3",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Verify the hand-checkable top-six ranking",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block4",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Test independent chat configurations with one index",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block5",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Compare exact retrieval results across backend labels",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block6",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Reject different embedding instances and identifiers",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block7",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Reject malformed vector outputs",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block8",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Reject blank queries before invoking embeddings",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block9",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Check malformed or duplicate source records",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block10",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Verify synthetic evaluation labels and corpus links",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block11",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Use a real Ollama embedding SDK with mock HTTP",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block12",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Return synthetic wire vectors and inject the transport",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block13",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Verify real SDK indexing and query paths",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block14",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    embedder = get_embeddings()\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    index = build_index(chunks, embedder)\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert reply.embedding_id == \"ollama:nomic-embed-text\"\n    assert reply.hits[0].id == \"E8\" and len(calls) == 2\n    assert calls == [[c.text for c in chunks], [\"index query\"]]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Simulate absence of the local daemon",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block15",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    embedder = get_embeddings()\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    index = build_index(chunks, embedder)\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert reply.embedding_id == \"ollama:nomic-embed-text\"\n    assert reply.hits[0].id == \"E8\" and len(calls) == 2\n    assert calls == [[c.text for c in chunks], [\"index query\"]]\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = module.OllamaEmbeddings\n    def handler(request):\n        raise httpx.ConnectError(\"fixture refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Confirm no fallback after the SDK failure",
      "path": "tests/test_retrieval.py",
      "blockId": "tests/test_retrieval.py#block16",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport httpx\nimport pytest\n\nfrom switchable_llm.config import Settings, load_settings\n\nfrom local_retrieval import embeddings as module\nfrom local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks, parse_chunks\nfrom local_retrieval.retrieval import build_index, retrieve\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nLOCAL = Settings(\"local\", \"llama3.1:8b\")\n\n\n@pytest.fixture\ndef indexed():\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    embedder = get_embeddings(fixture=True)\n    return build_index(chunks, embedder), embedder\n\n\ndef test_top_six(indexed):\n    index, embedder = indexed\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]\n    assert reply.hits[0].score == pytest.approx(1.0)\n    assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)\n    assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"\n\n\ndef test_chat_backend_independence(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    local = retrieve(index, \"index query\", embedder, load_settings())\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    api = retrieve(index, \"index query\", embedder, load_settings())\n    assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")\n    assert local.hits == api.hits\n    assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256\n    assert local.embedding_id == api.embedding_id == index.embedding_id\n\n\n@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])\ndef test_incompatible_provider(indexed, identity):\n    index, _ = indexed\n    other = CheckedEmbeddings(identity, KeywordFixture())\n    other.dimension = index.dimension\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", other, LOCAL)\n    assert caught.value.code == \"embedding_mismatch\"\n\n\n@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])\ndef test_invalid_query_vectors(indexed, monkeypatch, vector):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)\n    with pytest.raises(RetrievalError) as caught:\n        retrieve(index, \"index query\", embedder, LOCAL)\n    assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}\n\n\ndef test_blank_query_does_not_embed(indexed, monkeypatch):\n    index, embedder = indexed\n    monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))\n    with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):\n        retrieve(index, \"   \", embedder, LOCAL)\n\n\n@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],\n    [{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])\ndef test_invalid_corpus(raw):\n    with pytest.raises(RetrievalError) as caught:\n        parse_chunks(raw)\n    assert caught.value.code == \"invalid_corpus\"\n\n\ndef test_synthetic_question_set():\n    ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}\n    rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 30\n    assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]\n    assert all(set(r[\"gold_ids\"]) <= ids for r in rows)\n    assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = module.OllamaEmbeddings\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"nomic-embed-text\"\n        calls.append(payload[\"input\"])\n        vectors = KeywordFixture().embed_documents(payload[\"input\"])\n        return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})\n    def factory(**kwargs):\n        assert kwargs[\"client_kwargs\"][\"trust_env\"] is False\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    embedder = get_embeddings()\n    chunks = load_chunks(FIXTURES / \"chunks.json\")\n    index = build_index(chunks, embedder)\n    reply = retrieve(index, \"index query\", embedder, LOCAL)\n    assert reply.embedding_id == \"ollama:nomic-embed-text\"\n    assert reply.hits[0].id == \"E8\" and len(calls) == 2\n    assert calls == [[c.text for c in chunks], [\"index query\"]]\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = module.OllamaEmbeddings\n    def handler(request):\n        raise httpx.ConnectError(\"fixture refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)\n    with pytest.raises(RetrievalError) as caught:\n        build_index(load_chunks(FIXTURES / \"chunks.json\"), get_embeddings())\n    assert caught.value.code == \"embedding_failed\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "setup",
      "title": "Inspect the authored files",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.json\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/chunks.json\nfixtures/qa.jsonl\nsrc/local_retrieval/__init__.py\nsrc/local_retrieval/cli.py\nsrc/local_retrieval/embeddings.py\nsrc/local_retrieval/records.py\nsrc/local_retrieval/retrieval.py\ntests/test_retrieval.py"
    },
    {
      "id": "step:81",
      "kind": "setup",
      "title": "Inspect the declared dependencies",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-retrieval\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"switchable-llm==0.1.0\",\n    \"langchain-core==0.3.86\",\n    \"langchain-ollama==0.3.10\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n    \"numpy==2.4.1\",\n]\n\n[tool.uv.sources]\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nlocal-retrieve = \"local_retrieval.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Lock the dependency graph",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Observed: 49 packages resolved; uv.lock generated."
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Install the isolated environment",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: locked environment installed; local-retrieval and switchable-llm installed."
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Inspect the environment",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests, uv.lock."
    },
    {
      "id": "step:85",
      "kind": "setup",
      "title": "Run the default local configuration",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
      "output": "{\n  \"chat_backend\": \"local\",\n  \"embedding_id\": \"fixture:keywords-v1\",\n  \"dimension\": 8,\n  \"corpus_sha256\": \"9ca05f179cf5592cdaf9187821273dd8d5c716dfce1566a30410aa305c8cd822\",\n  \"hits\": [\n    {\n      \"id\": \"E8\",\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"score\": 0.707107\n    },\n    {\n      \"id\": \"E1\",\n      \"file\": \"fixture-cache.pdf\",\n      \"page\": 1,\n      \"text\": \"Cache stores repeated query results in memory.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E5\",\n      \"file\": \"fixture-vector.pdf\",\n      \"page\": 5,\n      \"text\": \"Vector search compares candidates against a query.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E3\",\n      \"file\": \"fixture-embedding.pdf\",\n      \"page\": 3,\n      \"text\": \"Embedding converts text into a vector of numbers.\",\n      \"score\": 0.0\n    },\n    {\n      \"id\": \"E4\",\n      \"file\": \"fixture-evidence.pdf\",\n      \"page\": 4,\n      \"text\": \"Page references connect a passage to its original file.\",\n      \"score\": 0.0\n    }\n  ]\n}"
    },
    {
      "id": "step:86",
      "kind": "setup",
      "title": "Switch chat configuration without changing retrieval",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
      "output": "{\n  \"chat_backend\": \"api\",\n  \"embedding_id\": \"fixture:keywords-v1\",\n  \"dimension\": 8,\n  \"corpus_sha256\": \"9ca05f179cf5592cdaf9187821273dd8d5c716dfce1566a30410aa305c8cd822\",\n  \"hits\": [\n    {\n      \"id\": \"E8\",\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"score\": 0.707107\n    },\n    {\n      \"id\": \"E1\",\n      \"file\": \"fixture-cache.pdf\",\n      \"page\": 1,\n      \"text\": \"Cache stores repeated query results in memory.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E5\",\n      \"file\": \"fixture-vector.pdf\",\n      \"page\": 5,\n      \"text\": \"Vector search compares candidates against a query.\",\n      \"score\": 0.5\n    },\n    {\n      \"id\": \"E3\",\n      \"file\": \"fixture-embedding.pdf\",\n      \"page\": 3,\n      \"text\": \"Embedding converts text into a vector of numbers.\",\n      \"score\": 0.0\n    },\n    {\n      \"id\": \"E4\",\n      \"file\": \"fixture-evidence.pdf\",\n      \"page\": 4,\n      \"text\": \"Page references connect a passage to its original file.\",\n      \"score\": 0.0\n    }\n  ]\n}"
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Reject a blank query",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"   \"",
      "output": "Error [empty_query]: Query cannot be empty."
    },
    {
      "id": "step:88",
      "kind": "setup",
      "title": "Reject a zero-norm synthetic query",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"unseen\"",
      "output": "Error [invalid_vector]: Embedding norm must be finite and nonzero."
    },
    {
      "id": "step:89",
      "kind": "setup",
      "title": "Reject a missing corpus file",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/absent.json --fixture \"index query\"",
      "output": "Error [invalid_corpus]: Cannot read the corpus JSON."
    },
    {
      "id": "step:90",
      "kind": "setup",
      "title": "Run the automated retrieval contract tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "16 passed (actual verified result; timing varies)."
    },
    {
      "id": "step:91",
      "kind": "setup",
      "title": "Optional: start Ollama locally",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "ollama serve",
      "output": "Expected only if Ollama is installed and not running: local daemon listens. Not executed."
    },
    {
      "id": "step:92",
      "kind": "setup",
      "title": "Optional: obtain the local embedding model",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "ollama pull nomic-embed-text",
      "output": "Expected with consent, storage and network: model download or confirmation. Not executed."
    },
    {
      "id": "step:93",
      "kind": "setup",
      "title": "Optional: use actual local embeddings",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json \"index query\"",
      "output": "Expected with a running daemon and model: six page-aware hits, ollama:nomic-embed-text identity and real dimension; ranking varies. Not verified against actual model."
    },
    {
      "id": "step:94",
      "kind": "result",
      "title": "Your finished page-aware retrieval baseline",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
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
      "from": "src/local_retrieval/records.py#block7",
      "to": "src/local_retrieval/records.py#block4",
      "evidence": "load_chunks validates decoded JSON via parse_chunks."
    },
    {
      "from": "src/local_retrieval/records.py#block4",
      "to": "src/local_retrieval/records.py#block3",
      "evidence": "parse_chunks constructs a Chunk after validation."
    },
    {
      "from": "src/local_retrieval/embeddings.py#block8",
      "to": "src/local_retrieval/embeddings.py#block6",
      "evidence": "embed_documents validates the returned batch."
    },
    {
      "from": "src/local_retrieval/embeddings.py#block9",
      "to": "src/local_retrieval/embeddings.py#block6",
      "evidence": "embed_query validates a single returned vector."
    },
    {
      "from": "src/local_retrieval/embeddings.py#block10",
      "to": "src/local_retrieval/embeddings.py#block4",
      "evidence": "get_embeddings returns CheckedEmbeddings."
    },
    {
      "from": "src/local_retrieval/embeddings.py#block10",
      "to": "src/local_retrieval/embeddings.py#block2",
      "evidence": "Fixture mode creates KeywordFixture."
    },
    {
      "from": "src/local_retrieval/retrieval.py#block6",
      "to": "src/local_retrieval/records.py#block3",
      "evidence": "Document values originate from Chunk fields."
    },
    {
      "from": "src/local_retrieval/retrieval.py#block7",
      "to": "src/local_retrieval/retrieval.py#block6",
      "evidence": "The memory store receives the constructed Document records."
    },
    {
      "from": "src/local_retrieval/retrieval.py#block7",
      "to": "src/local_retrieval/retrieval.py#block5",
      "evidence": "The returned Index stores corpus_hash(chunks)."
    },
    {
      "from": "src/local_retrieval/retrieval.py#block7",
      "to": "src/local_retrieval/retrieval.py#block2",
      "evidence": "build_index returns an Index."
    },
    {
      "from": "src/local_retrieval/retrieval.py#block8",
      "to": "src/local_retrieval/embeddings.py#block9",
      "evidence": "retrieve invokes the bound embedder query path."
    },
    {
      "from": "src/local_retrieval/retrieval.py#block9",
      "to": "src/local_retrieval/retrieval.py#block3",
      "evidence": "Ranked documents become Hit values."
    },
    {
      "from": "src/local_retrieval/retrieval.py#block9",
      "to": "src/local_retrieval/retrieval.py#block4",
      "evidence": "The hits are returned in SearchReply."
    },
    {
      "from": "src/local_retrieval/cli.py#block4",
      "to": "src/local_retrieval/records.py#block7",
      "evidence": "CLI calls load_chunks."
    },
    {
      "from": "src/local_retrieval/cli.py#block4",
      "to": "src/local_retrieval/embeddings.py#block10",
      "evidence": "CLI calls get_embeddings."
    },
    {
      "from": "src/local_retrieval/cli.py#block4",
      "to": "src/local_retrieval/retrieval.py#block7",
      "evidence": "CLI builds the index before ranking."
    },
    {
      "from": "src/local_retrieval/cli.py#block4",
      "to": "src/local_retrieval/retrieval.py#block8",
      "evidence": "CLI invokes retrieve."
    },
    {
      "from": "tests/test_retrieval.py#block4",
      "to": "src/local_retrieval/retrieval.py#block9",
      "evidence": "Test asserts the exact ordered evidence IDs."
    },
    {
      "from": "tests/test_retrieval.py#block7",
      "to": "src/local_retrieval/retrieval.py#block8",
      "evidence": "Test asserts rejection from retrieve."
    },
    {
      "from": "tests/test_retrieval.py#block12",
      "to": "src/local_retrieval/embeddings.py#block10",
      "evidence": "Test uses the real SDK with a mock HTTP transport."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": [],
  "legacyIdMap": {}
};
