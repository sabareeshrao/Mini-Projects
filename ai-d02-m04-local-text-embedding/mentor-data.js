window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the repository containing the earlier chunker, ingestion and corpus projects. We will import their actual chunk interface rather than invent a second source record contract.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current shell directory."
      }
    ],
    "interview": {
      "question": "Why keep D02-M01 through D02-M04 in the same checkout?",
      "answer": "Their local editable dependency paths resolve to sibling projects."
    }
  },
  "step:2": {
    "title": "Create the embedding project",
    "overview": "Make a new package directory for embedding and scoring. The existing chunking project remains unchanged, so a later vector index can reuse each separate stage independently.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m04-local-text-embedding/project",
        "explanation": "Creates the new folder and missing parents."
      }
    ],
    "interview": {
      "question": "Why separate embedding logic from chunking?",
      "answer": "Chunking produces text spans; encoding turns those existing spans into vectors."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "Move into the project before creating dependencies and source files. All local paths in setup, model downloading, test execution and command examples now resolve relative to this directory.",
    "lines": [
      {
        "code": "cd ai-d02-m04-local-text-embedding/project",
        "explanation": "Changes the shell working directory."
      }
    ],
    "interview": {
      "question": "What does cd affect?",
      "answer": "Subsequent relative file and folder paths are resolved from the selected working directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "The prior chunking and typed-record projects use Python 3.12. Check the interpreter version before installing the packages needed to execute the real model on our local CPU.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python version."
      }
    ],
    "interview": {
      "question": "Which Python minor version is required?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check the package manager",
    "overview": "Use the existing locked uv workflow for this new component. Pin the runtime libraries and retain the generated dependency lock so the same contract can be verified later.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv release."
      }
    ],
    "interview": {
      "question": "What does the dependency lockfile preserve?",
      "answer": "The exact resolved package versions and artifact hashes."
    }
  },
  "step:6": {
    "title": "Create src/local_text_embedding",
    "overview": "Create src/local_text_embedding for embedding and vector scoring source. Each new source file will appear separately before its first edit so the visible project tree follows our actual build order.",
    "lines": [
      {
        "code": "mkdir -p src/local_text_embedding",
        "explanation": "Creates src/local_text_embedding and missing parents."
      }
    ],
    "interview": {
      "question": "What will src/local_text_embedding contain?",
      "answer": "Embedding and vector scoring source."
    }
  },
  "step:7": {
    "title": "Create tests",
    "overview": "Create tests for geometry, validation and local-model checks. Each new source file will appear separately before its first edit so the visible project tree follows our actual build order.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates tests and missing parents."
      }
    ],
    "interview": {
      "question": "What will tests contain?",
      "answer": "Geometry, validation and local-model checks."
    }
  },
  "step:8": {
    "title": "Create scripts",
    "overview": "Create scripts for the verified public model download script. Each new source file will appear separately before its first edit so the visible project tree follows our actual build order.",
    "lines": [
      {
        "code": "mkdir -p scripts",
        "explanation": "Creates scripts and missing parents."
      }
    ],
    "interview": {
      "question": "What will scripts contain?",
      "answer": "The verified public model download script."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "Create the empty pyproject.toml file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty pyproject.toml file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create pyproject.toml before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:10": {
    "title": "Declare the Python package",
    "overview": "Begin with the familiar project packaging metadata. Give the embedding component a unique distribution name and its own interface version while keeping Python compatible with the existing chunker.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Begins build-system metadata."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the packaging backend dependency."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      },
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Begins project metadata."
      },
      {
        "line": 6,
        "code": "name = \"local-text-embedding\"",
        "explanation": "Names this separate distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its interface version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts the supported Python minor version."
      }
    ],
    "interview": {
      "question": "What is the new package distribution name?",
      "answer": "local-text-embedding."
    }
  },
  "step:11": {
    "title": "Pin the local model runtime and chunker",
    "overview": "Use the actual D02-M03 library for source chunks. Add ONNX Runtime to execute the neural network, tokenizers to convert text into model IDs, and NumPy for tensors.",
    "lines": [
      {
        "line": 9,
        "code": "dependencies = [",
        "explanation": "Begins the runtime dependency list."
      },
      {
        "line": 10,
        "code": "\"document-chunker==0.1.0\",",
        "explanation": "Requires the real existing chunker."
      },
      {
        "line": 11,
        "code": "\"onnxruntime==1.23.2\",",
        "explanation": "Pins the local ONNX execution runtime."
      },
      {
        "line": 12,
        "code": "\"tokenizers==0.22.1\",",
        "explanation": "Pins the model-tokenizing library."
      },
      {
        "line": 13,
        "code": "\"numpy==2.4.1\",",
        "explanation": "Pins NumPy for numeric arrays."
      },
      {
        "line": 14,
        "code": "]",
        "explanation": "Ends the runtime requirements."
      }
    ],
    "interview": {
      "question": "Why use ONNX Runtime in this lesson?",
      "answer": "It runs the published ONNX model locally on the CPU without requiring a hosted model API."
    }
  },
  "step:12": {
    "title": "Expose an installed embedding command",
    "overview": "Create a console entry point that will run the full embedding pipeline. The packaging backend discovers modules under src, keeping executable code separate from the test directory.",
    "lines": [
      {
        "line": 16,
        "code": "[project.scripts]",
        "explanation": "Begins console script declarations."
      },
      {
        "line": 17,
        "code": "text-embedding = \"local_text_embedding.cli:main\"",
        "explanation": "Maps the command to the entry function."
      },
      {
        "line": 19,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Begins package discovery settings."
      },
      {
        "line": 20,
        "code": "where = [\"src\"]",
        "explanation": "Searches for Python packages under src."
      }
    ],
    "interview": {
      "question": "Which function will text-embedding execute?",
      "answer": "local_text_embedding.cli.main."
    }
  },
  "step:13": {
    "title": "Resolve all prior packages and development tests",
    "overview": "The actual document-chunker depends on ingestion and the corpus benchmark. Point uv at all three existing sibling packages and pin pytest separately for executable regression verification.",
    "lines": [
      {
        "line": 22,
        "code": "[tool.uv.sources]",
        "explanation": "Begins uv source mappings."
      },
      {
        "line": 23,
        "code": "document-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }",
        "explanation": "Maps the chunker to its original source."
      },
      {
        "line": 24,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Maps page ingestion to its original source."
      },
      {
        "line": 25,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Maps the corpus benchmark dependency."
      },
      {
        "line": 27,
        "code": "[dependency-groups]",
        "explanation": "Begins development dependency groups."
      },
      {
        "line": 28,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for regression checks."
      }
    ],
    "interview": {
      "question": "Why list all three sibling source paths?",
      "answer": "The chunker imports page records, and ingestion depends on the earlier corpus validator."
    }
  },
  "file:src/local_text_embedding/__init__.py": {
    "title": "Create src/local_text_embedding/__init__.py",
    "overview": "Create the empty src/local_text_embedding/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/local_text_embedding/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/local_text_embedding/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:15": {
    "title": "Publish the component version",
    "overview": "With the dependency contract defined, expose an importable package version. Future index projects can record which embedding component created vectors instead of relying on an unspecified implementation.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exports the package version."
      }
    ],
    "interview": {
      "question": "What interface version does this package expose?",
      "answer": "0.1.0."
    }
  },
  "step:16": {
    "title": "Install the locked package environment",
    "overview": "Install the supplied lockfile in copy mode, which preserves independent tokenizer resource files. The initial installation needs internet, but it does not require downloading model weights yet.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12 --link-mode copy",
        "explanation": "Synchronizes the locked Python environment in copy mode."
      }
    ],
    "interview": {
      "question": "Why choose copy mode for these dependencies?",
      "answer": "Independent files avoid the tokenizer resource security check that rejects hardlinks."
    }
  },
  "file:src/local_text_embedding/records.py": {
    "title": "Create src/local_text_embedding/records.py",
    "overview": "Create the empty src/local_text_embedding/records.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/local_text_embedding/records.py",
        "explanation": "Creates an empty records.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/local_text_embedding/records.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:18": {
    "title": "Define a vector with a model identity",
    "overview": "An embedding is a numeric representation of text with one component per dimension. Use an immutable record to keep the vector and the encoding model identity together.",
    "lines": [
      {
        "line": 1,
        "code": "import math",
        "explanation": "Imports finite-number checking."
      },
      {
        "line": 2,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports immutable dataclass construction."
      },
      {
        "line": 4,
        "code": "from document_chunker.chunk import Chunk",
        "explanation": "Imports the actual prior chunk record."
      },
      {
        "line": 7,
        "code": "@dataclass(frozen=True)",
        "explanation": "Declares an immutable record."
      },
      {
        "line": 8,
        "code": "class Embedding:",
        "explanation": "Defines the embedding data type."
      },
      {
        "line": 9,
        "code": "model_id: str",
        "explanation": "Stores the encoding identity."
      },
      {
        "line": 10,
        "code": "values: tuple[float, ...]",
        "explanation": "Stores numerical components in an immutable tuple."
      }
    ],
    "interview": {
      "question": "What is an embedding dimension?",
      "answer": "One numerical component of the vector representation."
    }
  },
  "step:19": {
    "title": "Validate nonempty identity and finite vector values",
    "overview": "A useful vector must come from an identified encoder and contain finite numeric values. Validate the record at construction to reject empty, malformed or nonfinite data before similarity.",
    "lines": [
      {
        "line": 12,
        "code": "def __post_init__(self):",
        "explanation": "Defines automatic post-construction validation."
      },
      {
        "line": 13,
        "code": "if not isinstance(self.model_id, str) or not self.model_id.strip():",
        "explanation": "Checks for a meaningful string model identity."
      },
      {
        "line": 14,
        "code": "raise ValueError(\"Model identity must not be empty.\")",
        "explanation": "Rejects empty or invalid identity."
      },
      {
        "line": 15,
        "code": "if not isinstance(self.values, tuple) or not self.values:",
        "explanation": "Requires a nonempty immutable tuple."
      },
      {
        "line": 16,
        "code": "raise ValueError(\"Vector must be a nonempty tuple.\")",
        "explanation": "Rejects invalid vector containers."
      },
      {
        "line": 17,
        "code": "if any(type(value) not in (int, float) or not math.isfinite(value)",
        "explanation": "Checks numeric type and finite values."
      },
      {
        "line": 18,
        "code": "for value in self.values):",
        "explanation": "Iterates over all components."
      },
      {
        "line": 19,
        "code": "raise ValueError(\"Vector values must be finite.\")",
        "explanation": "Raises when any component is invalid."
      }
    ],
    "interview": {
      "question": "Why reject NaN or infinity in embedding values?",
      "answer": "They make vector norm and cosine calculations invalid or undefined."
    }
  },
  "step:20": {
    "title": "Expose the vector dimensions",
    "overview": "The vector is now validated. Give callers a computed dimension property so compatibility checks can compare actual lengths rather than rely on a separately supplied and potentially inconsistent count.",
    "lines": [
      {
        "line": 21,
        "code": "@property",
        "explanation": "Exposes a computed property."
      },
      {
        "line": 22,
        "code": "def dimensions(self) -> int:",
        "explanation": "Defines the dimension accessor."
      },
      {
        "line": 23,
        "code": "return len(self.values)",
        "explanation": "Returns the number of vector components."
      }
    ],
    "interview": {
      "question": "How many dimensions does the vector (3, 4, 0) have?",
      "answer": "Three dimensions."
    }
  },
  "step:21": {
    "title": "Keep each embedding with the original chunk",
    "overview": "The existing chunk already stores file, physical page, text span and stable ID. Pair it with the new vector so embedding does not discard those source citation fields.",
    "lines": [
      {
        "line": 26,
        "code": "@dataclass(frozen=True)",
        "explanation": "Declares an immutable combined record."
      },
      {
        "line": 27,
        "code": "class EmbeddedChunk:",
        "explanation": "Defines the embedded chunk type."
      },
      {
        "line": 28,
        "code": "chunk: Chunk",
        "explanation": "Carries the original chunk unchanged."
      },
      {
        "line": 29,
        "code": "embedding: Embedding",
        "explanation": "Carries its numerical embedding."
      }
    ],
    "interview": {
      "question": "Why keep the entire Chunk in an EmbeddedChunk?",
      "answer": "Future retrieval needs the original text and its verified source evidence metadata."
    }
  },
  "step:22": {
    "title": "Represent a ranked similarity hit",
    "overview": "A search result adds a similarity score to an embedded chunk. Define another immutable record so later ranking can return both the score and the corresponding source evidence.",
    "lines": [
      {
        "line": 32,
        "code": "@dataclass(frozen=True)",
        "explanation": "Declares an immutable result record."
      },
      {
        "line": 33,
        "code": "class Hit:",
        "explanation": "Defines a ranked hit."
      },
      {
        "line": 34,
        "code": "item: EmbeddedChunk",
        "explanation": "Stores the embedded source item."
      },
      {
        "line": 35,
        "code": "score: float",
        "explanation": "Stores its similarity score."
      }
    ],
    "interview": {
      "question": "What does a Hit contain?",
      "answer": "One embedded source chunk and its cosine score."
    }
  },
  "file:src/local_text_embedding/similarity.py": {
    "title": "Create src/local_text_embedding/similarity.py",
    "overview": "Create the empty src/local_text_embedding/similarity.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/local_text_embedding/similarity.py",
        "explanation": "Creates an empty similarity.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/local_text_embedding/similarity.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:24": {
    "title": "Compute vector norm and normalize direction",
    "overview": "A vector norm measures its length, such as five for the vector three four zero. Divide each component by that length, but reject zero or invalid norms.",
    "lines": [
      {
        "line": 1,
        "code": "import math",
        "explanation": "Imports mathematical operations."
      },
      {
        "line": 3,
        "code": "from .records import Embedding, EmbeddedChunk, Hit",
        "explanation": "Imports the typed embedding and hit records."
      },
      {
        "line": 6,
        "code": "def unit(values: tuple[float, ...]) -> tuple[float, ...]:",
        "explanation": "Defines unit-vector normalization."
      },
      {
        "line": 7,
        "code": "norm = math.hypot(*values)",
        "explanation": "Calculates the Euclidean length of all components."
      },
      {
        "line": 8,
        "code": "if not math.isfinite(norm) or norm == 0:",
        "explanation": "Checks finite nonzero length."
      },
      {
        "line": 9,
        "code": "raise ValueError(\"Vector norm must be finite and nonzero.\")",
        "explanation": "Raises on undefined normalization."
      },
      {
        "line": 10,
        "code": "return tuple(value / norm for value in values)",
        "explanation": "Divides every component by its norm."
      }
    ],
    "interview": {
      "question": "What is the Euclidean norm of (3, 4, 0)?",
      "answer": "Five, because the square root of 3 squared plus 4 squared equals 5."
    }
  },
  "step:25": {
    "title": "Reject mismatched vector spaces and dimensions",
    "overview": "Cosine compares directions in the same coordinate space. Reject different encoding identities and vector lengths before calculating similarity, because compatible dimensions alone do not guarantee meaningful semantic comparison.",
    "lines": [
      {
        "line": 13,
        "code": "def cosine(left: Embedding, right: Embedding) -> float:",
        "explanation": "Defines cosine similarity for two embeddings."
      },
      {
        "line": 14,
        "code": "if left.model_id != right.model_id:",
        "explanation": "Checks that model identities match."
      },
      {
        "line": 15,
        "code": "raise ValueError(\"Embedding model identity mismatch.\")",
        "explanation": "Rejects incompatible encoding spaces."
      },
      {
        "line": 16,
        "code": "if left.dimensions != right.dimensions:",
        "explanation": "Checks the vector lengths."
      },
      {
        "line": 17,
        "code": "raise ValueError(\"Embedding dimension mismatch.\")",
        "explanation": "Rejects mismatched dimensions."
      }
    ],
    "interview": {
      "question": "Can two 384-dimensional models always share an index?",
      "answer": "No. Equal dimensions do not mean that distinct models use the same embedding space."
    }
  },
  "step:26": {
    "title": "Calculate cosine as a normalized dot product",
    "overview": "After compatibility is confirmed, normalize both vectors and multiply matching components. Sum the products to obtain cosine, then clamp tiny floating-point drift to the mathematical range.",
    "lines": [
      {
        "line": 18,
        "code": "a, b = unit(left.values), unit(right.values)",
        "explanation": "Normalizes both vectors."
      },
      {
        "line": 19,
        "code": "score = math.fsum(x * y for x, y in zip(a, b, strict=True))",
        "explanation": "Multiplies corresponding components and sums accurately."
      },
      {
        "line": 20,
        "code": "return min(1.0, max(-1.0, score))",
        "explanation": "Clamps rounding drift to the interval from minus one to one."
      }
    ],
    "interview": {
      "question": "What is the cosine similarity of orthogonal vectors?",
      "answer": "Zero, because their normalized dot product is zero."
    }
  },
  "step:27": {
    "title": "Validate the list of candidate passages",
    "overview": "Ranking needs a set of distinct source chunks. Refuse empty collections and duplicate stable IDs so a future retrieval result cannot falsely count a single source multiple times.",
    "lines": [
      {
        "line": 23,
        "code": "def rank(query: Embedding, items: list[EmbeddedChunk]) -> list[Hit]:",
        "explanation": "Defines ranking over embedded chunks."
      },
      {
        "line": 24,
        "code": "if not items:",
        "explanation": "Checks for an empty candidate list."
      },
      {
        "line": 25,
        "code": "raise ValueError(\"At least one passage is required.\")",
        "explanation": "Raises a clear empty-passage error."
      },
      {
        "line": 26,
        "code": "ids = [item.chunk.node_id for item in items]",
        "explanation": "Collects stable chunk identities."
      },
      {
        "line": 27,
        "code": "if len(set(ids)) != len(ids):",
        "explanation": "Detects duplicate IDs."
      },
      {
        "line": 28,
        "code": "raise ValueError(\"Duplicate chunk node ID.\")",
        "explanation": "Rejects duplicate source nodes."
      }
    ],
    "interview": {
      "question": "Why reject duplicate node IDs before ranking?",
      "answer": "Two results with the same stable source identity would duplicate evidence and make rankings ambiguous."
    }
  },
  "step:28": {
    "title": "Rank by descending score and stable identity",
    "overview": "Compute one cosine score for each passage using the same query. Sort by the negative score for descending order, then by stable node ID to make ties reproducible.",
    "lines": [
      {
        "line": 29,
        "code": "hits = [Hit(item, cosine(query, item.embedding)) for item in items]",
        "explanation": "Builds scored hits with the cosine function."
      },
      {
        "line": 30,
        "code": "return sorted(hits, key=lambda hit: (-hit.score, hit.item.chunk.node_id))",
        "explanation": "Sorts by highest score then by stable node ID."
      }
    ],
    "interview": {
      "question": "Which ordering is used when two chunks have identical cosine scores?",
      "answer": "Ascending stable node ID breaks ties deterministically."
    }
  },
  "file:src/local_text_embedding/fixture.py": {
    "title": "Create src/local_text_embedding/fixture.py",
    "overview": "Create the empty src/local_text_embedding/fixture.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/local_text_embedding/fixture.py",
        "explanation": "Creates an empty fixture.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/local_text_embedding/fixture.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:30": {
    "title": "Introduce a sample query and real chunk interfaces",
    "overview": "Before downloading a model, demonstrate geometry with deliberately chosen fixed vectors. Import the genuine chunker and create a small query that makes relevant versus unrelated passages easy to understand.",
    "lines": [
      {
        "line": 1,
        "code": "from document_chunker.chunk import Chunk, ChunkConfig, chunk_pages",
        "explanation": "Imports the actual chunker interface and configuration."
      },
      {
        "line": 2,
        "code": "from page_ingest.records import PageRecord",
        "explanation": "Imports the real upstream PageRecord type."
      },
      {
        "line": 4,
        "code": "from .records import Embedding",
        "explanation": "Imports the embedding record type."
      },
      {
        "line": 6,
        "code": "QUERY = \"fast database lookups\"",
        "explanation": "Defines the fixed database lookup query."
      }
    ],
    "interview": {
      "question": "Is this fixture an actual neural embedding model?",
      "answer": "No. It is a controlled hand-computable mapping for learning vector geometry."
    }
  },
  "step:31": {
    "title": "Choose relevant, related and unrelated text passages",
    "overview": "Select three short passages: an index paraphrase, a related backup topic and unrelated bird text. This gives a concrete ranking target and reusable sample inputs for both encoders.",
    "lines": [
      {
        "line": 7,
        "code": "PASSAGES = (",
        "explanation": "Begins the fixed passage tuple."
      },
      {
        "line": 8,
        "code": "\"A database index lets a query locate matching records quickly without scanning each row.\",",
        "explanation": "Adds the relevant database-index paraphrase."
      },
      {
        "line": 9,
        "code": "\"Database administrators schedule nightly backups and check storage capacity.\",",
        "explanation": "Adds a related database-backup passage."
      },
      {
        "line": 10,
        "code": "\"A green parrot feeds on berries in a tropical forest.\",",
        "explanation": "Adds an unrelated bird passage."
      },
      {
        "line": 11,
        "code": ")",
        "explanation": "Closes the passage tuple."
      },
      {
        "line": 12,
        "code": "FIXTURE_ID = \"fixture:geometry-v1\"",
        "explanation": "Names the deterministic fixture identity."
      }
    ],
    "interview": {
      "question": "Which passage should best match fast database lookups?",
      "answer": "The passage explaining that a database index finds matching records quickly."
    }
  },
  "step:32": {
    "title": "Create actual chunks through the prior package",
    "overview": "We already have a verified chunking contract. Construct synthetic physical pages with the original PageRecord type, then call the real D02-M03 chunker instead of inventing chunk IDs.",
    "lines": [
      {
        "line": 15,
        "code": "def sample_chunks() -> list[Chunk]:",
        "explanation": "Defines the sample chunk function."
      },
      {
        "line": 16,
        "code": "pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)",
        "explanation": "Constructs one synthetic physical page per passage."
      },
      {
        "line": 17,
        "code": "for i, text in enumerate(PASSAGES, 1)]",
        "explanation": "Numbers those pages starting at one."
      },
      {
        "line": 18,
        "code": "return chunk_pages(pages, ChunkConfig(256))",
        "explanation": "Calls the genuine prior chunking implementation."
      }
    ],
    "interview": {
      "question": "Where do these sample chunk node IDs come from?",
      "answer": "The actual document-chunker’s deterministic hashing and page metadata."
    }
  },
  "step:33": {
    "title": "Map the three-dimensional hand-calculable vectors",
    "overview": "The synthetic passages are ready. Assign explicit vectors so the learner can compute the expected ordering using geometry: aligned directions, partially aligned directions, and an orthogonal direction.",
    "lines": [
      {
        "line": 21,
        "code": "class FixtureEncoder:",
        "explanation": "Defines a deterministic mock encoder."
      },
      {
        "line": 22,
        "code": "model_id = FIXTURE_ID",
        "explanation": "Identifies the fixture vector space."
      },
      {
        "line": 24,
        "code": "def encode(self, text: str, *, query: bool = False) -> Embedding:",
        "explanation": "Defines encode with distinct query and passage roles."
      },
      {
        "line": 25,
        "code": "mapping = {(QUERY, True): (3.0, 4.0, 0.0),",
        "explanation": "Maps the query to the vector three four zero."
      },
      {
        "line": 26,
        "code": "(PASSAGES[0], False): (6.0, 8.0, 0.0),",
        "explanation": "Maps the paraphrase to a parallel vector."
      },
      {
        "line": 27,
        "code": "(PASSAGES[1], False): (0.0, 5.0, 0.0),",
        "explanation": "Maps the backup passage to a partially aligned vector."
      },
      {
        "line": 28,
        "code": "(PASSAGES[2], False): (0.0, 0.0, 1.0)}",
        "explanation": "Maps the unrelated passage to an orthogonal vector."
      }
    ],
    "interview": {
      "question": "What is the dot product of (3,4,0) and (0,5,0)?",
      "answer": "20, because only the second components contribute 4 times 5."
    }
  },
  "step:34": {
    "title": "Reject unknown fixture input and return its typed vector",
    "overview": "The fixed map is intentionally limited to known teaching examples. Reject anything else so fixed vectors cannot be mistaken for a general semantic model that understands arbitrary text.",
    "lines": [
      {
        "line": 29,
        "code": "if (text, query) not in mapping:",
        "explanation": "Checks whether the requested text and role exist."
      },
      {
        "line": 30,
        "code": "raise ValueError(\"Fixture supports only the known sample inputs.\")",
        "explanation": "Rejects unknown fixture input."
      },
      {
        "line": 31,
        "code": "return Embedding(self.model_id, mapping[text, query])",
        "explanation": "Returns a typed vector with the fixture identity."
      }
    ],
    "interview": {
      "question": "Why refuse arbitrary text in the fixture encoder?",
      "answer": "No trained model is running, so unknown text has no legitimate fixture vector."
    }
  },
  "file:src/local_text_embedding/pipeline.py": {
    "title": "Create src/local_text_embedding/pipeline.py",
    "overview": "Create the empty src/local_text_embedding/pipeline.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/local_text_embedding/pipeline.py",
        "explanation": "Creates an empty pipeline.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/local_text_embedding/pipeline.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:36": {
    "title": "Import the protocol and reusable record contract",
    "overview": "Both the fixed fixture and real neural model need the same interface. Import the records, actual chunk type and rank function so the pipeline can work with either encoder.",
    "lines": [
      {
        "line": 1,
        "code": "from typing import Protocol",
        "explanation": "Imports structural interface support."
      },
      {
        "line": 3,
        "code": "from document_chunker.chunk import Chunk",
        "explanation": "Imports the actual prior chunk type."
      },
      {
        "line": 5,
        "code": "from .records import EmbeddedChunk, Embedding, Hit",
        "explanation": "Imports the typed embeddings and hit records."
      },
      {
        "line": 6,
        "code": "from .similarity import rank",
        "explanation": "Imports the existing cosine ranking function."
      }
    ],
    "interview": {
      "question": "Why not implement the ranking algorithm separately for each encoder?",
      "answer": "The same validated mathematical function applies to both fixed and real model vectors."
    }
  },
  "step:37": {
    "title": "Define the encoder protocol",
    "overview": "A protocol describes the operations an encoder must provide without forcing a particular implementation. Require a shared model identity and an encode method that returns a validated vector.",
    "lines": [
      {
        "line": 9,
        "code": "class Encoder(Protocol):",
        "explanation": "Defines the encoder protocol."
      },
      {
        "line": 10,
        "code": "model_id: str",
        "explanation": "Requires an encoding identity."
      },
      {
        "line": 12,
        "code": "def encode(self, text: str, *, query: bool = False) -> Embedding: ...",
        "explanation": "Requires a typed encode method with an optional query flag."
      }
    ],
    "interview": {
      "question": "What methods and fields does the Encoder protocol require?",
      "answer": "A model_id field and an encode method accepting text and query role."
    }
  },
  "step:38": {
    "title": "Embed original chunks and verify encoder identity",
    "overview": "Loop over real chunks without changing their provenance. Check the identity returned by every embedding call and pair the vector with its original chunk for later retrieval.",
    "lines": [
      {
        "line": 15,
        "code": "def embed_chunks(chunks: list[Chunk], encoder: Encoder) -> list[EmbeddedChunk]:",
        "explanation": "Defines collection-level encoding."
      },
      {
        "line": 16,
        "code": "records = []",
        "explanation": "Starts an empty output list."
      },
      {
        "line": 17,
        "code": "for chunk in chunks:",
        "explanation": "Visits each source chunk."
      },
      {
        "line": 18,
        "code": "embedding = encoder.encode(chunk.text)",
        "explanation": "Encodes the chunk text as a passage."
      },
      {
        "line": 19,
        "code": "if embedding.model_id != encoder.model_id:",
        "explanation": "Checks that the returned identity matches."
      },
      {
        "line": 20,
        "code": "raise ValueError(\"Passage encoder returned a different identity.\")",
        "explanation": "Rejects an inconsistent encoder."
      },
      {
        "line": 21,
        "code": "records.append(EmbeddedChunk(chunk, embedding))",
        "explanation": "Pairs chunk metadata with the vector."
      },
      {
        "line": 22,
        "code": "return records",
        "explanation": "Returns all embedded chunks."
      }
    ],
    "interview": {
      "question": "Why check the identity on every encoded passage?",
      "answer": "An incorrect adapter could return vectors from a different model than it advertises."
    }
  },
  "step:39": {
    "title": "Encode the query and rank with the same encoder",
    "overview": "The passage pipeline now returns reusable typed objects. Validate the query text, request its query-role vector, check identity and rank passages generated by that exact same encoder.",
    "lines": [
      {
        "line": 25,
        "code": "def search(query: str, chunks: list[Chunk], encoder: Encoder) -> tuple[Embedding, list[Hit]]:",
        "explanation": "Defines search returning query vector and hits."
      },
      {
        "line": 26,
        "code": "if not query.strip():",
        "explanation": "Checks for a blank query."
      },
      {
        "line": 27,
        "code": "raise ValueError(\"Query must not be empty.\")",
        "explanation": "Raises an explicit query error."
      },
      {
        "line": 28,
        "code": "vector = encoder.encode(query, query=True)",
        "explanation": "Encodes the query with query role."
      },
      {
        "line": 29,
        "code": "if vector.model_id != encoder.model_id:",
        "explanation": "Checks the returned identity."
      },
      {
        "line": 30,
        "code": "raise ValueError(\"Query encoder returned a different identity.\")",
        "explanation": "Rejects mismatched query identity."
      },
      {
        "line": 31,
        "code": "return vector, rank(vector, embed_chunks(chunks, encoder))",
        "explanation": "Returns query and ranked original chunks."
      }
    ],
    "interview": {
      "question": "Why encode the query and passages using the same selected model?",
      "answer": "Cosine scores are meaningful only when vectors occupy a compatible encoding space."
    }
  },
  "file:src/local_text_embedding/bge.py": {
    "title": "Create src/local_text_embedding/bge.py",
    "overview": "Create the empty src/local_text_embedding/bge.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/local_text_embedding/bge.py",
        "explanation": "Creates an empty bge.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/local_text_embedding/bge.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:41": {
    "title": "Import the local neural runtime and tokenizer",
    "overview": "The geometry fixture has established the contract. Use ONNX Runtime for the published BGE network, NumPy for model input arrays, and its exact tokenizer for token IDs.",
    "lines": [
      {
        "line": 1,
        "code": "import hashlib",
        "explanation": "Imports cryptographic hashing."
      },
      {
        "line": 2,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 4,
        "code": "import numpy as np",
        "explanation": "Imports NumPy arrays."
      },
      {
        "line": 5,
        "code": "import onnxruntime as ort",
        "explanation": "Imports the local ONNX runtime."
      },
      {
        "line": 6,
        "code": "from tokenizers import Tokenizer",
        "explanation": "Imports the model’s tokenizer loader."
      },
      {
        "line": 8,
        "code": "from .records import Embedding",
        "explanation": "Imports the typed vector record."
      },
      {
        "line": 9,
        "code": "from .similarity import unit",
        "explanation": "Imports our existing vector normalization function."
      }
    ],
    "interview": {
      "question": "Does the real adapter send text to Hugging Face during inference?",
      "answer": "No. It loads the downloaded local artifacts and runs locally on the CPU."
    }
  },
  "step:42": {
    "title": "Pin model revision, retrieval policy and dimensions",
    "overview": "Select a published English retrieval model and pin its exact revision. Use the documented retrieval query prefix, maximum input length and 384-dimensional output rather than guessing model behavior.",
    "lines": [
      {
        "line": 11,
        "code": "REPO = \"BAAI/bge-small-en-v1.5\"",
        "explanation": "Names the Hugging Face model repository."
      },
      {
        "line": 12,
        "code": "REVISION = \"5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"",
        "explanation": "Pins its immutable revision hash."
      },
      {
        "line": 13,
        "code": "MODEL_ID = f\"{REPO}@{REVISION}:cls-l2-query-prefix-v1\"",
        "explanation": "Names the checkpoint and encoding policy together."
      },
      {
        "line": 14,
        "code": "PREFIX = \"Represent this sentence for searching relevant passages: \"",
        "explanation": "Defines the documented query-only instruction prefix."
      },
      {
        "line": 15,
        "code": "MAX_TOKENS = 512",
        "explanation": "Sets the model’s token limit."
      },
      {
        "line": 16,
        "code": "DIMENSIONS = 384",
        "explanation": "Sets its actual embedding dimension."
      }
    ],
    "interview": {
      "question": "Why store the model revision and encoding policy in its identity?",
      "answer": "Changing the checkpoint, pooling or query policy can alter vector compatibility."
    }
  },
  "step:43": {
    "title": "Pin the two exact model artifact hashes",
    "overview": "The model and tokenizer are downloaded as separate local artifacts. Record their SHA-256 digests so the runtime can validate the exact files before any inference takes place.",
    "lines": [
      {
        "line": 17,
        "code": "FILES = {",
        "explanation": "Begins the artifact hash mapping."
      },
      {
        "line": 18,
        "code": "\"tokenizer.json\": \"d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66\",",
        "explanation": "Pins the tokenizer JSON digest."
      },
      {
        "line": 19,
        "code": "\"model.onnx\": \"828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35\",",
        "explanation": "Pins the model ONNX digest."
      },
      {
        "line": 20,
        "code": "}",
        "explanation": "Closes the mapping."
      }
    ],
    "interview": {
      "question": "What does a matching SHA-256 digest establish?",
      "answer": "The downloaded artifact matches the expected pinned bytes."
    }
  },
  "step:44": {
    "title": "Verify model files before loading them",
    "overview": "Read each local model artifact as binary data and compute its SHA-256 digest. Reject a mismatch before handing the files to the tokenizer or local inference runtime.",
    "lines": [
      {
        "line": 23,
        "code": "def verify_model(folder: Path) -> None:",
        "explanation": "Defines the artifact verification function."
      },
      {
        "line": 24,
        "code": "for name, expected in FILES.items():",
        "explanation": "Visits the expected file and digest pairs."
      },
      {
        "line": 25,
        "code": "with (folder / name).open(\"rb\") as handle:",
        "explanation": "Opens the local artifact as binary data."
      },
      {
        "line": 26,
        "code": "actual = hashlib.file_digest(handle, \"sha256\").hexdigest()",
        "explanation": "Hashes the complete file contents."
      },
      {
        "line": 27,
        "code": "if actual != expected:",
        "explanation": "Compares observed and expected digest."
      },
      {
        "line": 28,
        "code": "raise ValueError(f\"Model artifact checksum mismatch: {name}\")",
        "explanation": "Raises a checksum error on mismatch."
      }
    ],
    "interview": {
      "question": "What happens if the model file is modified after downloading?",
      "answer": "The artifact integrity check raises an error before model inference."
    }
  },
  "step:45": {
    "title": "Initialize the verified tokenizer without hidden truncation",
    "overview": "Create the real encoder using its pinned model identity. Load the tokenizer only after verifying files, and disable automatic padding and truncation so input limits can be checked explicitly.",
    "lines": [
      {
        "line": 31,
        "code": "class BgeEncoder:",
        "explanation": "Defines the real BGE encoder."
      },
      {
        "line": 32,
        "code": "model_id = MODEL_ID",
        "explanation": "Exposes its pinned model identity."
      },
      {
        "line": 34,
        "code": "def __init__(self, folder: Path):",
        "explanation": "Defines initialization from a model directory."
      },
      {
        "line": 35,
        "code": "verify_model(folder)",
        "explanation": "Verifies both downloaded artifacts."
      },
      {
        "line": 36,
        "code": "self.tokenizer = Tokenizer.from_file(str(folder / \"tokenizer.json\"))",
        "explanation": "Loads the actual model tokenizer."
      },
      {
        "line": 37,
        "code": "self.tokenizer.no_padding()",
        "explanation": "Disables automatic padding."
      },
      {
        "line": 38,
        "code": "self.tokenizer.no_truncation()",
        "explanation": "Disables automatic truncation."
      }
    ],
    "interview": {
      "question": "Why disable automatic tokenizer truncation?",
      "answer": "Silently dropping longer input could lose source evidence; the encoder should reject oversize text explicitly."
    }
  },
  "step:46": {
    "title": "Create an ONNX CPU inference session",
    "overview": "The tokenizer is ready. Configure a small CPU thread count and initialize the local inference session with the verified model file, explicitly selecting the CPU execution provider.",
    "lines": [
      {
        "line": 39,
        "code": "options = ort.SessionOptions()",
        "explanation": "Creates runtime session options."
      },
      {
        "line": 40,
        "code": "options.intra_op_num_threads = 2",
        "explanation": "Limits the intra-operation CPU thread count."
      },
      {
        "line": 41,
        "code": "self.session = ort.InferenceSession(",
        "explanation": "Begins constructing the model session."
      },
      {
        "line": 42,
        "code": "str(folder / \"model.onnx\"), sess_options=options,",
        "explanation": "Loads the verified ONNX file with options."
      },
      {
        "line": 43,
        "code": "providers=[\"CPUExecutionProvider\"],",
        "explanation": "Selects CPU-only execution."
      },
      {
        "line": 44,
        "code": ")",
        "explanation": "Closes the session constructor."
      }
    ],
    "interview": {
      "question": "Which execution provider runs the model here?",
      "answer": "CPUExecutionProvider from ONNX Runtime."
    }
  },
  "step:47": {
    "title": "Encode query and passage text and enforce model limits",
    "overview": "Reject blank strings before tokenization. Apply the model-specific retrieval instruction only to query input, then verify the true BGE token length including special tokens and any prefix.",
    "lines": [
      {
        "line": 46,
        "code": "def encode(self, text: str, *, query: bool = False) -> Embedding:",
        "explanation": "Defines the real encode method."
      },
      {
        "line": 47,
        "code": "if not text.strip():",
        "explanation": "Checks for empty text."
      },
      {
        "line": 48,
        "code": "raise ValueError(\"Text must not be empty.\")",
        "explanation": "Rejects empty input."
      },
      {
        "line": 49,
        "code": "encoded = self.tokenizer.encode(PREFIX + text if query else text)",
        "explanation": "Tokenizes with the query-only prefix when applicable."
      },
      {
        "line": 50,
        "code": "if len(encoded.ids) > MAX_TOKENS:",
        "explanation": "Checks the actual model token count."
      },
      {
        "line": 51,
        "code": "raise ValueError(\"Input exceeds BGE's 512-token limit; re-chunk before encoding.\")",
        "explanation": "Rejects input exceeding the model limit."
      }
    ],
    "interview": {
      "question": "Are D02-M03 cl100k token counts the same as BGE token counts?",
      "answer": "No. The encodings are different, so this model independently checks its own 512-token limit."
    }
  },
  "step:48": {
    "title": "Build the actual integer input tensors",
    "overview": "The tokenizer produced model token IDs, attention masks and segment IDs. Wrap each sequence in a batch dimension and use 64-bit integers matching the verified ONNX input signatures.",
    "lines": [
      {
        "line": 52,
        "code": "feed = {",
        "explanation": "Begins the tensor input mapping."
      },
      {
        "line": 53,
        "code": "\"input_ids\": np.array([encoded.ids], dtype=np.int64),",
        "explanation": "Creates a batched token-ID array."
      },
      {
        "line": 54,
        "code": "\"attention_mask\": np.array([encoded.attention_mask], dtype=np.int64),",
        "explanation": "Creates the batched attention-mask array."
      },
      {
        "line": 55,
        "code": "\"token_type_ids\": np.array([encoded.type_ids], dtype=np.int64),",
        "explanation": "Creates the batched token-type array."
      },
      {
        "line": 56,
        "code": "}",
        "explanation": "Closes the model input mapping."
      }
    ],
    "interview": {
      "question": "What does the attention mask tell the model?",
      "answer": "Which input token positions are available to attend to, rather than padding positions."
    }
  },
  "step:49": {
    "title": "Execute local inference and extract the normalized CLS vector",
    "overview": "Run the network to obtain its last hidden state, then verify the expected batch, sequence and dimension shape. Select the first token vector and normalize it for cosine comparisons.",
    "lines": [
      {
        "line": 57,
        "code": "hidden = self.session.run([\"last_hidden_state\"], feed)[0]",
        "explanation": "Runs the actual model and obtains its hidden-state tensor."
      },
      {
        "line": 58,
        "code": "if hidden.shape != (1, len(encoded.ids), DIMENSIONS):",
        "explanation": "Checks the expected output dimensions."
      },
      {
        "line": 59,
        "code": "raise ValueError(\"Unexpected BGE hidden-state shape.\")",
        "explanation": "Raises an error for an incompatible model shape."
      },
      {
        "line": 60,
        "code": "values = tuple(float(value) for value in hidden[0, 0, :])",
        "explanation": "Extracts the first-token vector as immutable floats."
      },
      {
        "line": 61,
        "code": "return Embedding(self.model_id, unit(values))",
        "explanation": "Returns the normalized vector with its pinned model identity."
      }
    ],
    "interview": {
      "question": "Which hidden-state vector does this BGE model use for sentence embeddings?",
      "answer": "The first-token CLS vector with 384 values, followed by L2 normalization."
    }
  },
  "file:src/local_text_embedding/cli.py": {
    "title": "Create src/local_text_embedding/cli.py",
    "overview": "Create the empty src/local_text_embedding/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/local_text_embedding/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/local_text_embedding/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:51": {
    "title": "Import command parsing and both encoder modes",
    "overview": "The fixed and real encoders now share one tested contract. Add a CLI that selects either mode and uses the same scoring pipeline with genuine prior chunk records.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports argument parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON decoding."
      },
      {
        "line": 3,
        "code": "import sys",
        "explanation": "Imports standard error output."
      },
      {
        "line": 4,
        "code": "from pathlib import Path",
        "explanation": "Imports path handling."
      },
      {
        "line": 6,
        "code": "from document_chunker.chunk import Chunk",
        "explanation": "Imports the actual upstream chunk type."
      },
      {
        "line": 8,
        "code": "from .bge import BgeEncoder",
        "explanation": "Imports the real local model encoder."
      },
      {
        "line": 9,
        "code": "from .fixture import FixtureEncoder, QUERY, sample_chunks",
        "explanation": "Imports sample inputs and fixed encoder."
      },
      {
        "line": 10,
        "code": "from .pipeline import search",
        "explanation": "Imports the shared search function."
      }
    ],
    "interview": {
      "question": "Which two modes will the CLI expose?",
      "answer": "The hand-computable fixture and the real downloaded BGE model."
    }
  },
  "step:52": {
    "title": "Declare exclusive encoder choices and optional source input",
    "overview": "Require the user to select one encoder mode, then allow a custom JSON Lines chunk file and query. The built-in sample defaults to the familiar database lookup example.",
    "lines": [
      {
        "line": 13,
        "code": "def main() -> int:",
        "explanation": "Defines the command entry point."
      },
      {
        "line": 14,
        "code": "parser = argparse.ArgumentParser(description=\"Rank text chunks by local cosine similarity.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "line": 15,
        "code": "mode = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires exactly one encoder choice."
      },
      {
        "line": 16,
        "code": "mode.add_argument(\"--fixture\", action=\"store_true\")",
        "explanation": "Registers the known-vector fixture switch."
      },
      {
        "line": 17,
        "code": "mode.add_argument(\"--model-dir\", type=Path)",
        "explanation": "Registers the local model-directory option."
      },
      {
        "line": 18,
        "code": "parser.add_argument(\"--chunks\", type=Path)",
        "explanation": "Registers the actual chunk JSONL path."
      },
      {
        "line": 19,
        "code": "parser.add_argument(\"--query\", default=QUERY)",
        "explanation": "Registers the query with its sample default."
      },
      {
        "line": 20,
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied command-line arguments."
      }
    ],
    "interview": {
      "question": "Why make --fixture and --model-dir mutually exclusive?",
      "answer": "The program must use one clearly identified vector space for the entire search."
    }
  },
  "step:53": {
    "title": "Load source chunks or generate the known sample",
    "overview": "Read existing chunk JSONL into the original Chunk type when supplied. Refuse arbitrary chunk input in fixture mode, because the mock encoder is only defined for fixed examples.",
    "lines": [
      {
        "line": 21,
        "code": "try:",
        "explanation": "Begins error-handled processing."
      },
      {
        "line": 22,
        "code": "if args.chunks and args.fixture:",
        "explanation": "Checks for unsupported custom fixture input."
      },
      {
        "line": 23,
        "code": "raise ValueError(\"Custom chunks require the real model.\")",
        "explanation": "Rejects custom chunks with the fixed encoder."
      },
      {
        "line": 24,
        "code": "if args.chunks:",
        "explanation": "Checks whether a chunk path was supplied."
      },
      {
        "line": 25,
        "code": "chunks = [Chunk(**json.loads(line)) for line in",
        "explanation": "Constructs typed chunks from JSON lines."
      },
      {
        "line": 26,
        "code": "args.chunks.read_text(encoding=\"utf-8\").splitlines()]",
        "explanation": "Reads the file as UTF-8 text."
      },
      {
        "line": 27,
        "code": "else:",
        "explanation": "Uses the default sample when absent."
      },
      {
        "line": 28,
        "code": "chunks = sample_chunks()",
        "explanation": "Generates the real sample chunks."
      }
    ],
    "interview": {
      "question": "What contract must a custom chunk file follow?",
      "answer": "The actual D02-M03 JSONL schema, including text and original citation metadata."
    }
  },
  "step:54": {
    "title": "Select the encoder, run the pipeline and report identity",
    "overview": "Instantiate the selected encoder and use the common search function for both modes. On bad input report a nonzero failure status; otherwise show the actual model and vector dimension.",
    "lines": [
      {
        "line": 29,
        "code": "encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)",
        "explanation": "Selects the requested encoder."
      },
      {
        "line": 30,
        "code": "query, hits = search(args.query, chunks, encoder)",
        "explanation": "Runs the shared search pipeline."
      },
      {
        "line": 31,
        "code": "except (ValueError, TypeError, OSError) as exc:",
        "explanation": "Catches expected validation and filesystem errors."
      },
      {
        "line": 32,
        "code": "print(f\"Error: {exc}\", file=sys.stderr)",
        "explanation": "Prints the error to stderr."
      },
      {
        "line": 33,
        "code": "return 1",
        "explanation": "Returns failure status."
      },
      {
        "line": 34,
        "code": "print(f\"Model: {query.model_id}\")",
        "explanation": "Prints the returned model identity."
      },
      {
        "line": 35,
        "code": "print(f\"Dimensions: {query.dimensions}\")",
        "explanation": "Prints the actual vector dimension."
      },
      {
        "line": 36,
        "code": "print(f\"Query: {args.query}\")",
        "explanation": "Prints the query used."
      }
    ],
    "interview": {
      "question": "What tells the learner whether real or fixture vectors were used?",
      "answer": "The printed model identity and dimensions explicitly distinguish the two vector spaces."
    }
  },
  "step:55": {
    "title": "Display ranked source evidence and similarity scores",
    "overview": "The search pipeline returned ranked hits with source chunks intact. Print one line per passage containing its rank, cosine score, original physical page and exact snippet of text.",
    "lines": [
      {
        "line": 37,
        "code": "for number, hit in enumerate(hits, 1):",
        "explanation": "Enumerates ranked results starting at one."
      },
      {
        "line": 38,
        "code": "chunk = hit.item.chunk",
        "explanation": "Retrieves the original chunk record."
      },
      {
        "line": 39,
        "code": "print(f\"{number}. {hit.score:.4f} {chunk.file} p.{chunk.page} | {chunk.text}\")",
        "explanation": "Prints score, file, page and exact text."
      },
      {
        "line": 40,
        "code": "return 0",
        "explanation": "Returns a successful process status."
      }
    ],
    "interview": {
      "question": "Does a score of 0.7857 mean 78.57 percent confidence?",
      "answer": "No. Cosine is directional similarity, not a calibrated probability or confidence estimate."
    }
  },
  "step:56": {
    "title": "Enable direct module execution",
    "overview": "The installed command already resolves to main. Make the file directly executable as a Python module too, using its returned success or failure value as the process exit status.",
    "lines": [
      {
        "line": 43,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether execution is direct."
      },
      {
        "line": 44,
        "code": "raise SystemExit(main())",
        "explanation": "Exits with the return value from main."
      }
    ],
    "interview": {
      "question": "What is the purpose of the module guard?",
      "answer": "It runs the command only when the module is executed directly."
    }
  },
  "step:57": {
    "title": "Inspect the versioned source tree",
    "overview": "Review the actual separate source modules before running the examples. The tree now includes vector records, cosine similarity, a fixture, pipeline, real model adapter and CLI.",
    "lines": [
      {
        "code": "find src -type f",
        "explanation": "Lists files under the source directory."
      }
    ],
    "interview": {
      "question": "Why inspect the source paths?",
      "answer": "It helps confirm every module is in the package layout expected by imports and installation."
    }
  },
  "step:58": {
    "title": "Run the hand-computable three-dimensional fixture",
    "overview": "Execute the first end-to-end ranking without model weights. Verify that the aligned example scores one, the related vector scores point eight and the orthogonal passage scores zero.",
    "lines": [
      {
        "code": "uv run --locked text-embedding --fixture",
        "explanation": "Runs the known-vector fixture through the real chunking and scoring pipeline."
      }
    ],
    "interview": {
      "question": "What is the cosine of query (3,4,0) and matching vector (6,8,0)?",
      "answer": "1, because their dot product is 50 and their norms multiply to 50."
    }
  },
  "step:59": {
    "title": "Demonstrate an unknown fixture query",
    "overview": "Prove that the fixed-vector encoder cannot work like a general language model. An unknown query must fail explicitly rather than produce a convincing but invented similarity score.",
    "lines": [
      {
        "code": "uv run --locked text-embedding --fixture --query unknown",
        "explanation": "Runs an intentionally unsupported fixture query."
      }
    ],
    "interview": {
      "question": "What does the error prove about fixture scope?",
      "answer": "It is an explicit lookup table, not semantic inference."
    }
  },
  "file:scripts/download-model.sh": {
    "title": "Create scripts/download-model.sh",
    "overview": "Create the empty scripts/download-model.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch scripts/download-model.sh",
        "explanation": "Creates an empty download-model.sh file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create scripts/download-model.sh before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:61": {
    "title": "Download the pinned public model into a temporary directory",
    "overview": "Now that known geometry is verified, prepare the real public model files. Use a temporary directory, fail on download errors and retain the revision that our adapter expects.",
    "lines": [
      {
        "line": 1,
        "code": "#!/usr/bin/env bash",
        "explanation": "Selects Bash for execution."
      },
      {
        "line": 2,
        "code": "set -euo pipefail",
        "explanation": "Stops on failures, undefined variables or failed pipelines."
      },
      {
        "line": 3,
        "code": "base=\"https://huggingface.co/BAAI/bge-small-en-v1.5/resolve/5c38ec7c405ec4b44b94cc5a9bb96e735b38267a\"",
        "explanation": "Sets the immutable public model URL."
      },
      {
        "line": 4,
        "code": "mkdir -p model",
        "explanation": "Creates the ignored model directory."
      },
      {
        "line": 5,
        "code": "tmp=\"$(mktemp -d)\"",
        "explanation": "Creates a temporary staging directory."
      },
      {
        "line": 6,
        "code": "trap 'rm -rf \"$tmp\"' EXIT",
        "explanation": "Arranges cleanup when the script exits."
      },
      {
        "line": 7,
        "code": "curl -fLsS --retry 2 \"$base/tokenizer.json\" -o \"$tmp/tokenizer.json\"",
        "explanation": "Downloads the exact tokenizer to staging."
      },
      {
        "line": 8,
        "code": "curl -fLsS --retry 2 \"$base/onnx/model.onnx\" -o \"$tmp/model.onnx\"",
        "explanation": "Downloads the ONNX model to staging."
      }
    ],
    "interview": {
      "question": "Why download into a temporary directory first?",
      "answer": "Incomplete downloads do not replace the final model files while they are still being retrieved."
    }
  },
  "step:62": {
    "title": "Verify downloaded bytes before moving the artifacts",
    "overview": "Use the same pinned digests as the Python adapter to verify both staged files. Only successful verification permits the two artifacts to enter the final local model directory.",
    "lines": [
      {
        "line": 9,
        "code": "(",
        "explanation": "Starts an isolated shell group."
      },
      {
        "line": 10,
        "code": "cd \"$tmp\"",
        "explanation": "Enters the temporary directory."
      },
      {
        "line": 11,
        "code": "printf '%s  %s\\n' \\",
        "explanation": "Formats the checksum lines."
      },
      {
        "line": 12,
        "code": "d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66 tokenizer.json \\",
        "explanation": "Provides the expected tokenizer digest."
      },
      {
        "line": 13,
        "code": "828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35 model.onnx \\",
        "explanation": "Provides the expected ONNX model digest."
      },
      {
        "line": 14,
        "code": "| sha256sum --check -",
        "explanation": "Verifies the files against those checksums."
      },
      {
        "line": 15,
        "code": ")",
        "explanation": "Ends the temporary shell group."
      },
      {
        "line": 16,
        "code": "mv \"$tmp/tokenizer.json\" \"$tmp/model.onnx\" model/",
        "explanation": "Moves verified files into the model directory."
      }
    ],
    "interview": {
      "question": "Why verify artifacts during download and again during model initialization?",
      "answer": "Download verification confirms retrieval, and initialization verification detects later file changes."
    }
  },
  "step:63": {
    "title": "Download the verified BGE-small artifacts",
    "overview": "Download the pinned tokenizer and ONNX weights once, then verify both file hashes. These model artifacts remain local and ignored by Git rather than being committed to the repository.",
    "lines": [
      {
        "code": "bash scripts/download-model.sh",
        "explanation": "Downloads and verifies the public model files."
      }
    ],
    "interview": {
      "question": "Are the real model weights part of the GitHub Pages bundle?",
      "answer": "No. Users download the approximately 128 MiB of pinned model files separately."
    }
  },
  "step:64": {
    "title": "Inspect both local model artifacts",
    "overview": "Confirm that the verified local tokenizer and neural model are present before inference. The large model is an external artifact, not part of our authored Python source tree.",
    "lines": [
      {
        "code": "ls -lh model",
        "explanation": "Lists the model files and readable sizes."
      }
    ],
    "interview": {
      "question": "Why keep model artifacts out of Git?",
      "answer": "They are large, immutable upstream files that can be retrieved and integrity-checked independently."
    }
  },
  "step:65": {
    "title": "Run real local 384-dimensional BGE inference",
    "overview": "Run the real pinned model on the same query and passages as the fixture. Compare actual semantic scores and verify the database-index paraphrase ranks above related and unrelated text.",
    "lines": [
      {
        "code": "uv run --locked text-embedding --model-dir model",
        "explanation": "Executes actual CPU inference and cosine ranking."
      }
    ],
    "interview": {
      "question": "How many output dimensions does the real BGE encoder produce?",
      "answer": "384 dimensions."
    }
  },
  "step:66": {
    "title": "Generate chunks with the previous installed project",
    "overview": "Run the actual D02-M03 command from this environment to generate its long-page fixture output. This will demonstrate that our CLI accepts the unchanged persisted chunk contract.",
    "lines": [
      {
        "code": "uv run --locked document-chunker --fixture --size 256 --output chunks.jsonl",
        "explanation": "Runs the real upstream chunker and exports its JSONL records."
      }
    ],
    "interview": {
      "question": "What is reused in the next command?",
      "answer": "The actual seven Chunk records produced by the previous mini-project."
    }
  },
  "step:67": {
    "title": "Rank actual prior-project chunks by an evidence query",
    "overview": "Read the actual previous JSONL output and ask where the emergency recovery key is stored. Preview the header and first ranked result with terminal text shortened for readability.",
    "lines": [
      {
        "code": "uv run --locked text-embedding --model-dir model --chunks chunks.jsonl --query \"where is the emergency recovery key stored\" | cut -c1-200 | sed -n '1,4p'",
        "explanation": "Ranks upstream chunks and previews the first result with columns limited to 200 characters."
      }
    ],
    "interview": {
      "question": "What proves that this output preserves previous source evidence?",
      "answer": "The result contains the original file, physical page and emergency-key anchor text."
    }
  },
  "file:tests/test_embedding.py": {
    "title": "Create tests/test_embedding.py",
    "overview": "Create the empty tests/test_embedding.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_embedding.py",
        "explanation": "Creates an empty test_embedding.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_embedding.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:69": {
    "title": "Import test tools and the actual embedding functions",
    "overview": "The fixture and real model both ran successfully. Add regression tests that exercise the same mathematical functions, model integrity check and pipeline interfaces instead of duplicating implementation logic.",
    "lines": [
      {
        "line": 1,
        "code": "import math",
        "explanation": "Imports mathematical constants."
      },
      {
        "line": 2,
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable record replacement."
      },
      {
        "line": 4,
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "line": 6,
        "code": "from local_text_embedding.bge import verify_model",
        "explanation": "Imports the real hash verification function."
      },
      {
        "line": 7,
        "code": "from local_text_embedding.fixture import FixtureEncoder, QUERY, sample_chunks",
        "explanation": "Imports the fixture and sample chunks."
      },
      {
        "line": 8,
        "code": "from local_text_embedding.pipeline import embed_chunks, search",
        "explanation": "Imports both reusable pipeline operations."
      },
      {
        "line": 9,
        "code": "from local_text_embedding.records import Embedding, EmbeddedChunk",
        "explanation": "Imports the typed vector and chunk records."
      },
      {
        "line": 10,
        "code": "from local_text_embedding.similarity import cosine, rank, unit",
        "explanation": "Imports actual mathematical scoring functions."
      }
    ],
    "interview": {
      "question": "Why test the production cosine function rather than a second calculation?",
      "answer": "The tests must verify the same implementation callers will use."
    }
  },
  "step:70": {
    "title": "Build short typed vectors for geometry tests",
    "overview": "Provide a test helper that accepts numerical coordinates and a model name. It constructs the same validated Embedding class as the actual encoders, making failure cases concise.",
    "lines": [
      {
        "line": 13,
        "code": "def vector(*values, model=\"geometry\"):",
        "explanation": "Defines a short vector factory with optional identity."
      },
      {
        "line": 14,
        "code": "return Embedding(model, values)",
        "explanation": "Constructs the typed embedding."
      }
    ],
    "interview": {
      "question": "How does the helper ensure tests use the real vector contract?",
      "answer": "It returns an actual Embedding object rather than a plain list."
    }
  },
  "step:71": {
    "title": "Verify hand-calculated norms and cosine scores",
    "overview": "Check the unit vector of three four zero, then verify parallel, partly aligned and orthogonal vectors. These expected scores are calculated independently using straightforward Euclidean geometry.",
    "lines": [
      {
        "line": 17,
        "code": "def test_unit_and_hand_calculable_cosine():",
        "explanation": "Defines the geometry regression test."
      },
      {
        "line": 18,
        "code": "assert unit((3, 4, 0)) == (0.6, 0.8, 0.0)",
        "explanation": "Checks normalized components."
      },
      {
        "line": 19,
        "code": "assert cosine(vector(3, 4, 0), vector(6, 8, 0)) == pytest.approx(1)",
        "explanation": "Checks a parallel-vector score of one."
      },
      {
        "line": 20,
        "code": "assert cosine(vector(3, 4, 0), vector(0, 5, 0)) == pytest.approx(0.8)",
        "explanation": "Checks the partially aligned score of point eight."
      },
      {
        "line": 21,
        "code": "assert cosine(vector(3, 4, 0), vector(0, 0, 1)) == 0",
        "explanation": "Checks an orthogonal score of zero."
      }
    ],
    "interview": {
      "question": "Why does vector (3,4,0) become (0.6,0.8,0) after normalization?",
      "answer": "Its norm is five, so each component is divided by five."
    }
  },
  "step:72": {
    "title": "Check the negative cosine boundary",
    "overview": "Not every pair of vectors points in a similar direction. Compare vectors along exactly opposite directions to confirm the mathematical score can reach minus one, not just zero.",
    "lines": [
      {
        "line": 24,
        "code": "def test_opposite_direction():",
        "explanation": "Defines the opposite-direction test."
      },
      {
        "line": 25,
        "code": "assert cosine(vector(1, 0), vector(-2, 0)) == -1",
        "explanation": "Checks the expected negative cosine boundary."
      }
    ],
    "interview": {
      "question": "What does a cosine of -1 indicate geometrically?",
      "answer": "Two nonzero vectors point in exactly opposite directions."
    }
  },
  "step:73": {
    "title": "Reject empty and invalid vector values",
    "overview": "A malformed numeric vector should fail before any similarity is calculated. Parameterize empty, nonfinite and boolean examples so the validated record rejects each unsupported input explicitly.",
    "lines": [
      {
        "line": 28,
        "code": "@pytest.mark.parametrize(\"values\", [(), (math.nan,), (math.inf,), (True,)])",
        "explanation": "Parameterizes empty and invalid coordinate examples."
      },
      {
        "line": 29,
        "code": "def test_invalid_vector_values(values):",
        "explanation": "Defines the vector validation test."
      },
      {
        "line": 30,
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires a validation exception."
      },
      {
        "line": 31,
        "code": "Embedding(\"geometry\", values)",
        "explanation": "Attempts to construct the malformed embedding."
      }
    ],
    "interview": {
      "question": "Why reject True as a vector value despite Python treating it numerically?",
      "answer": "A boolean is not a legitimate embedding coordinate in this contract."
    }
  },
  "step:74": {
    "title": "Reject a missing vector-space identity",
    "overview": "Two vectors may have the same size yet belong to unrelated models. Ensure that a record cannot be created with a blank encoding identity, even if its vector is valid.",
    "lines": [
      {
        "line": 34,
        "code": "def test_empty_model_identity():",
        "explanation": "Defines the empty-identity case."
      },
      {
        "line": 35,
        "code": "with pytest.raises(ValueError, match=\"identity\"):",
        "explanation": "Expects the identity validation error."
      },
      {
        "line": 36,
        "code": "Embedding(\" \", (1.0,))",
        "explanation": "Attempts construction using a blank identity."
      }
    ],
    "interview": {
      "question": "What is invalid about a vector with a whitespace-only model identity?",
      "answer": "Its encoding space cannot be identified or compared safely."
    }
  },
  "step:75": {
    "title": "Reject the undefined zero-vector norm",
    "overview": "Cosine divides by the product of both vector lengths. Check that a zero vector is refused because there is no defined unit direction or valid denominator.",
    "lines": [
      {
        "line": 39,
        "code": "def test_zero_norm():",
        "explanation": "Defines the zero-norm regression."
      },
      {
        "line": 40,
        "code": "with pytest.raises(ValueError, match=\"nonzero\"):",
        "explanation": "Expects a nonzero-norm error."
      },
      {
        "line": 41,
        "code": "cosine(vector(0, 0), vector(1, 0))",
        "explanation": "Attempts cosine with a zero vector."
      }
    ],
    "interview": {
      "question": "Why is cosine undefined for a zero vector?",
      "answer": "Its norm is zero, so normalization would require division by zero."
    }
  },
  "step:76": {
    "title": "Reject different embedding dimensions",
    "overview": "Comparing a two-dimensional vector to a three-dimensional one would leave unmatched coordinates. Test the explicit dimension guard rather than silently truncating or padding either vector automatically.",
    "lines": [
      {
        "line": 44,
        "code": "def test_dimension_mismatch():",
        "explanation": "Defines the dimension mismatch test."
      },
      {
        "line": 45,
        "code": "with pytest.raises(ValueError, match=\"dimension\"):",
        "explanation": "Expects the dimension validation error."
      },
      {
        "line": 46,
        "code": "cosine(vector(1, 0), vector(1, 0, 0))",
        "explanation": "Compares incompatible vector lengths."
      }
    ],
    "interview": {
      "question": "Can adding zero padding fix arbitrary model dimension mismatches?",
      "answer": "No. Artificially padding vectors does not establish a shared learned coordinate space."
    }
  },
  "step:77": {
    "title": "Reject different embedding model identities",
    "overview": "Even equally sized vectors can use different learned coordinate systems. Verify that the cosine function rejects embeddings carrying different model IDs before attempting any meaningful numerical comparison.",
    "lines": [
      {
        "line": 49,
        "code": "def test_model_mismatch():",
        "explanation": "Defines the model mismatch case."
      },
      {
        "line": 50,
        "code": "with pytest.raises(ValueError, match=\"identity\"):",
        "explanation": "Expects an identity validation error."
      },
      {
        "line": 51,
        "code": "cosine(vector(1, 0), vector(1, 0, model=\"different\"))",
        "explanation": "Compares vectors with different encoding identities."
      }
    ],
    "interview": {
      "question": "What does the identity mismatch test protect?",
      "answer": "It prevents treating vectors produced by incompatible encoders as comparable."
    }
  },
  "step:78": {
    "title": "Verify the fixture ranking and retained provenance",
    "overview": "Check the complete fixed-vector pipeline with the original chunk records. Assert three-dimensional output, expected order and scores, exact source-chunk preservation and consistent model identity for every result.",
    "lines": [
      {
        "line": 54,
        "code": "def test_fixture_end_to_end():",
        "explanation": "Defines the end-to-end fixture test."
      },
      {
        "line": 55,
        "code": "chunks = sample_chunks()",
        "explanation": "Generates sample chunks through the upstream library."
      },
      {
        "line": 56,
        "code": "query, hits = search(QUERY, chunks, FixtureEncoder())",
        "explanation": "Runs the complete fixture search."
      },
      {
        "line": 57,
        "code": "assert query.dimensions == 3",
        "explanation": "Checks the query dimension."
      },
      {
        "line": 58,
        "code": "assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]",
        "explanation": "Checks the expected physical-page order."
      },
      {
        "line": 59,
        "code": "assert [hit.score for hit in hits] == pytest.approx([1, 0.8, 0])",
        "explanation": "Checks the independently calculated scores."
      },
      {
        "line": 60,
        "code": "assert all(hit.item.chunk == chunks[i] for i, hit in enumerate(hits))",
        "explanation": "Checks original chunk equality."
      },
      {
        "line": 61,
        "code": "assert all(hit.item.embedding.model_id == query.model_id for hit in hits)",
        "explanation": "Checks consistent encoder identities."
      }
    ],
    "interview": {
      "question": "How does the test establish that provenance was preserved?",
      "answer": "Each hit contains the exact original Chunk object, including page and stable ID."
    }
  },
  "step:79": {
    "title": "Reject unknown geometry fixture text",
    "overview": "The fixture is intentionally a limited lookup rather than a trained network. Test an unsupported input to guarantee that it refuses unknown text instead of manufacturing vectors.",
    "lines": [
      {
        "line": 64,
        "code": "def test_unknown_fixture_text():",
        "explanation": "Defines the unknown-text case."
      },
      {
        "line": 65,
        "code": "with pytest.raises(ValueError, match=\"known sample\"):",
        "explanation": "Expects the fixture’s explicit error."
      },
      {
        "line": 66,
        "code": "FixtureEncoder().encode(\"unknown\")",
        "explanation": "Attempts to encode unsupported text."
      }
    ],
    "interview": {
      "question": "Why should the fixture never silently return a default embedding?",
      "answer": "A default vector would conceal unsupported input and produce fabricated similarity results."
    }
  },
  "step:80": {
    "title": "Reject a blank query",
    "overview": "The real search interface should never encode meaningless empty input. Test the common pipeline with whitespace only and confirm validation fails before the encoder produces any vector.",
    "lines": [
      {
        "line": 69,
        "code": "def test_blank_query():",
        "explanation": "Defines the blank-query test."
      },
      {
        "line": 70,
        "code": "with pytest.raises(ValueError, match=\"empty\"):",
        "explanation": "Expects a clear empty-query error."
      },
      {
        "line": 71,
        "code": "search(\" \", sample_chunks(), FixtureEncoder())",
        "explanation": "Calls search with whitespace."
      }
    ],
    "interview": {
      "question": "Where is an empty query rejected?",
      "answer": "In the shared search function before encoding."
    }
  },
  "step:81": {
    "title": "Reject an empty candidate collection",
    "overview": "There is no meaningful ranking when no document chunks are available. Verify that requesting ranks against an empty list raises a clear error rather than reporting misleading success.",
    "lines": [
      {
        "line": 74,
        "code": "def test_empty_passages():",
        "explanation": "Defines the empty-passage test."
      },
      {
        "line": 75,
        "code": "with pytest.raises(ValueError, match=\"passage\"):",
        "explanation": "Expects a passage validation error."
      },
      {
        "line": 76,
        "code": "rank(vector(1, 0), [])",
        "explanation": "Attempts ranking without candidates."
      }
    ],
    "interview": {
      "question": "What is required before ranking a query?",
      "answer": "At least one embedded passage."
    }
  },
  "step:82": {
    "title": "Reject duplicate source node identities",
    "overview": "A duplicate chunk could repeat evidence and distort ranked results. Construct one actual embedded chunk, insert it twice and check that the ranking stage rejects duplicate identities.",
    "lines": [
      {
        "line": 79,
        "code": "def test_duplicate_chunk():",
        "explanation": "Defines the duplicate-node test."
      },
      {
        "line": 80,
        "code": "item = embed_chunks(sample_chunks(), FixtureEncoder())[0]",
        "explanation": "Embeds one of the actual sample chunks."
      },
      {
        "line": 81,
        "code": "with pytest.raises(ValueError, match=\"Duplicate\"):",
        "explanation": "Expects an explicit duplicate error."
      },
      {
        "line": 82,
        "code": "rank(FixtureEncoder().encode(QUERY, query=True), [item, item])",
        "explanation": "Ranks with the same item repeated."
      }
    ],
    "interview": {
      "question": "Why reject the same embedded chunk twice?",
      "answer": "The same node must not be counted as two separate retrieval candidates."
    }
  },
  "step:83": {
    "title": "Prove tied scores use stable node ordering",
    "overview": "Generate sample chunks with intentionally identical vectors and reverse their input order. The result should still sort by stable IDs once every cosine score is tied.",
    "lines": [
      {
        "line": 85,
        "code": "def test_tie_breaks_by_node_id():",
        "explanation": "Defines the tie-breaking test."
      },
      {
        "line": 86,
        "code": "chunks = sample_chunks()",
        "explanation": "Obtains real source chunks."
      },
      {
        "line": 87,
        "code": "items = [EmbeddedChunk(chunk, vector(1, 0)) for chunk in chunks]",
        "explanation": "Assigns equal mock vectors to every item."
      },
      {
        "line": 88,
        "code": "hits = rank(vector(1, 0), list(reversed(items)))",
        "explanation": "Ranks the reversed collection."
      },
      {
        "line": 89,
        "code": "assert [hit.item.chunk.node_id for hit in hits] == sorted(c.node_id for c in chunks)",
        "explanation": "Checks sorted stable node identities."
      }
    ],
    "interview": {
      "question": "Why test ranking with reversed input order?",
      "answer": "It proves tie ordering depends on stable node IDs, not the original list position."
    }
  },
  "step:84": {
    "title": "Create a deliberately inconsistent encoder for testing",
    "overview": "The pipeline also checks the model identity returned by adapters. Build a controlled broken fixture encoder that advertises one identity but returns a different vector identity.",
    "lines": [
      {
        "line": 92,
        "code": "def test_encoder_identity_guard():",
        "explanation": "Defines the encoder consistency test."
      },
      {
        "line": 93,
        "code": "class WrongEncoder(FixtureEncoder):",
        "explanation": "Declares a controlled incorrect fixture subclass."
      },
      {
        "line": 94,
        "code": "def encode(self, text, *, query=False):",
        "explanation": "Overrides the encode method."
      },
      {
        "line": 95,
        "code": "return replace(super().encode(text, query=query), model_id=\"wrong\")",
        "explanation": "Returns a valid vector with an intentionally wrong identity."
      }
    ],
    "interview": {
      "question": "What does the deliberately broken test adapter simulate?",
      "answer": "An encoder whose returned vector metadata disagrees with its declared model identity."
    }
  },
  "step:85": {
    "title": "Assert query and passage identity guards independently",
    "overview": "Run the broken adapter through both query search and passage encoding paths. Confirm that each path rejects inconsistent model identity even before the cosine function is called.",
    "lines": [
      {
        "line": 97,
        "code": "with pytest.raises(ValueError, match=\"Query encoder\"):",
        "explanation": "Expects the query identity error."
      },
      {
        "line": 98,
        "code": "search(QUERY, sample_chunks(), WrongEncoder())",
        "explanation": "Runs search with the broken encoder."
      },
      {
        "line": 99,
        "code": "with pytest.raises(ValueError, match=\"Passage encoder\"):",
        "explanation": "Expects the passage identity error."
      },
      {
        "line": 100,
        "code": "embed_chunks(sample_chunks(), WrongEncoder())",
        "explanation": "Runs passage embedding with the broken encoder."
      }
    ],
    "interview": {
      "question": "Why check both the passage and query pathways?",
      "answer": "A bug in either pathway can introduce incompatible model vectors into retrieval."
    }
  },
  "step:86": {
    "title": "Verify that tampered model artifacts fail before inference",
    "overview": "Create a tiny deliberately incorrect tokenizer file in a temporary folder. Test the pinned SHA-256 verification function without requiring the full model or actually loading unsafe bytes.",
    "lines": [
      {
        "line": 103,
        "code": "def test_model_artifact_hash_guard(tmp_path):",
        "explanation": "Defines the artifact integrity test."
      },
      {
        "line": 104,
        "code": "(tmp_path / \"tokenizer.json\").write_text(\"tampered\")",
        "explanation": "Writes deliberately incorrect tokenizer bytes."
      },
      {
        "line": 105,
        "code": "with pytest.raises(ValueError, match=\"checksum\"):",
        "explanation": "Expects a checksum validation error."
      },
      {
        "line": 106,
        "code": "verify_model(tmp_path)",
        "explanation": "Invokes the real artifact verifier."
      }
    ],
    "interview": {
      "question": "What is the expected outcome of a tampered tokenizer file?",
      "answer": "The checksum guard raises a validation error before the tokenizer is loaded."
    }
  },
  "step:87": {
    "title": "Run the eighteen deterministic regression cases",
    "overview": "Run tests for vector geometry, validation, fixture ranking, provenance and artifact integrity. These deterministic checks require the package and cached tokenizer resources but not downloaded BGE model weights.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the model-independent pytest suite."
      }
    ],
    "interview": {
      "question": "Do these tests prove the actual neural model runs?",
      "answer": "No. The separate actual-model suite exercises that local inference path."
    }
  },
  "file:tests/live_model.py": {
    "title": "Create tests/live_model.py",
    "overview": "Create the empty tests/live_model.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/live_model.py",
        "explanation": "Creates an empty live_model.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/live_model.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:89": {
    "title": "Import the actual model and verification utilities",
    "overview": "The deterministic suite passed. Add a separate model-dependent suite using the installed BGE adapter, expected model identity and actual chunking pipeline, so real inference is tested independently.",
    "lines": [
      {
        "line": 1,
        "code": "import math",
        "explanation": "Imports mathematical norm operations."
      },
      {
        "line": 2,
        "code": "import os",
        "explanation": "Imports the environment-variable interface."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 5,
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "line": 7,
        "code": "from local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID",
        "explanation": "Imports the actual BGE runtime and identity constants."
      },
      {
        "line": 8,
        "code": "from local_text_embedding.fixture import QUERY, sample_chunks",
        "explanation": "Imports the sample query and real chunk generator."
      },
      {
        "line": 9,
        "code": "from local_text_embedding.pipeline import search",
        "explanation": "Imports the production search pipeline."
      }
    ],
    "interview": {
      "question": "Why separate real-model tests from fixture tests?",
      "answer": "The fixture suite can run without model weights, while the real suite requires downloaded artifacts."
    }
  },
  "step:90": {
    "title": "Load one verified model session for the suite",
    "overview": "A pytest fixture prepares a reusable model instance once per module. Read its model folder from an environment variable, then use the same verified runtime for every test.",
    "lines": [
      {
        "line": 12,
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Declares a module-scoped pytest fixture."
      },
      {
        "line": 13,
        "code": "def encoder():",
        "explanation": "Defines the model fixture accessor."
      },
      {
        "line": 14,
        "code": "return BgeEncoder(Path(os.environ[\"BGE_MODEL_DIR\"]))",
        "explanation": "Loads the verified model from the supplied local path."
      }
    ],
    "interview": {
      "question": "Why use module scope for the real model fixture?",
      "answer": "The costly local model session can be initialized once and reused by all model tests."
    }
  },
  "step:91": {
    "title": "Assert real vector dimensions, normalization and ranking",
    "overview": "Verify actual output from the real neural encoder rather than fixed values. Check its pinned identity, 384 dimensions, unit norm, the expected semantic order and score ordering.",
    "lines": [
      {
        "line": 17,
        "code": "def test_real_vectors_and_semantic_ranking(encoder):",
        "explanation": "Defines the real inference regression."
      },
      {
        "line": 18,
        "code": "query, hits = search(QUERY, sample_chunks(), encoder)",
        "explanation": "Runs actual BGE search on all sample chunks."
      },
      {
        "line": 19,
        "code": "assert query.model_id == MODEL_ID",
        "explanation": "Checks the exact pinned model identity."
      },
      {
        "line": 20,
        "code": "assert query.dimensions == DIMENSIONS == 384",
        "explanation": "Checks the real dimensions."
      },
      {
        "line": 21,
        "code": "assert math.hypot(*query.values) == pytest.approx(1)",
        "explanation": "Checks that the query is unit-normalized."
      },
      {
        "line": 22,
        "code": "assert [hit.item.chunk.page for hit in hits] == [1, 2, 3]",
        "explanation": "Checks the expected source-page ordering."
      },
      {
        "line": 23,
        "code": "assert hits[0].score > hits[1].score > hits[2].score",
        "explanation": "Checks descending semantic scores."
      },
      {
        "line": 24,
        "code": "assert all(hit.item.embedding.dimensions == 384 for hit in hits)",
        "explanation": "Checks every passage vector dimension."
      }
    ],
    "interview": {
      "question": "Why check score ordering instead of requiring exact cross-device floating-point values?",
      "answer": "Small numerical differences can occur across CPU implementations while the expected ranking remains the same."
    }
  },
  "step:92": {
    "title": "Check repeatability within one local model session",
    "overview": "With the model fixed, encode the exact same query twice using the same session. Confirm that this test environment returns identical typed vectors for those repeated inference operations.",
    "lines": [
      {
        "line": 27,
        "code": "def test_repeatability(encoder):",
        "explanation": "Defines the repeatability regression."
      },
      {
        "line": 28,
        "code": "assert encoder.encode(QUERY, query=True) == encoder.encode(QUERY, query=True)",
        "explanation": "Compares two real query embeddings."
      }
    ],
    "interview": {
      "question": "Does repeatability in one session guarantee bitwise identity on all hardware?",
      "answer": "No. Different runtime and hardware implementations can vary slightly."
    }
  },
  "step:93": {
    "title": "Prove the real model rejects oversized text",
    "overview": "The earlier chunker and this neural model count tokens differently. Supply a long input that exceeds the model’s own tokenizer limit and confirm that it refuses silent truncation.",
    "lines": [
      {
        "line": 31,
        "code": "def test_no_silent_truncation(encoder):",
        "explanation": "Defines the length-limit regression."
      },
      {
        "line": 32,
        "code": "with pytest.raises(ValueError, match=\"512-token limit\"):",
        "explanation": "Expects the explicit model-limit error."
      },
      {
        "line": 33,
        "code": "encoder.encode(\"database \" * 600)",
        "explanation": "Attempts to encode an oversized passage."
      }
    ],
    "interview": {
      "question": "What should the caller do if BGE rejects a long passage?",
      "answer": "Re-chunk it using a size compatible with BGE’s actual tokenizer budget."
    }
  },
  "step:94": {
    "title": "Check real model blank-text validation",
    "overview": "Finally confirm that the actual encoder itself rejects empty text, rather than relying only on the query pipeline. This protects future callers using the reusable encode method directly.",
    "lines": [
      {
        "line": 36,
        "code": "def test_blank_text(encoder):",
        "explanation": "Defines the blank-text model test."
      },
      {
        "line": 37,
        "code": "with pytest.raises(ValueError, match=\"empty\"):",
        "explanation": "Expects an empty-text error."
      },
      {
        "line": 38,
        "code": "encoder.encode(\" \")",
        "explanation": "Calls the real encoder with whitespace."
      }
    ],
    "interview": {
      "question": "Why validate at the encoder boundary too?",
      "answer": "Other callers can invoke encode without passing through the search function."
    }
  },
  "step:95": {
    "title": "Run the combined twenty-two case regression gate",
    "overview": "Run the complete regression gate with downloaded model artifacts. This repeats deterministic contract checks and exercises four real inference cases for ranking, dimension, repeatability and input limits.",
    "lines": [
      {
        "code": "BGE_MODEL_DIR=\"$PWD/model\" uv run --locked pytest -q tests/test_embedding.py tests/live_model.py",
        "explanation": "Runs all eighteen deterministic and four actual-model tests."
      }
    ],
    "interview": {
      "question": "What makes this real-model verification rather than a mock test?",
      "answer": "It executes the pinned ONNX network and tokenizer on the CPU and asserts their outputs."
    }
  },
  "step:96": {
    "title": "Inspect the finished semantic similarity comparison",
    "overview": "The complete component pairs genuine source chunks with vectors and ranks them using validated cosine similarity. Compare controlled hand-computable scores against real BGE-small results from the same passages.",
    "lines": [],
    "interview": {
      "question": "What is the difference between a fixture score of 1 and a real BGE score of 0.7857?",
      "answer": "The first is deliberate geometry; the second is measured neural embedding similarity, not a probability."
    }
  },
  "step:97": {
    "title": "Review your embedding and similarity skills",
    "overview": "Use the confidence checklist to revisit vector math, compatibility checks, model verification and source provenance. Continue only when you can explain the concepts and reproduce the relevant commands.",
    "lines": [],
    "interview": {
      "question": "What does completing the learning checklist measure?",
      "answer": "Your self-assessed confidence, not formal mastery or retrieval accuracy."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — from source text to semantic vectors",
    "intro": "Keyword matching misses paraphrases such as fast database lookups and efficient index-based retrieval. Build a reusable local embedding component: first compare hand-computable three-dimensional vectors, then execute the pinned BGE-small model on the CPU to rank original D02-M03 chunks with 384-dimensional embeddings and cosine similarity.",
    "sections": [
      {
        "title": "Geometry first",
        "text": "For query (3,4,0), norm=5. For the aligned passage (6,8,0), norm=10 and dot=50, cosine=1. For (0,5,0), dot=20 and norms multiply to 25, cosine=0.8. For (0,0,1), dot=0. These are fixed geometry vectors, not model predictions."
      },
      {
        "title": "Prerequisites and limits",
        "text": "Complete D02-M03 and understand D01-M22 typed immutable records. Keep Day 02 projects together, use Python 3.12, uv, Bash/Git Bash and curl/sha256sum. Install dependencies and cache upstream tokenizer resources; fixture mode needs no model weights. The model download is approximately 128 MiB. No GPU, API key or vector database. Browser terminal output is a static replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the actual D02-M03 chunk interface and earlier typed-record approach. → Define vector dimensions, norm and normalized dot product with compatibility and zero-vector guards. → Run fixed three-dimensional geometry against three passages. → Implement a shared encoder contract and preserve original chunk records. → Download and verify the pinned ONNX BGE-small model; execute actual local CPU inference. → Compare rankings, consume real prior JSONL output and run 18 deterministic plus four real-model tests."
      }
    ],
    "interview": {
      "question": "Why use embeddings for semantic similarity rather than only exact keyword matching?",
      "answer": "Embeddings represent text in a learned vector space, allowing related meanings and paraphrases to be compared numerically."
    }
  }
};
