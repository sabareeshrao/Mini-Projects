window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m05-persistent-qdrant-index-1",
  "palette": {
    "Set up the index package": "#65c9a8",
    "Define the collection and source contract": "#efb675",
    "Persist and inspect real Qdrant points": "#8aa9ef",
    "Create the local command interface": "#d2a1e6",
    "Run the local persistent index": "#ffab86",
    "Verify the index contract": "#77c7b8",
    "Verify the Docker-backed service": "#a3d5ef",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Set up the index package": "Set up the index package",
    "Define the collection and source contract": "Define the collection and source contract",
    "Persist and inspect real Qdrant points": "Persist and inspect real Qdrant points",
    "Create the local command interface": "Create the local command interface",
    "Run the local persistent index": "Run the local persistent index",
    "Verify the index contract": "Verify the index contract",
    "Verify the Docker-backed service": "Verify the Docker-backed service",
    "Final output": "Final output",
    "Learning review": "Learning review"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Index contract": "#8aa9ef",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d",
    "Service lifecycle": "#83cbb3"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package and source dependencies",
    "Index contract": "Model and provenance mapping",
    "Application": "Persistent index and CLI",
    "Testing": "Real disk-mode regression checks",
    "Service lifecycle": "Pinned real Docker service assertions"
  },
  "manifest": {
    ".gitignore": {
      "primary": "Set up the index package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": ".gitignore#block1",
          "name": "Exclude generated data and environments",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Set up the index package",
          "kind": "config",
          "comment": "Exclude generated data and environments"
        }
      ]
    },
    "pyproject.toml": {
      "primary": "Set up the index package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Define the new Python distribution",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Set up the index package",
          "kind": "config",
          "comment": "Define the new Python distribution"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Pin the real embedding, LlamaIndex adapter and Qdrant client",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Set up the index package",
          "kind": "config",
          "comment": "Pin the real embedding, LlamaIndex adapter and Qdrant client"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Expose a command and discover source modules",
          "start": 15,
          "end": 19,
          "highlight": [
            [
              15,
              19
            ]
          ],
          "domain": "Set up the index package",
          "kind": "config",
          "comment": "Expose a command and discover source modules"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Link all original sibling dependencies and pytest",
          "start": 21,
          "end": 28,
          "highlight": [
            [
              21,
              28
            ]
          ],
          "domain": "Set up the index package",
          "kind": "config",
          "comment": "Link all original sibling dependencies and pytest"
        }
      ]
    },
    "src/qdrant_document_index/__init__.py": {
      "primary": "Set up the index package",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/qdrant_document_index/__init__.py#block1",
          "name": "Publish the index interface version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Set up the index package",
          "kind": "method",
          "comment": "Publish the index interface version"
        }
      ]
    },
    "src/qdrant_document_index/index.py": {
      "primary": "Define the collection and source contract",
      "layer": "Index contract",
      "blocks": [
        {
          "id": "src/qdrant_document_index/index.py#block1",
          "name": "Import the actual vector database interfaces",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Import the actual vector database interfaces"
        },
        {
          "id": "src/qdrant_document_index/index.py#block2",
          "name": "Reuse the previous typed embeddings and name the storage schema",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Reuse the previous typed embeddings and name the storage schema"
        },
        {
          "id": "src/qdrant_document_index/index.py#block3",
          "name": "Validate a collection model contract",
          "start": 16,
          "end": 24,
          "highlight": [
            [
              16,
              24
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Validate a collection model contract"
        },
        {
          "id": "src/qdrant_document_index/index.py#block4",
          "name": "Expose persisted collection identity metadata",
          "start": 25,
          "end": 28,
          "highlight": [
            [
              25,
              28
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Expose persisted collection identity metadata"
        },
        {
          "id": "src/qdrant_document_index/index.py#block5",
          "name": "Reject incompatible vectors before normalization",
          "start": 30,
          "end": 35,
          "highlight": [
            [
              30,
              35
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Reject incompatible vectors before normalization"
        },
        {
          "id": "src/qdrant_document_index/index.py#block6",
          "name": "Derive deterministic Qdrant point UUIDs",
          "start": 38,
          "end": 41,
          "highlight": [
            [
              38,
              41
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Derive deterministic Qdrant point UUIDs"
        },
        {
          "id": "src/qdrant_document_index/index.py#block7",
          "name": "Validate the original chunk location and span",
          "start": 44,
          "end": 49,
          "highlight": [
            [
              44,
              49
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Validate the original chunk location and span"
        },
        {
          "id": "src/qdrant_document_index/index.py#block8",
          "name": "Preserve source metadata in a real TextNode",
          "start": 50,
          "end": 54,
          "highlight": [
            [
              50,
              54
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Preserve source metadata in a real TextNode"
        },
        {
          "id": "src/qdrant_document_index/index.py#block9",
          "name": "Define an immutable source-aware lookup result",
          "start": 57,
          "end": 64,
          "highlight": [
            [
              57,
              64
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Define an immutable source-aware lookup result"
        },
        {
          "id": "src/qdrant_document_index/index.py#block10",
          "name": "Complete the result with exact text and cosine score",
          "start": 65,
          "end": 67,
          "highlight": [
            [
              65,
              67
            ]
          ],
          "domain": "Define the collection and source contract",
          "kind": "method",
          "comment": "Complete the result with exact text and cosine score"
        },
        {
          "id": "src/qdrant_document_index/index.py#block11",
          "name": "Open an existing collection or require explicit seeding",
          "start": 70,
          "end": 75,
          "highlight": [
            [
              70,
              75
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Open an existing collection or require explicit seeding"
        },
        {
          "id": "src/qdrant_document_index/index.py#block12",
          "name": "Create a named cosine collection and attach its model identity",
          "start": 76,
          "end": 83,
          "highlight": [
            [
              76,
              83
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Create a named cosine collection and attach its model identity"
        },
        {
          "id": "src/qdrant_document_index/index.py#block13",
          "name": "Read back and validate persistent collection metadata",
          "start": 85,
          "end": 91,
          "highlight": [
            [
              85,
              91
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Read back and validate persistent collection metadata"
        },
        {
          "id": "src/qdrant_document_index/index.py#block14",
          "name": "Independently check actual vector dimensions and distance",
          "start": 92,
          "end": 94,
          "highlight": [
            [
              92,
              94
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Independently check actual vector dimensions and distance"
        },
        {
          "id": "src/qdrant_document_index/index.py#block15",
          "name": "Validate an entire batch then upsert through LlamaIndex",
          "start": 96,
          "end": 103,
          "highlight": [
            [
              96,
              103
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Validate an entire batch then upsert through LlamaIndex"
        },
        {
          "id": "src/qdrant_document_index/index.py#block16",
          "name": "Call the store and request an exact database count",
          "start": 104,
          "end": 108,
          "highlight": [
            [
              104,
              108
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Call the store and request an exact database count"
        },
        {
          "id": "src/qdrant_document_index/index.py#block17",
          "name": "Check stored payload identity when reading",
          "start": 110,
          "end": 114,
          "highlight": [
            [
              110,
              114
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Check stored payload identity when reading"
        },
        {
          "id": "src/qdrant_document_index/index.py#block18",
          "name": "Inspect a real sample point without downloading the vector",
          "start": 116,
          "end": 123,
          "highlight": [
            [
              116,
              123
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Inspect a real sample point without downloading the vector"
        },
        {
          "id": "src/qdrant_document_index/index.py#block19",
          "name": "Return collection metadata, count and sample provenance",
          "start": 124,
          "end": 127,
          "highlight": [
            [
              124,
              127
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Return collection metadata, count and sample provenance"
        },
        {
          "id": "src/qdrant_document_index/index.py#block20",
          "name": "Issue a minimal one-result lookup for persistence verification",
          "start": 129,
          "end": 134,
          "highlight": [
            [
              129,
              134
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Issue a minimal one-result lookup for persistence verification"
        },
        {
          "id": "src/qdrant_document_index/index.py#block21",
          "name": "Return the matched original chunk and its database score",
          "start": 135,
          "end": 139,
          "highlight": [
            [
              135,
              139
            ]
          ],
          "domain": "Persist and inspect real Qdrant points",
          "kind": "method",
          "comment": "Return the matched original chunk and its database score"
        }
      ]
    },
    "src/qdrant_document_index/cli.py": {
      "primary": "Create the local command interface",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/qdrant_document_index/cli.py#block1",
          "name": "Import CLI and JSON serialization utilities",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Import CLI and JSON serialization utilities"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block2",
          "name": "Import the previous real encoder and actual index implementation",
          "start": 8,
          "end": 15,
          "highlight": [
            [
              8,
              15
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Import the previous real encoder and actual index implementation"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block3",
          "name": "Connect to real local disk mode or an explicit localhost service",
          "start": 18,
          "end": 25,
          "highlight": [
            [
              18,
              25
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Connect to real local disk mode or an explicit localhost service"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block4",
          "name": "Create the network client with a bounded timeout",
          "start": 26,
          "end": 26,
          "highlight": [
            [
              26,
              26
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Create the network client with a bounded timeout"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block5",
          "name": "Declare seed, inspect and lookup commands with storage options",
          "start": 29,
          "end": 35,
          "highlight": [
            [
              29,
              35
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Declare seed, inspect and lookup commands with storage options"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block6",
          "name": "Choose fixture geometry or actual BGE model mode",
          "start": 36,
          "end": 42,
          "highlight": [
            [
              36,
              42
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Choose fixture geometry or actual BGE model mode"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block7",
          "name": "Open a compatible collection before reading or seeding",
          "start": 43,
          "end": 50,
          "highlight": [
            [
              43,
              50
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Open a compatible collection before reading or seeding"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block8",
          "name": "Reuse original chunks, embed them and write through the index",
          "start": 51,
          "end": 58,
          "highlight": [
            [
              51,
              58
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Reuse original chunks, embed them and write through the index"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block9",
          "name": "Encode lookup input and report controlled failures",
          "start": 59,
          "end": 65,
          "highlight": [
            [
              59,
              65
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Encode lookup input and report controlled failures"
        },
        {
          "id": "src/qdrant_document_index/cli.py#block10",
          "name": "Close the storage client regardless of exit path",
          "start": 66,
          "end": 73,
          "highlight": [
            [
              66,
              73
            ]
          ],
          "domain": "Create the local command interface",
          "kind": "method",
          "comment": "Close the storage client regardless of exit path"
        }
      ]
    },
    "tests/test_index.py": {
      "primary": "Verify the index contract",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_index.py#block1",
          "name": "Import isolated database test tools",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Import isolated database test tools"
        },
        {
          "id": "tests/test_index.py#block2",
          "name": "Import original fixture records and the actual index API",
          "start": 7,
          "end": 13,
          "highlight": [
            [
              7,
              13
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Import original fixture records and the actual index API"
        },
        {
          "id": "tests/test_index.py#block3",
          "name": "Generate actual embedded chunks for each test",
          "start": 16,
          "end": 18,
          "highlight": [
            [
              16,
              18
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Generate actual embedded chunks for each test"
        },
        {
          "id": "tests/test_index.py#block4",
          "name": "Open and close a fresh disk store per test",
          "start": 21,
          "end": 25,
          "highlight": [
            [
              21,
              25
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Open and close a fresh disk store per test"
        },
        {
          "id": "tests/test_index.py#block5",
          "name": "Create a model-checked collection for each test",
          "start": 28,
          "end": 30,
          "highlight": [
            [
              28,
              30
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Create a model-checked collection for each test"
        },
        {
          "id": "tests/test_index.py#block6",
          "name": "Assert the node preserves identities and physical provenance",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Assert the node preserves identities and physical provenance"
        },
        {
          "id": "tests/test_index.py#block7",
          "name": "Assert unchanged source content and normalized vector",
          "start": 41,
          "end": 42,
          "highlight": [
            [
              41,
              42
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Assert unchanged source content and normalized vector"
        },
        {
          "id": "tests/test_index.py#block8",
          "name": "Write and inspect three real points",
          "start": 45,
          "end": 50,
          "highlight": [
            [
              45,
              50
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Write and inspect three real points"
        },
        {
          "id": "tests/test_index.py#block9",
          "name": "Check the top match and original source text",
          "start": 51,
          "end": 54,
          "highlight": [
            [
              51,
              54
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Check the top match and original source text"
        },
        {
          "id": "tests/test_index.py#block10",
          "name": "Prove repeated seeding is idempotent",
          "start": 57,
          "end": 60,
          "highlight": [
            [
              57,
              60
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Prove repeated seeding is idempotent"
        },
        {
          "id": "tests/test_index.py#block11",
          "name": "Persist a collection and capture its inspection before close",
          "start": 63,
          "end": 68,
          "highlight": [
            [
              63,
              68
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Persist a collection and capture its inspection before close"
        },
        {
          "id": "tests/test_index.py#block12",
          "name": "Reopen the same directory without seeding again",
          "start": 69,
          "end": 72,
          "highlight": [
            [
              69,
              72
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reopen the same directory without seeding again"
        },
        {
          "id": "tests/test_index.py#block13",
          "name": "Reject different model identity even with identical dimensions",
          "start": 75,
          "end": 79,
          "highlight": [
            [
              75,
              79
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reject different model identity even with identical dimensions"
        },
        {
          "id": "tests/test_index.py#block14",
          "name": "Reject a changed collection dimension",
          "start": 82,
          "end": 84,
          "highlight": [
            [
              82,
              84
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reject a changed collection dimension"
        },
        {
          "id": "tests/test_index.py#block15",
          "name": "Refuse a legacy collection without the model contract",
          "start": 87,
          "end": 90,
          "highlight": [
            [
              87,
              90
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Refuse a legacy collection without the model contract"
        },
        {
          "id": "tests/test_index.py#block16",
          "name": "Reject an unexpected named vector layout",
          "start": 93,
          "end": 97,
          "highlight": [
            [
              93,
              97
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reject an unexpected named vector layout"
        },
        {
          "id": "tests/test_index.py#block17",
          "name": "Refuse a mismatched distance metric",
          "start": 100,
          "end": 104,
          "highlight": [
            [
              100,
              104
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Refuse a mismatched distance metric"
        },
        {
          "id": "tests/test_index.py#block18",
          "name": "Validate all embedded chunks before any batch write",
          "start": 107,
          "end": 111,
          "highlight": [
            [
              107,
              111
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Validate all embedded chunks before any batch write"
        },
        {
          "id": "tests/test_index.py#block19",
          "name": "Reject duplicate source IDs within a batch",
          "start": 114,
          "end": 117,
          "highlight": [
            [
              114,
              117
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reject duplicate source IDs within a batch"
        },
        {
          "id": "tests/test_index.py#block20",
          "name": "Reject zero vectors before storage",
          "start": 120,
          "end": 124,
          "highlight": [
            [
              120,
              124
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reject zero vectors before storage"
        },
        {
          "id": "tests/test_index.py#block21",
          "name": "Handle a compatible empty collection explicitly",
          "start": 127,
          "end": 131,
          "highlight": [
            [
              127,
              131
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Handle a compatible empty collection explicitly"
        },
        {
          "id": "tests/test_index.py#block22",
          "name": "Refuse queries with model or vector length mismatch",
          "start": 134,
          "end": 139,
          "highlight": [
            [
              134,
              139
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Refuse queries with model or vector length mismatch"
        },
        {
          "id": "tests/test_index.py#block23",
          "name": "Reject malformed source page, offsets and chunk IDs",
          "start": 142,
          "end": 147,
          "highlight": [
            [
              142,
              147
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reject malformed source page, offsets and chunk IDs"
        },
        {
          "id": "tests/test_index.py#block24",
          "name": "Reject network targets outside explicit loopback",
          "start": 150,
          "end": 153,
          "highlight": [
            [
              150,
              153
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Reject network targets outside explicit loopback"
        },
        {
          "id": "tests/test_index.py#block25",
          "name": "Detect corrupted stored model payload during inspection",
          "start": 156,
          "end": 160,
          "highlight": [
            [
              156,
              160
            ]
          ],
          "domain": "Verify the index contract",
          "kind": "method",
          "comment": "Detect corrupted stored model payload during inspection"
        }
      ]
    },
    "scripts/service-cycle.sh": {
      "primary": "Verify the Docker-backed service",
      "layer": "Service lifecycle",
      "blocks": [
        {
          "id": "scripts/service-cycle.sh#block1",
          "name": "Select the pinned unprivileged Qdrant image and unique resources",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Select the pinned unprivileged Qdrant image and unique resources"
        },
        {
          "id": "scripts/service-cycle.sh#block2",
          "name": "Prepare the dedicated Qdrant container and cleanup trap",
          "start": 9,
          "end": 17,
          "highlight": [
            [
              9,
              17
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Prepare the dedicated Qdrant container and cleanup trap"
        },
        {
          "id": "scripts/service-cycle.sh#block3",
          "name": "Resolve the loopback port and poll the actual readiness endpoint",
          "start": 19,
          "end": 26,
          "highlight": [
            [
              19,
              26
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Resolve the loopback port and poll the actual readiness endpoint"
        },
        {
          "id": "scripts/service-cycle.sh#block4",
          "name": "Fail with database logs if readiness never succeeds",
          "start": 27,
          "end": 31,
          "highlight": [
            [
              27,
              31
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Fail with database logs if readiness never succeeds"
        },
        {
          "id": "scripts/service-cycle.sh#block5",
          "name": "Launch the actual Qdrant service using its persistent volume",
          "start": 33,
          "end": 39,
          "highlight": [
            [
              33,
              39
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Launch the actual Qdrant service using its persistent volume"
        },
        {
          "id": "scripts/service-cycle.sh#block6",
          "name": "Inspect the real runtime user and restricted privileges",
          "start": 41,
          "end": 48,
          "highlight": [
            [
              41,
              48
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Inspect the real runtime user and restricted privileges"
        },
        {
          "id": "scripts/service-cycle.sh#block7",
          "name": "Verify the sole loopback port and mounted data volume",
          "start": 49,
          "end": 56,
          "highlight": [
            [
              49,
              56
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Verify the sole loopback port and mounted data volume"
        },
        {
          "id": "scripts/service-cycle.sh#block8",
          "name": "Read actual logs and seed three real BGE points through HTTP",
          "start": 57,
          "end": 62,
          "highlight": [
            [
              57,
              62
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Read actual logs and seed three real BGE points through HTTP"
        },
        {
          "id": "scripts/service-cycle.sh#block9",
          "name": "Perform actual semantic lookup against the server",
          "start": 64,
          "end": 70,
          "highlight": [
            [
              64,
              70
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Perform actual semantic lookup against the server"
        },
        {
          "id": "scripts/service-cycle.sh#block10",
          "name": "Reject incompatible seeding against the live collection",
          "start": 72,
          "end": 77,
          "highlight": [
            [
              72,
              77
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Reject incompatible seeding against the live collection"
        },
        {
          "id": "scripts/service-cycle.sh#block11",
          "name": "Restart the same database container and compare lookup",
          "start": 79,
          "end": 84,
          "highlight": [
            [
              79,
              84
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Restart the same database container and compare lookup"
        },
        {
          "id": "scripts/service-cycle.sh#block12",
          "name": "Remove and recreate Qdrant with the same named volume",
          "start": 86,
          "end": 90,
          "highlight": [
            [
              86,
              90
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Remove and recreate Qdrant with the same named volume"
        },
        {
          "id": "scripts/service-cycle.sh#block13",
          "name": "Verify count, provenance and lookup after recreation",
          "start": 91,
          "end": 95,
          "highlight": [
            [
              91,
              95
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Verify count, provenance and lookup after recreation"
        },
        {
          "id": "scripts/service-cycle.sh#block14",
          "name": "Clean only disposable resources and report seven real checkpoints",
          "start": 97,
          "end": 104,
          "highlight": [
            [
              97,
              104
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Clean only disposable resources and report seven real checkpoints"
        },
        {
          "id": "scripts/service-cycle.sh#block15",
          "name": "Report the actual service lifecycle verification summary",
          "start": 105,
          "end": 106,
          "highlight": [
            [
              105,
              106
            ]
          ],
          "domain": "Verify the Docker-backed service",
          "kind": "method",
          "comment": "Report the actual service lifecycle verification summary"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Set up the index package",
      "ids": [
        ".gitignore#block1",
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "src/qdrant_document_index/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define the collection and source contract",
      "ids": [
        "src/qdrant_document_index/index.py#block1",
        "src/qdrant_document_index/index.py#block2",
        "src/qdrant_document_index/index.py#block3",
        "src/qdrant_document_index/index.py#block4",
        "src/qdrant_document_index/index.py#block5",
        "src/qdrant_document_index/index.py#block6",
        "src/qdrant_document_index/index.py#block7",
        "src/qdrant_document_index/index.py#block8",
        "src/qdrant_document_index/index.py#block9",
        "src/qdrant_document_index/index.py#block10"
      ]
    },
    {
      "name": "03 · Persist and inspect real Qdrant points",
      "ids": [
        "src/qdrant_document_index/index.py#block11",
        "src/qdrant_document_index/index.py#block12",
        "src/qdrant_document_index/index.py#block13",
        "src/qdrant_document_index/index.py#block14",
        "src/qdrant_document_index/index.py#block15",
        "src/qdrant_document_index/index.py#block16",
        "src/qdrant_document_index/index.py#block17",
        "src/qdrant_document_index/index.py#block18",
        "src/qdrant_document_index/index.py#block19",
        "src/qdrant_document_index/index.py#block20",
        "src/qdrant_document_index/index.py#block21"
      ]
    },
    {
      "name": "04 · Create the local command interface",
      "ids": [
        "src/qdrant_document_index/cli.py#block1",
        "src/qdrant_document_index/cli.py#block2",
        "src/qdrant_document_index/cli.py#block3",
        "src/qdrant_document_index/cli.py#block4",
        "src/qdrant_document_index/cli.py#block5",
        "src/qdrant_document_index/cli.py#block6",
        "src/qdrant_document_index/cli.py#block7",
        "src/qdrant_document_index/cli.py#block8",
        "src/qdrant_document_index/cli.py#block9",
        "src/qdrant_document_index/cli.py#block10"
      ]
    },
    {
      "name": "05 · Run the local persistent index",
      "ids": []
    },
    {
      "name": "06 · Verify the index contract",
      "ids": [
        "tests/test_index.py#block1",
        "tests/test_index.py#block2",
        "tests/test_index.py#block3",
        "tests/test_index.py#block4",
        "tests/test_index.py#block5",
        "tests/test_index.py#block6",
        "tests/test_index.py#block7",
        "tests/test_index.py#block8",
        "tests/test_index.py#block9",
        "tests/test_index.py#block10",
        "tests/test_index.py#block11",
        "tests/test_index.py#block12",
        "tests/test_index.py#block13",
        "tests/test_index.py#block14",
        "tests/test_index.py#block15",
        "tests/test_index.py#block16",
        "tests/test_index.py#block17",
        "tests/test_index.py#block18",
        "tests/test_index.py#block19",
        "tests/test_index.py#block20",
        "tests/test_index.py#block21",
        "tests/test_index.py#block22",
        "tests/test_index.py#block23",
        "tests/test_index.py#block24",
        "tests/test_index.py#block25"
      ]
    },
    {
      "name": "07 · Verify the Docker-backed service",
      "ids": [
        "scripts/service-cycle.sh#block1",
        "scripts/service-cycle.sh#block2",
        "scripts/service-cycle.sh#block3",
        "scripts/service-cycle.sh#block4",
        "scripts/service-cycle.sh#block5",
        "scripts/service-cycle.sh#block6",
        "scripts/service-cycle.sh#block7",
        "scripts/service-cycle.sh#block8",
        "scripts/service-cycle.sh#block9",
        "scripts/service-cycle.sh#block10",
        "scripts/service-cycle.sh#block11",
        "scripts/service-cycle.sh#block12",
        "scripts/service-cycle.sh#block13",
        "scripts/service-cycle.sh#block14",
        "scripts/service-cycle.sh#block15"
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
        "Set up the index package",
        "Define the collection and source contract",
        "Persist and inspect real Qdrant points",
        "Create the local command interface",
        "Run the local persistent index"
      ]
    ],
    [
      "Verify",
      [
        "Verify the index contract",
        "Verify the Docker-backed service"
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
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: the Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create a new index project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m05-persistent-qdrant-index/project",
      "output": "Expected: directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the index directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "cd ai-d02-m05-persistent-qdrant-index/project",
      "output": "Expected: inside the index project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Verify the Python version",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "python --version",
      "output": "Observed: Python 3.12.16."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Verify uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "uv --version",
      "output": "Observed: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create src/qdrant_document_index",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "mkdir -p src/qdrant_document_index",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: directory created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create scripts",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "mkdir -p scripts",
      "output": "Expected: directory created."
    },
    {
      "id": "file:.gitignore",
      "kind": "file",
      "title": "Create .gitignore",
      "path": ".gitignore",
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": "",
      "command": "touch .gitignore",
      "output": "Expected: empty .gitignore created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Exclude generated data and environments",
      "path": ".gitignore",
      "blockId": ".gitignore#block1",
      "phase": "01 · Set up the index package",
      "snapshot": "__pycache__/\n.venv/\n.qdrant-index/\n.pytest_cache/\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create pyproject.toml",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Define the new Python distribution",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Set up the index package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin the real embedding, LlamaIndex adapter and Qdrant client",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Set up the index package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"local-text-embedding==0.1.0\",\n    \"llama-index-vector-stores-qdrant==0.11.0\",\n    \"qdrant-client==1.16.2\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Expose a command and discover source modules",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Set up the index package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"local-text-embedding==0.1.0\",\n    \"llama-index-vector-stores-qdrant==0.11.0\",\n    \"qdrant-client==1.16.2\",\n]\n\n[project.scripts]\nqdrant-index = \"qdrant_document_index.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Link all original sibling dependencies and pytest",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Set up the index package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"qdrant-document-index\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"local-text-embedding==0.1.0\",\n    \"llama-index-vector-stores-qdrant==0.11.0\",\n    \"qdrant-client==1.16.2\",\n]\n\n[project.scripts]\nqdrant-index = \"qdrant_document_index.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/qdrant_document_index/__init__.py",
      "kind": "file",
      "title": "Create src/qdrant_document_index/__init__.py",
      "path": "src/qdrant_document_index/__init__.py",
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": "",
      "command": "touch src/qdrant_document_index/__init__.py",
      "output": "Expected: empty src/qdrant_document_index/__init__.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Publish the index interface version",
      "path": "src/qdrant_document_index/__init__.py",
      "blockId": "src/qdrant_document_index/__init__.py#block1",
      "phase": "01 · Set up the index package",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "setup",
      "title": "Install the locked environment",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the index package",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Observed: dependencies installed, including Qdrant client 1.16.2, LlamaIndex adapter 0.11.0 and actual siblings."
    },
    {
      "id": "file:src/qdrant_document_index/index.py",
      "kind": "file",
      "title": "Create src/qdrant_document_index/index.py",
      "path": "src/qdrant_document_index/index.py",
      "blockId": null,
      "phase": "02 · Define the collection and source contract",
      "snapshot": "",
      "command": "touch src/qdrant_document_index/index.py",
      "output": "Expected: empty src/qdrant_document_index/index.py created."
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Import the actual vector database interfaces",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block1",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Reuse the previous typed embeddings and name the storage schema",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block2",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Validate a collection model contract",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block3",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Expose persisted collection identity metadata",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block4",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Reject incompatible vectors before normalization",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block5",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Derive deterministic Qdrant point UUIDs",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block6",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Validate the original chunk location and span",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block7",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Preserve source metadata in a real TextNode",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block8",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Define an immutable source-aware lookup result",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block9",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Complete the result with exact text and cosine score",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block10",
      "phase": "02 · Define the collection and source contract",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Open an existing collection or require explicit seeding",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block11",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Create a named cosine collection and attach its model identity",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block12",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Read back and validate persistent collection metadata",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block13",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Independently check actual vector dimensions and distance",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block14",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Validate an entire batch then upsert through LlamaIndex",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block15",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Call the store and request an exact database count",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block16",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Check stored payload identity when reading",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block17",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Inspect a real sample point without downloading the vector",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block18",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Return collection metadata, count and sample provenance",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block19",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n            fields = (\"node_id\", \"file\", \"page\", \"page_label\", \"start\", \"end\", \"model_id\")\n            sample = {\"point_id\": str(point.id), **{key: payload[key] for key in fields}}\n        return {\"collection\": self.name, **self.contract.metadata(),\n                \"point_count\": self.count(), \"sample\": sample}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Issue a minimal one-result lookup for persistence verification",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block20",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n            fields = (\"node_id\", \"file\", \"page\", \"page_label\", \"start\", \"end\", \"model_id\")\n            sample = {\"point_id\": str(point.id), **{key: payload[key] for key in fields}}\n        return {\"collection\": self.name, **self.contract.metadata(),\n                \"point_count\": self.count(), \"sample\": sample}\n\n    def lookup(self, query: Embedding) -> Hit | None:\n        self.check_contract()\n        result = self.store.query(VectorStoreQuery(\n            query_embedding=self.contract.vector(query), similarity_top_k=1))\n        if not result.nodes:\n            return None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Return the matched original chunk and its database score",
      "path": "src/qdrant_document_index/index.py",
      "blockId": "src/qdrant_document_index/index.py#block21",
      "phase": "03 · Persist and inspect real Qdrant points",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom uuid import NAMESPACE_URL, uuid5\n\nfrom llama_index.core.schema import TextNode\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom llama_index.vector_stores.qdrant import QdrantVectorStore\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.records import EmbeddedChunk, Embedding\nfrom local_text_embedding.similarity import unit\n\nDENSE = \"text-dense\"\nSCHEMA = \"d02-m05-v1\"\n\n\n@dataclass(frozen=True)\nclass Contract:\n    model_id: str\n    dimensions: int\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if type(self.dimensions) is not int or self.dimensions < 1:\n            raise ValueError(\"Dimensions must be a positive integer.\")\n\n    def metadata(self) -> dict:\n        return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}\n\n    def vector(self, embedding: Embedding) -> list[float]:\n        if embedding.model_id != self.model_id:\n            raise ValueError(\"Embedding model identity mismatch.\")\n        if embedding.dimensions != self.dimensions:\n            raise ValueError(\"Embedding dimension mismatch.\")\n        return list(unit(embedding.values))\n\n\ndef point_id(node_id: str) -> str:\n    if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):\n        raise ValueError(\"Expected a stable SHA-256 chunk ID.\")\n    return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))\n\n\ndef to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:\n    chunk = item.chunk\n    if not chunk.file or chunk.page < 1 or not chunk.text.strip():\n        raise ValueError(\"Invalid source chunk provenance.\")\n    if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):\n        raise ValueError(\"Invalid source chunk offsets.\")\n    metadata = asdict(chunk)\n    text = metadata.pop(\"text\")\n    metadata[\"model_id\"] = contract.model_id\n    return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,\n                    embedding=contract.vector(item.embedding))\n\n\n@dataclass(frozen=True)\nclass Hit:\n    point_id: str\n    node_id: str\n    file: str\n    page: int\n    page_label: str\n    start: int\n    end: int\n    text: str\n    score: float\n\n\nclass DocumentIndex:\n    def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):\n        self.client, self.name, self.contract = client, name, contract\n        if not client.collection_exists(name):\n            if not create:\n                raise ValueError(\"Collection not found; seed it first.\")\n            client.create_collection(\n                collection_name=name, vectors_config={DENSE: models.VectorParams(\n                    size=contract.dimensions, distance=models.Distance.COSINE)},\n                metadata=contract.metadata(),\n            )\n        self.check_contract()\n        self.store = QdrantVectorStore(client=client, collection_name=name,\n                                       dense_vector_name=DENSE, index_doc_id=False)\n\n    def check_contract(self):\n        config = self.client.get_collection(self.name).config\n        if config.metadata != self.contract.metadata():\n            raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")\n        vectors = config.params.vectors\n        if not isinstance(vectors, dict) or set(vectors) != {DENSE}:\n            raise ValueError(\"Collection vector layout mismatch.\")\n        spec = vectors[DENSE]\n        if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:\n            raise ValueError(\"Collection dimension/distance mismatch.\")\n\n    def add(self, items: list[EmbeddedChunk]) -> list[str]:\n        if not items:\n            raise ValueError(\"At least one embedded chunk is required.\")\n        self.check_contract()\n        nodes = [to_node(item, self.contract) for item in items]\n        ids = [node.node_id for node in nodes]\n        if len(set(ids)) != len(ids):\n            raise ValueError(\"Duplicate chunk node ID.\")\n        return self.store.add(nodes)\n\n    def count(self) -> int:\n        self.check_contract()\n        return self.client.count(self.name, exact=True).count\n\n    def check_payload(self, identifier: str, metadata: dict):\n        if metadata.get(\"model_id\") != self.contract.model_id:\n            raise ValueError(\"Stored point model identity mismatch.\")\n        if identifier != point_id(metadata[\"node_id\"]):\n            raise ValueError(\"Stored point source identity mismatch.\")\n\n    def inspect(self) -> dict:\n        self.check_contract()\n        points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)\n        sample = None\n        if points:\n            point = points[0]\n            payload = point.payload or {}\n            self.check_payload(str(point.id), payload)\n            fields = (\"node_id\", \"file\", \"page\", \"page_label\", \"start\", \"end\", \"model_id\")\n            sample = {\"point_id\": str(point.id), **{key: payload[key] for key in fields}}\n        return {\"collection\": self.name, **self.contract.metadata(),\n                \"point_count\": self.count(), \"sample\": sample}\n\n    def lookup(self, query: Embedding) -> Hit | None:\n        self.check_contract()\n        result = self.store.query(VectorStoreQuery(\n            query_embedding=self.contract.vector(query), similarity_top_k=1))\n        if not result.nodes:\n            return None\n        node = result.nodes[0]\n        self.check_payload(node.node_id, node.metadata)\n        m = node.metadata\n        return Hit(node.node_id, m[\"node_id\"], m[\"file\"], m[\"page\"], m[\"page_label\"],\n                   m[\"start\"], m[\"end\"], node.text, float(result.similarities[0]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/qdrant_document_index/cli.py",
      "kind": "file",
      "title": "Create src/qdrant_document_index/cli.py",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": null,
      "phase": "04 · Create the local command interface",
      "snapshot": "",
      "command": "touch src/qdrant_document_index/cli.py",
      "output": "Expected: empty src/qdrant_document_index/cli.py created."
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Import CLI and JSON serialization utilities",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block1",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Import the previous real encoder and actual index implementation",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block2",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Connect to real local disk mode or an explicit localhost service",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block3",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Create the network client with a bounded timeout",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block4",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Declare seed, inspect and lookup commands with storage options",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block5",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Choose fixture geometry or actual BGE model mode",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block6",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Open a compatible collection before reading or seeding",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block7",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Reuse original chunks, embed them and write through the index",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block8",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n        else:\n            encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n            if args.action == \"seed\":\n                chunks = ([Chunk(**json.loads(line)) for line in\n                           args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n                          if args.chunks else sample_chunks())\n                ids = index.add(embed_chunks(chunks, encoder))\n                print(json.dumps({\"upserted\": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Encode lookup input and report controlled failures",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block9",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n        else:\n            encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n            if args.action == \"seed\":\n                chunks = ([Chunk(**json.loads(line)) for line in\n                           args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n                          if args.chunks else sample_chunks())\n                ids = index.add(embed_chunks(chunks, encoder))\n                print(json.dumps({\"upserted\": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))\n            else:\n                hit = index.lookup(encoder.encode(args.query, query=True))\n                print(json.dumps(asdict(hit) if hit else None, indent=2, ensure_ascii=False))\n    except (ValueError, TypeError, OSError, RuntimeError, KeyError,\n            ResponseHandlingException, UnexpectedResponse) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Close the storage client regardless of exit path",
      "path": "src/qdrant_document_index/cli.py",
      "blockId": "src/qdrant_document_index/cli.py#block10",
      "phase": "04 · Create the local command interface",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom urllib.parse import urlsplit\n\nfrom document_chunker.chunk import Chunk\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom qdrant_client import QdrantClient\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\n\nfrom .index import Contract, DocumentIndex\n\n\ndef make_client(path: Path, url: str | None) -> QdrantClient:\n    if url is None:\n        return QdrantClient(path=str(path))\n    parsed = urlsplit(url)\n    if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port\n            or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")\n            or parsed.query or parsed.fragment):\n        raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")\n    return QdrantClient(url=url, timeout=10)\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")\n    parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    client = None\n    try:\n        if args.chunks and (args.fixture or args.action != \"seed\"):\n            raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")\n        if args.action == \"inspect\":\n            print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))\n        else:\n            encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n            if args.action == \"seed\":\n                chunks = ([Chunk(**json.loads(line)) for line in\n                           args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n                          if args.chunks else sample_chunks())\n                ids = index.add(embed_chunks(chunks, encoder))\n                print(json.dumps({\"upserted\": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))\n            else:\n                hit = index.lookup(encoder.encode(args.query, query=True))\n                print(json.dumps(asdict(hit) if hit else None, indent=2, ensure_ascii=False))\n    except (ValueError, TypeError, OSError, RuntimeError, KeyError,\n            ResponseHandlingException, UnexpectedResponse) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    finally:\n        if client is not None:\n            client.close()\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "setup",
      "title": "Inspect the saved package configuration",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected: the completed pinned package and sibling paths shown in the editor."
    },
    {
      "id": "step:53",
      "kind": "setup",
      "title": "List the project directory",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected: .gitignore, pyproject.toml, uv.lock, src, tests, scripts and .venv."
    },
    {
      "id": "step:54",
      "kind": "setup",
      "title": "Seed three actual fixed-geometry points",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "uv run --locked qdrant-index seed --fixture",
      "output": "Observed local disk mode:\n{\n  \"upserted\": 3,\n  \"collection\": \"documents\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"dimensions\": 3,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"fixture:geometry-v1\"\n  }\n}"
    },
    {
      "id": "step:55",
      "kind": "setup",
      "title": "Inspect the collection in a separate process",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "uv run --locked qdrant-index inspect --fixture",
      "output": "Observed after reopening the same disk store:\n{\n  \"collection\": \"documents\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"dimensions\": 3,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"fixture:geometry-v1\"\n  }\n}"
    },
    {
      "id": "step:56",
      "kind": "setup",
      "title": "Look up the stored source after reopening",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "uv run --locked qdrant-index lookup --fixture",
      "output": "Observed local disk mode:\n{\n  \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n  \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n  \"file\": \"demo.pdf\",\n  \"page\": 1,\n  \"page_label\": \"1\",\n  \"start\": 0,\n  \"end\": 88,\n  \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n  \"score\": 1.0\n}"
    },
    {
      "id": "step:57",
      "kind": "setup",
      "title": "Seed the identical source chunks again",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "uv run --locked qdrant-index seed --fixture",
      "output": "Expected and regression-tested: upserted 3, point_count 3, same point IDs."
    },
    {
      "id": "step:58",
      "kind": "setup",
      "title": "Download the exact previous BGE artifacts if needed",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "(cd ../../ai-d02-m04-local-text-embedding/project && bash scripts/download-model.sh)",
      "output": "Expected: pinned ONNX and tokenizer checksum verification; already available for the local real-model run."
    },
    {
      "id": "step:59",
      "kind": "setup",
      "title": "Set the real model path",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
      "output": "Expected: no output; path saved in this Bash session."
    },
    {
      "id": "step:60",
      "kind": "setup",
      "title": "Seed a separate collection with real BGE embeddings",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "uv run --locked qdrant-index seed --collection documents_bge --model-dir \"$model_dir\"",
      "output": "Observed actual 384-dimensional local CPU model and disk mode:\n{\n  \"upserted\": 3,\n  \"collection\": \"documents_bge\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\",\n  \"dimensions\": 384,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\"\n  }\n}"
    },
    {
      "id": "step:61",
      "kind": "setup",
      "title": "Look up persisted real BGE vectors",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "uv run --locked qdrant-index lookup --collection documents_bge --model-dir \"$model_dir\"",
      "output": "Observed after closing and reopening the local disk client:\n{\n  \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n  \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n  \"file\": \"demo.pdf\",\n  \"page\": 1,\n  \"page_label\": \"1\",\n  \"start\": 0,\n  \"end\": 88,\n  \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n  \"score\": 0.7856618807480311\n}"
    },
    {
      "id": "step:62",
      "kind": "setup",
      "title": "Reject an incompatible collection without deleting it",
      "path": null,
      "blockId": null,
      "phase": "05 · Run the local persistent index",
      "snapshot": null,
      "command": "uv run --locked qdrant-index seed --collection documents_bge --fixture",
      "output": "Expected and verified mismatch: exit 1\nError: Collection model/schema identity mismatch; use a new collection."
    },
    {
      "id": "file:tests/test_index.py",
      "kind": "file",
      "title": "Create tests/test_index.py",
      "path": "tests/test_index.py",
      "blockId": null,
      "phase": "06 · Verify the index contract",
      "snapshot": "",
      "command": "touch tests/test_index.py",
      "output": "Expected: empty tests/test_index.py created."
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Import isolated database test tools",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block1",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Import original fixture records and the actual index API",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block2",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Generate actual embedded chunks for each test",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block3",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Open and close a fresh disk store per test",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block4",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Create a model-checked collection for each test",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block5",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Assert the node preserves identities and physical provenance",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block6",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Assert unchanged source content and normalized vector",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block7",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Write and inspect three real points",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block8",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Check the top match and original source text",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block9",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Prove repeated seeding is idempotent",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block10",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Persist a collection and capture its inspection before close",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block11",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Reopen the same directory without seeding again",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block12",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Reject different model identity even with identical dimensions",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block13",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Reject a changed collection dimension",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block14",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Refuse a legacy collection without the model contract",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block15",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Reject an unexpected named vector layout",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block16",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Refuse a mismatched distance metric",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block17",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Validate all embedded chunks before any batch write",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block18",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Reject duplicate source IDs within a batch",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block19",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Reject zero vectors before storage",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block20",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Handle a compatible empty collection explicitly",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block21",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Refuse queries with model or vector length mismatch",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block22",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Reject malformed source page, offsets and chunk IDs",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block23",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n\n\ndef test_reject_invalid_provenance(index, items):\n    for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),\n                  replace(items[0].chunk, node_id=\"not-a-hash\")):\n        with pytest.raises(ValueError):\n            index.add([replace(items[0], chunk=chunk)])\n    assert index.count() == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Reject network targets outside explicit loopback",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block24",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n\n\ndef test_reject_invalid_provenance(index, items):\n    for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),\n                  replace(items[0].chunk, node_id=\"not-a-hash\")):\n        with pytest.raises(ValueError):\n            index.add([replace(items[0], chunk=chunk)])\n    assert index.count() == 0\n\n\ndef test_reject_nonlocal_url(tmp_path):\n    for url in (\"https://example.org\", \"http://0.0.0.0:6333\", \"http://user@127.0.0.1:6333\"):\n        with pytest.raises(ValueError, match=\"explicit local URL\"):\n            make_client(tmp_path, url)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Detect corrupted stored model payload during inspection",
      "path": "tests/test_index.py",
      "blockId": "tests/test_index.py#block25",
      "phase": "06 · Verify the index contract",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient, models\n\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node\n\nCONTRACT = Contract(FIXTURE_ID, 3)\n\n\n@pytest.fixture\ndef items():\n    return embed_chunks(sample_chunks(), FixtureEncoder())\n\n\n@pytest.fixture\ndef client(tmp_path):\n    connection = QdrantClient(path=str(tmp_path / \"db\"))\n    yield connection\n    connection.close()\n\n\n@pytest.fixture\ndef index(client):\n    return DocumentIndex(client, \"docs\", CONTRACT, create=True)\n\n\ndef test_node_keeps_original_identity_and_provenance(items):\n    original = items[0].chunk\n    node = to_node(items[0], CONTRACT)\n    assert node.node_id == point_id(original.node_id)\n    assert node.metadata[\"node_id\"] == original.node_id\n    assert node.metadata[\"file\"] == original.file\n    assert node.metadata[\"page\"] == original.page\n    assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end\n    assert node.text == original.text\n    assert node.embedding == pytest.approx([0.6, 0.8, 0.0])\n\n\ndef test_count_inspect_and_lookup(index, items):\n    ids = index.add(items)\n    assert len(ids) == index.count() == 3\n    snapshot = index.inspect()\n    assert snapshot[\"model_id\"] == FIXTURE_ID\n    assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}\n    hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))\n    assert hit.file == \"demo.pdf\" and hit.page == 1\n    assert hit.node_id == items[0].chunk.node_id\n    assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)\n\n\ndef test_idempotent_upsert(index, items):\n    first = index.add(items)\n    assert index.add(items) == first\n    assert index.count() == 3\n\n\ndef test_persists_after_client_reopen(tmp_path, items):\n    path = str(tmp_path / \"persistent\")\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT, create=True)\n        index.add(items)\n        before = index.inspect()\n    with closing(QdrantClient(path=path)) as client:\n        index = DocumentIndex(client, \"docs\", CONTRACT)\n        assert index.inspect() == before\n        assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1\n\n\ndef test_reject_same_dimension_different_model(client, index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)\n    assert index.count() == 3\n\n\ndef test_reject_different_dimension(client, index):\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))\n\n\ndef test_reject_unowned_collection(client):\n    client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        DocumentIndex(client, \"legacy\", CONTRACT, create=True)\n\n\ndef test_reject_wrong_vector_layout(client):\n    client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"layout mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_reject_wrong_distance(client):\n    client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},\n                             metadata=CONTRACT.metadata())\n    with pytest.raises(ValueError, match=\"distance mismatch\"):\n        DocumentIndex(client, \"wrong\", CONTRACT)\n\n\ndef test_validate_whole_batch_before_write(index, items):\n    bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.add([items[0], bad])\n    assert index.count() == 0\n\n\ndef test_reject_duplicate_ids(index, items):\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        index.add([items[0], items[0]])\n    assert index.count() == 0\n\n\ndef test_reject_zero_vector(index, items):\n    bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        index.add([bad])\n    assert index.count() == 0\n\n\ndef test_empty_collection(index):\n    assert index.inspect()[\"sample\"] is None\n    assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None\n    with pytest.raises(ValueError, match=\"At least one\"):\n        index.add([])\n\n\ndef test_reject_incompatible_query(index, items):\n    index.add(items)\n    with pytest.raises(ValueError, match=\"identity mismatch\"):\n        index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))\n    with pytest.raises(ValueError, match=\"dimension mismatch\"):\n        index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))\n\n\ndef test_reject_invalid_provenance(index, items):\n    for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),\n                  replace(items[0].chunk, node_id=\"not-a-hash\")):\n        with pytest.raises(ValueError):\n            index.add([replace(items[0], chunk=chunk)])\n    assert index.count() == 0\n\n\ndef test_reject_nonlocal_url(tmp_path):\n    for url in (\"https://example.org\", \"http://0.0.0.0:6333\", \"http://user@127.0.0.1:6333\"):\n        with pytest.raises(ValueError, match=\"explicit local URL\"):\n            make_client(tmp_path, url)\n\n\ndef test_reject_tampered_point_payload(client, index, items):\n    ids = index.add(items)\n    client.set_payload(\"docs\", payload={\"model_id\": \"wrong\"}, points=[ids[0]], wait=True)\n    with pytest.raises(ValueError, match=\"Stored point model identity\"):\n        index.inspect()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "setup",
      "title": "Run the 17 real disk-mode regression tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the index contract",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Observed: 17 passed (local disk mode; no Docker server)."
    },
    {
      "id": "step:90",
      "kind": "setup",
      "title": "Confirm the local Docker prerequisite",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": null,
      "command": "docker version",
      "output": "Expected: Client and Server versions; require Docker Engine 28+ before proceeding."
    },
    {
      "id": "file:scripts/service-cycle.sh",
      "kind": "file",
      "title": "Create scripts/service-cycle.sh",
      "path": "scripts/service-cycle.sh",
      "blockId": null,
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "",
      "command": "touch scripts/service-cycle.sh",
      "output": "Expected: empty scripts/service-cycle.sh created."
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Select the pinned unprivileged Qdrant image and unique resources",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block1",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Prepare the dedicated Qdrant container and cleanup trap",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block2",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Resolve the loopback port and poll the actual readiness endpoint",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block3",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Fail with database logs if readiness never succeeds",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block4",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Launch the actual Qdrant service using its persistent volume",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block5",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Inspect the real runtime user and restricted privileges",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block6",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Verify the sole loopback port and mounted data volume",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block7",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Read actual logs and seed three real BGE points through HTTP",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block8",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Perform actual semantic lookup against the server",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block9",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "block",
      "title": "Reject incompatible seeding against the live collection",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block10",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:102",
      "kind": "block",
      "title": "Restart the same database container and compare lookup",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block11",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:103",
      "kind": "block",
      "title": "Remove and recreate Qdrant with the same named volume",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block12",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:104",
      "kind": "block",
      "title": "Verify count, provenance and lookup after recreation",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block13",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\nafter=\"$(uv run --locked qdrant-index inspect --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$after\"\nprintf '%s' \"$after\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\"'\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 6: new Qdrant container, same volume, same count and lookup\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:105",
      "kind": "block",
      "title": "Clean only disposable resources and report seven real checkpoints",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block14",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\nafter=\"$(uv run --locked qdrant-index inspect --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$after\"\nprintf '%s' \"$after\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\"'\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 6: new Qdrant container, same volume, same count and lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 || docker volume inspect \"$volume\" >/dev/null 2>&1; then\n  echo \"Disposable resource remains\" >&2\n  exit 1\nfi\ntrap - EXIT\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:106",
      "kind": "block",
      "title": "Report the actual service lifecycle verification summary",
      "path": "scripts/service-cycle.sh",
      "blockId": "scripts/service-cycle.sh#block15",
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\nmodel_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'\nimage=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"\nprefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-qdrant\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker pull \"$image\"\ndocker volume create \"$volume\" >/dev/null\n\nconnect() {\n  binding=\"$(docker port \"$container\" 6333/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n  for ((i=0; i<45; i++)); do\n    if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then\n      return 0\n    fi\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  return 1\n}\n\nstart() {\n  docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\\n    --mount \"type=volume,source=$volume,target=/qdrant/storage\" \\\n    --cap-drop ALL --security-opt no-new-privileges \\\n    --env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null\n  connect\n}\n\nstart\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"1000:1000\"\nassert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]\nassert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nassert set(h[\"PortBindings\"]) == {\"6333/tcp\"}\nassert len(c[\"Mounts\"]) == 1\nm = c[\"Mounts\"][0]\nassert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"\n' \"$volume\"\necho \"PASS 1: ready Qdrant, non-root, loopback and named volume\"\ndocker port \"$container\" 6333/tcp\ndocker logs \"$container\" 2>&1 | tail -8\n\nseed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$seed\"\nprintf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'\necho \"PASS 2: three real BGE points and source payload persisted\"\n\nlookup() {\n  uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"\n}\nhit=\"$(lookup)\"\nprintf '%s\\n' \"$hit\"\nprintf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'\necho \"PASS 3: real semantic lookup returns the source page\"\n\nif reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then\n  echo \"Incompatible collection unexpectedly accepted\" >&2\n  exit 1\nfi\ngrep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"\necho \"PASS 4: mismatched model rejected without rebuilding\"\n\nbefore=\"$(docker inspect -f '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nconnect\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 5: same container restart retained lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume inspect \"$volume\" >/dev/null\nstart\n[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]\nafter=\"$(uv run --locked qdrant-index inspect --url \"$base\" --model-dir \"$model_dir\")\"\nprintf '%s\\n' \"$after\"\nprintf '%s' \"$after\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\"'\npython3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"\necho \"PASS 6: new Qdrant container, same volume, same count and lookup\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 || docker volume inspect \"$volume\" >/dev/null 2>&1; then\n  echo \"Disposable resource remains\" >&2\n  exit 1\nfi\ntrap - EXIT\necho \"PASS 7: removed only disposable container and volume\"\necho \"7 real Qdrant service lifecycle checkpoints passed\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:107",
      "kind": "setup",
      "title": "Inspect the final authored source tree",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": null,
      "command": "find src tests scripts -type f ! -path \"*/__pycache__/*\" | sort",
      "output": "Expected: src/qdrant_document_index/{__init__,cli,index}.py, tests/test_index.py and scripts/service-cycle.sh."
    },
    {
      "id": "step:108",
      "kind": "setup",
      "title": "Check the integration script syntax",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": null,
      "command": "bash -n scripts/service-cycle.sh",
      "output": "Observed: exit 0; Bash syntax correct. Docker was not invoked."
    },
    {
      "id": "step:109",
      "kind": "setup",
      "title": "Run the actual Docker-backed Qdrant lifecycle",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the Docker-backed service",
      "snapshot": null,
      "command": "bash scripts/service-cycle.sh",
      "output": "Observed GitHub Actions (selected actual log lines; variable build details omitted):\nDocker server 29.4.2\nPASS 1: ready Qdrant, non-root, loopback and named volume\nPASS 2: three real BGE points and source payload persisted\nPASS 3: real semantic lookup returns the source page\nPASS 4: mismatched model rejected without rebuilding\nPASS 5: same container restart retained lookup\nPASS 6: new Qdrant container, same volume, same count and lookup\nPASS 7: removed only disposable container and volume\n7 real Qdrant service lifecycle checkpoints passed"
    },
    {
      "id": "step:110",
      "kind": "result",
      "title": "Inspect the finished persistent collection and actual lookup",
      "path": null,
      "blockId": null,
      "phase": "08 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:111",
      "kind": "review",
      "title": "Review your persistent vector index skills",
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
      "from": "src/qdrant_document_index/index.py#block8",
      "to": "src/qdrant_document_index/index.py#block6",
      "evidence": "TextNode id_ is computed by point_id."
    },
    {
      "from": "src/qdrant_document_index/index.py#block8",
      "to": "src/qdrant_document_index/index.py#block5",
      "evidence": "The adapter calls contract.vector before setting embedding."
    },
    {
      "from": "src/qdrant_document_index/index.py#block12",
      "to": "src/qdrant_document_index/index.py#block4",
      "evidence": "Qdrant create_collection receives contract.metadata()."
    },
    {
      "from": "src/qdrant_document_index/index.py#block13",
      "to": "src/qdrant_document_index/index.py#block4",
      "evidence": "check_contract compares actual config metadata with the expected dictionary."
    },
    {
      "from": "src/qdrant_document_index/index.py#block15",
      "to": "src/qdrant_document_index/index.py#block8",
      "evidence": "add creates nodes with to_node before upload."
    },
    {
      "from": "src/qdrant_document_index/index.py#block21",
      "to": "src/qdrant_document_index/index.py#block17",
      "evidence": "lookup checks node identity and payload."
    },
    {
      "from": "src/qdrant_document_index/index.py#block20",
      "to": "src/qdrant_document_index/index.py#block5",
      "evidence": "query_vector is validated by contract.vector."
    },
    {
      "from": "src/qdrant_document_index/cli.py#block7",
      "to": "src/qdrant_document_index/index.py#block11",
      "evidence": "CLI constructs DocumentIndex with create set only for seed."
    },
    {
      "from": "src/qdrant_document_index/cli.py#block8",
      "to": "src/qdrant_document_index/index.py#block15",
      "evidence": "CLI calls index.add on upstream embed_chunks output."
    },
    {
      "from": "src/qdrant_document_index/cli.py#block9",
      "to": "src/qdrant_document_index/index.py#block20",
      "evidence": "CLI invokes actual DocumentIndex.lookup."
    },
    {
      "from": "tests/test_index.py#block5",
      "to": "src/qdrant_document_index/index.py#block12",
      "evidence": "Test fixture creates real local persistent index."
    },
    {
      "from": "tests/test_index.py#block13",
      "to": "src/qdrant_document_index/index.py#block13",
      "evidence": "Test invokes constructor and expects the identity mismatch."
    },
    {
      "from": "tests/test_index.py#block12",
      "to": "src/qdrant_document_index/index.py#block11",
      "evidence": "Test opens the existing collection after closing the first client."
    },
    {
      "from": "scripts/service-cycle.sh#block8",
      "to": "src/qdrant_document_index/cli.py#block8",
      "evidence": "Actual service script invokes installed seed command."
    },
    {
      "from": "scripts/service-cycle.sh#block9",
      "to": "src/qdrant_document_index/cli.py#block9",
      "evidence": "Service script calls installed lookup command over HTTP."
    },
    {
      "from": "pyproject.toml#block3",
      "to": "src/qdrant_document_index/cli.py#block5",
      "evidence": "Project console script maps to cli.main."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
