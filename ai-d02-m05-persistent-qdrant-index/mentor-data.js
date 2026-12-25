window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start beside the existing chunker, local embedding and Docker lifecycle projects. We will import their actual reusable interfaces and use Qdrant to persist the resulting source vectors.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the shell working directory."
      }
    ],
    "interview": {
      "question": "Why keep earlier projects in one checkout?",
      "answer": "The new package has editable dependencies on the existing sibling projects."
    }
  },
  "step:2": {
    "title": "Create a new index project",
    "overview": "Create an independent package directory for the vector index. The previous embeddings project remains reusable without any storage dependencies, and the new index can be tested separately.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m05-persistent-qdrant-index/project",
        "explanation": "Creates the new directory and missing parents."
      }
    ],
    "interview": {
      "question": "What is the separation between embedding and indexing?",
      "answer": "Embedding produces vectors; indexing persists vectors and source metadata for later lookup."
    }
  },
  "step:3": {
    "title": "Enter the index directory",
    "overview": "Enter the new project before creating files or installing dependencies. Keeping commands relative to this location ensures local data and dependencies belong to the intended exercise.",
    "lines": [
      {
        "code": "cd ai-d02-m05-persistent-qdrant-index/project",
        "explanation": "Changes the current working directory."
      }
    ],
    "interview": {
      "question": "Where do subsequent relative paths resolve?",
      "answer": "From the directory selected by cd."
    }
  },
  "step:4": {
    "title": "Verify the Python version",
    "overview": "The previous chunker and encoder require Python 3.12. Confirm the interpreter before installing the shared packages, client library and the LlamaIndex adapter into one compatible environment.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the active Python interpreter version."
      }
    ],
    "interview": {
      "question": "Which Python minor version is supported?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Verify uv",
    "overview": "Use the same dependency manager as the prior lessons. Its lockfile records the exact dependency resolution, including the existing local projects and the new Qdrant client.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Reports the installed uv version."
      }
    ],
    "interview": {
      "question": "What is the purpose of uv.lock?",
      "answer": "It records a reproducible dependency resolution and artifact information."
    }
  },
  "step:6": {
    "title": "Create src/qdrant_document_index",
    "overview": "Create src/qdrant_document_index for the stable collection and CLI interfaces. The replay makes each folder and empty file appear as it is introduced, keeping the project tree synchronized with the source.",
    "lines": [
      {
        "code": "mkdir -p src/qdrant_document_index",
        "explanation": "Creates src/qdrant_document_index and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in src/qdrant_document_index?",
      "answer": "The stable collection and cli interfaces."
    }
  },
  "step:7": {
    "title": "Create tests",
    "overview": "Create tests for the persistence and compatibility regression tests. The replay makes each folder and empty file appear as it is introduced, keeping the project tree synchronized with the source.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates tests and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in tests?",
      "answer": "The persistence and compatibility regression tests."
    }
  },
  "step:8": {
    "title": "Create scripts",
    "overview": "Create scripts for the actual local Qdrant service lifecycle. The replay makes each folder and empty file appear as it is introduced, keeping the project tree synchronized with the source.",
    "lines": [
      {
        "code": "mkdir -p scripts",
        "explanation": "Creates scripts and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in scripts?",
      "answer": "The actual local qdrant service lifecycle."
    }
  },
  "file:.gitignore": {
    "title": "Create .gitignore",
    "overview": "Create the empty .gitignore file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch .gitignore",
        "explanation": "Creates an empty .gitignore file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create .gitignore before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:10": {
    "title": "Exclude generated data and environments",
    "overview": "The index stores persistent files on disk, but those files are not authored application source. Exclude local databases, Python caches and the dependency environment from version control.",
    "lines": [
      {
        "line": 1,
        "code": "__pycache__/",
        "explanation": "Excludes Python bytecode caches."
      },
      {
        "line": 2,
        "code": ".venv/",
        "explanation": "Excludes the isolated uv environment."
      },
      {
        "line": 3,
        "code": ".qdrant-index/",
        "explanation": "Excludes the local Qdrant data directory."
      },
      {
        "line": 4,
        "code": ".pytest_cache/",
        "explanation": "Excludes pytest execution cache."
      }
    ],
    "interview": {
      "question": "Why exclude .qdrant-index from Git?",
      "answer": "It contains generated local data and should be managed separately from source code."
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
  "step:12": {
    "title": "Define the new Python distribution",
    "overview": "Declare a distinct installable Python package for the indexing layer. The same build backend and compatible interpreter as the previous projects keep sibling dependency resolution straightforward.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Begins build configuration."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the setuptools build backend."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects setuptools for building."
      },
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Begins package metadata."
      },
      {
        "line": 6,
        "code": "name = \"qdrant-document-index\"",
        "explanation": "Names the new distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Sets the first interface version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts Python to the supported minor release."
      }
    ],
    "interview": {
      "question": "What is the index distribution name?",
      "answer": "qdrant-document-index."
    }
  },
  "step:13": {
    "title": "Pin the real embedding, LlamaIndex adapter and Qdrant client",
    "overview": "The package needs the actual previous embeddings and the database adapter. Pin the Qdrant client compatible with collection metadata and the LlamaIndex vector store that writes TextNodes.",
    "lines": [
      {
        "line": 9,
        "code": "dependencies = [",
        "explanation": "Begins runtime dependencies."
      },
      {
        "line": 10,
        "code": "\"local-text-embedding==0.1.0\",",
        "explanation": "Reuses the actual previous embedding package."
      },
      {
        "line": 11,
        "code": "\"llama-index-vector-stores-qdrant==0.11.0\",",
        "explanation": "Pins the LlamaIndex Qdrant adapter."
      },
      {
        "line": 12,
        "code": "\"qdrant-client==1.16.2\",",
        "explanation": "Pins the real Qdrant Python client."
      },
      {
        "line": 13,
        "code": "]",
        "explanation": "Ends runtime dependencies."
      }
    ],
    "interview": {
      "question": "Which library writes LlamaIndex TextNodes to Qdrant?",
      "answer": "llama-index-vector-stores-qdrant."
    }
  },
  "step:14": {
    "title": "Expose a command and discover source modules",
    "overview": "Declaring dependencies is not enough to make a learner-facing command. Add an installed console script and tell setuptools where the new Python modules will be authored.",
    "lines": [
      {
        "line": 15,
        "code": "[project.scripts]",
        "explanation": "Begins installed commands."
      },
      {
        "line": 16,
        "code": "qdrant-index = \"qdrant_document_index.cli:main\"",
        "explanation": "Maps the command to its main entry point."
      },
      {
        "line": 18,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Begins package discovery."
      },
      {
        "line": 19,
        "code": "where = [\"src\"]",
        "explanation": "Searches under src for importable modules."
      }
    ],
    "interview": {
      "question": "Which function does qdrant-index call?",
      "answer": "qdrant_document_index.cli.main."
    }
  },
  "step:15": {
    "title": "Link all original sibling dependencies and pytest",
    "overview": "The actual embedding package depends on chunking, ingestion and corpus records. Resolve those exact local sibling paths and add pytest, avoiding disconnected copies of the earlier code.",
    "lines": [
      {
        "line": 21,
        "code": "[tool.uv.sources]",
        "explanation": "Begins local uv source mappings."
      },
      {
        "line": 22,
        "code": "local-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }",
        "explanation": "Uses the actual embedding package path."
      },
      {
        "line": 23,
        "code": "document-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }",
        "explanation": "Uses the actual chunker path."
      },
      {
        "line": 24,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Uses the actual ingestion package path."
      },
      {
        "line": 25,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Uses the original corpus benchmark path."
      },
      {
        "line": 27,
        "code": "[dependency-groups]",
        "explanation": "Begins development dependencies."
      },
      {
        "line": 28,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for tests."
      }
    ],
    "interview": {
      "question": "Why include the transitive sibling source mappings?",
      "answer": "They let uv resolve the original editable packages rather than unrelated packages with similar names."
    }
  },
  "file:src/qdrant_document_index/__init__.py": {
    "title": "Create src/qdrant_document_index/__init__.py",
    "overview": "Create the empty src/qdrant_document_index/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/qdrant_document_index/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/qdrant_document_index/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:17": {
    "title": "Publish the index interface version",
    "overview": "The package definition is ready. Introduce its importable version so later retrieval lessons can identify the index implementation while keeping model and collection schema identities separate from package version.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Defines the package version."
      }
    ],
    "interview": {
      "question": "Is the package version the same as the model identity?",
      "answer": "No. Package version describes application code, while model identity identifies the encoding space."
    }
  },
  "step:18": {
    "title": "Install the locked environment",
    "overview": "Install the provided lockfile using copy mode so shared tokenizer resources are independent files. We can now use LlamaIndex and Qdrant with the exact earlier embedding contracts.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12 --link-mode copy",
        "explanation": "Installs the locked dependency environment using independent file copies."
      }
    ],
    "interview": {
      "question": "Why use copy mode?",
      "answer": "It avoids hard-linked tokenizer resources that can trigger resource security checks."
    }
  },
  "file:src/qdrant_document_index/index.py": {
    "title": "Create src/qdrant_document_index/index.py",
    "overview": "Create the empty src/qdrant_document_index/index.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/qdrant_document_index/index.py",
        "explanation": "Creates an empty index.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/qdrant_document_index/index.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:20": {
    "title": "Import the actual vector database interfaces",
    "overview": "Begin the indexing module with the real LlamaIndex node and query contracts, Qdrant client, and UUID tools. These imports will connect our existing chunk vectors to persistent points.",
    "lines": [
      {
        "line": 1,
        "code": "from dataclasses import asdict, dataclass",
        "explanation": "Imports dataclass utilities."
      },
      {
        "line": 2,
        "code": "from uuid import NAMESPACE_URL, uuid5",
        "explanation": "Imports deterministic UUID generation."
      },
      {
        "line": 4,
        "code": "from llama_index.core.schema import TextNode",
        "explanation": "Imports the LlamaIndex text-and-embedding record."
      },
      {
        "line": 5,
        "code": "from llama_index.core.vector_stores.types import VectorStoreQuery",
        "explanation": "Imports the LlamaIndex vector query contract."
      },
      {
        "line": 6,
        "code": "from llama_index.vector_stores.qdrant import QdrantVectorStore",
        "explanation": "Imports the real Qdrant vector store adapter."
      },
      {
        "line": 7,
        "code": "from qdrant_client import QdrantClient, models",
        "explanation": "Imports the database client and typed configuration models."
      }
    ],
    "interview": {
      "question": "What is a Qdrant point?",
      "answer": "A record consisting of an ID, one or more vectors and optional metadata payload."
    }
  },
  "step:21": {
    "title": "Reuse the previous typed embeddings and name the storage schema",
    "overview": "The database must store embeddings from the actual prior package, not a new vector definition. Name one dense vector and a collection schema version for compatibility checks.",
    "lines": [
      {
        "line": 9,
        "code": "from local_text_embedding.records import EmbeddedChunk, Embedding",
        "explanation": "Imports the existing typed chunk and embedding records."
      },
      {
        "line": 10,
        "code": "from local_text_embedding.similarity import unit",
        "explanation": "Imports the prior nonzero vector normalization helper."
      },
      {
        "line": 12,
        "code": "DENSE = \"text-dense\"",
        "explanation": "Defines the named dense vector key."
      },
      {
        "line": 13,
        "code": "SCHEMA = \"d02-m05-v1\"",
        "explanation": "Defines the explicit collection contract schema."
      }
    ],
    "interview": {
      "question": "What is a named dense vector?",
      "answer": "A numerical vector stored under a chosen name within each point."
    }
  },
  "step:22": {
    "title": "Validate a collection model contract",
    "overview": "The encoding space must be explicit before any collection exists. Define an immutable contract that rejects missing model identities and requires a positive integer number of vector dimensions.",
    "lines": [
      {
        "line": 16,
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the record immutable."
      },
      {
        "line": 17,
        "code": "class Contract:",
        "explanation": "Defines the collection contract."
      },
      {
        "line": 18,
        "code": "model_id: str",
        "explanation": "Stores the full embedding identity."
      },
      {
        "line": 19,
        "code": "dimensions: int",
        "explanation": "Stores the expected vector dimension count."
      },
      {
        "line": 21,
        "code": "def __post_init__(self):",
        "explanation": "Runs construction validation automatically."
      },
      {
        "line": 22,
        "code": "if not isinstance(self.model_id, str) or not self.model_id.strip():",
        "explanation": "Rejects missing or whitespace-only model identity."
      },
      {
        "line": 23,
        "code": "raise ValueError(\"Model identity must not be empty.\")",
        "explanation": "Raises a clear identity error."
      },
      {
        "line": 24,
        "code": "if type(self.dimensions) is not int or self.dimensions < 1:",
        "explanation": "Rejects invalid or nonpositive dimension values."
      }
    ],
    "interview": {
      "question": "Why is model identity needed even for equal dimensions?",
      "answer": "Different encoders can produce unrelated vector spaces with identical lengths."
    }
  },
  "step:23": {
    "title": "Expose persisted collection identity metadata",
    "overview": "The contract fields now have validation rules. Complete the dimension failure and return a metadata dictionary containing the schema, full embedding model identity and expected vector length.",
    "lines": [
      {
        "line": 25,
        "code": "raise ValueError(\"Dimensions must be a positive integer.\")",
        "explanation": "Raises a clear dimension validation error."
      },
      {
        "line": 27,
        "code": "def metadata(self) -> dict:",
        "explanation": "Defines the metadata serialization method."
      },
      {
        "line": 28,
        "code": "return {\"schema\": SCHEMA, \"model_id\": self.model_id, \"dimensions\": self.dimensions}",
        "explanation": "Returns the three compatibility fields."
      }
    ],
    "interview": {
      "question": "Where is this contract saved when creating a collection?",
      "answer": "In Qdrant collection metadata, separate from individual point payloads."
    }
  },
  "step:24": {
    "title": "Reject incompatible vectors before normalization",
    "overview": "The metadata describes an allowed vector space. Check each actual embedding against its full model identity and vector length, then normalize through the verified previous lesson helper.",
    "lines": [
      {
        "line": 30,
        "code": "def vector(self, embedding: Embedding) -> list[float]:",
        "explanation": "Defines the embedding conversion method."
      },
      {
        "line": 31,
        "code": "if embedding.model_id != self.model_id:",
        "explanation": "Checks the actual encoder identity."
      },
      {
        "line": 32,
        "code": "raise ValueError(\"Embedding model identity mismatch.\")",
        "explanation": "Rejects a different encoder."
      },
      {
        "line": 33,
        "code": "if embedding.dimensions != self.dimensions:",
        "explanation": "Compares the actual vector length."
      },
      {
        "line": 34,
        "code": "raise ValueError(\"Embedding dimension mismatch.\")",
        "explanation": "Rejects incompatible dimensions."
      },
      {
        "line": 35,
        "code": "return list(unit(embedding.values))",
        "explanation": "Normalizes the vector and converts it to a list."
      }
    ],
    "interview": {
      "question": "Why call the previous unit function?",
      "answer": "It rejects zero norms and converts a valid nonzero vector to unit length for cosine comparison."
    }
  },
  "step:25": {
    "title": "Derive deterministic Qdrant point UUIDs",
    "overview": "The existing chunk IDs are stable SHA-256 text hashes, but Qdrant expects UUIDs or unsigned integers. Validate the hash and derive a deterministic UUID from the full source ID.",
    "lines": [
      {
        "line": 38,
        "code": "def point_id(node_id: str) -> str:",
        "explanation": "Defines the point identifier conversion."
      },
      {
        "line": 39,
        "code": "if len(node_id) != 64 or any(c not in \"0123456789abcdef\" for c in node_id):",
        "explanation": "Requires exactly 64 lowercase hexadecimal digits."
      },
      {
        "line": 40,
        "code": "raise ValueError(\"Expected a stable SHA-256 chunk ID.\")",
        "explanation": "Rejects malformed source identifiers."
      },
      {
        "line": 41,
        "code": "return str(uuid5(NAMESPACE_URL, \"gradstudio:d02-m05:\" + node_id))",
        "explanation": "Derives the same namespaced UUID for the same hash."
      }
    ],
    "interview": {
      "question": "Why not generate random UUIDs for ingestion?",
      "answer": "Random IDs would create duplicate points when the same chunk is seeded again."
    }
  },
  "step:26": {
    "title": "Validate the original chunk location and span",
    "overview": "A vector without its source location is insufficient for cited RAG. Require a valid physical page, nonempty text and consistent character offsets before converting the embedded chunk.",
    "lines": [
      {
        "line": 44,
        "code": "def to_node(item: EmbeddedChunk, contract: Contract) -> TextNode:",
        "explanation": "Defines the adapter from EmbeddedChunk to TextNode."
      },
      {
        "line": 45,
        "code": "chunk = item.chunk",
        "explanation": "Accesses the original chunk object."
      },
      {
        "line": 46,
        "code": "if not chunk.file or chunk.page < 1 or not chunk.text.strip():",
        "explanation": "Rejects missing file, invalid physical page or empty text."
      },
      {
        "line": 47,
        "code": "raise ValueError(\"Invalid source chunk provenance.\")",
        "explanation": "Raises a clear provenance error."
      },
      {
        "line": 48,
        "code": "if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):",
        "explanation": "Verifies the character span matches the exact text length."
      },
      {
        "line": 49,
        "code": "raise ValueError(\"Invalid source chunk offsets.\")",
        "explanation": "Rejects invalid offsets."
      }
    ],
    "interview": {
      "question": "What does the page field represent?",
      "answer": "The physical page number from the original verified chunker."
    }
  },
  "step:27": {
    "title": "Preserve source metadata in a real TextNode",
    "overview": "The chunk has passed provenance validation. Keep all existing scalar fields as payload metadata, preserve the original text separately, and give LlamaIndex a validated vector and stable UUID.",
    "lines": [
      {
        "line": 50,
        "code": "metadata = asdict(chunk)",
        "explanation": "Converts the complete immutable chunk to a dictionary."
      },
      {
        "line": 51,
        "code": "text = metadata.pop(\"text\")",
        "explanation": "Separates text from scalar metadata."
      },
      {
        "line": 52,
        "code": "metadata[\"model_id\"] = contract.model_id",
        "explanation": "Adds the full embedding identity to the payload."
      },
      {
        "line": 53,
        "code": "return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,",
        "explanation": "Creates the actual LlamaIndex TextNode with stable ID and text."
      },
      {
        "line": 54,
        "code": "embedding=contract.vector(item.embedding))",
        "explanation": "Attaches a checked normalized embedding."
      }
    ],
    "interview": {
      "question": "Which two IDs are preserved?",
      "answer": "The original SHA-256 chunk ID in metadata and the deterministic UUID as the Qdrant point ID."
    }
  },
  "step:28": {
    "title": "Define an immutable source-aware lookup result",
    "overview": "The stored point will later be queried by the encoder. Define a typed result that retains its two identities, source file, physical page label and character start offset.",
    "lines": [
      {
        "line": 57,
        "code": "@dataclass(frozen=True)",
        "explanation": "Freezes the lookup result."
      },
      {
        "line": 58,
        "code": "class Hit:",
        "explanation": "Defines the Hit type."
      },
      {
        "line": 59,
        "code": "point_id: str",
        "explanation": "Stores the Qdrant UUID."
      },
      {
        "line": 60,
        "code": "node_id: str",
        "explanation": "Stores the original chunk hash."
      },
      {
        "line": 61,
        "code": "file: str",
        "explanation": "Stores the source file."
      },
      {
        "line": 62,
        "code": "page: int",
        "explanation": "Stores the physical page."
      },
      {
        "line": 63,
        "code": "page_label: str",
        "explanation": "Stores the printed page label."
      },
      {
        "line": 64,
        "code": "start: int",
        "explanation": "Stores the character start offset."
      }
    ],
    "interview": {
      "question": "Why retain both physical page and page label?",
      "answer": "A PDF printed page label may differ from its physical document page index."
    }
  },
  "step:29": {
    "title": "Complete the result with exact text and cosine score",
    "overview": "The typed hit already identifies the source. Complete its provenance with the end offset and exact chunk text, then attach the database similarity value rather than a generated answer.",
    "lines": [
      {
        "line": 65,
        "code": "end: int",
        "explanation": "Stores the end offset of the source span."
      },
      {
        "line": 66,
        "code": "text: str",
        "explanation": "Stores the original chunk text."
      },
      {
        "line": 67,
        "code": "score: float",
        "explanation": "Stores the numeric similarity score."
      }
    ],
    "interview": {
      "question": "Is the similarity score a probability?",
      "answer": "No. It is a cosine similarity, not calibrated confidence or answer correctness."
    }
  },
  "step:30": {
    "title": "Open an existing collection or require explicit seeding",
    "overview": "The vector contract and point mapping are ready. Begin the database component by retaining the real client and refusing to invent a missing collection during read-only inspection or lookup.",
    "lines": [
      {
        "line": 70,
        "code": "class DocumentIndex:",
        "explanation": "Defines the index wrapper."
      },
      {
        "line": 71,
        "code": "def __init__(self, client: QdrantClient, name: str, contract: Contract, *, create=False):",
        "explanation": "Accepts the actual client, collection name and contract."
      },
      {
        "line": 72,
        "code": "self.client, self.name, self.contract = client, name, contract",
        "explanation": "Retains those three values."
      },
      {
        "line": 73,
        "code": "if not client.collection_exists(name):",
        "explanation": "Checks collection existence in Qdrant."
      },
      {
        "line": 74,
        "code": "if not create:",
        "explanation": "Checks whether creation was explicitly permitted."
      },
      {
        "line": 75,
        "code": "raise ValueError(\"Collection not found; seed it first.\")",
        "explanation": "Rejects a missing collection during read operations."
      }
    ],
    "interview": {
      "question": "Which operation is allowed to create a collection?",
      "answer": "The seed path explicitly enables creation; inspect and lookup require an existing collection."
    }
  },
  "step:31": {
    "title": "Create a named cosine collection and attach its model identity",
    "overview": "When seeding a new collection, create its vector layout and persistent contract before insertion. Then verify the real configuration and construct the actual LlamaIndex adapter against that collection.",
    "lines": [
      {
        "line": 76,
        "code": "client.create_collection(",
        "explanation": "Requests collection creation from Qdrant."
      },
      {
        "line": 77,
        "code": "collection_name=name, vectors_config={DENSE: models.VectorParams(",
        "explanation": "Names the collection and its dense vector field."
      },
      {
        "line": 78,
        "code": "size=contract.dimensions, distance=models.Distance.COSINE)},",
        "explanation": "Defines the vector length and cosine distance metric."
      },
      {
        "line": 79,
        "code": "metadata=contract.metadata(),",
        "explanation": "Persists model and schema metadata."
      },
      {
        "line": 80,
        "code": ")",
        "explanation": "Completes the create call."
      },
      {
        "line": 81,
        "code": "self.check_contract()",
        "explanation": "Checks stored collection compatibility."
      },
      {
        "line": 82,
        "code": "self.store = QdrantVectorStore(client=client, collection_name=name,",
        "explanation": "Constructs the real QdrantVectorStore."
      },
      {
        "line": 83,
        "code": "dense_vector_name=DENSE, index_doc_id=False)",
        "explanation": "Uses the intended named vector and avoids an unnecessary payload index."
      }
    ],
    "interview": {
      "question": "Why pre-create the collection instead of letting the adapter infer dimensions?",
      "answer": "We need to persist and validate the precise model/schema contract before any point is written."
    }
  },
  "step:32": {
    "title": "Read back and validate persistent collection metadata",
    "overview": "The client must not trust a friendly collection name. Read its actual configuration, require matching schema and model metadata, and check that its named vector layout is exactly expected.",
    "lines": [
      {
        "line": 85,
        "code": "def check_contract(self):",
        "explanation": "Defines the compatibility check."
      },
      {
        "line": 86,
        "code": "config = self.client.get_collection(self.name).config",
        "explanation": "Fetches the actual stored collection configuration."
      },
      {
        "line": 87,
        "code": "if config.metadata != self.contract.metadata():",
        "explanation": "Compares the entire metadata contract."
      },
      {
        "line": 88,
        "code": "raise ValueError(\"Collection model/schema identity mismatch; use a new collection.\")",
        "explanation": "Refuses incompatible collections without deletion."
      },
      {
        "line": 89,
        "code": "vectors = config.params.vectors",
        "explanation": "Reads actual vector layout."
      },
      {
        "line": 90,
        "code": "if not isinstance(vectors, dict) or set(vectors) != {DENSE}:",
        "explanation": "Requires exactly the intended named dense vector field."
      },
      {
        "line": 91,
        "code": "raise ValueError(\"Collection vector layout mismatch.\")",
        "explanation": "Rejects a different layout."
      }
    ],
    "interview": {
      "question": "What if a collection was created by an unrelated application?",
      "answer": "Without the exact metadata contract it is rejected, even when vector dimensions happen to match."
    }
  },
  "step:33": {
    "title": "Independently check actual vector dimensions and distance",
    "overview": "Persisted metadata alone could disagree with the database vector configuration. Inspect the actual named vector specification and reject a wrong dimension or distance metric before any add or query.",
    "lines": [
      {
        "line": 92,
        "code": "spec = vectors[DENSE]",
        "explanation": "Selects the actual dense vector parameters."
      },
      {
        "line": 93,
        "code": "if spec.size != self.contract.dimensions or spec.distance != models.Distance.COSINE:",
        "explanation": "Compares size and cosine metric with the expected contract."
      },
      {
        "line": 94,
        "code": "raise ValueError(\"Collection dimension/distance mismatch.\")",
        "explanation": "Rejects either mismatch."
      }
    ],
    "interview": {
      "question": "Why compare actual distance configuration as well?",
      "answer": "Cosine and dot product are different database distance configurations; the index requires cosine."
    }
  },
  "step:34": {
    "title": "Validate an entire batch then upsert through LlamaIndex",
    "overview": "All writes require a compatible collection. Validate every incoming embedded chunk and reject duplicate source IDs before calling the real vector store, so invalid batches never start uploading points.",
    "lines": [
      {
        "line": 96,
        "code": "def add(self, items: list[EmbeddedChunk]) -> list[str]:",
        "explanation": "Defines the batch insertion method."
      },
      {
        "line": 97,
        "code": "if not items:",
        "explanation": "Rejects a batch without items."
      },
      {
        "line": 98,
        "code": "raise ValueError(\"At least one embedded chunk is required.\")",
        "explanation": "Raises the empty-batch error."
      },
      {
        "line": 99,
        "code": "self.check_contract()",
        "explanation": "Rechecks the collection before writing."
      },
      {
        "line": 100,
        "code": "nodes = [to_node(item, self.contract) for item in items]",
        "explanation": "Converts and validates every embedded chunk."
      },
      {
        "line": 101,
        "code": "ids = [node.node_id for node in nodes]",
        "explanation": "Collects deterministic point IDs."
      },
      {
        "line": 102,
        "code": "if len(set(ids)) != len(ids):",
        "explanation": "Detects repeated point IDs within the batch."
      },
      {
        "line": 103,
        "code": "raise ValueError(\"Duplicate chunk node ID.\")",
        "explanation": "Rejects duplicate chunks."
      }
    ],
    "interview": {
      "question": "What happens when seeding the same three valid chunks again?",
      "answer": "The deterministic UUIDs upsert the existing points rather than increasing the count."
    }
  },
  "step:35": {
    "title": "Call the store and request an exact database count",
    "overview": "Every node now has a compatible normalized embedding, source metadata and deterministic UUID. Send the batch through LlamaIndex, then expose an exact count from the actual Qdrant client.",
    "lines": [
      {
        "line": 104,
        "code": "return self.store.add(nodes)",
        "explanation": "Calls the real vector-store upload and returns point IDs."
      },
      {
        "line": 106,
        "code": "def count(self) -> int:",
        "explanation": "Defines the exact count method."
      },
      {
        "line": 107,
        "code": "self.check_contract()",
        "explanation": "Rechecks the persistent contract."
      },
      {
        "line": 108,
        "code": "return self.client.count(self.name, exact=True).count",
        "explanation": "Requests Qdrant exact point count."
      }
    ],
    "interview": {
      "question": "Does add report the number of stored points directly?",
      "answer": "It returns submitted point IDs; exact count independently verifies the database state."
    }
  },
  "step:36": {
    "title": "Check stored payload identity when reading",
    "overview": "A collection contract is necessary but a retrieved point must also belong to the expected model and original source. Check its payload identity and recompute the stable UUID mapping.",
    "lines": [
      {
        "line": 110,
        "code": "def check_payload(self, identifier: str, metadata: dict):",
        "explanation": "Defines read-time payload validation."
      },
      {
        "line": 111,
        "code": "if metadata.get(\"model_id\") != self.contract.model_id:",
        "explanation": "Checks the point model metadata."
      },
      {
        "line": 112,
        "code": "raise ValueError(\"Stored point model identity mismatch.\")",
        "explanation": "Rejects a wrong stored model identity."
      },
      {
        "line": 113,
        "code": "if identifier != point_id(metadata[\"node_id\"]):",
        "explanation": "Verifies the deterministic UUID mapping."
      },
      {
        "line": 114,
        "code": "raise ValueError(\"Stored point source identity mismatch.\")",
        "explanation": "Rejects inconsistent source identifiers."
      }
    ],
    "interview": {
      "question": "Why rederive the UUID from the stored source hash?",
      "answer": "It detects a point whose identifier no longer agrees with its original source identity."
    }
  },
  "step:37": {
    "title": "Inspect a real sample point without downloading the vector",
    "overview": "Now inspect the database from a learner viewpoint. Scroll to one stored point and keep its scalar payload, checking identity while avoiding transfer of the full embedding vector.",
    "lines": [
      {
        "line": 116,
        "code": "def inspect(self) -> dict:",
        "explanation": "Defines collection inspection."
      },
      {
        "line": 117,
        "code": "self.check_contract()",
        "explanation": "Validates the collection contract."
      },
      {
        "line": 118,
        "code": "points, _ = self.client.scroll(self.name, limit=1, with_payload=True, with_vectors=False)",
        "explanation": "Requests one point and payload without its vector."
      },
      {
        "line": 119,
        "code": "sample = None",
        "explanation": "Defaults the sample to absent."
      },
      {
        "line": 120,
        "code": "if points:",
        "explanation": "Checks whether a point exists."
      },
      {
        "line": 121,
        "code": "point = points[0]",
        "explanation": "Selects the first returned point."
      },
      {
        "line": 122,
        "code": "payload = point.payload or {}",
        "explanation": "Reads its payload dictionary."
      },
      {
        "line": 123,
        "code": "self.check_payload(str(point.id), payload)",
        "explanation": "Checks both point identities."
      }
    ],
    "interview": {
      "question": "What does scroll return in this inspection?",
      "answer": "A page of actual stored point records and a continuation offset, not a semantic ranking."
    }
  },
  "step:38": {
    "title": "Return collection metadata, count and sample provenance",
    "overview": "The stored point passed identity checks. Expose only the useful provenance sample and collection contract, plus an independently measured count, so the learner can inspect actual persistent data.",
    "lines": [
      {
        "line": 124,
        "code": "fields = (\"node_id\", \"file\", \"page\", \"page_label\", \"start\", \"end\", \"model_id\")",
        "explanation": "Selects the relevant scalar metadata fields."
      },
      {
        "line": 125,
        "code": "sample = {\"point_id\": str(point.id), **{key: payload[key] for key in fields}}",
        "explanation": "Builds a compact sample containing both identities."
      },
      {
        "line": 126,
        "code": "return {\"collection\": self.name, **self.contract.metadata(),",
        "explanation": "Begins the collection result dictionary."
      },
      {
        "line": 127,
        "code": "\"point_count\": self.count(), \"sample\": sample}",
        "explanation": "Includes the exact point count and sample."
      }
    ],
    "interview": {
      "question": "Why can sample be None?",
      "answer": "An empty but correctly identified collection has no point to display."
    }
  },
  "step:39": {
    "title": "Issue a minimal one-result lookup for persistence verification",
    "overview": "We need a smoke lookup rather than a full retrieval pipeline yet. Validate the query vector and ask Qdrant through LlamaIndex for one result, handling empty collections clearly.",
    "lines": [
      {
        "line": 129,
        "code": "def lookup(self, query: Embedding) -> Hit | None:",
        "explanation": "Defines a typed lookup accepting a prior Embedding."
      },
      {
        "line": 130,
        "code": "self.check_contract()",
        "explanation": "Rechecks the collection contract."
      },
      {
        "line": 131,
        "code": "result = self.store.query(VectorStoreQuery(",
        "explanation": "Constructs the LlamaIndex query object."
      },
      {
        "line": 132,
        "code": "query_embedding=self.contract.vector(query), similarity_top_k=1))",
        "explanation": "Sends a validated normalized vector with result limit one."
      },
      {
        "line": 133,
        "code": "if not result.nodes:",
        "explanation": "Tests whether actual nodes were returned."
      },
      {
        "line": 134,
        "code": "return None",
        "explanation": "Returns None for an empty result."
      }
    ],
    "interview": {
      "question": "Why is similarity_top_k set to one here?",
      "answer": "This lesson proves storage and restart persistence; the next project teaches a reusable top-k retriever."
    }
  },
  "step:40": {
    "title": "Return the matched original chunk and its database score",
    "overview": "The vector store returned a node from Qdrant. Validate its preserved model and source identity before constructing a typed hit with exact text, offsets and the measured score.",
    "lines": [
      {
        "line": 135,
        "code": "node = result.nodes[0]",
        "explanation": "Takes the returned top node."
      },
      {
        "line": 136,
        "code": "self.check_payload(node.node_id, node.metadata)",
        "explanation": "Checks its model and original source identity."
      },
      {
        "line": 137,
        "code": "m = node.metadata",
        "explanation": "Accesses the original scalar metadata."
      },
      {
        "line": 138,
        "code": "return Hit(node.node_id, m[\"node_id\"], m[\"file\"], m[\"page\"], m[\"page_label\"],",
        "explanation": "Builds the typed hit with UUID, hash, file and labels."
      },
      {
        "line": 139,
        "code": "m[\"start\"], m[\"end\"], node.text, float(result.similarities[0]))",
        "explanation": "Adds offsets, original text and similarity score."
      }
    ],
    "interview": {
      "question": "Where does the score in the Hit come from?",
      "answer": "The actual vector store result similarities, calculated by Qdrant."
    }
  },
  "file:src/qdrant_document_index/cli.py": {
    "title": "Create src/qdrant_document_index/cli.py",
    "overview": "Create the empty src/qdrant_document_index/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/qdrant_document_index/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/qdrant_document_index/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:42": {
    "title": "Import CLI and JSON serialization utilities",
    "overview": "The index layer is now usable by Python callers. Add a local command interface that accepts arguments, handles paths and URLs, and prints structured JSON for manual inspection.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports command-line argument parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON encoding and decoding."
      },
      {
        "line": 3,
        "code": "import sys",
        "explanation": "Imports process output and exit utilities."
      },
      {
        "line": 4,
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass serialization."
      },
      {
        "line": 5,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path handling."
      },
      {
        "line": 6,
        "code": "from urllib.parse import urlsplit",
        "explanation": "Imports URL structure parsing."
      }
    ],
    "interview": {
      "question": "Why print JSON rather than an informal prose response?",
      "answer": "It gives learners and tests a structured, machine-readable view of stored metadata and hits."
    }
  },
  "step:43": {
    "title": "Import the previous real encoder and actual index implementation",
    "overview": "The command must use the same previous model and source chunks. Import their existing records and encoder, the Qdrant connection errors and the new index contract without copying implementations.",
    "lines": [
      {
        "line": 8,
        "code": "from document_chunker.chunk import Chunk",
        "explanation": "Imports the real page-aware Chunk type."
      },
      {
        "line": 9,
        "code": "from local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID",
        "explanation": "Imports BGE encoder and its exact model contract."
      },
      {
        "line": 10,
        "code": "from local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks",
        "explanation": "Imports fixed fixture encoder and sample query and chunks."
      },
      {
        "line": 11,
        "code": "from local_text_embedding.pipeline import embed_chunks",
        "explanation": "Imports the previous embedding pipeline."
      },
      {
        "line": 12,
        "code": "from qdrant_client import QdrantClient",
        "explanation": "Imports actual Qdrant client."
      },
      {
        "line": 13,
        "code": "from qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse",
        "explanation": "Imports typed remote response errors."
      },
      {
        "line": 15,
        "code": "from .index import Contract, DocumentIndex",
        "explanation": "Imports our collection contract and index wrapper."
      }
    ],
    "interview": {
      "question": "Where do sample chunk IDs and actual BGE vectors originate?",
      "answer": "They are generated by the original D02-M03 chunker and D02-M04 embedding package."
    }
  },
  "step:44": {
    "title": "Connect to real local disk mode or an explicit localhost service",
    "overview": "A learner can practice persistence without a Docker daemon, then switch to the actual service. Restrict network URLs to explicit localhost HTTP ports to avoid accidental remote access.",
    "lines": [
      {
        "line": 18,
        "code": "def make_client(path: Path, url: str | None) -> QdrantClient:",
        "explanation": "Defines the connection factory."
      },
      {
        "line": 19,
        "code": "if url is None:",
        "explanation": "Checks whether no URL was supplied."
      },
      {
        "line": 20,
        "code": "return QdrantClient(path=str(path))",
        "explanation": "Opens a persistent on-disk Qdrant client."
      },
      {
        "line": 21,
        "code": "parsed = urlsplit(url)",
        "explanation": "Parses the requested network URL."
      },
      {
        "line": 22,
        "code": "if (parsed.scheme != \"http\" or parsed.hostname != \"127.0.0.1\" or not parsed.port",
        "explanation": "Requires HTTP, loopback address and explicit port."
      },
      {
        "line": 23,
        "code": "or parsed.netloc != f\"127.0.0.1:{parsed.port}\" or parsed.path not in (\"\", \"/\")",
        "explanation": "Rejects embedded credentials and unexpected path."
      },
      {
        "line": 24,
        "code": "or parsed.query or parsed.fragment):",
        "explanation": "Rejects query strings or fragments."
      },
      {
        "line": 25,
        "code": "raise ValueError(\"Use an explicit local URL: http://127.0.0.1:PORT\")",
        "explanation": "Raises a clear local-only URL error."
      }
    ],
    "interview": {
      "question": "How does path mode differ from URL mode?",
      "answer": "Path mode opens the Qdrant client local disk engine; URL mode connects to a separately running Qdrant server."
    }
  },
  "step:45": {
    "title": "Create the network client with a bounded timeout",
    "overview": "The URL has passed the local-only validation rules. Construct the actual HTTP Qdrant client with a finite timeout before the index wrapper attempts any collection operations.",
    "lines": [
      {
        "line": 26,
        "code": "return QdrantClient(url=url, timeout=10)",
        "explanation": "Opens the local network client with a ten-second timeout."
      }
    ],
    "interview": {
      "question": "Why use a bounded client timeout?",
      "answer": "A missing or unresponsive service should fail rather than waiting indefinitely."
    }
  },
  "step:46": {
    "title": "Declare seed, inspect and lookup commands with storage options",
    "overview": "The connection factory supports both intended execution modes. Add three explicit commands and mutually exclusive storage options so the learner can choose a disk directory or a running service.",
    "lines": [
      {
        "line": 29,
        "code": "def main() -> int:",
        "explanation": "Defines the CLI main function."
      },
      {
        "line": 30,
        "code": "parser = argparse.ArgumentParser(description=\"Persistent, model-checked Qdrant document index.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "line": 31,
        "code": "parser.add_argument(\"action\", choices=(\"seed\", \"inspect\", \"lookup\"))",
        "explanation": "Limits actions to the three supported commands."
      },
      {
        "line": 32,
        "code": "storage = parser.add_mutually_exclusive_group()",
        "explanation": "Creates mutually exclusive storage options."
      },
      {
        "line": 33,
        "code": "storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))",
        "explanation": "Accepts a persistent local directory."
      },
      {
        "line": 34,
        "code": "storage.add_argument(\"--url\")",
        "explanation": "Accepts the explicit localhost URL."
      },
      {
        "line": 35,
        "code": "parser.add_argument(\"--collection\", default=\"documents\")",
        "explanation": "Allows a collection name to be selected."
      }
    ],
    "interview": {
      "question": "Which action writes points?",
      "answer": "Only seed writes points; inspect and lookup read existing data."
    }
  },
  "step:47": {
    "title": "Choose fixture geometry or actual BGE model mode",
    "overview": "The storage target is independent of encoding mode. Require one explicit encoder choice and accept an optional prior chunk JSONL path or query before parsing the command.",
    "lines": [
      {
        "line": 36,
        "code": "mode = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires one mutually exclusive encoding option."
      },
      {
        "line": 37,
        "code": "mode.add_argument(\"--fixture\", action=\"store_true\")",
        "explanation": "Enables known fixed geometry mode."
      },
      {
        "line": 38,
        "code": "mode.add_argument(\"--model-dir\", type=Path)",
        "explanation": "Accepts the pinned real model artifact directory."
      },
      {
        "line": 39,
        "code": "parser.add_argument(\"--chunks\", type=Path)",
        "explanation": "Accepts actual prior chunk JSONL."
      },
      {
        "line": 40,
        "code": "parser.add_argument(\"--query\", default=QUERY)",
        "explanation": "Accepts a lookup query with the shared sample default."
      },
      {
        "line": 41,
        "code": "args = parser.parse_args()",
        "explanation": "Parses command-line options."
      },
      {
        "line": 42,
        "code": "client = None",
        "explanation": "Initializes the connection variable for cleanup."
      }
    ],
    "interview": {
      "question": "Why keep fixture and BGE choices mutually exclusive?",
      "answer": "Their dimensions and encoding identities differ, so they must never be mixed in one collection."
    }
  },
  "step:48": {
    "title": "Open a compatible collection before reading or seeding",
    "overview": "After input parsing, restrict custom chunk files to real-model seed mode. Construct the exact contract, open the selected client and refuse an incompatible or missing collection before reading.",
    "lines": [
      {
        "line": 43,
        "code": "try:",
        "explanation": "Starts command error handling."
      },
      {
        "line": 44,
        "code": "if args.chunks and (args.fixture or args.action != \"seed\"):",
        "explanation": "Rejects unsupported chunk file combinations."
      },
      {
        "line": 45,
        "code": "raise ValueError(\"Custom chunk JSONL requires real-model seed mode.\")",
        "explanation": "Explains the custom data requirement."
      },
      {
        "line": 46,
        "code": "contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)",
        "explanation": "Selects the fixture or BGE contract."
      },
      {
        "line": 47,
        "code": "client = make_client(args.path, args.url)",
        "explanation": "Opens the actual client."
      },
      {
        "line": 48,
        "code": "index = DocumentIndex(client, args.collection, contract, create=args.action == \"seed\")",
        "explanation": "Opens or explicitly creates a compatible index."
      },
      {
        "line": 49,
        "code": "if args.action == \"inspect\":",
        "explanation": "Checks whether inspection was requested."
      },
      {
        "line": 50,
        "code": "print(json.dumps(index.inspect(), indent=2, ensure_ascii=False))",
        "explanation": "Prints the stored collection and sample as JSON."
      }
    ],
    "interview": {
      "question": "Does inspect need to load model weights?",
      "answer": "No. It only needs the expected model identity and dimensions to check metadata."
    }
  },
  "step:49": {
    "title": "Reuse original chunks, embed them and write through the index",
    "overview": "For seed mode, instantiate the previous encoder and either load the actual chunk JSONL or use the existing sample chunk factory. Embed those source objects and upsert them.",
    "lines": [
      {
        "line": 51,
        "code": "else:",
        "explanation": "Handles actions that need an encoder."
      },
      {
        "line": 52,
        "code": "encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)",
        "explanation": "Instantiates actual fixture or pinned BGE encoder."
      },
      {
        "line": 53,
        "code": "if args.action == \"seed\":",
        "explanation": "Checks whether this is a seed operation."
      },
      {
        "line": 54,
        "code": "chunks = ([Chunk(**json.loads(line)) for line in",
        "explanation": "Constructs original Chunk records from JSON lines."
      },
      {
        "line": 55,
        "code": "args.chunks.read_text(encoding=\"utf-8\").splitlines()]",
        "explanation": "Reads the selected UTF-8 chunk file."
      },
      {
        "line": 56,
        "code": "if args.chunks else sample_chunks())",
        "explanation": "Uses the original sample factory when no file is provided."
      },
      {
        "line": 57,
        "code": "ids = index.add(embed_chunks(chunks, encoder))",
        "explanation": "Embeds actual chunks and upserts through the index."
      },
      {
        "line": 58,
        "code": "print(json.dumps({\"upserted\": len(ids), **index.inspect()}, indent=2, ensure_ascii=False))",
        "explanation": "Prints submitted count and database inspection."
      }
    ],
    "interview": {
      "question": "What is kept when loading a prior JSONL chunk file?",
      "answer": "The original Chunk fields including stable ID, physical page, original text and span."
    }
  },
  "step:50": {
    "title": "Encode lookup input and report controlled failures",
    "overview": "The seed command can persist actual data. Implement the single-result lookup by encoding query text with the same model, then convert known application and Qdrant failures into clear errors.",
    "lines": [
      {
        "line": 59,
        "code": "else:",
        "explanation": "Handles the lookup action."
      },
      {
        "line": 60,
        "code": "hit = index.lookup(encoder.encode(args.query, query=True))",
        "explanation": "Encodes the query and asks the actual index."
      },
      {
        "line": 61,
        "code": "print(json.dumps(asdict(hit) if hit else None, indent=2, ensure_ascii=False))",
        "explanation": "Prints the typed hit or JSON null."
      },
      {
        "line": 62,
        "code": "except (ValueError, TypeError, OSError, RuntimeError, KeyError,",
        "explanation": "Catches validation, IO and malformed payload errors."
      },
      {
        "line": 63,
        "code": "ResponseHandlingException, UnexpectedResponse) as exc:",
        "explanation": "Also catches known Qdrant HTTP/client errors."
      },
      {
        "line": 64,
        "code": "print(f\"Error: {exc}\", file=sys.stderr)",
        "explanation": "Prints the error on standard error."
      },
      {
        "line": 65,
        "code": "return 1",
        "explanation": "Returns a nonzero exit code."
      }
    ],
    "interview": {
      "question": "Why encode the query with query=True?",
      "answer": "The existing BGE encoder applies its query-specific instruction while keeping the same model identity."
    }
  },
  "step:51": {
    "title": "Close the storage client regardless of exit path",
    "overview": "A persistent local client holds a storage lock while open. Close its connection even when validation fails, and return the appropriate exit status to the command line.",
    "lines": [
      {
        "line": 66,
        "code": "finally:",
        "explanation": "Runs cleanup regardless of success or error."
      },
      {
        "line": 67,
        "code": "if client is not None:",
        "explanation": "Checks whether a client was opened."
      },
      {
        "line": 68,
        "code": "client.close()",
        "explanation": "Closes the actual client and releases its resources."
      },
      {
        "line": 69,
        "code": "return 0",
        "explanation": "Returns success after completed operations."
      },
      {
        "line": 72,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks direct module execution."
      },
      {
        "line": 73,
        "code": "raise SystemExit(main())",
        "explanation": "Exits using the CLI return code."
      }
    ],
    "interview": {
      "question": "Why explicitly close the local Qdrant client?",
      "answer": "Closing releases the persistent directory lock so a separate invocation can reopen the same data."
    }
  },
  "step:52": {
    "title": "Inspect the saved package configuration",
    "overview": "The command interface is implemented. Inspect the exact dependency and console-script settings before running ingestion so each executable command uses the package and dependencies just authored.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the actual package configuration."
      }
    ],
    "interview": {
      "question": "Does cat execute the console script?",
      "answer": "No. It only prints file contents."
    }
  },
  "step:53": {
    "title": "List the project directory",
    "overview": "Review the local structure and generated lockfile. The database will be created by the next command, not by manually adding fabricated index records to the source tree.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Lists visible and hidden project files."
      }
    ],
    "interview": {
      "question": "What creates the disk database directory?",
      "answer": "The real QdrantClient path mode when the index command opens it."
    }
  },
  "step:54": {
    "title": "Seed three actual fixed-geometry points",
    "overview": "Start with the known three-dimensional vectors from the previous lesson. The real LlamaIndex adapter writes them to Qdrant disk mode and returns the exact stored count and sample.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index seed --fixture",
        "explanation": "Seeds three actual Qdrant points with the known fixture."
      }
    ],
    "interview": {
      "question": "How many points should the fixture collection contain?",
      "answer": "Three, one for each original sample chunk."
    }
  },
  "step:55": {
    "title": "Inspect the collection in a separate process",
    "overview": "The seed process closed its disk client. Open the same path in a separate command, then read persisted collection metadata, exact point count and one source payload.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index inspect --fixture",
        "explanation": "Reopens the persistent local database and reads its metadata."
      }
    ],
    "interview": {
      "question": "Why inspect from a separate invocation?",
      "answer": "It demonstrates that stored data and model metadata survive closing the previous client."
    }
  },
  "step:56": {
    "title": "Look up the stored source after reopening",
    "overview": "The collection still has three actual points. Encode the known fixture query and request one persisted match, then inspect the original file, physical page, exact text and score.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index lookup --fixture",
        "explanation": "Queries the reopened disk store using the known fixture vector."
      }
    ],
    "interview": {
      "question": "What is the expected fixture match?",
      "answer": "demo.pdf physical page 1, cosine similarity 1.0."
    }
  },
  "step:57": {
    "title": "Seed the identical source chunks again",
    "overview": "Repeating ingestion should not create duplicate points. Submit the same stable source IDs again and check the exact count, which must remain three rather than increasing to six.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index seed --fixture",
        "explanation": "Upserts the same deterministic point IDs."
      }
    ],
    "interview": {
      "question": "What makes seed idempotent for identical chunks?",
      "answer": "Stable namespaced point UUIDs and Qdrant upsert behavior."
    }
  },
  "step:58": {
    "title": "Download the exact previous BGE artifacts if needed",
    "overview": "Fixture geometry proved the storage interface without model downloads. Reuse the previous verified BGE artifact script rather than choosing a new model or copying weights into Git.",
    "lines": [
      {
        "code": "(cd ../../ai-d02-m04-local-text-embedding/project && bash scripts/download-model.sh)",
        "explanation": "Uses the prior checksum-verified model artifact download script."
      }
    ],
    "interview": {
      "question": "Why reuse the exact checkpoint and tokenizer?",
      "answer": "Changing either may change vector semantics and invalidate compatibility with existing points."
    }
  },
  "step:59": {
    "title": "Set the real model path",
    "overview": "Keep the real artifacts in the earlier embedding project. Save their relative location in a shell variable so the next seed and lookup commands use the same checkpoint.",
    "lines": [
      {
        "code": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
        "explanation": "Stores the path to the earlier pinned model directory."
      }
    ],
    "interview": {
      "question": "Where do the BGE files live?",
      "answer": "In the ignored model directory of D02-M04, not in the repository history."
    }
  },
  "step:60": {
    "title": "Seed a separate collection with real BGE embeddings",
    "overview": "Now run the actual pinned BGE encoder on the original three chunks. Use a different collection name because its 384-dimensional model space is intentionally incompatible with fixture geometry.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index seed --collection documents_bge --model-dir \"$model_dir\"",
        "explanation": "Computes actual BGE vectors and persists them with source payloads."
      }
    ],
    "interview": {
      "question": "Why use documents_bge rather than the fixture collection?",
      "answer": "The fixture and real BGE encoders have different identities and dimensions."
    }
  },
  "step:61": {
    "title": "Look up persisted real BGE vectors",
    "overview": "The real model collection now contains three stored 384-dimensional vectors. Open it again, encode the original query and observe the returned page and actual Qdrant similarity score.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index lookup --collection documents_bge --model-dir \"$model_dir\"",
        "explanation": "Queries persisted real BGE embeddings from the reopened store."
      }
    ],
    "interview": {
      "question": "What does the observed 0.7857 score represent?",
      "answer": "Cosine similarity of the encoded query and persisted matching passage, not an answer probability."
    }
  },
  "step:62": {
    "title": "Reject an incompatible collection without deleting it",
    "overview": "Attempt to seed the real model collection with the three-dimensional fixture encoder. The persistent collection contract should fail before uploading points, protecting previously indexed vectors from mixing.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index seed --collection documents_bge --fixture",
        "explanation": "Attempts an incompatible write and must exit unsuccessfully."
      }
    ],
    "interview": {
      "question": "Does the incompatibility guard automatically recreate the collection?",
      "answer": "No. It refuses the operation and instructs the caller to use a different collection."
    }
  },
  "file:tests/test_index.py": {
    "title": "Create tests/test_index.py",
    "overview": "Create the empty tests/test_index.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_index.py",
        "explanation": "Creates an empty test_index.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_index.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:64": {
    "title": "Import isolated database test tools",
    "overview": "The native commands demonstrated real persistent storage. Begin regression testing with a temporary disk client, pytest assertions and context cleanup so every test has independent data.",
    "lines": [
      {
        "line": 1,
        "code": "from contextlib import closing",
        "explanation": "Imports the resource-closing context helper."
      },
      {
        "line": 2,
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable record replacement for negative fixtures."
      },
      {
        "line": 4,
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "line": 5,
        "code": "from qdrant_client import QdrantClient, models",
        "explanation": "Imports actual Qdrant database and vector configuration models."
      }
    ],
    "interview": {
      "question": "What does contextlib.closing provide for QdrantClient?",
      "answer": "It automatically calls close when leaving the with block, because this client lacks its own context-manager protocol."
    }
  },
  "step:65": {
    "title": "Import original fixture records and the actual index API",
    "overview": "Regression tests must exercise our real index rather than a substitute implementation. Import the previous chunk factory, encoder and immutable vectors, then declare the fixture collection contract.",
    "lines": [
      {
        "line": 7,
        "code": "from local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID, QUERY, sample_chunks",
        "explanation": "Imports the real fixed-geometry encoder and sample inputs."
      },
      {
        "line": 8,
        "code": "from local_text_embedding.pipeline import embed_chunks",
        "explanation": "Imports the existing embedding pipeline."
      },
      {
        "line": 9,
        "code": "from local_text_embedding.records import Embedding",
        "explanation": "Imports the original immutable Embedding type."
      },
      {
        "line": 10,
        "code": "from qdrant_document_index.cli import make_client",
        "explanation": "Imports the real local connection factory."
      },
      {
        "line": 11,
        "code": "from qdrant_document_index.index import Contract, DENSE, DocumentIndex, point_id, to_node",
        "explanation": "Imports this project’s index API and point mapping."
      },
      {
        "line": 13,
        "code": "CONTRACT = Contract(FIXTURE_ID, 3)",
        "explanation": "Creates the expected fixture contract."
      }
    ],
    "interview": {
      "question": "Which encoding space is used in the native fixture tests?",
      "answer": "The previous three-dimensional fixture:geometry-v1 contract."
    }
  },
  "step:66": {
    "title": "Generate actual embedded chunks for each test",
    "overview": "The prior sample fixture already creates valid page-aware chunks. Expose embedded items as a pytest fixture so tests consistently reuse the real previous chunk and embedding functions.",
    "lines": [
      {
        "line": 16,
        "code": "@pytest.fixture",
        "explanation": "Registers a pytest fixture."
      },
      {
        "line": 17,
        "code": "def items():",
        "explanation": "Defines the fixture function."
      },
      {
        "line": 18,
        "code": "return embed_chunks(sample_chunks(), FixtureEncoder())",
        "explanation": "Returns actual chunks embedded by the existing fixed encoder."
      }
    ],
    "interview": {
      "question": "Why create embedded items using the prior pipeline?",
      "answer": "It verifies compatibility with the genuine upstream Chunk and EmbeddedChunk types."
    }
  },
  "step:67": {
    "title": "Open and close a fresh disk store per test",
    "overview": "Each regression test needs an empty independent directory. Open Qdrant path mode in pytest’s temporary folder and close the client after yielding it to the test.",
    "lines": [
      {
        "line": 21,
        "code": "@pytest.fixture",
        "explanation": "Registers a per-test fixture."
      },
      {
        "line": 22,
        "code": "def client(tmp_path):",
        "explanation": "Accepts pytest temporary storage."
      },
      {
        "line": 23,
        "code": "connection = QdrantClient(path=str(tmp_path / \"db\"))",
        "explanation": "Opens real Qdrant disk mode in that folder."
      },
      {
        "line": 24,
        "code": "yield connection",
        "explanation": "Makes the connection available to tests."
      },
      {
        "line": 25,
        "code": "connection.close()",
        "explanation": "Closes it during fixture teardown."
      }
    ],
    "interview": {
      "question": "Why close the client after each test?",
      "answer": "It releases the persistent database lock and avoids leaking file resources."
    }
  },
  "step:68": {
    "title": "Create a model-checked collection for each test",
    "overview": "The client fixture now supplies an actual empty store. Use the collection wrapper to create a fresh compatible named dense collection with its full persistent metadata contract.",
    "lines": [
      {
        "line": 28,
        "code": "@pytest.fixture",
        "explanation": "Registers the index fixture."
      },
      {
        "line": 29,
        "code": "def index(client):",
        "explanation": "Accepts the actual client fixture."
      },
      {
        "line": 30,
        "code": "return DocumentIndex(client, \"docs\", CONTRACT, create=True)",
        "explanation": "Creates the collection with the expected contract."
      }
    ],
    "interview": {
      "question": "Does this test fixture use a mock database?",
      "answer": "No. It creates a real Qdrant local disk collection."
    }
  },
  "step:69": {
    "title": "Assert the node preserves identities and physical provenance",
    "overview": "Start by testing conversion before database insertion. Confirm the deterministic point UUID and original source hash, physical page, filename and exact character span all match the incoming chunk.",
    "lines": [
      {
        "line": 33,
        "code": "def test_node_keeps_original_identity_and_provenance(items):",
        "explanation": "Defines the node conversion regression test."
      },
      {
        "line": 34,
        "code": "original = items[0].chunk",
        "explanation": "Selects the original source chunk."
      },
      {
        "line": 35,
        "code": "node = to_node(items[0], CONTRACT)",
        "explanation": "Converts it using the production adapter."
      },
      {
        "line": 36,
        "code": "assert node.node_id == point_id(original.node_id)",
        "explanation": "Checks the deterministic point UUID."
      },
      {
        "line": 37,
        "code": "assert node.metadata[\"node_id\"] == original.node_id",
        "explanation": "Checks the original chunk hash."
      },
      {
        "line": 38,
        "code": "assert node.metadata[\"file\"] == original.file",
        "explanation": "Checks the source filename."
      },
      {
        "line": 39,
        "code": "assert node.metadata[\"page\"] == original.page",
        "explanation": "Checks the physical page."
      },
      {
        "line": 40,
        "code": "assert node.metadata[\"start\"] == original.start and node.metadata[\"end\"] == original.end",
        "explanation": "Checks both exact character offsets."
      }
    ],
    "interview": {
      "question": "Why assert the original chunk hash separately from the point UUID?",
      "answer": "Both are needed: the database UUID addresses the point, while the hash preserves upstream identity."
    }
  },
  "step:70": {
    "title": "Assert unchanged source content and normalized vector",
    "overview": "The point conversion preserved its location metadata. Verify the full original text and normalized geometry vector as well, so indexing cannot hide an accidental text edit or vector change.",
    "lines": [
      {
        "line": 41,
        "code": "assert node.text == original.text",
        "explanation": "Checks the exact original chunk text."
      },
      {
        "line": 42,
        "code": "assert node.embedding == pytest.approx([0.6, 0.8, 0.0])",
        "explanation": "Checks all normalized vector values with floating-point tolerance."
      }
    ],
    "interview": {
      "question": "What is the unit vector of (6,8,0)?",
      "answer": "(0.6,0.8,0), because its norm is 10."
    }
  },
  "step:71": {
    "title": "Write and inspect three real points",
    "overview": "Now exercise the actual LlamaIndex upload into a local Qdrant collection. Verify the returned ID count, independently measured database count, collection identity and sampled original source ID.",
    "lines": [
      {
        "line": 45,
        "code": "def test_count_inspect_and_lookup(index, items):",
        "explanation": "Defines the persistence and lookup test."
      },
      {
        "line": 46,
        "code": "ids = index.add(items)",
        "explanation": "Uploads the actual embedded chunks."
      },
      {
        "line": 47,
        "code": "assert len(ids) == index.count() == 3",
        "explanation": "Requires three returned IDs and exactly three database points."
      },
      {
        "line": 48,
        "code": "snapshot = index.inspect()",
        "explanation": "Inspects the stored collection metadata."
      },
      {
        "line": 49,
        "code": "assert snapshot[\"model_id\"] == FIXTURE_ID",
        "explanation": "Checks the persisted fixture identity."
      },
      {
        "line": 50,
        "code": "assert snapshot[\"sample\"][\"node_id\"] in {item.chunk.node_id for item in items}",
        "explanation": "Checks the sample refers to an original chunk."
      }
    ],
    "interview": {
      "question": "Why compare written IDs and exact count?",
      "answer": "It verifies three intended insertions correspond to three stored points."
    }
  },
  "step:72": {
    "title": "Check the top match and original source text",
    "overview": "The stored point count is correct. Send the known normalized query through the real index, then require the expected source page, original stable ID, text and score.",
    "lines": [
      {
        "line": 51,
        "code": "hit = index.lookup(FixtureEncoder().encode(QUERY, query=True))",
        "explanation": "Requests the one-result lookup."
      },
      {
        "line": 52,
        "code": "assert hit.file == \"demo.pdf\" and hit.page == 1",
        "explanation": "Checks the source filename and page."
      },
      {
        "line": 53,
        "code": "assert hit.node_id == items[0].chunk.node_id",
        "explanation": "Checks the original chunk ID."
      },
      {
        "line": 54,
        "code": "assert hit.text == items[0].chunk.text and hit.score == pytest.approx(1.0)",
        "explanation": "Checks unchanged text and cosine score."
      }
    ],
    "interview": {
      "question": "Which geometric score should the matching fixture passage receive?",
      "answer": "Cosine similarity 1.0 because its direction matches the query."
    }
  },
  "step:73": {
    "title": "Prove repeated seeding is idempotent",
    "overview": "The initial write and lookup work. Seed exactly the same source chunks twice and assert that the returned point IDs remain stable and the count remains three.",
    "lines": [
      {
        "line": 57,
        "code": "def test_idempotent_upsert(index, items):",
        "explanation": "Defines the duplicate-prevention regression test."
      },
      {
        "line": 58,
        "code": "first = index.add(items)",
        "explanation": "Stores and records the first set of point IDs."
      },
      {
        "line": 59,
        "code": "assert index.add(items) == first",
        "explanation": "Requires identical IDs on the second seed."
      },
      {
        "line": 60,
        "code": "assert index.count() == 3",
        "explanation": "Requires the count remains three."
      }
    ],
    "interview": {
      "question": "What does idempotent upsert mean in this project?",
      "answer": "Submitting identical chunks again updates the same point IDs rather than adding duplicates."
    }
  },
  "step:74": {
    "title": "Persist a collection and capture its inspection before close",
    "overview": "Idempotence alone does not prove durable storage. Seed a separate named directory, inspect the collection, and let the client close so a new client can reopen it.",
    "lines": [
      {
        "line": 63,
        "code": "def test_persists_after_client_reopen(tmp_path, items):",
        "explanation": "Defines the explicit disk-reopen test."
      },
      {
        "line": 64,
        "code": "path = str(tmp_path / \"persistent\")",
        "explanation": "Selects a fresh persistent folder."
      },
      {
        "line": 65,
        "code": "with closing(QdrantClient(path=path)) as client:",
        "explanation": "Starts a client with automatic close on exit."
      },
      {
        "line": 66,
        "code": "index = DocumentIndex(client, \"docs\", CONTRACT, create=True)",
        "explanation": "Creates the compatible collection."
      },
      {
        "line": 67,
        "code": "index.add(items)",
        "explanation": "Seeds the original three items."
      },
      {
        "line": 68,
        "code": "before = index.inspect()",
        "explanation": "Captures the actual persisted inspection."
      }
    ],
    "interview": {
      "question": "Why use a separate on-disk directory for this test?",
      "answer": "The database files must persist outside the lifetime of the original client object."
    }
  },
  "step:75": {
    "title": "Reopen the same directory without seeding again",
    "overview": "The first client has closed and released its lock. Open a new client using the same path, compare persisted inspection, and issue the query without reinserting anything.",
    "lines": [
      {
        "line": 69,
        "code": "with closing(QdrantClient(path=path)) as client:",
        "explanation": "Opens a second client on the same persistent path."
      },
      {
        "line": 70,
        "code": "index = DocumentIndex(client, \"docs\", CONTRACT)",
        "explanation": "Opens the existing compatible collection."
      },
      {
        "line": 71,
        "code": "assert index.inspect() == before",
        "explanation": "Requires identical inspection before and after reopening."
      },
      {
        "line": 72,
        "code": "assert index.lookup(FixtureEncoder().encode(QUERY, query=True)).page == 1",
        "explanation": "Requires lookup still returns page one."
      }
    ],
    "interview": {
      "question": "Does reopening require creating the collection again?",
      "answer": "No. The existing collection and its metadata must be readable from the same directory."
    }
  },
  "step:76": {
    "title": "Reject different model identity even with identical dimensions",
    "overview": "Persistence is verified, but compatibility is essential. Attempt to reopen the original collection under a different model with three dimensions and assert the original count remains unchanged.",
    "lines": [
      {
        "line": 75,
        "code": "def test_reject_same_dimension_different_model(client, index, items):",
        "explanation": "Defines the same-dimension mismatch test."
      },
      {
        "line": 76,
        "code": "index.add(items)",
        "explanation": "Seeds three valid chunks."
      },
      {
        "line": 77,
        "code": "with pytest.raises(ValueError, match=\"identity mismatch\"):",
        "explanation": "Expects a compatibility validation error."
      },
      {
        "line": 78,
        "code": "DocumentIndex(client, \"docs\", Contract(\"other-model\", 3), create=True)",
        "explanation": "Attempts a different model identity with the same dimension count."
      },
      {
        "line": 79,
        "code": "assert index.count() == 3",
        "explanation": "Checks all original points remain."
      }
    ],
    "interview": {
      "question": "Why does equal dimension not prove compatible embedding spaces?",
      "answer": "The same number of coordinates can encode entirely different semantic representations."
    }
  },
  "step:77": {
    "title": "Reject a changed collection dimension",
    "overview": "Next test a collection contract with a different vector length. The existing metadata must refuse an incompatible request before Qdrant is given a write or search operation.",
    "lines": [
      {
        "line": 82,
        "code": "def test_reject_different_dimension(client, index):",
        "explanation": "Defines the dimension mismatch test."
      },
      {
        "line": 83,
        "code": "with pytest.raises(ValueError, match=\"identity mismatch\"):",
        "explanation": "Requires a compatibility error."
      },
      {
        "line": 84,
        "code": "DocumentIndex(client, \"docs\", Contract(FIXTURE_ID, 384))",
        "explanation": "Attempts to open the original fixture collection with 384 dimensions."
      }
    ],
    "interview": {
      "question": "Why should a 384-dimensional contract fail on a three-dimensional collection?",
      "answer": "Its expected vector space differs from the persisted contract and vector layout."
    }
  },
  "step:78": {
    "title": "Refuse a legacy collection without the model contract",
    "overview": "A pre-existing collection might have the expected dimensions but lack any trusted model metadata. Create such a legacy collection and prove that even explicit seed does not overwrite it.",
    "lines": [
      {
        "line": 87,
        "code": "def test_reject_unowned_collection(client):",
        "explanation": "Defines the missing-contract test."
      },
      {
        "line": 88,
        "code": "client.create_collection(\"legacy\", vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE))",
        "explanation": "Creates an unrelated legacy collection with only vector settings."
      },
      {
        "line": 89,
        "code": "with pytest.raises(ValueError, match=\"identity mismatch\"):",
        "explanation": "Expects an identity error."
      },
      {
        "line": 90,
        "code": "DocumentIndex(client, \"legacy\", CONTRACT, create=True)",
        "explanation": "Attempts to seed through the protected index constructor."
      }
    ],
    "interview": {
      "question": "What if a collection has no model identity metadata?",
      "answer": "It is rejected rather than assumed compatible or rebuilt."
    }
  },
  "step:79": {
    "title": "Reject an unexpected named vector layout",
    "overview": "Metadata might claim the right model but disagree with the actual database layout. Construct a collection using a different vector name and require the index to catch it.",
    "lines": [
      {
        "line": 93,
        "code": "def test_reject_wrong_vector_layout(client):",
        "explanation": "Defines the named-vector layout test."
      },
      {
        "line": 94,
        "code": "client.create_collection(\"wrong\", vectors_config={\"wrong\": models.VectorParams(size=3, distance=models.Distance.COSINE)},",
        "explanation": "Creates a collection with the wrong named dense vector."
      },
      {
        "line": 95,
        "code": "metadata=CONTRACT.metadata())",
        "explanation": "Saves otherwise matching model metadata."
      },
      {
        "line": 96,
        "code": "with pytest.raises(ValueError, match=\"layout mismatch\"):",
        "explanation": "Expects an explicit vector layout error."
      },
      {
        "line": 97,
        "code": "DocumentIndex(client, \"wrong\", CONTRACT)",
        "explanation": "Attempts to open the incompatible collection."
      }
    ],
    "interview": {
      "question": "Why validate the concrete vector name?",
      "answer": "LlamaIndex queries the intended named vector; a different layout is not the same collection contract."
    }
  },
  "step:80": {
    "title": "Refuse a mismatched distance metric",
    "overview": "A correct model and vector name are still insufficient if the database distance differs. Use a dot product collection instead of cosine and check that the index refuses it.",
    "lines": [
      {
        "line": 100,
        "code": "def test_reject_wrong_distance(client):",
        "explanation": "Defines the wrong-distance test."
      },
      {
        "line": 101,
        "code": "client.create_collection(\"wrong\", vectors_config={DENSE: models.VectorParams(size=3, distance=models.Distance.DOT)},",
        "explanation": "Creates a named vector configured for dot product."
      },
      {
        "line": 102,
        "code": "metadata=CONTRACT.metadata())",
        "explanation": "Supplies the same expected metadata."
      },
      {
        "line": 103,
        "code": "with pytest.raises(ValueError, match=\"distance mismatch\"):",
        "explanation": "Requires the actual distance mismatch error."
      },
      {
        "line": 104,
        "code": "DocumentIndex(client, \"wrong\", CONTRACT)",
        "explanation": "Attempts to open that collection."
      }
    ],
    "interview": {
      "question": "Which distance metric is required?",
      "answer": "Cosine distance, independently checked against the actual vector configuration."
    }
  },
  "step:81": {
    "title": "Validate all embedded chunks before any batch write",
    "overview": "Write validation should reject an invalid later item before submitting a valid earlier item. Build a two-item batch containing a different model identity and require zero stored points.",
    "lines": [
      {
        "line": 107,
        "code": "def test_validate_whole_batch_before_write(index, items):",
        "explanation": "Defines the full-batch validation test."
      },
      {
        "line": 108,
        "code": "bad = replace(items[1], embedding=Embedding(\"wrong\", (1.0, 0.0, 0.0)))",
        "explanation": "Replaces one item’s embedding with an incompatible vector."
      },
      {
        "line": 109,
        "code": "with pytest.raises(ValueError, match=\"identity mismatch\"):",
        "explanation": "Requires a model identity error."
      },
      {
        "line": 110,
        "code": "index.add([items[0], bad])",
        "explanation": "Submits one valid and one invalid item."
      },
      {
        "line": 111,
        "code": "assert index.count() == 0",
        "explanation": "Requires the collection remains empty."
      }
    ],
    "interview": {
      "question": "What would a partial validation defect cause?",
      "answer": "The first valid item could be written before the invalid second item is discovered."
    }
  },
  "step:82": {
    "title": "Reject duplicate source IDs within a batch",
    "overview": "Repeated seeding is deliberately allowed across calls, but duplicate source IDs within one submitted batch are ambiguous. Submit the same item twice and require rejection without insertion.",
    "lines": [
      {
        "line": 114,
        "code": "def test_reject_duplicate_ids(index, items):",
        "explanation": "Defines the duplicate-in-batch test."
      },
      {
        "line": 115,
        "code": "with pytest.raises(ValueError, match=\"Duplicate\"):",
        "explanation": "Expects a duplicate error."
      },
      {
        "line": 116,
        "code": "index.add([items[0], items[0]])",
        "explanation": "Submits the same item twice."
      },
      {
        "line": 117,
        "code": "assert index.count() == 0",
        "explanation": "Requires no stored points."
      }
    ],
    "interview": {
      "question": "How are duplicates inside one batch handled?",
      "answer": "The index detects repeated deterministic IDs and rejects the whole batch before upload."
    }
  },
  "step:83": {
    "title": "Reject zero vectors before storage",
    "overview": "Cosine direction is undefined for a zero vector. Replace one genuine fixture embedding with three zero values and assert that normalization refuses it without storing a point.",
    "lines": [
      {
        "line": 120,
        "code": "def test_reject_zero_vector(index, items):",
        "explanation": "Defines the zero-vector test."
      },
      {
        "line": 121,
        "code": "bad = replace(items[0], embedding=Embedding(FIXTURE_ID, (0.0, 0.0, 0.0)))",
        "explanation": "Creates a zero-vector replacement embedding."
      },
      {
        "line": 122,
        "code": "with pytest.raises(ValueError, match=\"nonzero\"):",
        "explanation": "Requires the previous normalization helper to report nonzero norm failure."
      },
      {
        "line": 123,
        "code": "index.add([bad])",
        "explanation": "Attempts to store the invalid record."
      },
      {
        "line": 124,
        "code": "assert index.count() == 0",
        "explanation": "Requires the database count remains zero."
      }
    ],
    "interview": {
      "question": "Why reject a vector with norm zero?",
      "answer": "It cannot be normalized and has no meaningful cosine direction."
    }
  },
  "step:84": {
    "title": "Handle a compatible empty collection explicitly",
    "overview": "An identified collection can exist before any vectors are added. Verify that inspection has no sample, a valid lookup returns no hit, and empty insertion is rejected.",
    "lines": [
      {
        "line": 127,
        "code": "def test_empty_collection(index):",
        "explanation": "Defines the empty collection test."
      },
      {
        "line": 128,
        "code": "assert index.inspect()[\"sample\"] is None",
        "explanation": "Confirms no sample is stored."
      },
      {
        "line": 129,
        "code": "assert index.lookup(FixtureEncoder().encode(QUERY, query=True)) is None",
        "explanation": "Checks lookup returns None."
      },
      {
        "line": 130,
        "code": "with pytest.raises(ValueError, match=\"At least one\"):",
        "explanation": "Requires an empty-batch validation error."
      },
      {
        "line": 131,
        "code": "index.add([])",
        "explanation": "Attempts to add an empty list."
      }
    ],
    "interview": {
      "question": "What should a valid query against an empty compatible collection return?",
      "answer": "None, representing no matching point rather than a fabricated result."
    }
  },
  "step:85": {
    "title": "Refuse queries with model or vector length mismatch",
    "overview": "The stored points are correct, but a caller could send an incompatible query. Seed valid items and test different model identity and incorrect dimensions before vector-store lookup.",
    "lines": [
      {
        "line": 134,
        "code": "def test_reject_incompatible_query(index, items):",
        "explanation": "Defines the incompatible-query test."
      },
      {
        "line": 135,
        "code": "index.add(items)",
        "explanation": "Seeds valid embedded chunks."
      },
      {
        "line": 136,
        "code": "with pytest.raises(ValueError, match=\"identity mismatch\"):",
        "explanation": "Expects an identity error."
      },
      {
        "line": 137,
        "code": "index.lookup(Embedding(\"wrong\", (1.0, 0.0, 0.0)))",
        "explanation": "Queries with a different encoder identity."
      },
      {
        "line": 138,
        "code": "with pytest.raises(ValueError, match=\"dimension mismatch\"):",
        "explanation": "Expects a dimension error."
      },
      {
        "line": 139,
        "code": "index.lookup(Embedding(FIXTURE_ID, (1.0, 0.0)))",
        "explanation": "Queries with an incorrectly sized fixture vector."
      }
    ],
    "interview": {
      "question": "Where do incompatible query embeddings fail?",
      "answer": "The contract’s vector validation rejects them before LlamaIndex queries Qdrant."
    }
  },
  "step:86": {
    "title": "Reject malformed source page, offsets and chunk IDs",
    "overview": "The source payload is what later cited answers depend upon. Test malformed page numbers, inconsistent spans and invalid source hashes to make sure each fails before any upload.",
    "lines": [
      {
        "line": 142,
        "code": "def test_reject_invalid_provenance(index, items):",
        "explanation": "Defines the invalid-provenance test."
      },
      {
        "line": 143,
        "code": "for chunk in (replace(items[0].chunk, page=0), replace(items[0].chunk, end=1),",
        "explanation": "Builds invalid page and end-offset records."
      },
      {
        "line": 144,
        "code": "replace(items[0].chunk, node_id=\"not-a-hash\")):",
        "explanation": "Also introduces an invalid original hash."
      },
      {
        "line": 145,
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires a validation error for each."
      },
      {
        "line": 146,
        "code": "index.add([replace(items[0], chunk=chunk)])",
        "explanation": "Attempts conversion and insertion of the malformed item."
      },
      {
        "line": 147,
        "code": "assert index.count() == 0",
        "explanation": "Requires the count remains zero."
      }
    ],
    "interview": {
      "question": "Why validate source provenance before creating a point?",
      "answer": "The retrieved hit must identify trustworthy upstream source fields and exact text spans."
    }
  },
  "step:87": {
    "title": "Reject network targets outside explicit loopback",
    "overview": "The CLI is intended for a local service only. Exercise remote HTTPS, an all-interface host and a credential-bearing URL to confirm all are rejected before connection.",
    "lines": [
      {
        "line": 150,
        "code": "def test_reject_nonlocal_url(tmp_path):",
        "explanation": "Defines the local-only URL policy test."
      },
      {
        "line": 151,
        "code": "for url in (\"https://example.org\", \"http://0.0.0.0:6333\", \"http://user@127.0.0.1:6333\"):",
        "explanation": "Iterates over disallowed URL examples."
      },
      {
        "line": 152,
        "code": "with pytest.raises(ValueError, match=\"explicit local URL\"):",
        "explanation": "Requires an explicit local URL error."
      },
      {
        "line": 153,
        "code": "make_client(tmp_path, url)",
        "explanation": "Invokes the actual connection factory."
      }
    ],
    "interview": {
      "question": "Does the CLI accept cloud URLs or credentials?",
      "answer": "No. It permits only explicit HTTP 127.0.0.1 ports without credentials or query strings."
    }
  },
  "step:88": {
    "title": "Detect corrupted stored model payload during inspection",
    "overview": "The collection-level contract can remain valid even if an individual point payload is changed. Tamper with one point model identity and verify inspection refuses the altered record.",
    "lines": [
      {
        "line": 156,
        "code": "def test_reject_tampered_point_payload(client, index, items):",
        "explanation": "Defines the tampered-payload test."
      },
      {
        "line": 157,
        "code": "ids = index.add(items)",
        "explanation": "Seeds genuine points and captures IDs."
      },
      {
        "line": 158,
        "code": "client.set_payload(\"docs\", payload={\"model_id\": \"wrong\"}, points=[ids[0]], wait=True)",
        "explanation": "Changes the first point model payload in the test database."
      },
      {
        "line": 159,
        "code": "with pytest.raises(ValueError, match=\"Stored point model identity\"):",
        "explanation": "Requires the point-level model identity error."
      },
      {
        "line": 160,
        "code": "index.inspect()",
        "explanation": "Invokes actual inspection."
      }
    ],
    "interview": {
      "question": "Why validate metadata on points as well as on the collection?",
      "answer": "A stored point could be altered independently; the read path should reject a mismatched model identity."
    }
  },
  "step:89": {
    "title": "Run the 17 real disk-mode regression tests",
    "overview": "The regression suite now exercises actual Qdrant disk persistence, compatible model identity, batch validation, stable IDs and source provenance. Run all seventeen tests against independent local databases.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Executes the complete pytest suite."
      }
    ],
    "interview": {
      "question": "Which tests prove real Docker persistence?",
      "answer": "These tests prove Qdrant disk mode; the subsequent Docker integration must verify the separate server and volume."
    }
  },
  "step:90": {
    "title": "Confirm the local Docker prerequisite",
    "overview": "Reuse the verified Docker lifecycle prerequisite from M19. The remaining integration exercises a real separately running Qdrant server, so confirm the local Docker engine is available first.",
    "lines": [
      {
        "code": "docker version",
        "explanation": "Checks that the local Docker client and server respond."
      }
    ],
    "interview": {
      "question": "Why not run the generic fixture Docker service again?",
      "answer": "This lesson uses the real Qdrant database image and its storage contract."
    }
  },
  "file:scripts/service-cycle.sh": {
    "title": "Create scripts/service-cycle.sh",
    "overview": "Create the empty scripts/service-cycle.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch scripts/service-cycle.sh",
        "explanation": "Creates an empty service-cycle.sh file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create scripts/service-cycle.sh before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:92": {
    "title": "Select the pinned unprivileged Qdrant image and unique resources",
    "overview": "Reuse strict Bash and uniquely named resources from the prior lifecycle lesson. This time select Qdrant’s real versioned unprivileged image and the exact earlier BGE model path.",
    "lines": [
      {
        "line": 1,
        "code": "#!/usr/bin/env bash",
        "explanation": "Selects Bash."
      },
      {
        "line": 2,
        "code": "set -Eeuo pipefail",
        "explanation": "Enables strict shell errors and pipefail."
      },
      {
        "line": 3,
        "code": "cd \"$(dirname \"$0\")/..\"",
        "explanation": "Moves to the project directory."
      },
      {
        "line": 4,
        "code": "model_dir=\"${MODEL_DIR:-../../ai-d02-m04-local-text-embedding/project/model}\"",
        "explanation": "Selects the actual BGE artifact directory."
      },
      {
        "line": 5,
        "code": "docker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\",v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required\")'",
        "explanation": "Requires a supported local Docker engine version."
      },
      {
        "line": 6,
        "code": "image=\"qdrant/qdrant:v1.16.3-unprivileged@sha256:9dfabc51ededc48158899a288a19a04de1ab54a11d8c512e1c40eebbd5e2bc92\"",
        "explanation": "Pins the actual Qdrant image and digest."
      },
      {
        "line": 7,
        "code": "prefix=\"d02m05-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"",
        "explanation": "Generates a unique disposable resource prefix."
      },
      {
        "line": 8,
        "code": "volume=\"$prefix-data\"",
        "explanation": "Names the exercise volume."
      }
    ],
    "interview": {
      "question": "Why pin an unprivileged Qdrant image digest?",
      "answer": "It provides the exact reviewed runtime image with a dedicated non-root user."
    }
  },
  "step:93": {
    "title": "Prepare the dedicated Qdrant container and cleanup trap",
    "overview": "The image and volume names are known. Name the exercise container, register cleanup limited to these resources, pull the pinned image and allocate the independent storage volume.",
    "lines": [
      {
        "line": 9,
        "code": "container=\"$prefix-qdrant\"",
        "explanation": "Names the unique exercise Qdrant container."
      },
      {
        "line": 11,
        "code": "cleanup() {",
        "explanation": "Defines the best-effort cleanup helper."
      },
      {
        "line": 12,
        "code": "docker rm -f \"$container\" >/dev/null 2>&1 || true",
        "explanation": "Removes only our container if it exists."
      },
      {
        "line": 13,
        "code": "docker volume rm \"$volume\" >/dev/null 2>&1 || true",
        "explanation": "Removes only our named data volume if it exists."
      },
      {
        "line": 14,
        "code": "}",
        "explanation": "Closes the cleanup helper."
      },
      {
        "line": 15,
        "code": "trap cleanup EXIT",
        "explanation": "Registers cleanup on script exit."
      },
      {
        "line": 16,
        "code": "docker pull \"$image\"",
        "explanation": "Pulls the exact pinned Qdrant image."
      },
      {
        "line": 17,
        "code": "docker volume create \"$volume\" >/dev/null",
        "explanation": "Creates the disposable named volume."
      }
    ],
    "interview": {
      "question": "Does cleanup remove other images or volumes?",
      "answer": "No. It deletes only the unique exercise container and named volume, retaining the pinned image cache."
    }
  },
  "step:94": {
    "title": "Resolve the loopback port and poll the actual readiness endpoint",
    "overview": "A running database process might not yet accept requests. Resolve its actual assigned host port, require loopback and poll Qdrant’s real readiness endpoint within a bounded loop.",
    "lines": [
      {
        "line": 19,
        "code": "connect() {",
        "explanation": "Defines the connection readiness helper."
      },
      {
        "line": 20,
        "code": "binding=\"$(docker port \"$container\" 6333/tcp)\"",
        "explanation": "Reads the assigned HTTP port mapping."
      },
      {
        "line": 21,
        "code": "[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]",
        "explanation": "Requires loopback with a numeric port."
      },
      {
        "line": 22,
        "code": "base=\"http://$binding\"",
        "explanation": "Constructs the local HTTP base URL."
      },
      {
        "line": 23,
        "code": "for ((i=0; i<45; i++)); do",
        "explanation": "Starts the bounded readiness polling loop."
      },
      {
        "line": 24,
        "code": "if curl --noproxy '*' -fsS --max-time 2 \"$base/readyz\" >/dev/null 2>&1; then",
        "explanation": "Checks Qdrant /readyz with a request timeout."
      },
      {
        "line": 25,
        "code": "return 0",
        "explanation": "Returns success when the service is ready."
      },
      {
        "line": 26,
        "code": "fi",
        "explanation": "Ends the success branch."
      }
    ],
    "interview": {
      "question": "Which endpoint indicates Qdrant readiness?",
      "answer": "The actual /readyz HTTP endpoint, polled until it responds successfully."
    }
  },
  "step:95": {
    "title": "Fail with database logs if readiness never succeeds",
    "overview": "The readiness poll must not silently accept a failed service. Wait briefly between attempts, then report the actual database logs and fail if all readiness attempts are exhausted.",
    "lines": [
      {
        "line": 27,
        "code": "sleep 1",
        "explanation": "Waits before the next readiness attempt."
      },
      {
        "line": 28,
        "code": "done",
        "explanation": "Closes the bounded polling loop."
      },
      {
        "line": 29,
        "code": "docker logs \"$container\" >&2",
        "explanation": "Prints actual Qdrant logs to standard error."
      },
      {
        "line": 30,
        "code": "return 1",
        "explanation": "Returns a failure status."
      },
      {
        "line": 31,
        "code": "}",
        "explanation": "Closes the connection helper."
      }
    ],
    "interview": {
      "question": "Why show logs when the server never becomes ready?",
      "answer": "They provide evidence of startup or storage errors rather than hiding an unavailable database."
    }
  },
  "step:96": {
    "title": "Launch the actual Qdrant service using its persistent volume",
    "overview": "The previous M19 fixture used a generic HTTP image. Reuse its isolated container flags with the real Qdrant server, publish its HTTP port and mount storage exactly where Qdrant expects.",
    "lines": [
      {
        "line": 33,
        "code": "start() {",
        "explanation": "Defines the reusable server launch function."
      },
      {
        "line": 34,
        "code": "docker run -d --name \"$container\" --publish 127.0.0.1::6333 \\",
        "explanation": "Starts Qdrant detached with dynamic loopback HTTP port."
      },
      {
        "line": 35,
        "code": "--mount \"type=volume,source=$volume,target=/qdrant/storage\" \\",
        "explanation": "Mounts the unique named Qdrant storage volume."
      },
      {
        "line": 36,
        "code": "--cap-drop ALL --security-opt no-new-privileges \\",
        "explanation": "Drops capabilities and prevents extra privileges."
      },
      {
        "line": 37,
        "code": "--env QDRANT__TELEMETRY_DISABLED=true \"$image\" >/dev/null",
        "explanation": "Disables telemetry and uses the pinned image."
      },
      {
        "line": 38,
        "code": "connect",
        "explanation": "Waits for the actual service readiness endpoint."
      },
      {
        "line": 39,
        "code": "}",
        "explanation": "Closes the launch helper."
      }
    ],
    "interview": {
      "question": "Which internal volume path contains the Qdrant database?",
      "answer": "/qdrant/storage."
    }
  },
  "step:97": {
    "title": "Inspect the real runtime user and restricted privileges",
    "overview": "Launch the first actual server and inspect its Docker metadata. Verify the pinned unprivileged image runs as UID and GID one thousand with no privileged mode or capabilities.",
    "lines": [
      {
        "line": 41,
        "code": "start",
        "explanation": "Starts the Qdrant server."
      },
      {
        "line": 42,
        "code": "docker inspect \"$container\" | python3 -I -c '",
        "explanation": "Pipes the real container inspection into Python."
      },
      {
        "line": 43,
        "code": "import json, sys",
        "explanation": "Imports JSON and input handling."
      },
      {
        "line": 44,
        "code": "c = json.load(sys.stdin)[0]",
        "explanation": "Reads the actual container object."
      },
      {
        "line": 45,
        "code": "h = c[\"HostConfig\"]",
        "explanation": "Reads its host runtime configuration."
      },
      {
        "line": 46,
        "code": "assert c[\"Config\"][\"User\"] == \"1000:1000\"",
        "explanation": "Checks the non-root configured user."
      },
      {
        "line": 47,
        "code": "assert not h[\"Privileged\"] and \"ALL\" in h[\"CapDrop\"]",
        "explanation": "Rejects privileged mode and requires all capabilities dropped."
      },
      {
        "line": 48,
        "code": "assert any(x.startswith(\"no-new-privileges\") for x in h[\"SecurityOpt\"])",
        "explanation": "Requires no-new-privileges."
      }
    ],
    "interview": {
      "question": "Which configured user is required by this pinned image?",
      "answer": "1000:1000, the image’s dedicated non-root UID and GID."
    }
  },
  "step:98": {
    "title": "Verify the sole loopback port and mounted data volume",
    "overview": "The runtime identity and privileges are confirmed. Assert the exact published HTTP port, one named volume at the correct database storage path, then inspect the service logs.",
    "lines": [
      {
        "line": 49,
        "code": "assert h[\"PortBindings\"][\"6333/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"",
        "explanation": "Checks the actual published IP address."
      },
      {
        "line": 50,
        "code": "assert set(h[\"PortBindings\"]) == {\"6333/tcp\"}",
        "explanation": "Requires only the HTTP port binding."
      },
      {
        "line": 51,
        "code": "assert len(c[\"Mounts\"]) == 1",
        "explanation": "Checks exactly one actual mount."
      },
      {
        "line": 52,
        "code": "m = c[\"Mounts\"][0]",
        "explanation": "Selects the mounted volume metadata."
      },
      {
        "line": 53,
        "code": "assert m[\"Type\"] == \"volume\" and m[\"Name\"] == sys.argv[1] and m[\"Destination\"] == \"/qdrant/storage\"",
        "explanation": "Verifies volume type, name and destination."
      },
      {
        "line": 54,
        "code": "' \"$volume\"",
        "explanation": "Passes the expected volume name to Python."
      },
      {
        "line": 55,
        "code": "echo \"PASS 1: ready Qdrant, non-root, loopback and named volume\"",
        "explanation": "Reports the first successful checkpoint."
      },
      {
        "line": 56,
        "code": "docker port \"$container\" 6333/tcp",
        "explanation": "Prints the assigned HTTP port."
      }
    ],
    "interview": {
      "question": "Why publish only port 6333 rather than gRPC as well?",
      "answer": "The Python client uses Qdrant HTTP; exposing another host port is unnecessary for the exercise."
    }
  },
  "step:99": {
    "title": "Read actual logs and seed three real BGE points through HTTP",
    "overview": "The service is correctly configured and ready. Inspect its real logs, then use the same CLI and pinned BGE encoder through the localhost network rather than disk mode.",
    "lines": [
      {
        "line": 57,
        "code": "docker logs \"$container\" 2>&1 | tail -8",
        "explanation": "Shows the last actual database log lines."
      },
      {
        "line": 59,
        "code": "seed=\"$(uv run --locked qdrant-index seed --url \"$base\" --model-dir \"$model_dir\")\"",
        "explanation": "Seeds the real server through its loopback HTTP URL."
      },
      {
        "line": 60,
        "code": "printf '%s\\n' \"$seed\"",
        "explanation": "Prints the actual seed response."
      },
      {
        "line": 61,
        "code": "printf '%s' \"$seed\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"upserted\"]==d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\" and d[\"sample\"][\"model_id\"]==d[\"model_id\"]'",
        "explanation": "Requires three upserted points, 384 dimensions and matching persisted source metadata."
      },
      {
        "line": 62,
        "code": "echo \"PASS 2: three real BGE points and source payload persisted\"",
        "explanation": "Reports the real seeding checkpoint."
      }
    ],
    "interview": {
      "question": "What proves that HTTP seeding used the real model?",
      "answer": "The returned collection reports the 384-dimensional BGE contract, exactly three points and matching source payload."
    }
  },
  "step:100": {
    "title": "Perform actual semantic lookup against the server",
    "overview": "The server now has three real embedding points. Define a reusable lookup command, capture its real response and verify the returned evidence page and cosine score against the sample.",
    "lines": [
      {
        "line": 64,
        "code": "lookup() {",
        "explanation": "Defines the reusable lookup shell helper."
      },
      {
        "line": 65,
        "code": "uv run --locked qdrant-index lookup --url \"$base\" --model-dir \"$model_dir\"",
        "explanation": "Executes the real BGE query against the HTTP server."
      },
      {
        "line": 66,
        "code": "}",
        "explanation": "Closes the helper."
      },
      {
        "line": 67,
        "code": "hit=\"$(lookup)\"",
        "explanation": "Captures the actual returned hit."
      },
      {
        "line": 68,
        "code": "printf '%s\\n' \"$hit\"",
        "explanation": "Prints the full captured hit JSON."
      },
      {
        "line": 69,
        "code": "printf '%s' \"$hit\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"file\"]==\"demo.pdf\" and d[\"page\"]==1 and abs(d[\"score\"]-0.7857)<0.01; assert \"database index\" in d[\"text\"]'",
        "explanation": "Requires the expected file, page, text and approximate score."
      },
      {
        "line": 70,
        "code": "echo \"PASS 3: real semantic lookup returns the source page\"",
        "explanation": "Reports the verified server lookup."
      }
    ],
    "interview": {
      "question": "Why allow a small score tolerance?",
      "answer": "Floating-point arithmetic across CPU implementations can differ slightly while the semantic match is the same."
    }
  },
  "step:101": {
    "title": "Reject incompatible seeding against the live collection",
    "overview": "The actual server accepts the intended encoder. Try to seed it using the known fixture encoder instead; require a failure with the same explicit compatibility message as disk mode.",
    "lines": [
      {
        "line": 72,
        "code": "if reject=\"$(uv run --locked qdrant-index seed --url \"$base\" --fixture 2>&1)\"; then",
        "explanation": "Attempts a fixture write against the BGE collection."
      },
      {
        "line": 73,
        "code": "echo \"Incompatible collection unexpectedly accepted\" >&2",
        "explanation": "Reports a failure if the operation unexpectedly succeeds."
      },
      {
        "line": 74,
        "code": "exit 1",
        "explanation": "Stops the integration script on unexpected acceptance."
      },
      {
        "line": 75,
        "code": "fi",
        "explanation": "Ends the conditional branch."
      },
      {
        "line": 76,
        "code": "grep -F 'Collection model/schema identity mismatch; use a new collection.' <<< \"$reject\"",
        "explanation": "Requires the expected mismatch error in the output."
      },
      {
        "line": 77,
        "code": "echo \"PASS 4: mismatched model rejected without rebuilding\"",
        "explanation": "Reports the verified refusal."
      }
    ],
    "interview": {
      "question": "Why test incompatible seeding against the real service too?",
      "answer": "It demonstrates that collection metadata enforcement works with the actual HTTP database, not only local client mode."
    }
  },
  "step:102": {
    "title": "Restart the same database container and compare lookup",
    "overview": "The server has persisted its model and vectors. Restart the same container, wait for readiness, check its identity and compare the returned hit without writing any fresh data.",
    "lines": [
      {
        "line": 79,
        "code": "before=\"$(docker inspect -f '{{.Id}}' \"$container\")\"",
        "explanation": "Records the original container identity."
      },
      {
        "line": 80,
        "code": "docker restart \"$container\" >/dev/null",
        "explanation": "Restarts the same container."
      },
      {
        "line": 81,
        "code": "connect",
        "explanation": "Waits for the actual new readiness."
      },
      {
        "line": 82,
        "code": "[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" == \"$before\" ]]",
        "explanation": "Requires the previous container ID remains unchanged."
      },
      {
        "line": 83,
        "code": "python3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"",
        "explanation": "Compares the returned hit and score against the original result."
      },
      {
        "line": 84,
        "code": "echo \"PASS 5: same container restart retained lookup\"",
        "explanation": "Reports the same-container persistence checkpoint."
      }
    ],
    "interview": {
      "question": "How do we prove a simple restart retained the same point?",
      "answer": "The container ID is unchanged, the retrieved provenance matches exactly and the score matches within tolerance."
    }
  },
  "step:103": {
    "title": "Remove and recreate Qdrant with the same named volume",
    "overview": "Restart is not the strongest persistence check. Stop and remove the container, verify the original volume still exists, then instantiate a new server and require a different container ID.",
    "lines": [
      {
        "line": 86,
        "code": "docker stop \"$container\" >/dev/null",
        "explanation": "Stops the server container."
      },
      {
        "line": 87,
        "code": "docker rm \"$container\" >/dev/null",
        "explanation": "Removes the stopped container object."
      },
      {
        "line": 88,
        "code": "docker volume inspect \"$volume\" >/dev/null",
        "explanation": "Verifies that its named volume survived."
      },
      {
        "line": 89,
        "code": "start",
        "explanation": "Launches a replacement using the same volume."
      },
      {
        "line": 90,
        "code": "[[ \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" ]]",
        "explanation": "Requires a new underlying container identity."
      }
    ],
    "interview": {
      "question": "What remains after removing the first Qdrant container?",
      "answer": "The independently managed named storage volume and its persisted collection data."
    }
  },
  "step:104": {
    "title": "Verify count, provenance and lookup after recreation",
    "overview": "The new server is ready with a different ID. Inspect its existing collection, confirm its count and dimensions, and compare the source-aware lookup with the original hit.",
    "lines": [
      {
        "line": 91,
        "code": "after=\"$(uv run --locked qdrant-index inspect --url \"$base\" --model-dir \"$model_dir\")\"",
        "explanation": "Requests actual collection inspection from the replacement server."
      },
      {
        "line": 92,
        "code": "printf '%s\\n' \"$after\"",
        "explanation": "Prints the persisted database metadata."
      },
      {
        "line": 93,
        "code": "printf '%s' \"$after\" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); assert d[\"point_count\"]==3 and d[\"dimensions\"]==384; assert d[\"sample\"][\"file\"]==\"demo.pdf\"'",
        "explanation": "Requires three points, 384 dimensions and the source filename."
      },
      {
        "line": 94,
        "code": "python3 -I -c 'import json,sys; a,b=map(json.loads,sys.argv[1:]); assert abs(a.pop(\"score\")-b.pop(\"score\"))<0.0001 and a==b' \"$hit\" \"$(lookup)\"",
        "explanation": "Compares the fresh lookup with the original hit including score tolerance."
      },
      {
        "line": 95,
        "code": "echo \"PASS 6: new Qdrant container, same volume, same count and lookup\"",
        "explanation": "Reports the recreated-container persistence checkpoint."
      }
    ],
    "interview": {
      "question": "What shows the index survived container replacement rather than being rebuilt?",
      "answer": "Three points and the original source match are present after recreation, with no second seed command."
    }
  },
  "step:105": {
    "title": "Clean only disposable resources and report seven real checkpoints",
    "overview": "The database persisted through replacement and all checks passed. Remove only the uniquely named service container and its exercise volume, verify deletion, and preserve the reusable image cache.",
    "lines": [
      {
        "line": 97,
        "code": "docker stop \"$container\" >/dev/null",
        "explanation": "Stops the replacement container."
      },
      {
        "line": 98,
        "code": "docker rm \"$container\" >/dev/null",
        "explanation": "Removes the replacement container."
      },
      {
        "line": 99,
        "code": "docker volume rm \"$volume\" >/dev/null",
        "explanation": "Deletes its uniquely named exercise data volume."
      },
      {
        "line": 100,
        "code": "if docker container inspect \"$container\" >/dev/null 2>&1 || docker volume inspect \"$volume\" >/dev/null 2>&1; then",
        "explanation": "Checks whether either deleted object unexpectedly remains."
      },
      {
        "line": 101,
        "code": "echo \"Disposable resource remains\" >&2",
        "explanation": "Reports an explicit cleanup failure."
      },
      {
        "line": 102,
        "code": "exit 1",
        "explanation": "Exits unsuccessfully on remaining resources."
      },
      {
        "line": 103,
        "code": "fi",
        "explanation": "Ends the conditional cleanup check."
      },
      {
        "line": 104,
        "code": "trap - EXIT",
        "explanation": "Disarms the already completed cleanup trap."
      }
    ],
    "interview": {
      "question": "Why not delete all unused Docker volumes?",
      "answer": "Other projects may rely on their own persistent data; cleanup must target only the resources owned by this run."
    }
  },
  "step:106": {
    "title": "Report the actual service lifecycle verification summary",
    "overview": "All explicit cleanup and persistence assertions completed. Print the final checkpoint and total count so the integration runner can distinguish a real successful execution from a static expected transcript.",
    "lines": [
      {
        "line": 105,
        "code": "echo \"PASS 7: removed only disposable container and volume\"",
        "explanation": "Reports the verified cleanup checkpoint."
      },
      {
        "line": 106,
        "code": "echo \"7 real Qdrant service lifecycle checkpoints passed\"",
        "explanation": "Prints the completed real Qdrant lifecycle check count."
      }
    ],
    "interview": {
      "question": "How many real service lifecycle checkpoints must CI observe?",
      "answer": "Seven, covering readiness and isolation, seed, lookup, model refusal, restart, recreation and cleanup."
    }
  },
  "step:107": {
    "title": "Inspect the final authored source tree",
    "overview": "The new index code, test cases and real-service lifecycle script are complete. List the actual source files and verify that the expected modules exist before running the service test.",
    "lines": [
      {
        "code": "find src tests scripts -type f ! -path \"*/__pycache__/*\" | sort",
        "explanation": "Lists authored runtime, test and shell files."
      }
    ],
    "interview": {
      "question": "Why inspect source files rather than the generated database directory?",
      "answer": "The source tree describes the implementation, while generated database files belong to the local runtime."
    }
  },
  "step:108": {
    "title": "Check the integration script syntax",
    "overview": "Check the Bash script before creating any Docker resources. Syntax checking is useful but cannot prove readiness, actual network behavior or the persistence of a real Qdrant server.",
    "lines": [
      {
        "code": "bash -n scripts/service-cycle.sh",
        "explanation": "Parses the script without executing Docker commands."
      }
    ],
    "interview": {
      "question": "Does a successful Bash syntax check verify the service?",
      "answer": "No. The script must run against a real Docker engine to verify the service."
    }
  },
  "step:109": {
    "title": "Run the actual Docker-backed Qdrant lifecycle",
    "overview": "The real service integration now tests the pinned Qdrant image using the same prior model and point contract. Run on a Docker-capable host or the GitHub Actions runner.",
    "lines": [
      {
        "code": "bash scripts/service-cycle.sh",
        "explanation": "Launches Qdrant, seeds real vectors, verifies restart and recreation, then cleans its resources."
      }
    ],
    "interview": {
      "question": "When is server-backed persistence actually verified?",
      "answer": "When the real script passes on a Docker engine, not simply when the local disk tests pass."
    }
  },
  "step:110": {
    "title": "Inspect the finished persistent collection and actual lookup",
    "overview": "The local disk index now stores actual source-aware nodes and enforces its model contract. Compare fixture geometry, real BGE lookup, incompatible model refusal and the separate service integration.",
    "lines": [],
    "interview": {
      "question": "Why can a stored hit support later cited answers?",
      "answer": "Its original source hash, file, physical page, exact text and offsets remain attached to the point."
    }
  },
  "step:111": {
    "title": "Review your persistent vector index skills",
    "overview": "Use the confidence checklist to revisit model compatibility, stable point identity, actual LlamaIndex writes, exact collection counts and persistence. Practice both local and Docker modes before continuing.",
    "lines": [],
    "interview": {
      "question": "What does checking an item in the learning review measure?",
      "answer": "Your self-assessed ability to explain or reproduce a skill, not measured mastery."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — persist source embeddings instead of recomputing them",
    "intro": "A RAG pipeline needs to retain vectors and source evidence between application runs. Reuse the previous page-aware chunker and pinned BGE encoder; convert embedded source chunks into real LlamaIndex TextNodes and upsert them into a persistent Qdrant collection. Save the model contract, inspect actual points, reopen and query the same database, refuse incompatible models, then verify the real Qdrant server through Docker volume recreation.",
    "sections": [
      {
        "title": "The three database concepts",
        "text": "A collection groups compatible vector points. Each point has a Qdrant UUID, a vector and a payload. The payload retains the original chunk hash and page evidence; collection metadata records the full model identity, dimensions and schema. Seeding the same UUID again upserts instead of appending duplicates."
      },
      {
        "title": "Prerequisites and execution boundaries",
        "text": "Complete D02-M03, D02-M04 and D02-M19 in the same checkout. Python 3.12, uv 0.13.15, Bash/Git Bash and initial dependency/tokenizer caching; fixture needs no model weights. BGE needs the earlier pinned ONNX model download. Docker 28+ and curl are required for the real server exercise. Local disk Qdrant and BGE were executed here; all seven actual Docker service checks passed in GitHub Actions. The browser is an interactive static replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Define a persisted model/schema contract and stable point identity. → Adapt the original EmbeddedChunk to TextNode; preserve file, physical page, labels, span and text. → Create or validate named cosine vectors and real Qdrant collection metadata. → Upsert through LlamaIndex, inspect count and sample, and run a one-result persistence smoke lookup. → Prove disk reopen, actual BGE inference, duplicate prevention and mismatched model refusal. → Reuse M19 lifecycle for a pinned real Qdrant server, restart and recreate with the same volume."
      }
    ],
    "interview": {
      "question": "Why persist embeddings rather than recompute all document vectors for each question?",
      "answer": "A reusable index retains earlier embedding work and original source metadata for future searches."
    }
  }
};
