window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m04-local-text-embedding-1",
  "palette": {
    "Set up the reusable package": "#65c9a8",
    "Define typed vector records": "#efb675",
    "Implement cosine similarity": "#8aa9ef",
    "Create the hand-computable fixture": "#d2a1e6",
    "Connect the reusable embedding pipeline": "#ffab86",
    "Run the local BGE model": "#77c7b8",
    "Verify geometry and model behavior": "#a3d5ef",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Set up the reusable package": "Set up the reusable package",
    "Define typed vector records": "Define typed vector records",
    "Implement cosine similarity": "Implement cosine similarity",
    "Create the hand-computable fixture": "Create the hand-computable fixture",
    "Connect the reusable embedding pipeline": "Connect the reusable embedding pipeline",
    "Run the local BGE model": "Run the local BGE model",
    "Verify geometry and model behavior": "Verify geometry and model behavior",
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
    "Configuration": "Pinned package and model artifact setup",
    "Fixtures": "Known hand-computable vectors and real prior chunks",
    "Records": "Validated immutable embeddings and source contracts",
    "Application": "Cosine, encoder pipeline, ONNX adapter and CLI",
    "Testing": "Executable deterministic and real model tests"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Set up the reusable package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Declare the Python package",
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
          "comment": "Declare the Python package"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Pin the local model runtime and chunker",
          "start": 9,
          "end": 14,
          "highlight": [
            [
              9,
              14
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "config",
          "comment": "Pin the local model runtime and chunker"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Expose an installed embedding command",
          "start": 16,
          "end": 20,
          "highlight": [
            [
              16,
              20
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "config",
          "comment": "Expose an installed embedding command"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve all prior packages and development tests",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Set up the reusable package",
          "kind": "config",
          "comment": "Resolve all prior packages and development tests"
        }
      ]
    },
    "src/local_text_embedding/__init__.py": {
      "primary": "Set up the reusable package",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_text_embedding/__init__.py#block1",
          "name": "Publish the component version",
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
          "comment": "Publish the component version"
        }
      ]
    },
    "src/local_text_embedding/records.py": {
      "primary": "Define typed vector records",
      "layer": "Records",
      "blocks": [
        {
          "id": "src/local_text_embedding/records.py#block1",
          "name": "Define a vector with a model identity",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Define typed vector records",
          "kind": "type",
          "comment": "Define a vector with a model identity"
        },
        {
          "id": "src/local_text_embedding/records.py#block2",
          "name": "Validate nonempty identity and finite vector values",
          "start": 12,
          "end": 19,
          "highlight": [
            [
              12,
              19
            ]
          ],
          "domain": "Define typed vector records",
          "kind": "method",
          "comment": "Validate nonempty identity and finite vector values"
        },
        {
          "id": "src/local_text_embedding/records.py#block3",
          "name": "Expose the vector dimensions",
          "start": 21,
          "end": 23,
          "highlight": [
            [
              21,
              23
            ]
          ],
          "domain": "Define typed vector records",
          "kind": "method",
          "comment": "Expose the vector dimensions"
        },
        {
          "id": "src/local_text_embedding/records.py#block4",
          "name": "Keep each embedding with the original chunk",
          "start": 26,
          "end": 29,
          "highlight": [
            [
              26,
              29
            ]
          ],
          "domain": "Define typed vector records",
          "kind": "type",
          "comment": "Keep each embedding with the original chunk"
        },
        {
          "id": "src/local_text_embedding/records.py#block5",
          "name": "Represent a ranked similarity hit",
          "start": 32,
          "end": 35,
          "highlight": [
            [
              32,
              35
            ]
          ],
          "domain": "Define typed vector records",
          "kind": "type",
          "comment": "Represent a ranked similarity hit"
        }
      ]
    },
    "src/local_text_embedding/similarity.py": {
      "primary": "Implement cosine similarity",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_text_embedding/similarity.py#block1",
          "name": "Compute vector norm and normalize direction",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Implement cosine similarity",
          "kind": "method",
          "comment": "Compute vector norm and normalize direction"
        },
        {
          "id": "src/local_text_embedding/similarity.py#block2",
          "name": "Reject mismatched vector spaces and dimensions",
          "start": 13,
          "end": 17,
          "highlight": [
            [
              13,
              17
            ]
          ],
          "domain": "Implement cosine similarity",
          "kind": "method",
          "comment": "Reject mismatched vector spaces and dimensions"
        },
        {
          "id": "src/local_text_embedding/similarity.py#block3",
          "name": "Calculate cosine as a normalized dot product",
          "start": 18,
          "end": 20,
          "highlight": [
            [
              18,
              20
            ]
          ],
          "domain": "Implement cosine similarity",
          "kind": "method",
          "comment": "Calculate cosine as a normalized dot product"
        },
        {
          "id": "src/local_text_embedding/similarity.py#block4",
          "name": "Validate the list of candidate passages",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Implement cosine similarity",
          "kind": "method",
          "comment": "Validate the list of candidate passages"
        },
        {
          "id": "src/local_text_embedding/similarity.py#block5",
          "name": "Rank by descending score and stable identity",
          "start": 29,
          "end": 30,
          "highlight": [
            [
              29,
              30
            ]
          ],
          "domain": "Implement cosine similarity",
          "kind": "method",
          "comment": "Rank by descending score and stable identity"
        }
      ]
    },
    "src/local_text_embedding/fixture.py": {
      "primary": "Create the hand-computable fixture",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "src/local_text_embedding/fixture.py#block1",
          "name": "Introduce a sample query and real chunk interfaces",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Create the hand-computable fixture",
          "kind": "method",
          "comment": "Introduce a sample query and real chunk interfaces"
        },
        {
          "id": "src/local_text_embedding/fixture.py#block2",
          "name": "Choose relevant, related and unrelated text passages",
          "start": 7,
          "end": 12,
          "highlight": [
            [
              7,
              12
            ]
          ],
          "domain": "Create the hand-computable fixture",
          "kind": "method",
          "comment": "Choose relevant, related and unrelated text passages"
        },
        {
          "id": "src/local_text_embedding/fixture.py#block3",
          "name": "Create actual chunks through the prior package",
          "start": 15,
          "end": 18,
          "highlight": [
            [
              15,
              18
            ]
          ],
          "domain": "Create the hand-computable fixture",
          "kind": "method",
          "comment": "Create actual chunks through the prior package"
        },
        {
          "id": "src/local_text_embedding/fixture.py#block4",
          "name": "Map the three-dimensional hand-calculable vectors",
          "start": 21,
          "end": 28,
          "highlight": [
            [
              21,
              28
            ]
          ],
          "domain": "Create the hand-computable fixture",
          "kind": "method",
          "comment": "Map the three-dimensional hand-calculable vectors"
        },
        {
          "id": "src/local_text_embedding/fixture.py#block5",
          "name": "Reject unknown fixture input and return its typed vector",
          "start": 29,
          "end": 31,
          "highlight": [
            [
              29,
              31
            ]
          ],
          "domain": "Create the hand-computable fixture",
          "kind": "method",
          "comment": "Reject unknown fixture input and return its typed vector"
        }
      ]
    },
    "src/local_text_embedding/pipeline.py": {
      "primary": "Connect the reusable embedding pipeline",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_text_embedding/pipeline.py#block1",
          "name": "Import the protocol and reusable record contract",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Connect the reusable embedding pipeline",
          "kind": "import",
          "comment": "Import the protocol and reusable record contract"
        },
        {
          "id": "src/local_text_embedding/pipeline.py#block2",
          "name": "Define the encoder protocol",
          "start": 9,
          "end": 12,
          "highlight": [
            [
              9,
              12
            ]
          ],
          "domain": "Connect the reusable embedding pipeline",
          "kind": "type",
          "comment": "Define the encoder protocol"
        },
        {
          "id": "src/local_text_embedding/pipeline.py#block3",
          "name": "Embed original chunks and verify encoder identity",
          "start": 15,
          "end": 22,
          "highlight": [
            [
              15,
              22
            ]
          ],
          "domain": "Connect the reusable embedding pipeline",
          "kind": "method",
          "comment": "Embed original chunks and verify encoder identity"
        },
        {
          "id": "src/local_text_embedding/pipeline.py#block4",
          "name": "Encode the query and rank with the same encoder",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              25,
              31
            ]
          ],
          "domain": "Connect the reusable embedding pipeline",
          "kind": "method",
          "comment": "Encode the query and rank with the same encoder"
        }
      ]
    },
    "src/local_text_embedding/bge.py": {
      "primary": "Run the local BGE model",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_text_embedding/bge.py#block1",
          "name": "Import the local neural runtime and tokenizer",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "import",
          "comment": "Import the local neural runtime and tokenizer"
        },
        {
          "id": "src/local_text_embedding/bge.py#block2",
          "name": "Pin model revision, retrieval policy and dimensions",
          "start": 11,
          "end": 16,
          "highlight": [
            [
              11,
              16
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "config",
          "comment": "Pin model revision, retrieval policy and dimensions"
        },
        {
          "id": "src/local_text_embedding/bge.py#block3",
          "name": "Pin the two exact model artifact hashes",
          "start": 17,
          "end": 20,
          "highlight": [
            [
              17,
              20
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "config",
          "comment": "Pin the two exact model artifact hashes"
        },
        {
          "id": "src/local_text_embedding/bge.py#block4",
          "name": "Verify model files before loading them",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Verify model files before loading them"
        },
        {
          "id": "src/local_text_embedding/bge.py#block5",
          "name": "Initialize the verified tokenizer without hidden truncation",
          "start": 31,
          "end": 38,
          "highlight": [
            [
              31,
              38
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Initialize the verified tokenizer without hidden truncation"
        },
        {
          "id": "src/local_text_embedding/bge.py#block6",
          "name": "Create an ONNX CPU inference session",
          "start": 39,
          "end": 44,
          "highlight": [
            [
              39,
              44
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Create an ONNX CPU inference session"
        },
        {
          "id": "src/local_text_embedding/bge.py#block7",
          "name": "Encode query and passage text and enforce model limits",
          "start": 46,
          "end": 51,
          "highlight": [
            [
              46,
              51
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Encode query and passage text and enforce model limits"
        },
        {
          "id": "src/local_text_embedding/bge.py#block8",
          "name": "Build the actual integer input tensors",
          "start": 52,
          "end": 56,
          "highlight": [
            [
              52,
              56
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Build the actual integer input tensors"
        },
        {
          "id": "src/local_text_embedding/bge.py#block9",
          "name": "Execute local inference and extract the normalized CLS vector",
          "start": 57,
          "end": 61,
          "highlight": [
            [
              57,
              61
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Execute local inference and extract the normalized CLS vector"
        }
      ]
    },
    "src/local_text_embedding/cli.py": {
      "primary": "Run the local BGE model",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/local_text_embedding/cli.py#block1",
          "name": "Import command parsing and both encoder modes",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "import",
          "comment": "Import command parsing and both encoder modes"
        },
        {
          "id": "src/local_text_embedding/cli.py#block2",
          "name": "Declare exclusive encoder choices and optional source input",
          "start": 13,
          "end": 20,
          "highlight": [
            [
              13,
              20
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Declare exclusive encoder choices and optional source input"
        },
        {
          "id": "src/local_text_embedding/cli.py#block3",
          "name": "Load source chunks or generate the known sample",
          "start": 21,
          "end": 28,
          "highlight": [
            [
              21,
              28
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Load source chunks or generate the known sample"
        },
        {
          "id": "src/local_text_embedding/cli.py#block4",
          "name": "Select the encoder, run the pipeline and report identity",
          "start": 29,
          "end": 36,
          "highlight": [
            [
              29,
              36
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Select the encoder, run the pipeline and report identity"
        },
        {
          "id": "src/local_text_embedding/cli.py#block5",
          "name": "Display ranked source evidence and similarity scores",
          "start": 37,
          "end": 40,
          "highlight": [
            [
              37,
              40
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Display ranked source evidence and similarity scores"
        },
        {
          "id": "src/local_text_embedding/cli.py#block6",
          "name": "Enable direct module execution",
          "start": 43,
          "end": 44,
          "highlight": [
            [
              43,
              44
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "method",
          "comment": "Enable direct module execution"
        }
      ]
    },
    "scripts/download-model.sh": {
      "primary": "Run the local BGE model",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "scripts/download-model.sh#block1",
          "name": "Download the pinned public model into a temporary directory",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "config",
          "comment": "Download the pinned public model into a temporary directory"
        },
        {
          "id": "scripts/download-model.sh#block2",
          "name": "Verify downloaded bytes before moving the artifacts",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Run the local BGE model",
          "kind": "config",
          "comment": "Verify downloaded bytes before moving the artifacts"
        }
      ]
    },
    "tests/test_embedding.py": {
      "primary": "Verify geometry and model behavior",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_embedding.py#block1",
          "name": "Import test tools and the actual embedding functions",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "import",
          "comment": "Import test tools and the actual embedding functions"
        },
        {
          "id": "tests/test_embedding.py#block2",
          "name": "Build short typed vectors for geometry tests",
          "start": 13,
          "end": 14,
          "highlight": [
            [
              13,
              14
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Build short typed vectors for geometry tests"
        },
        {
          "id": "tests/test_embedding.py#block3",
          "name": "Verify hand-calculated norms and cosine scores",
          "start": 17,
          "end": 21,
          "highlight": [
            [
              17,
              21
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Verify hand-calculated norms and cosine scores"
        },
        {
          "id": "tests/test_embedding.py#block4",
          "name": "Check the negative cosine boundary",
          "start": 24,
          "end": 25,
          "highlight": [
            [
              24,
              25
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Check the negative cosine boundary"
        },
        {
          "id": "tests/test_embedding.py#block5",
          "name": "Reject empty and invalid vector values",
          "start": 28,
          "end": 31,
          "highlight": [
            [
              28,
              31
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject empty and invalid vector values"
        },
        {
          "id": "tests/test_embedding.py#block6",
          "name": "Reject a missing vector-space identity",
          "start": 34,
          "end": 36,
          "highlight": [
            [
              34,
              36
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject a missing vector-space identity"
        },
        {
          "id": "tests/test_embedding.py#block7",
          "name": "Reject the undefined zero-vector norm",
          "start": 39,
          "end": 41,
          "highlight": [
            [
              39,
              41
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject the undefined zero-vector norm"
        },
        {
          "id": "tests/test_embedding.py#block8",
          "name": "Reject different embedding dimensions",
          "start": 44,
          "end": 46,
          "highlight": [
            [
              44,
              46
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject different embedding dimensions"
        },
        {
          "id": "tests/test_embedding.py#block9",
          "name": "Reject different embedding model identities",
          "start": 49,
          "end": 51,
          "highlight": [
            [
              49,
              51
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject different embedding model identities"
        },
        {
          "id": "tests/test_embedding.py#block10",
          "name": "Verify the fixture ranking and retained provenance",
          "start": 54,
          "end": 61,
          "highlight": [
            [
              54,
              61
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Verify the fixture ranking and retained provenance"
        },
        {
          "id": "tests/test_embedding.py#block11",
          "name": "Reject unknown geometry fixture text",
          "start": 64,
          "end": 66,
          "highlight": [
            [
              64,
              66
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject unknown geometry fixture text"
        },
        {
          "id": "tests/test_embedding.py#block12",
          "name": "Reject a blank query",
          "start": 69,
          "end": 71,
          "highlight": [
            [
              69,
              71
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject a blank query"
        },
        {
          "id": "tests/test_embedding.py#block13",
          "name": "Reject an empty candidate collection",
          "start": 74,
          "end": 76,
          "highlight": [
            [
              74,
              76
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject an empty candidate collection"
        },
        {
          "id": "tests/test_embedding.py#block14",
          "name": "Reject duplicate source node identities",
          "start": 79,
          "end": 82,
          "highlight": [
            [
              79,
              82
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Reject duplicate source node identities"
        },
        {
          "id": "tests/test_embedding.py#block15",
          "name": "Prove tied scores use stable node ordering",
          "start": 85,
          "end": 89,
          "highlight": [
            [
              85,
              89
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Prove tied scores use stable node ordering"
        },
        {
          "id": "tests/test_embedding.py#block16",
          "name": "Create a deliberately inconsistent encoder for testing",
          "start": 92,
          "end": 95,
          "highlight": [
            [
              92,
              95
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Create a deliberately inconsistent encoder for testing"
        },
        {
          "id": "tests/test_embedding.py#block17",
          "name": "Assert query and passage identity guards independently",
          "start": 97,
          "end": 100,
          "highlight": [
            [
              97,
              100
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Assert query and passage identity guards independently"
        },
        {
          "id": "tests/test_embedding.py#block18",
          "name": "Verify that tampered model artifacts fail before inference",
          "start": 103,
          "end": 106,
          "highlight": [
            [
              103,
              106
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Verify that tampered model artifacts fail before inference"
        }
      ]
    },
    "tests/live_model.py": {
      "primary": "Verify geometry and model behavior",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/live_model.py#block1",
          "name": "Import the actual model and verification utilities",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "import",
          "comment": "Import the actual model and verification utilities"
        },
        {
          "id": "tests/live_model.py#block2",
          "name": "Load one verified model session for the suite",
          "start": 12,
          "end": 14,
          "highlight": [
            [
              12,
              14
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Load one verified model session for the suite"
        },
        {
          "id": "tests/live_model.py#block3",
          "name": "Assert real vector dimensions, normalization and ranking",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Assert real vector dimensions, normalization and ranking"
        },
        {
          "id": "tests/live_model.py#block4",
          "name": "Check repeatability within one local model session",
          "start": 27,
          "end": 28,
          "highlight": [
            [
              27,
              28
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Check repeatability within one local model session"
        },
        {
          "id": "tests/live_model.py#block5",
          "name": "Prove the real model rejects oversized text",
          "start": 31,
          "end": 33,
          "highlight": [
            [
              31,
              33
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Prove the real model rejects oversized text"
        },
        {
          "id": "tests/live_model.py#block6",
          "name": "Check real model blank-text validation",
          "start": 36,
          "end": 38,
          "highlight": [
            [
              36,
              38
            ]
          ],
          "domain": "Verify geometry and model behavior",
          "kind": "method",
          "comment": "Check real model blank-text validation"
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
        "src/local_text_embedding/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define typed vector records",
      "ids": [
        "src/local_text_embedding/records.py#block1",
        "src/local_text_embedding/records.py#block2",
        "src/local_text_embedding/records.py#block3",
        "src/local_text_embedding/records.py#block4",
        "src/local_text_embedding/records.py#block5"
      ]
    },
    {
      "name": "03 · Implement cosine similarity",
      "ids": [
        "src/local_text_embedding/similarity.py#block1",
        "src/local_text_embedding/similarity.py#block2",
        "src/local_text_embedding/similarity.py#block3",
        "src/local_text_embedding/similarity.py#block4",
        "src/local_text_embedding/similarity.py#block5"
      ]
    },
    {
      "name": "04 · Create the hand-computable fixture",
      "ids": [
        "src/local_text_embedding/fixture.py#block1",
        "src/local_text_embedding/fixture.py#block2",
        "src/local_text_embedding/fixture.py#block3",
        "src/local_text_embedding/fixture.py#block4",
        "src/local_text_embedding/fixture.py#block5"
      ]
    },
    {
      "name": "05 · Connect the reusable embedding pipeline",
      "ids": [
        "src/local_text_embedding/pipeline.py#block1",
        "src/local_text_embedding/pipeline.py#block2",
        "src/local_text_embedding/pipeline.py#block3",
        "src/local_text_embedding/pipeline.py#block4"
      ]
    },
    {
      "name": "06 · Run the local BGE model",
      "ids": [
        "src/local_text_embedding/bge.py#block1",
        "src/local_text_embedding/bge.py#block2",
        "src/local_text_embedding/bge.py#block3",
        "src/local_text_embedding/bge.py#block4",
        "src/local_text_embedding/bge.py#block5",
        "src/local_text_embedding/bge.py#block6",
        "src/local_text_embedding/bge.py#block7",
        "src/local_text_embedding/bge.py#block8",
        "src/local_text_embedding/bge.py#block9",
        "src/local_text_embedding/cli.py#block1",
        "src/local_text_embedding/cli.py#block2",
        "src/local_text_embedding/cli.py#block3",
        "src/local_text_embedding/cli.py#block4",
        "src/local_text_embedding/cli.py#block5",
        "src/local_text_embedding/cli.py#block6",
        "scripts/download-model.sh#block1",
        "scripts/download-model.sh#block2"
      ]
    },
    {
      "name": "07 · Verify geometry and model behavior",
      "ids": [
        "tests/test_embedding.py#block1",
        "tests/test_embedding.py#block2",
        "tests/test_embedding.py#block3",
        "tests/test_embedding.py#block4",
        "tests/test_embedding.py#block5",
        "tests/test_embedding.py#block6",
        "tests/test_embedding.py#block7",
        "tests/test_embedding.py#block8",
        "tests/test_embedding.py#block9",
        "tests/test_embedding.py#block10",
        "tests/test_embedding.py#block11",
        "tests/test_embedding.py#block12",
        "tests/test_embedding.py#block13",
        "tests/test_embedding.py#block14",
        "tests/test_embedding.py#block15",
        "tests/test_embedding.py#block16",
        "tests/test_embedding.py#block17",
        "tests/test_embedding.py#block18",
        "tests/live_model.py#block1",
        "tests/live_model.py#block2",
        "tests/live_model.py#block3",
        "tests/live_model.py#block4",
        "tests/live_model.py#block5",
        "tests/live_model.py#block6"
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
        "Define typed vector records",
        "Implement cosine similarity",
        "Create the hand-computable fixture",
        "Connect the reusable embedding pipeline",
        "Run the local BGE model"
      ]
    ],
    [
      "Verify",
      [
        "Verify geometry and model behavior"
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
      "title": "Create the embedding project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m04-local-text-embedding/project",
      "output": "Expected: embedding project folder created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "cd ai-d02-m04-local-text-embedding/project",
      "output": "Expected: inside the new project."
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
      "title": "Check the package manager",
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
      "title": "Create src/local_text_embedding",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "mkdir -p src/local_text_embedding",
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
      "id": "step:8",
      "kind": "setup",
      "title": "Create scripts",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "mkdir -p scripts",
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
      "id": "step:10",
      "kind": "block",
      "title": "Declare the Python package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Pin the local model runtime and chunker",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"document-chunker==0.1.0\",\n    \"onnxruntime==1.23.2\",\n    \"tokenizers==0.22.1\",\n    \"numpy==2.4.1\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Expose an installed embedding command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"document-chunker==0.1.0\",\n    \"onnxruntime==1.23.2\",\n    \"tokenizers==0.22.1\",\n    \"numpy==2.4.1\",\n]\n\n[project.scripts]\ntext-embedding = \"local_text_embedding.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve all prior packages and development tests",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Set up the reusable package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"local-text-embedding\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"document-chunker==0.1.0\",\n    \"onnxruntime==1.23.2\",\n    \"tokenizers==0.22.1\",\n    \"numpy==2.4.1\",\n]\n\n[project.scripts]\ntext-embedding = \"local_text_embedding.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_text_embedding/__init__.py",
      "kind": "file",
      "title": "Create src/local_text_embedding/__init__.py",
      "path": "src/local_text_embedding/__init__.py",
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": "",
      "command": "touch src/local_text_embedding/__init__.py",
      "output": "Expected: empty src/local_text_embedding/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Publish the component version",
      "path": "src/local_text_embedding/__init__.py",
      "blockId": "src/local_text_embedding/__init__.py#block1",
      "phase": "01 · Set up the reusable package",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "setup",
      "title": "Install the locked package environment",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the reusable package",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Expected: pinned packages and the real sibling dependencies installed."
    },
    {
      "id": "file:src/local_text_embedding/records.py",
      "kind": "file",
      "title": "Create src/local_text_embedding/records.py",
      "path": "src/local_text_embedding/records.py",
      "blockId": null,
      "phase": "02 · Define typed vector records",
      "snapshot": "",
      "command": "touch src/local_text_embedding/records.py",
      "output": "Expected: empty src/local_text_embedding/records.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Define a vector with a model identity",
      "path": "src/local_text_embedding/records.py",
      "blockId": "src/local_text_embedding/records.py#block1",
      "phase": "02 · Define typed vector records",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Validate nonempty identity and finite vector values",
      "path": "src/local_text_embedding/records.py",
      "blockId": "src/local_text_embedding/records.py#block2",
      "phase": "02 · Define typed vector records",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Expose the vector dimensions",
      "path": "src/local_text_embedding/records.py",
      "blockId": "src/local_text_embedding/records.py#block3",
      "phase": "02 · Define typed vector records",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n\n    @property\n    def dimensions(self) -> int:\n        return len(self.values)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Keep each embedding with the original chunk",
      "path": "src/local_text_embedding/records.py",
      "blockId": "src/local_text_embedding/records.py#block4",
      "phase": "02 · Define typed vector records",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n\n    @property\n    def dimensions(self) -> int:\n        return len(self.values)\n\n\n@dataclass(frozen=True)\nclass EmbeddedChunk:\n    chunk: Chunk\n    embedding: Embedding\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Represent a ranked similarity hit",
      "path": "src/local_text_embedding/records.py",
      "blockId": "src/local_text_embedding/records.py#block5",
      "phase": "02 · Define typed vector records",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom document_chunker.chunk import Chunk\n\n\n@dataclass(frozen=True)\nclass Embedding:\n    model_id: str\n    values: tuple[float, ...]\n\n    def __post_init__(self):\n        if not isinstance(self.model_id, str) or not self.model_id.strip():\n            raise ValueError(\"Model identity must not be empty.\")\n        if not isinstance(self.values, tuple) or not self.values:\n            raise ValueError(\"Vector must be a nonempty tuple.\")\n        if any(type(value) not in (int, float) or not math.isfinite(value)\n               for value in self.values):\n            raise ValueError(\"Vector values must be finite.\")\n\n    @property\n    def dimensions(self) -> int:\n        return len(self.values)\n\n\n@dataclass(frozen=True)\nclass EmbeddedChunk:\n    chunk: Chunk\n    embedding: Embedding\n\n\n@dataclass(frozen=True)\nclass Hit:\n    item: EmbeddedChunk\n    score: float\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_text_embedding/similarity.py",
      "kind": "file",
      "title": "Create src/local_text_embedding/similarity.py",
      "path": "src/local_text_embedding/similarity.py",
      "blockId": null,
      "phase": "03 · Implement cosine similarity",
      "snapshot": "",
      "command": "touch src/local_text_embedding/similarity.py",
      "output": "Expected: empty src/local_text_embedding/similarity.py created."
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Compute vector norm and normalize direction",
      "path": "src/local_text_embedding/similarity.py",
      "blockId": "src/local_text_embedding/similarity.py#block1",
      "phase": "03 · Implement cosine similarity",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Reject mismatched vector spaces and dimensions",
      "path": "src/local_text_embedding/similarity.py",
      "blockId": "src/local_text_embedding/similarity.py#block2",
      "phase": "03 · Implement cosine similarity",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Calculate cosine as a normalized dot product",
      "path": "src/local_text_embedding/similarity.py",
      "blockId": "src/local_text_embedding/similarity.py#block3",
      "phase": "03 · Implement cosine similarity",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n    a, b = unit(left.values), unit(right.values)\n    score = math.fsum(x * y for x, y in zip(a, b, strict=True))\n    return min(1.0, max(-1.0, score))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Validate the list of candidate passages",
      "path": "src/local_text_embedding/similarity.py",
      "blockId": "src/local_text_embedding/similarity.py#block4",
      "phase": "03 · Implement cosine similarity",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n    a, b = unit(left.values), unit(right.values)\n    score = math.fsum(x * y for x, y in zip(a, b, strict=True))\n    return min(1.0, max(-1.0, score))\n\n\ndef rank(query: Embedding, items: list[EmbeddedChunk]) -> list[Hit]:\n    if not items:\n        raise ValueError(\"At least one passage is required.\")\n    ids = [item.chunk.node_id for item in items]\n    if len(set(ids)) != len(ids):\n        raise ValueError(\"Duplicate chunk node ID.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Rank by descending score and stable identity",
      "path": "src/local_text_embedding/similarity.py",
      "blockId": "src/local_text_embedding/similarity.py#block5",
      "phase": "03 · Implement cosine similarity",
      "snapshot": "import math\n\nfrom .records import Embedding, EmbeddedChunk, Hit\n\n\ndef unit(values: tuple[float, ...]) -> tuple[float, ...]:\n    norm = math.hypot(*values)\n    if not math.isfinite(norm) or norm == 0:\n        raise ValueError(\"Vector norm must be finite and nonzero.\")\n    return tuple(value / norm for value in values)\n\n\ndef cosine(left: Embedding, right: Embedding) -> float:\n    if left.model_id != right.model_id:\n        raise ValueError(\"Embedding model identity mismatch.\")\n    if left.dimensions != right.dimensions:\n        raise ValueError(\"Embedding dimension mismatch.\")\n    a, b = unit(left.values), unit(right.values)\n    score = math.fsum(x * y for x, y in zip(a, b, strict=True))\n    return min(1.0, max(-1.0, score))\n\n\ndef rank(query: Embedding, items: list[EmbeddedChunk]) -> list[Hit]:\n    if not items:\n        raise ValueError(\"At least one passage is required.\")\n    ids = [item.chunk.node_id for item in items]\n    if len(set(ids)) != len(ids):\n        raise ValueError(\"Duplicate chunk node ID.\")\n    hits = [Hit(item, cosine(query, item.embedding)) for item in items]\n    return sorted(hits, key=lambda hit: (-hit.score, hit.item.chunk.node_id))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_text_embedding/fixture.py",
      "kind": "file",
      "title": "Create src/local_text_embedding/fixture.py",
      "path": "src/local_text_embedding/fixture.py",
      "blockId": null,
      "phase": "04 · Create the hand-computable fixture",
      "snapshot": "",
      "command": "touch src/local_text_embedding/fixture.py",
      "output": "Expected: empty src/local_text_embedding/fixture.py created."
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Introduce a sample query and real chunk interfaces",
      "path": "src/local_text_embedding/fixture.py",
      "blockId": "src/local_text_embedding/fixture.py#block1",
      "phase": "04 · Create the hand-computable fixture",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Choose relevant, related and unrelated text passages",
      "path": "src/local_text_embedding/fixture.py",
      "blockId": "src/local_text_embedding/fixture.py#block2",
      "phase": "04 · Create the hand-computable fixture",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Create actual chunks through the prior package",
      "path": "src/local_text_embedding/fixture.py",
      "blockId": "src/local_text_embedding/fixture.py#block3",
      "phase": "04 · Create the hand-computable fixture",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n\n\ndef sample_chunks() -> list[Chunk]:\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(256))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Map the three-dimensional hand-calculable vectors",
      "path": "src/local_text_embedding/fixture.py",
      "blockId": "src/local_text_embedding/fixture.py#block4",
      "phase": "04 · Create the hand-computable fixture",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n\n\ndef sample_chunks() -> list[Chunk]:\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(256))\n\n\nclass FixtureEncoder:\n    model_id = FIXTURE_ID\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        mapping = {(QUERY, True): (3.0, 4.0, 0.0),\n                   (PASSAGES[0], False): (6.0, 8.0, 0.0),\n                   (PASSAGES[1], False): (0.0, 5.0, 0.0),\n                   (PASSAGES[2], False): (0.0, 0.0, 1.0)}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Reject unknown fixture input and return its typed vector",
      "path": "src/local_text_embedding/fixture.py",
      "blockId": "src/local_text_embedding/fixture.py#block5",
      "phase": "04 · Create the hand-computable fixture",
      "snapshot": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages\nfrom page_ingest.records import PageRecord\n\nfrom .records import Embedding\n\nQUERY = \"fast database lookups\"\nPASSAGES = (\n    \"A database index lets a query locate matching records quickly without scanning each row.\",\n    \"Database administrators schedule nightly backups and check storage capacity.\",\n    \"A green parrot feeds on berries in a tropical forest.\",\n)\nFIXTURE_ID = \"fixture:geometry-v1\"\n\n\ndef sample_chunks() -> list[Chunk]:\n    pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in enumerate(PASSAGES, 1)]\n    return chunk_pages(pages, ChunkConfig(256))\n\n\nclass FixtureEncoder:\n    model_id = FIXTURE_ID\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        mapping = {(QUERY, True): (3.0, 4.0, 0.0),\n                   (PASSAGES[0], False): (6.0, 8.0, 0.0),\n                   (PASSAGES[1], False): (0.0, 5.0, 0.0),\n                   (PASSAGES[2], False): (0.0, 0.0, 1.0)}\n        if (text, query) not in mapping:\n            raise ValueError(\"Fixture supports only the known sample inputs.\")\n        return Embedding(self.model_id, mapping[text, query])\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_text_embedding/pipeline.py",
      "kind": "file",
      "title": "Create src/local_text_embedding/pipeline.py",
      "path": "src/local_text_embedding/pipeline.py",
      "blockId": null,
      "phase": "05 · Connect the reusable embedding pipeline",
      "snapshot": "",
      "command": "touch src/local_text_embedding/pipeline.py",
      "output": "Expected: empty src/local_text_embedding/pipeline.py created."
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Import the protocol and reusable record contract",
      "path": "src/local_text_embedding/pipeline.py",
      "blockId": "src/local_text_embedding/pipeline.py#block1",
      "phase": "05 · Connect the reusable embedding pipeline",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Define the encoder protocol",
      "path": "src/local_text_embedding/pipeline.py",
      "blockId": "src/local_text_embedding/pipeline.py#block2",
      "phase": "05 · Connect the reusable embedding pipeline",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n\n\nclass Encoder(Protocol):\n    model_id: str\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding: ...\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Embed original chunks and verify encoder identity",
      "path": "src/local_text_embedding/pipeline.py",
      "blockId": "src/local_text_embedding/pipeline.py#block3",
      "phase": "05 · Connect the reusable embedding pipeline",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n\n\nclass Encoder(Protocol):\n    model_id: str\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding: ...\n\n\ndef embed_chunks(chunks: list[Chunk], encoder: Encoder) -> list[EmbeddedChunk]:\n    records = []\n    for chunk in chunks:\n        embedding = encoder.encode(chunk.text)\n        if embedding.model_id != encoder.model_id:\n            raise ValueError(\"Passage encoder returned a different identity.\")\n        records.append(EmbeddedChunk(chunk, embedding))\n    return records\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Encode the query and rank with the same encoder",
      "path": "src/local_text_embedding/pipeline.py",
      "blockId": "src/local_text_embedding/pipeline.py#block4",
      "phase": "05 · Connect the reusable embedding pipeline",
      "snapshot": "from typing import Protocol\n\nfrom document_chunker.chunk import Chunk\n\nfrom .records import EmbeddedChunk, Embedding, Hit\nfrom .similarity import rank\n\n\nclass Encoder(Protocol):\n    model_id: str\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding: ...\n\n\ndef embed_chunks(chunks: list[Chunk], encoder: Encoder) -> list[EmbeddedChunk]:\n    records = []\n    for chunk in chunks:\n        embedding = encoder.encode(chunk.text)\n        if embedding.model_id != encoder.model_id:\n            raise ValueError(\"Passage encoder returned a different identity.\")\n        records.append(EmbeddedChunk(chunk, embedding))\n    return records\n\n\ndef search(query: str, chunks: list[Chunk], encoder: Encoder) -> tuple[Embedding, list[Hit]]:\n    if not query.strip():\n        raise ValueError(\"Query must not be empty.\")\n    vector = encoder.encode(query, query=True)\n    if vector.model_id != encoder.model_id:\n        raise ValueError(\"Query encoder returned a different identity.\")\n    return vector, rank(vector, embed_chunks(chunks, encoder))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_text_embedding/bge.py",
      "kind": "file",
      "title": "Create src/local_text_embedding/bge.py",
      "path": "src/local_text_embedding/bge.py",
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": "",
      "command": "touch src/local_text_embedding/bge.py",
      "output": "Expected: empty src/local_text_embedding/bge.py created."
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Import the local neural runtime and tokenizer",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block1",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Pin model revision, retrieval policy and dimensions",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block2",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Pin the two exact model artifact hashes",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block3",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Verify model files before loading them",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block4",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Initialize the verified tokenizer without hidden truncation",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block5",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Create an ONNX CPU inference session",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block6",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Encode query and passage text and enforce model limits",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block7",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if not text.strip():\n            raise ValueError(\"Text must not be empty.\")\n        encoded = self.tokenizer.encode(PREFIX + text if query else text)\n        if len(encoded.ids) > MAX_TOKENS:\n            raise ValueError(\"Input exceeds BGE's 512-token limit; re-chunk before encoding.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Build the actual integer input tensors",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block8",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if not text.strip():\n            raise ValueError(\"Text must not be empty.\")\n        encoded = self.tokenizer.encode(PREFIX + text if query else text)\n        if len(encoded.ids) > MAX_TOKENS:\n            raise ValueError(\"Input exceeds BGE's 512-token limit; re-chunk before encoding.\")\n        feed = {\n            \"input_ids\": np.array([encoded.ids], dtype=np.int64),\n            \"attention_mask\": np.array([encoded.attention_mask], dtype=np.int64),\n            \"token_type_ids\": np.array([encoded.type_ids], dtype=np.int64),\n        }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Execute local inference and extract the normalized CLS vector",
      "path": "src/local_text_embedding/bge.py",
      "blockId": "src/local_text_embedding/bge.py#block9",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import hashlib\nfrom pathlib import Path\n\nimport numpy as np\nimport onnxruntime as ort\nfrom tokenizers import Tokenizer\n\nfrom .records import Embedding\nfrom .similarity import unit\n\nREPO = \"BAAI/bge-small-en-v1.5\"\nREVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nMODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"\nPREFIX = \"Represent this sentence for searching relevant passages: \"\nMAX_TOKENS = 512\nDIMENSIONS = 384\nFILES = {\n    \"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",\n    \"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",\n}\n\n\ndef verify_model(folder: Path) -> None:\n    for name, expected in FILES.items():\n        with (folder / name).open(\"rb\") as handle:\n            actual = hashlib.file_digest(handle, \"sha256\").hexdigest()\n        if actual != expected:\n            raise ValueError(f\"Model artifact checksum mismatch: {name}\")\n\n\nclass BgeEncoder:\n    model_id = MODEL_ID\n\n    def __init__(self, folder: Path):\n        verify_model(folder)\n        self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))\n        self.tokenizer.no_padding()\n        self.tokenizer.no_truncation()\n        options = ort.SessionOptions()\n        options.intra_op_num_threads = 2\n        self.session = ort.InferenceSession(\n            str(folder / \"model.onnx\"), sess_options=options,\n            providers=[\"CPUExecutionProvider\"],\n        )\n\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if not text.strip():\n            raise ValueError(\"Text must not be empty.\")\n        encoded = self.tokenizer.encode(PREFIX + text if query else text)\n        if len(encoded.ids) > MAX_TOKENS:\n            raise ValueError(\"Input exceeds BGE's 512-token limit; re-chunk before encoding.\")\n        feed = {\n            \"input_ids\": np.array([encoded.ids], dtype=np.int64),\n            \"attention_mask\": np.array([encoded.attention_mask], dtype=np.int64),\n            \"token_type_ids\": np.array([encoded.type_ids], dtype=np.int64),\n        }\n        hidden = self.session.run([\"last_hidden_state\"], feed)[0]\n        if hidden.shape != (1, len(encoded.ids), DIMENSIONS):\n            raise ValueError(\"Unexpected BGE hidden-state shape.\")\n        values = tuple(float(value) for value in hidden[0, 0, :])\n        return Embedding(self.model_id, unit(values))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/local_text_embedding/cli.py",
      "kind": "file",
      "title": "Create src/local_text_embedding/cli.py",
      "path": "src/local_text_embedding/cli.py",
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": "",
      "command": "touch src/local_text_embedding/cli.py",
      "output": "Expected: empty src/local_text_embedding/cli.py created."
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Import command parsing and both encoder modes",
      "path": "src/local_text_embedding/cli.py",
      "blockId": "src/local_text_embedding/cli.py#block1",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Declare exclusive encoder choices and optional source input",
      "path": "src/local_text_embedding/cli.py",
      "blockId": "src/local_text_embedding/cli.py#block2",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Load source chunks or generate the known sample",
      "path": "src/local_text_embedding/cli.py",
      "blockId": "src/local_text_embedding/cli.py#block3",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Select the encoder, run the pipeline and report identity",
      "path": "src/local_text_embedding/cli.py",
      "blockId": "src/local_text_embedding/cli.py#block4",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        query, hits = search(args.query, chunks, encoder)\n    except (ValueError, TypeError, OSError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Model: {query.model_id}\")\n    print(f\"Dimensions: {query.dimensions}\")\n    print(f\"Query: {args.query}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Display ranked source evidence and similarity scores",
      "path": "src/local_text_embedding/cli.py",
      "blockId": "src/local_text_embedding/cli.py#block5",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        query, hits = search(args.query, chunks, encoder)\n    except (ValueError, TypeError, OSError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Model: {query.model_id}\")\n    print(f\"Dimensions: {query.dimensions}\")\n    print(f\"Query: {args.query}\")\n    for number, hit in enumerate(hits, 1):\n        chunk = hit.item.chunk\n        print(f\"{number}. {hit.score:.4f} {chunk.file} p.{chunk.page} | {chunk.text}\")\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Enable direct module execution",
      "path": "src/local_text_embedding/cli.py",
      "blockId": "src/local_text_embedding/cli.py#block6",
      "phase": "06 · Run the local BGE model",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom document_chunker.chunk import Chunk\n\nfrom .bge import BgeEncoder\nfrom .fixture import FixtureEncoder, QUERY, sample_chunks\nfrom .pipeline import search\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    parser.add_argument(\"--chunks\", type=Path)\n    parser.add_argument(\"--query\", default=QUERY)\n    args = parser.parse_args()\n    try:\n        if args.chunks and args.fixture:\n            raise ValueError(\"Custom chunks require the real model.\")\n        if args.chunks:\n            chunks = [Chunk(**json.loads(line)) for line in\n                      args.chunks.read_text(encoding=\"utf-8\").splitlines()]\n        else:\n            chunks = sample_chunks()\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        query, hits = search(args.query, chunks, encoder)\n    except (ValueError, TypeError, OSError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    print(f\"Model: {query.model_id}\")\n    print(f\"Dimensions: {query.dimensions}\")\n    print(f\"Query: {args.query}\")\n    for number, hit in enumerate(hits, 1):\n        chunk = hit.item.chunk\n        print(f\"{number}. {hit.score:.4f} {chunk.file} p.{chunk.page} | {chunk.text}\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "setup",
      "title": "Inspect the versioned source tree",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "find src -type f",
      "output": "Expected: authored embedding modules plus any generated cache files."
    },
    {
      "id": "step:58",
      "kind": "setup",
      "title": "Run the hand-computable three-dimensional fixture",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "uv run --locked text-embedding --fixture",
      "output": "Model: fixture:geometry-v1\nDimensions: 3\nQuery: fast database lookups\n1. 1.0000 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.8000 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.0000 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest."
    },
    {
      "id": "step:59",
      "kind": "setup",
      "title": "Demonstrate an unknown fixture query",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "uv run --locked text-embedding --fixture --query unknown",
      "output": "Error: Fixture supports only the known sample inputs."
    },
    {
      "id": "file:scripts/download-model.sh",
      "kind": "file",
      "title": "Create scripts/download-model.sh",
      "path": "scripts/download-model.sh",
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": "",
      "command": "touch scripts/download-model.sh",
      "output": "Expected: empty scripts/download-model.sh created."
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Download the pinned public model into a temporary directory",
      "path": "scripts/download-model.sh",
      "blockId": "scripts/download-model.sh#block1",
      "phase": "06 · Run the local BGE model",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nbase=\"https://huggingface.co/BAAI/bge-small-en-v1.5/resolve/5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nmkdir -p model\ntmp=\"$(mktemp -d)\"\ntrap 'rm -rf \"$tmp\"' EXIT\ncurl -fLsS --retry 2 \"$base/tokenizer.json\" -o \"$tmp/tokenizer.json\"\ncurl -fLsS --retry 2 \"$base/onnx/model.onnx\" -o \"$tmp/model.onnx\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Verify downloaded bytes before moving the artifacts",
      "path": "scripts/download-model.sh",
      "blockId": "scripts/download-model.sh#block2",
      "phase": "06 · Run the local BGE model",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nbase=\"https://huggingface.co/BAAI/bge-small-en-v1.5/resolve/5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"\nmkdir -p model\ntmp=\"$(mktemp -d)\"\ntrap 'rm -rf \"$tmp\"' EXIT\ncurl -fLsS --retry 2 \"$base/tokenizer.json\" -o \"$tmp/tokenizer.json\"\ncurl -fLsS --retry 2 \"$base/onnx/model.onnx\" -o \"$tmp/model.onnx\"\n(\n    cd \"$tmp\"\n    printf '%s  %s\\n' \\\n      d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66 tokenizer.json \\\n      828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35 model.onnx \\\n      | sha256sum --check -\n)\nmv \"$tmp/tokenizer.json\" \"$tmp/model.onnx\" model/\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "setup",
      "title": "Download the verified BGE-small artifacts",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "bash scripts/download-model.sh",
      "output": "tokenizer.json: OK\nmodel.onnx: OK"
    },
    {
      "id": "step:64",
      "kind": "setup",
      "title": "Inspect both local model artifacts",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "ls -lh model",
      "output": "Expected: tokenizer.json (about 695 KiB) and model.onnx (about 127 MiB)."
    },
    {
      "id": "step:65",
      "kind": "setup",
      "title": "Run real local 384-dimensional BGE inference",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "uv run --locked text-embedding --model-dir model",
      "output": "Model: BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\nDimensions: 384\nQuery: fast database lookups\n1. 0.7857 demo.pdf p.1 | A database index lets a query locate matching records quickly without scanning each row.\n2. 0.6031 demo.pdf p.2 | Database administrators schedule nightly backups and check storage capacity.\n3. 0.3662 demo.pdf p.3 | A green parrot feeds on berries in a tropical forest."
    },
    {
      "id": "step:66",
      "kind": "setup",
      "title": "Generate chunks with the previous installed project",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "uv run --locked document-chunker --fixture --size 256 --output chunks.jsonl",
      "output": "Pages: 2; chunks: 7\nToken budget: 256; target overlap: 32 (12.5%)\nLargest chunk: 228 tokens\nOutput: chunks.jsonl"
    },
    {
      "id": "step:67",
      "kind": "setup",
      "title": "Rank actual prior-project chunks by an evidence query",
      "path": null,
      "blockId": null,
      "phase": "06 · Run the local BGE model",
      "snapshot": null,
      "command": "uv run --locked text-embedding --model-dir model --chunks chunks.jsonl --query \"where is the emergency recovery key stored\" | cut -c1-200 | sed -n '1,4p'",
      "output": "Model: BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\nDimensions: 384\nQuery: where is the emergency recovery key stored\n1. 0.7003 demo.pdf p.1 | Section 017 describes a backup check for the laboratory database. The emergency recovery key is stored in the blue cabinet. Section 018 describes a backup check for the labora"
    },
    {
      "id": "file:tests/test_embedding.py",
      "kind": "file",
      "title": "Create tests/test_embedding.py",
      "path": "tests/test_embedding.py",
      "blockId": null,
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "",
      "command": "touch tests/test_embedding.py",
      "output": "Expected: empty tests/test_embedding.py created."
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Import test tools and the actual embedding functions",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block1",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Build short typed vectors for geometry tests",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block2",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Verify hand-calculated norms and cosine scores",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block3",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Check the negative cosine boundary",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block4",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Reject empty and invalid vector values",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block5",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Reject a missing vector-space identity",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block6",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Reject the undefined zero-vector norm",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block7",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Reject different embedding dimensions",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block8",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Reject different embedding model identities",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block9",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Verify the fixture ranking and retained provenance",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block10",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Reject unknown geometry fixture text",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block11",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Reject a blank query",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block12",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Reject an empty candidate collection",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block13",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Reject duplicate source node identities",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block14",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Prove tied scores use stable node ordering",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block15",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Create a deliberately inconsistent encoder for testing",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block16",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n\n\ndef test_encoder_identity_guard():\n    class WrongEncoder(FixtureEncoder):\n        def encode(self, text, *, query=False):\n            return replace(super().encode(text, query=query), model_id=\"wrong\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Assert query and passage identity guards independently",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block17",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n\n\ndef test_encoder_identity_guard():\n    class WrongEncoder(FixtureEncoder):\n        def encode(self, text, *, query=False):\n            return replace(super().encode(text, query=query), model_id=\"wrong\")\n\n    with pytest.raises(ValueError, match=\"Query encoder\"):\n        search(QUERY, sample_chunks(), WrongEncoder())\n    with pytest.raises(ValueError, match=\"Passage encoder\"):\n        embed_chunks(sample_chunks(), WrongEncoder())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Verify that tampered model artifacts fail before inference",
      "path": "tests/test_embedding.py",
      "blockId": "tests/test_embedding.py#block18",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nfrom dataclasses import replace\n\nimport pytest\n\nfrom local_text_embedding.bge import verify_model\nfrom local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks, search\nfrom local_text_embedding.records import Embedding, EmbeddedChunk\nfrom local_text_embedding.similarity import cosine, rank, unit\n\n\ndef vector(*values, model=\"geometry\"):\n    return Embedding(model, values)\n\n\ndef test_unit_and_hand_calculable_cosine():\n    assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)\n    assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)\n    assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)\n    assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0\n\n\ndef test_opposite_direction():\n    assert cosine(vector(1, 0), vector(-2, 0)) == -1\n\n\n@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])\ndef test_invalid_vector_values(values):\n    with pytest.raises(ValueError):\n        Embedding(\"geometry\", values)\n\n\ndef test_empty_model_identity():\n    with pytest.raises(ValueError, match=\"identity\"):\n        Embedding(\" \", (1.0,))\n\n\ndef test_zero_norm():\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        cosine(vector(0, 0), vector(1, 0))\n\n\ndef test_dimension_mismatch():\n    with pytest.raises(ValueError, match=\"dimension\"):\n        cosine(vector(1, 0), vector(1, 0, 0))\n\n\ndef test_model_mismatch():\n    with pytest.raises(ValueError, match=\"identity\"):\n        cosine(vector(1, 0), vector(1, 0, model=\"different\"))\n\n\ndef test_fixture_end_to_end():\n    chunks = sample_chunks()\n    query, hits = search(QUERY, chunks, FixtureEncoder())\n    assert query.dimensions == 3\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])\n    assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))\n    assert all(hit.item.embedding.model_id == query.model_id for hit in hits)\n\n\ndef test_unknown_fixture_text():\n    with pytest.raises(ValueError, match=\"known sample\"):\n        FixtureEncoder().encode(\"unknown\")\n\n\ndef test_blank_query():\n    with pytest.raises(ValueError, match=\"empty\"):\n        search(\" \", sample_chunks(), FixtureEncoder())\n\n\ndef test_empty_passages():\n    with pytest.raises(ValueError, match=\"passage\"):\n        rank(vector(1, 0), [])\n\n\ndef test_duplicate_chunk():\n    item = embed_chunks(sample_chunks(), FixtureEncoder())[0]\n    with pytest.raises(ValueError, match=\"Duplicate\"):\n        rank(FixtureEncoder().encode(QUERY, query=True), [item, item])\n\n\ndef test_tie_breaks_by_node_id():\n    chunks = sample_chunks()\n    items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]\n    hits = rank(vector(1, 0), list(reversed(items)))\n    assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)\n\n\ndef test_encoder_identity_guard():\n    class WrongEncoder(FixtureEncoder):\n        def encode(self, text, *, query=False):\n            return replace(super().encode(text, query=query), model_id=\"wrong\")\n\n    with pytest.raises(ValueError, match=\"Query encoder\"):\n        search(QUERY, sample_chunks(), WrongEncoder())\n    with pytest.raises(ValueError, match=\"Passage encoder\"):\n        embed_chunks(sample_chunks(), WrongEncoder())\n\n\ndef test_model_artifact_hash_guard(tmp_path):\n    (tmp_path / \"tokenizer.json\").write_text(\"tampered\")\n    with pytest.raises(ValueError, match=\"checksum\"):\n        verify_model(tmp_path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Run the eighteen deterministic regression cases",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "..................                                                       [100%]\n18 passed"
    },
    {
      "id": "file:tests/live_model.py",
      "kind": "file",
      "title": "Create tests/live_model.py",
      "path": "tests/live_model.py",
      "blockId": null,
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "",
      "command": "touch tests/live_model.py",
      "output": "Expected: empty tests/live_model.py created."
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Import the actual model and verification utilities",
      "path": "tests/live_model.py",
      "blockId": "tests/live_model.py#block1",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Load one verified model session for the suite",
      "path": "tests/live_model.py",
      "blockId": "tests/live_model.py#block2",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Assert real vector dimensions, normalization and ranking",
      "path": "tests/live_model.py",
      "blockId": "tests/live_model.py#block3",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Check repeatability within one local model session",
      "path": "tests/live_model.py",
      "blockId": "tests/live_model.py#block4",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n\n\ndef test_repeatability(encoder):\n    assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Prove the real model rejects oversized text",
      "path": "tests/live_model.py",
      "blockId": "tests/live_model.py#block5",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n\n\ndef test_repeatability(encoder):\n    assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)\n\n\ndef test_no_silent_truncation(encoder):\n    with pytest.raises(ValueError, match=\"512-token limit\"):\n        encoder.encode(\"database \" * 600)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Check real model blank-text validation",
      "path": "tests/live_model.py",
      "blockId": "tests/live_model.py#block6",
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": "import math\nimport os\nfrom pathlib import Path\n\nimport pytest\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import QUERY, sample_chunks\nfrom local_text_embedding.pipeline import search\n\n\n@pytest.fixture(scope=\"module\")\ndef encoder():\n    return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))\n\n\ndef test_real_vectors_and_semantic_ranking(encoder):\n    query, hits = search(QUERY, sample_chunks(), encoder)\n    assert query.model_id == MODEL_ID\n    assert query.dimensions == DIMENSIONS == 384\n    assert math.hypot(*query.values) == pytest.approx(1)\n    assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]\n    assert hits[0].score > hits[1].score > hits[2].score\n    assert all(hit.item.embedding.dimensions == 384 for hit in hits)\n\n\ndef test_repeatability(encoder):\n    assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)\n\n\ndef test_no_silent_truncation(encoder):\n    with pytest.raises(ValueError, match=\"512-token limit\"):\n        encoder.encode(\"database \" * 600)\n\n\ndef test_blank_text(encoder):\n    with pytest.raises(ValueError, match=\"empty\"):\n        encoder.encode(\" \")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "setup",
      "title": "Run the combined twenty-two case regression gate",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify geometry and model behavior",
      "snapshot": null,
      "command": "BGE_MODEL_DIR=\"$PWD/model\" uv run --locked pytest -q tests/test_embedding.py tests/live_model.py",
      "output": "......................                                                   [100%]\n22 passed"
    },
    {
      "id": "step:96",
      "kind": "result",
      "title": "Inspect the finished semantic similarity comparison",
      "path": null,
      "blockId": null,
      "phase": "08 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "review",
      "title": "Review your embedding and similarity skills",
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
      "from": "src/local_text_embedding/similarity.py#block3",
      "to": "src/local_text_embedding/similarity.py#block1",
      "evidence": "cosine calls unit on both vectors."
    },
    {
      "from": "src/local_text_embedding/similarity.py#block2",
      "to": "src/local_text_embedding/records.py#block3",
      "evidence": "cosine reads Embedding.dimensions."
    },
    {
      "from": "src/local_text_embedding/similarity.py#block5",
      "to": "src/local_text_embedding/similarity.py#block3",
      "evidence": "rank calculates cosine for each embedded item."
    },
    {
      "from": "src/local_text_embedding/similarity.py#block5",
      "to": "src/local_text_embedding/records.py#block5",
      "evidence": "rank constructs Hit records."
    },
    {
      "from": "src/local_text_embedding/fixture.py#block5",
      "to": "src/local_text_embedding/records.py#block1",
      "evidence": "FixtureEncoder.encode constructs an Embedding."
    },
    {
      "from": "src/local_text_embedding/pipeline.py#block3",
      "to": "src/local_text_embedding/records.py#block4",
      "evidence": "embed_chunks constructs EmbeddedChunk records."
    },
    {
      "from": "src/local_text_embedding/pipeline.py#block4",
      "to": "src/local_text_embedding/similarity.py#block5",
      "evidence": "search invokes rank."
    },
    {
      "from": "src/local_text_embedding/pipeline.py#block4",
      "to": "src/local_text_embedding/pipeline.py#block3",
      "evidence": "search calls embed_chunks with the same encoder."
    },
    {
      "from": "src/local_text_embedding/bge.py#block5",
      "to": "src/local_text_embedding/bge.py#block4",
      "evidence": "BgeEncoder initialization invokes verify_model."
    },
    {
      "from": "src/local_text_embedding/bge.py#block9",
      "to": "src/local_text_embedding/similarity.py#block1",
      "evidence": "BgeEncoder calls unit on CLS values."
    },
    {
      "from": "src/local_text_embedding/bge.py#block9",
      "to": "src/local_text_embedding/records.py#block1",
      "evidence": "BgeEncoder constructs an Embedding."
    },
    {
      "from": "src/local_text_embedding/cli.py#block4",
      "to": "src/local_text_embedding/pipeline.py#block4",
      "evidence": "CLI invokes the public search pipeline."
    },
    {
      "from": "src/local_text_embedding/cli.py#block4",
      "to": "src/local_text_embedding/bge.py#block5",
      "evidence": "Real CLI mode constructs BgeEncoder."
    },
    {
      "from": "src/local_text_embedding/cli.py#block3",
      "to": "src/local_text_embedding/fixture.py#block3",
      "evidence": "Default CLI input uses sample_chunks."
    },
    {
      "from": "tests/test_embedding.py#block3",
      "to": "src/local_text_embedding/similarity.py#block3",
      "evidence": "The real cosine implementation is called by geometry tests."
    },
    {
      "from": "tests/live_model.py#block3",
      "to": "src/local_text_embedding/pipeline.py#block4",
      "evidence": "Actual model tests call production search."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
