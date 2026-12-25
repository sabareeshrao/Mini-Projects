window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start beside the existing vector index and encoder packages, because this exercise builds a read-only retrieval layer using their real model and collection interfaces.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Displays the current working directory."
      }
    ],
    "interview": {
      "question": "Why start beside the earlier lessons?",
      "answer": "Their reusable Python packages are resolved through relative paths."
    }
  },
  "step:2": {
    "title": "Create the retrieval project",
    "overview": "Give the retrieval layer its own folder rather than modifying the M05 index. This separation lets later ranking and evaluation exercises import the same search implementation.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m06-dense-vector-retriever/project",
        "explanation": "Creates the independent project directory."
      }
    ],
    "interview": {
      "question": "Why separate retrieval from indexing?",
      "answer": "Indexing writes vectors; retrieval searches existing vectors without needing to write them."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "The project folder now exists. Enter it before creating Python source and dependency settings so file paths and local databases are resolved from the correct location.",
    "lines": [
      {
        "code": "cd ai-d02-m06-dense-vector-retriever/project",
        "explanation": "Moves the shell into the project folder."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The current working directory used by subsequent commands."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "The prior index and model depend on Python 3.12. Check the interpreter version first so our retrieval package uses the same compatible runtime environment.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python runtime version."
      }
    ],
    "interview": {
      "question": "Why keep the earlier Python version?",
      "answer": "It retains compatibility with the pinned upstream library versions."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Confirm the same dependency manager before installing the new package. A lockfile allows each learner to resolve the same tested versions of the model and database libraries.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the uv version."
      }
    ],
    "interview": {
      "question": "What does a dependency lockfile record?",
      "answer": "Exact resolved package versions and their sources."
    }
  },
  "step:6": {
    "title": "Create src/dense_vector_retriever",
    "overview": "Create the src/dense_vector_retriever folder for the reusable retrieval API and command. Keeping these separate makes the runnable implementation and its independently executed checks easier to identify.",
    "lines": [
      {
        "code": "mkdir -p src/dense_vector_retriever",
        "explanation": "Creates src/dense_vector_retriever including missing parents."
      }
    ],
    "interview": {
      "question": "What belongs inside src/dense_vector_retriever?",
      "answer": "The reusable retrieval api and command."
    }
  },
  "step:7": {
    "title": "Create tests",
    "overview": "Create the tests folder for the regression checks for retrieval. Keeping these separate makes the runnable implementation and its independently executed checks easier to identify.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates tests including missing parents."
      }
    ],
    "interview": {
      "question": "What belongs inside tests?",
      "answer": "The regression checks for retrieval."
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
  "step:9": {
    "title": "Keep generated artifacts outside Git",
    "overview": "The retrieval code reads data from locally persisted collections. Exclude generated databases, Python caches and environments so only the authored implementation and reproducible dependency lock are committed.",
    "lines": [
      {
        "line": 1,
        "code": "__pycache__/",
        "explanation": "Ignores compiled Python caches."
      },
      {
        "line": 2,
        "code": ".venv/",
        "explanation": "Ignores the virtual environment."
      },
      {
        "line": 3,
        "code": ".qdrant-index/",
        "explanation": "Ignores the local vector database."
      },
      {
        "line": 4,
        "code": ".pytest_cache/",
        "explanation": "Ignores test cache data."
      },
      {
        "line": 5,
        "code": "*.egg-info/",
        "explanation": "Ignores generated package metadata."
      }
    ],
    "interview": {
      "question": "Why exclude generated egg-info?",
      "answer": "It is package build metadata that is regenerated during installation."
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
  "step:11": {
    "title": "Define the retrieval distribution and reuse M05",
    "overview": "Describe the new Python distribution and its compatible interpreter. Depend directly on the existing document index, which already provides Qdrant, the adapter and the encoder dependencies.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts build-system settings."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the package build dependency."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools backend."
      },
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "line": 6,
        "code": "name = \"dense-vector-retriever\"",
        "explanation": "Names this distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its initial version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "line": 9,
        "code": "dependencies = [\"qdrant-document-index==0.1.0\"]",
        "explanation": "Depends on the already tested M05 package."
      }
    ],
    "interview": {
      "question": "Which earlier package supplies the persistent index?",
      "answer": "qdrant-document-index version 0.1.0."
    }
  },
  "step:12": {
    "title": "Register the retrieval command",
    "overview": "The new distribution can import the index library. Register an executable entry point for question search, then tell setuptools to find source modules in the new src directory.",
    "lines": [
      {
        "line": 11,
        "code": "[project.scripts]",
        "explanation": "Starts console command settings."
      },
      {
        "line": 12,
        "code": "dense-retrieve = \"dense_vector_retriever.cli:main\"",
        "explanation": "Maps dense-retrieve to its Python entry point."
      },
      {
        "line": 14,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "line": 15,
        "code": "where = [\"src\"]",
        "explanation": "Locates packages under src."
      }
    ],
    "interview": {
      "question": "What runs when dense-retrieve is invoked?",
      "answer": "The main function from dense_vector_retriever.cli."
    }
  },
  "step:13": {
    "title": "Resolve the previous local packages and test runner",
    "overview": "The command depends on our previous projects rather than duplicate copies. Describe their editable relative locations and pin pytest so the same code and tests are installed.",
    "lines": [
      {
        "line": 17,
        "code": "[tool.uv.sources]",
        "explanation": "Starts local uv source mappings."
      },
      {
        "line": 18,
        "code": "qdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }",
        "explanation": "Locates the previous Qdrant index."
      },
      {
        "line": 19,
        "code": "local-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }",
        "explanation": "Locates the local embedding package."
      },
      {
        "line": 20,
        "code": "document-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }",
        "explanation": "Locates original chunking functions."
      },
      {
        "line": 21,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Locates page ingestion records."
      },
      {
        "line": 22,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Locates the original corpus package."
      },
      {
        "line": 24,
        "code": "[dependency-groups]",
        "explanation": "Starts development dependencies."
      },
      {
        "line": 25,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for regression tests."
      }
    ],
    "interview": {
      "question": "Why use editable sibling dependencies?",
      "answer": "They import the actual earlier repository sources and preserve one shared implementation."
    }
  },
  "step:14": {
    "title": "Read back the package configuration",
    "overview": "Before writing the search classes, inspect the saved dependency file. This confirms the command name and all sibling paths are correct for a reproducible package install.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the saved package configuration."
      }
    ],
    "interview": {
      "question": "Does cat change pyproject.toml?",
      "answer": "No; it prints the existing contents."
    }
  },
  "file:src/dense_vector_retriever/__init__.py": {
    "title": "Create src/dense_vector_retriever/__init__.py",
    "overview": "Create the empty src/dense_vector_retriever/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/dense_vector_retriever/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/dense_vector_retriever/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:16": {
    "title": "Mark the read-only retrieval package",
    "overview": "The project metadata now points to a Python package. Create its documentation marker to communicate that this layer searches the existing M05 database rather than writing new data.",
    "lines": [
      {
        "line": 1,
        "code": "\"\"\"Read-only ranked retrieval over the persistent M05 document index.\"\"\"",
        "explanation": "Describes the purpose of this package."
      }
    ],
    "interview": {
      "question": "What does the package docstring describe?",
      "answer": "A read-only ranked retrieval layer over the previous persistent index."
    }
  },
  "file:src/dense_vector_retriever/retriever.py": {
    "title": "Create src/dense_vector_retriever/retriever.py",
    "overview": "Create the empty src/dense_vector_retriever/retriever.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/dense_vector_retriever/retriever.py",
        "explanation": "Creates an empty retriever.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/dense_vector_retriever/retriever.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:18": {
    "title": "Import the prior index and define the search limit",
    "overview": "Our package is ready, so import the actual query request class, existing encoder contract, embedding record and source hit type. Set a bounded maximum requested result count.",
    "lines": [
      {
        "line": 1,
        "code": "import math",
        "explanation": "Imports finite-number validation."
      },
      {
        "line": 2,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the dataclass decorator."
      },
      {
        "line": 4,
        "code": "from llama_index.core.vector_stores.types import VectorStoreQuery",
        "explanation": "Imports the actual LlamaIndex query record."
      },
      {
        "line": 5,
        "code": "from local_text_embedding.pipeline import Encoder",
        "explanation": "Imports the upstream encoder interface."
      },
      {
        "line": 6,
        "code": "from local_text_embedding.records import Embedding",
        "explanation": "Imports the typed embedding record."
      },
      {
        "line": 7,
        "code": "from qdrant_document_index.index import DocumentIndex, Hit",
        "explanation": "Imports the persistent index and source hit."
      },
      {
        "line": 9,
        "code": "MAX_K = 50",
        "explanation": "Defines the maximum accepted result count."
      }
    ],
    "interview": {
      "question": "What does top-k retrieval mean?",
      "answer": "Return at most k of the most similar stored items."
    }
  },
  "step:19": {
    "title": "Reject unsupported values of k",
    "overview": "With a maximum of fifty results defined, validate each requested k before starting an embedding calculation. Reject booleans, fractional values and integers outside the supported range.",
    "lines": [
      {
        "line": 12,
        "code": "def validate_k(k: int) -> None:",
        "explanation": "Defines the shared result-limit validator."
      },
      {
        "line": 13,
        "code": "if type(k) is not int or not 1 <= k <= MAX_K:",
        "explanation": "Requires a true integer in the accepted range."
      },
      {
        "line": 14,
        "code": "raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")",
        "explanation": "Reports the allowed bounds explicitly."
      }
    ],
    "interview": {
      "question": "Why check type(k) rather than just the range?",
      "answer": "Python booleans act like integers; a strict integer check also rejects floats and strings."
    }
  },
  "step:20": {
    "title": "Extend the source hit with a rank",
    "overview": "The requested result limit is validated. Reuse the earlier Hit so all original source fields stay intact, and add a one-based rank for each returned match.",
    "lines": [
      {
        "line": 17,
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the ranked record immutable."
      },
      {
        "line": 18,
        "code": "class RankedHit(Hit):",
        "explanation": "Extends the earlier evidence Hit record."
      },
      {
        "line": 19,
        "code": "rank: int",
        "explanation": "Adds the one-based rank."
      }
    ],
    "interview": {
      "question": "Why include rank as well as similarity?",
      "answer": "Rank indicates the result order; similarity records the measured closeness."
    }
  },
  "step:21": {
    "title": "Define a typed search response",
    "overview": "Now each hit can carry its rank. Define the complete response so callers receive the query, collection, full encoder identity, requested limit and ordered immutable evidence.",
    "lines": [
      {
        "line": 22,
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the response immutable."
      },
      {
        "line": 23,
        "code": "class SearchResponse:",
        "explanation": "Defines the typed response."
      },
      {
        "line": 24,
        "code": "question: str",
        "explanation": "Stores the normalized question string."
      },
      {
        "line": 25,
        "code": "collection: str",
        "explanation": "Stores the searched collection name."
      },
      {
        "line": 26,
        "code": "model_id: str",
        "explanation": "Stores the embedding model identity."
      },
      {
        "line": 27,
        "code": "k: int",
        "explanation": "Stores the requested result limit."
      },
      {
        "line": 28,
        "code": "hits: tuple[RankedHit, ...]",
        "explanation": "Stores the ordered immutable hit sequence."
      }
    ],
    "interview": {
      "question": "Why return a typed response rather than loose strings?",
      "answer": "It provides named, predictable fields that later evaluation and RAG components can reuse."
    }
  },
  "step:22": {
    "title": "Connect one index to a compatible encoder",
    "overview": "The response contract is defined. Configure the retriever with the persistent index and a query encoder, then reject their mismatch before the first question is ever embedded.",
    "lines": [
      {
        "line": 31,
        "code": "class DenseRetriever:",
        "explanation": "Defines the reusable dense retriever."
      },
      {
        "line": 32,
        "code": "def __init__(self, index: DocumentIndex, encoder: Encoder):",
        "explanation": "Receives the existing index and encoder."
      },
      {
        "line": 33,
        "code": "self.index = index",
        "explanation": "Retains the open index."
      },
      {
        "line": 34,
        "code": "self.encoder = encoder",
        "explanation": "Retains the injected encoder."
      },
      {
        "line": 35,
        "code": "if encoder.model_id != index.contract.model_id:",
        "explanation": "Checks exact encoder identity against the index contract."
      },
      {
        "line": 36,
        "code": "raise ValueError(\"Query encoder model identity mismatch.\")",
        "explanation": "Rejects different embedding spaces."
      }
    ],
    "interview": {
      "question": "Why compare encoder identity when constructing a retriever?",
      "answer": "Questions and stored vectors must use the same embedding space."
    }
  },
  "step:23": {
    "title": "Validate and embed a question in query mode",
    "overview": "The index and encoder are compatible. Validate the requested question and limit, strip only outer whitespace, and generate one query embedding using the earlier model’s query mode.",
    "lines": [
      {
        "line": 38,
        "code": "def search(self, question: str, k: int = 3) -> SearchResponse:",
        "explanation": "Defines text-based search with default k of three."
      },
      {
        "line": 39,
        "code": "validate_k(k)",
        "explanation": "Validates the requested result count."
      },
      {
        "line": 40,
        "code": "if not isinstance(question, str) or not question.strip():",
        "explanation": "Rejects non-string or whitespace-only questions."
      },
      {
        "line": 41,
        "code": "raise ValueError(\"Question must not be empty.\")",
        "explanation": "Raises an explicit empty question error."
      },
      {
        "line": 42,
        "code": "question = question.strip()",
        "explanation": "Removes leading and trailing whitespace."
      },
      {
        "line": 43,
        "code": "vector = self.encoder.encode(question, query=True)",
        "explanation": "Encodes the question once in query mode."
      }
    ],
    "interview": {
      "question": "What does query=True do for BGE?",
      "answer": "It uses the pinned search-query instruction prefix rather than the document encoding path."
    }
  },
  "step:24": {
    "title": "Return the question together with its retrieved evidence",
    "overview": "The question has become a model-compatible vector. Delegate to the typed vector search method and package its results with the original question and the exact collection identity.",
    "lines": [
      {
        "line": 44,
        "code": "hits = self.search_vector(vector, k)",
        "explanation": "Delegates to the vector search method."
      },
      {
        "line": 45,
        "code": "return SearchResponse(question, self.index.name,",
        "explanation": "Creates a response with question and collection."
      },
      {
        "line": 46,
        "code": "self.index.contract.model_id, k, hits)",
        "explanation": "Includes the model identity, requested limit and ranked hits."
      }
    ],
    "interview": {
      "question": "Why keep the question in the response?",
      "answer": "The caller can associate ranked evidence with the exact question that produced it."
    }
  },
  "step:25": {
    "title": "Request top-k from the actual Qdrant adapter",
    "overview": "The public question search delegates to vector retrieval. Recheck collection metadata, normalize the embedding against its model contract, then submit one bounded request through the actual LlamaIndex adapter.",
    "lines": [
      {
        "line": 48,
        "code": "def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:",
        "explanation": "Defines search for a precomputed embedding."
      },
      {
        "line": 49,
        "code": "validate_k(k)",
        "explanation": "Validates k even for direct vector callers."
      },
      {
        "line": 50,
        "code": "self.index.check_contract()",
        "explanation": "Checks the collection contract again."
      },
      {
        "line": 51,
        "code": "normalized = self.index.contract.vector(vector)",
        "explanation": "Checks model identity and dimensions, then normalizes."
      },
      {
        "line": 52,
        "code": "result = self.index.store.query(VectorStoreQuery(",
        "explanation": "Creates a real LlamaIndex vector query."
      },
      {
        "line": 53,
        "code": "query_embedding=normalized, similarity_top_k=k))",
        "explanation": "Passes the normalized vector and requested top-k."
      }
    ],
    "interview": {
      "question": "Where does nearest-neighbor retrieval actually happen?",
      "answer": "The LlamaIndex QdrantVectorStore sends the vector and similarity_top_k to Qdrant."
    }
  },
  "step:26": {
    "title": "Validate the returned nodes, scores and identifiers",
    "overview": "The database sends three corresponding lists of results. Before interpreting them, verify that each list exists, the counts align, no identifier repeats and no more than k arrived.",
    "lines": [
      {
        "line": 54,
        "code": "nodes, scores, ids = result.nodes, result.similarities, result.ids",
        "explanation": "Reads returned nodes, similarities and IDs."
      },
      {
        "line": 55,
        "code": "if nodes is None or scores is None or ids is None:",
        "explanation": "Detects a missing response component."
      },
      {
        "line": 56,
        "code": "raise ValueError(\"Incomplete vector store response.\")",
        "explanation": "Rejects an incomplete adapter result."
      },
      {
        "line": 57,
        "code": "if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):",
        "explanation": "Checks aligned counts, bounded length and unique IDs."
      },
      {
        "line": 58,
        "code": "raise ValueError(\"Invalid vector store result cardinality.\")",
        "explanation": "Rejects an inconsistent vector store result."
      }
    ],
    "interview": {
      "question": "What can happen if node IDs and scores have different lengths?",
      "answer": "A score could be associated with the wrong evidence or a result silently lost."
    }
  },
  "step:27": {
    "title": "Validate each retrieved point identity",
    "overview": "The result lists now have matching shapes. Iterate over all corresponding records, require each actual point ID to match its reconstructed node, and validate the original model and chunk identity.",
    "lines": [
      {
        "line": 60,
        "code": "matches = []",
        "explanation": "Creates a list for validated matches."
      },
      {
        "line": 61,
        "code": "for node, score, identifier in zip(nodes, scores, ids, strict=True):",
        "explanation": "Iterates over aligned lists and requires equal lengths."
      },
      {
        "line": 62,
        "code": "if identifier != node.node_id:",
        "explanation": "Checks the returned point ID matches the node."
      },
      {
        "line": 63,
        "code": "raise ValueError(\"Returned point identity mismatch.\")",
        "explanation": "Rejects inconsistent point identity."
      },
      {
        "line": 64,
        "code": "m = node.metadata",
        "explanation": "Reads the original node metadata."
      },
      {
        "line": 65,
        "code": "self.index.check_payload(identifier, m)",
        "explanation": "Reuses M05’s model and chunk identity checks."
      }
    ],
    "interview": {
      "question": "Why compare returned IDs and node IDs?",
      "answer": "They must refer to the same database point before its source evidence can be used."
    }
  },
  "step:28": {
    "title": "Verify file and physical page provenance",
    "overview": "Point identity is valid, but citations need trustworthy source coordinates. Require a real filename, a positive integer physical page number and a string representing the printed page label.",
    "lines": [
      {
        "line": 66,
        "code": "if (not isinstance(m.get(\"file\"), str) or not m[\"file\"].strip()",
        "explanation": "Requires a nonblank source filename."
      },
      {
        "line": 67,
        "code": "or type(m.get(\"page\")) is not int or m[\"page\"] < 1",
        "explanation": "Requires a positive integer physical page."
      },
      {
        "line": 68,
        "code": "or not isinstance(m.get(\"page_label\"), str)):",
        "explanation": "Requires a string printed page label."
      },
      {
        "line": 69,
        "code": "raise ValueError(\"Invalid stored source reference.\")",
        "explanation": "Rejects malformed source references."
      }
    ],
    "interview": {
      "question": "Why retain both page and page_label?",
      "answer": "Physical page identifies the PDF position; the printed label may differ."
    }
  },
  "step:29": {
    "title": "Check the exact retrieved character span",
    "overview": "The source reference is usable. Verify the actual returned text matches the length represented by its start and end offsets, refusing malformed or empty passages before ranking.",
    "lines": [
      {
        "line": 70,
        "code": "text = node.text",
        "explanation": "Reads the reconstructed node text."
      },
      {
        "line": 71,
        "code": "if (type(m.get(\"start\")) is not int or type(m.get(\"end\")) is not int",
        "explanation": "Requires integer character offsets."
      },
      {
        "line": 72,
        "code": "or m[\"start\"] < 0 or m[\"end\"] - m[\"start\"] != len(text)",
        "explanation": "Checks nonnegative start and exact span length."
      },
      {
        "line": 73,
        "code": "or not text.strip()):",
        "explanation": "Rejects whitespace-only text."
      },
      {
        "line": 74,
        "code": "raise ValueError(\"Invalid stored source span.\")",
        "explanation": "Raises a source span validation error."
      }
    ],
    "interview": {
      "question": "What does end minus start represent here?",
      "answer": "The length of the original stored passage in characters."
    }
  },
  "step:30": {
    "title": "Preserve valid cosine scores and evidence",
    "overview": "The passage coordinates are consistent. Require a finite cosine score within a tiny floating-point tolerance of the valid range, then retain the unchanged source and actual score.",
    "lines": [
      {
        "line": 75,
        "code": "if not math.isfinite(score) or not -1.000001 <= score <= 1.000001:",
        "explanation": "Rejects nonfinite or out-of-range cosine similarity."
      },
      {
        "line": 76,
        "code": "raise ValueError(\"Invalid cosine similarity.\")",
        "explanation": "Reports an invalid similarity."
      },
      {
        "line": 77,
        "code": "matches.append(Hit(identifier, m[\"node_id\"], m[\"file\"], m[\"page\"],",
        "explanation": "Creates an earlier Hit with source identity and location."
      },
      {
        "line": 78,
        "code": "m[\"page_label\"], m[\"start\"], m[\"end\"], text, float(score)))",
        "explanation": "Preserves page label, offsets, text and numeric score."
      }
    ],
    "interview": {
      "question": "Is cosine similarity a probability?",
      "answer": "No. It measures directional similarity and can range from minus one to one."
    }
  },
  "step:31": {
    "title": "Sort the returned set and assign one-based ranks",
    "overview": "Every candidate now has a valid source record and score. Sort returned candidates by descending similarity, break equal returned scores by point ID, and assign rank numbers.",
    "lines": [
      {
        "line": 80,
        "code": "matches.sort(key=lambda hit: (-hit.score, hit.point_id))",
        "explanation": "Sorts highest similarity first with a stable ID tiebreaker."
      },
      {
        "line": 81,
        "code": "return tuple(RankedHit(**vars(hit), rank=i)",
        "explanation": "Makes ranked hits from the immutable evidence fields."
      },
      {
        "line": 82,
        "code": "for i, hit in enumerate(matches, 1))",
        "explanation": "Enumerates results starting at rank one."
      }
    ],
    "interview": {
      "question": "How are equal scores ordered?",
      "answer": "By point ID within the returned set; Qdrant chooses membership at a tied cutoff."
    }
  },
  "file:src/dense_vector_retriever/cli.py": {
    "title": "Create src/dense_vector_retriever/cli.py",
    "overview": "Create the empty src/dense_vector_retriever/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/dense_vector_retriever/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/dense_vector_retriever/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:33": {
    "title": "Import command parsing and JSON utilities",
    "overview": "The reusable retrieval layer is ready. Add a small command-line wrapper that parses a question and options, serializes typed results, and manages the local database path.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports command-line argument parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "line": 3,
        "code": "import sys",
        "explanation": "Imports standard output and error utilities."
      },
      {
        "line": 4,
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass-to-dictionary conversion."
      },
      {
        "line": 5,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path support."
      }
    ],
    "interview": {
      "question": "What does asdict do?",
      "answer": "It converts a dataclass into a dictionary for serialization."
    }
  },
  "step:34": {
    "title": "Import existing model and database connectors",
    "overview": "The command needs the exact same encoders and client factory as M05. Reuse the existing imports so local disk and explicit loopback service behavior stay compatible.",
    "lines": [
      {
        "line": 7,
        "code": "from local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID",
        "explanation": "Imports the pinned BGE encoder and identity."
      },
      {
        "line": 8,
        "code": "from local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID",
        "explanation": "Imports the fixed geometry fixture."
      },
      {
        "line": 9,
        "code": "from qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse",
        "explanation": "Imports Qdrant connection and response errors."
      },
      {
        "line": 10,
        "code": "from qdrant_document_index.cli import make_client",
        "explanation": "Imports the actual M05 connection factory."
      },
      {
        "line": 11,
        "code": "from qdrant_document_index.index import Contract, DocumentIndex",
        "explanation": "Imports the contract and index types."
      },
      {
        "line": 13,
        "code": "from .retriever import DenseRetriever, validate_k",
        "explanation": "Imports the retriever and shared k validator."
      }
    ],
    "interview": {
      "question": "Why reuse make_client?",
      "answer": "It already handles disk or explicitly local HTTP Qdrant connections."
    }
  },
  "step:35": {
    "title": "Define the question, limit and index location",
    "overview": "We have the actual components needed to search. Declare one required question, a numeric result limit, mutually exclusive disk or HTTP storage options, and the target collection.",
    "lines": [
      {
        "line": 16,
        "code": "def main() -> int:",
        "explanation": "Defines the command entry point."
      },
      {
        "line": 17,
        "code": "parser = argparse.ArgumentParser(description=\"Rank existing Qdrant document chunks.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "line": 18,
        "code": "parser.add_argument(\"question\")",
        "explanation": "Requires a question argument."
      },
      {
        "line": 19,
        "code": "parser.add_argument(\"--k\", type=int, default=3)",
        "explanation": "Accepts integer k with a default of three."
      },
      {
        "line": 20,
        "code": "storage = parser.add_mutually_exclusive_group()",
        "explanation": "Creates exclusive storage options."
      },
      {
        "line": 21,
        "code": "storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))",
        "explanation": "Sets the disk index path default."
      },
      {
        "line": 22,
        "code": "storage.add_argument(\"--url\")",
        "explanation": "Allows an explicit local URL instead."
      },
      {
        "line": 23,
        "code": "parser.add_argument(\"--collection\", default=\"documents\")",
        "explanation": "Names the existing target collection."
      }
    ],
    "interview": {
      "question": "Why make disk and URL options mutually exclusive?",
      "answer": "A single retrieval must target one database connection, not two."
    }
  },
  "step:36": {
    "title": "Select fixture mode or pinned BGE artifacts",
    "overview": "The question and target database are defined. Require a choice between fixture geometry and real BGE model files so the returned results are not confused with model inference.",
    "lines": [
      {
        "line": 24,
        "code": "mode = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires an exclusive encoding mode."
      },
      {
        "line": 25,
        "code": "mode.add_argument(\"--fixture\", action=\"store_true\")",
        "explanation": "Enables sample fixture mode."
      },
      {
        "line": 26,
        "code": "mode.add_argument(\"--model-dir\", type=Path)",
        "explanation": "Accepts a directory of pinned BGE files."
      },
      {
        "line": 27,
        "code": "args = parser.parse_args()",
        "explanation": "Parses supplied arguments."
      },
      {
        "line": 28,
        "code": "client = None",
        "explanation": "Initializes the connection reference."
      }
    ],
    "interview": {
      "question": "When should the fixture encoder be used?",
      "answer": "Only for the known deterministic sample inputs and geometric checks."
    }
  },
  "step:37": {
    "title": "Open the existing compatible collection",
    "overview": "The CLI knows the intended database and model. Validate the request before allocating resources, select the correct contract, and open only an already-created M05 collection without seeding.",
    "lines": [
      {
        "line": 29,
        "code": "try:",
        "explanation": "Starts controlled error handling."
      },
      {
        "line": 30,
        "code": "validate_k(args.k)",
        "explanation": "Validates the requested k."
      },
      {
        "line": 31,
        "code": "if not args.question.strip():",
        "explanation": "Rejects blank questions before opening the database."
      },
      {
        "line": 32,
        "code": "raise ValueError(\"Question must not be empty.\")",
        "explanation": "Reports why the question is invalid."
      },
      {
        "line": 33,
        "code": "contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)",
        "explanation": "Chooses the exact fixture or BGE contract."
      },
      {
        "line": 34,
        "code": "client = make_client(args.path, args.url)",
        "explanation": "Opens the local client with the prior factory."
      },
      {
        "line": 35,
        "code": "index = DocumentIndex(client, args.collection, contract)",
        "explanation": "Opens the existing compatible index."
      }
    ],
    "interview": {
      "question": "Does this retrieval command create a missing collection?",
      "answer": "No. DocumentIndex defaults to create=False and reports that seeding is required."
    }
  },
  "step:38": {
    "title": "Run retrieval and report a machine-readable outcome",
    "overview": "After the collection is validated, load the requested encoder, run real retrieval, and emit structured JSON. Controlled errors go to stderr with a nonzero exit status.",
    "lines": [
      {
        "line": 36,
        "code": "encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)",
        "explanation": "Loads the selected model implementation."
      },
      {
        "line": 37,
        "code": "response = DenseRetriever(index, encoder).search(args.question, args.k)",
        "explanation": "Searches the requested question and k."
      },
      {
        "line": 38,
        "code": "print(json.dumps(asdict(response), indent=2, ensure_ascii=False))",
        "explanation": "Serializes the typed search response as JSON."
      },
      {
        "line": 39,
        "code": "except (ValueError, TypeError, OSError, RuntimeError, KeyError,",
        "explanation": "Catches validation, filesystem and runtime failures."
      },
      {
        "line": 40,
        "code": "ResponseHandlingException, UnexpectedResponse) as exc:",
        "explanation": "Includes expected Qdrant HTTP exceptions."
      },
      {
        "line": 41,
        "code": "print(f\"Error: {exc}\", file=sys.stderr)",
        "explanation": "Writes the failure message to stderr."
      },
      {
        "line": 42,
        "code": "return 1",
        "explanation": "Returns exit status one on failure."
      }
    ],
    "interview": {
      "question": "How does a caller distinguish failure from an empty result?",
      "answer": "Failures exit with status one and an error; empty success returns JSON containing an empty hits array."
    }
  },
  "step:39": {
    "title": "Close the client and expose the entry point",
    "overview": "The command can now return either JSON or an explicit error. Always close the opened client so subsequent commands can reopen the same persistent directory safely.",
    "lines": [
      {
        "line": 43,
        "code": "finally:",
        "explanation": "Starts cleanup that runs after success or failure."
      },
      {
        "line": 44,
        "code": "if client is not None:",
        "explanation": "Checks whether the client was opened."
      },
      {
        "line": 45,
        "code": "client.close()",
        "explanation": "Closes the client and releases resources."
      },
      {
        "line": 46,
        "code": "return 0",
        "explanation": "Returns success status zero."
      },
      {
        "line": 49,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether this module is executed directly."
      },
      {
        "line": 50,
        "code": "raise SystemExit(main())",
        "explanation": "Exits with the command’s returned status."
      }
    ],
    "interview": {
      "question": "Why close the local Qdrant client?",
      "answer": "It releases the disk-store lock and other resources for future processes."
    }
  },
  "step:40": {
    "title": "Install the locked retrieval package",
    "overview": "The typed search and command are ready. Install the locked package with the previous local index and model dependencies, using copy mode for independent tokenizer resources.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12 --link-mode copy",
        "explanation": "Installs the pinned environment and editable packages."
      }
    ],
    "interview": {
      "question": "Why use copy mode here?",
      "answer": "It keeps installed dependency resources independent of shared cache files."
    }
  },
  "step:41": {
    "title": "List the project files",
    "overview": "With dependencies installed, list the project directory and hidden files to distinguish authored Python modules from generated virtual environment files and the resolved dependency lock.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Lists visible and hidden directory entries."
      }
    ],
    "interview": {
      "question": "What does ls -a include?",
      "answer": "Hidden entries such as .gitignore and .venv."
    }
  },
  "step:42": {
    "title": "Find the authored Python modules",
    "overview": "The source tree is now runnable. Use find to locate the new Python modules rather than searching installed dependencies or files belonging to the previous indexing project.",
    "lines": [
      {
        "code": "find src -name \"*.py\"",
        "explanation": "Finds Python source files under src."
      }
    ],
    "interview": {
      "question": "Why restrict find to src?",
      "answer": "It avoids traversing the virtual environment and generated artifacts."
    }
  },
  "step:43": {
    "title": "Seed the earlier fixed-geometry index",
    "overview": "The retriever needs a previously stored collection, not newly fabricated vectors. Invoke M05’s existing seed command with the same fixed sample passages, creating a small predictable dataset.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index seed --fixture",
        "explanation": "Seeds the earlier fixture through the actual Qdrant index."
      }
    ],
    "interview": {
      "question": "Does dense-retrieve itself seed documents?",
      "answer": "No. Only the existing qdrant-index seed command prepares a collection."
    }
  },
  "step:44": {
    "title": "Retrieve two ranked fixture passages",
    "overview": "Three actual fixture points are stored. Query the known deterministic geometry with k equal to two, then compare the returned ranks, original page references and similarity values.",
    "lines": [
      {
        "code": "uv run --locked dense-retrieve \"fast database lookups\" --fixture --k 2",
        "explanation": "Runs real disk-mode top-two retrieval with the fixture encoder."
      }
    ],
    "interview": {
      "question": "Which physical page should the fixture rank first?",
      "answer": "demo.pdf physical page one, with cosine similarity 1.0."
    }
  },
  "step:45": {
    "title": "Request more matches than are available",
    "overview": "The top-two search returns exactly two hits. Request fifty from the same three-point collection to demonstrate that k is an upper bound, not a fabricated result count.",
    "lines": [
      {
        "code": "uv run --locked dense-retrieve \"fast database lookups\" --fixture --k 50",
        "explanation": "Requests up to fifty ranked matches."
      }
    ],
    "interview": {
      "question": "What if k exceeds the number of stored points?",
      "answer": "The database returns fewer results; here it returns three."
    }
  },
  "step:46": {
    "title": "Demonstrate the result-limit error",
    "overview": "The collection has three valid points, but callers can still submit invalid result limits. Request zero to demonstrate early validation, controlled stderr and a nonzero exit.",
    "lines": [
      {
        "code": "uv run --locked dense-retrieve \"fast database lookups\" --fixture --k 0",
        "explanation": "Runs an intentionally rejected search with k zero."
      }
    ],
    "interview": {
      "question": "What exit status indicates this validation failure?",
      "answer": "One; the command reports its allowed k range."
    }
  },
  "step:47": {
    "title": "Create a compatible but empty collection",
    "overview": "An empty collection differs from a rejected request. Use the earlier index constructor to create a compatible collection without writing any chunks, then release the client lock.",
    "lines": [
      {
        "code": "uv run --locked python -c 'from qdrant_client import QdrantClient; from qdrant_document_index.index import Contract, DocumentIndex; from local_text_embedding.fixture import FIXTURE_ID; c=QdrantClient(path=\".qdrant-index\"); DocumentIndex(c,\"empty\",Contract(FIXTURE_ID,3),create=True); c.close()'",
        "explanation": "Creates a model-checked collection without adding points."
      }
    ],
    "interview": {
      "question": "Is an empty compatible index a failure?",
      "answer": "No. The index exists and is compatible, but has no evidence to return."
    }
  },
  "step:48": {
    "title": "Query the empty compatible collection",
    "overview": "The empty collection exists with the same model identity and dimensions. Submit the valid fixture question and inspect the successful response containing an empty list rather than an error.",
    "lines": [
      {
        "code": "uv run --locked dense-retrieve \"fast database lookups\" --collection empty --fixture --k 3",
        "explanation": "Searches an empty but compatible collection."
      }
    ],
    "interview": {
      "question": "What distinguishes empty success from invalid k?",
      "answer": "Empty success returns JSON with hits []; invalid k returns an explicit error and exit one."
    }
  },
  "step:49": {
    "title": "Locate the previously downloaded BGE artifacts",
    "overview": "Fixture arithmetic verified the retrieval shape without a real language model. Reuse the earlier downloaded and checksum-verified BGE model so question wording can now vary naturally.",
    "lines": [
      {
        "code": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
        "explanation": "Sets the relative path to the existing model artifacts."
      }
    ],
    "interview": {
      "question": "Why not use the fixed geometry fixture for a paraphrase?",
      "answer": "The fixture accepts only known inputs; actual BGE can encode new wording."
    }
  },
  "step:50": {
    "title": "Seed three real BGE document vectors",
    "overview": "Use a separate model-compatible collection for real embeddings. Seed the very same three passages with the pinned BGE encoder so model identity and corpus stay constant.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index seed --collection documents_bge --model-dir \"$model_dir\"",
        "explanation": "Stores the actual 384-dimensional document embeddings through M05."
      }
    ],
    "interview": {
      "question": "Why use a separate collection for real BGE?",
      "answer": "The real model has a different identity and dimensions from the fixture."
    }
  },
  "step:51": {
    "title": "Search using wording close to the source",
    "overview": "The three original passages now have real BGE vectors. Search with a question using similar wording and inspect the actual top two ranked source passages and scores.",
    "lines": [
      {
        "code": "uv run --locked dense-retrieve \"How does a database index locate matching records quickly?\" --collection documents_bge --model-dir \"$model_dir\" --k 2",
        "explanation": "Embeds the exact-wording question and requests two real Qdrant matches."
      }
    ],
    "interview": {
      "question": "Which gold source page should rank first for this question?",
      "answer": "demo.pdf page one, the passage describing a database index."
    }
  },
  "step:52": {
    "title": "Search the same collection with a paraphrase",
    "overview": "The wording-based question returned the expected page. Change only the question’s phrasing while keeping the same model, source collection and k to observe actual semantic retrieval.",
    "lines": [
      {
        "code": "uv run --locked dense-retrieve \"How can a search find rows without examining every record?\" --collection documents_bge --model-dir \"$model_dir\" --k 2",
        "explanation": "Embeds an alternate wording and queries the unchanged collection."
      }
    ],
    "interview": {
      "question": "Did the paraphrase retrieve the gold page at rank one?",
      "answer": "Yes. It returned demo.pdf page one at cosine similarity 0.8071."
    }
  },
  "step:53": {
    "title": "Refuse an incompatible model at retrieval time",
    "overview": "Both actual BGE questions matched the expected original page. Attempt to search the same real-model collection using the fixture identity to demonstrate rejection before any query.",
    "lines": [
      {
        "code": "uv run --locked dense-retrieve \"fast database lookups\" --collection documents_bge --fixture --k 2",
        "explanation": "Attempts an invalid cross-model search without changing stored points."
      }
    ],
    "interview": {
      "question": "Why is an embedding mismatch an error rather than an empty list?",
      "answer": "Vectors from different embedding spaces cannot be compared meaningfully."
    }
  },
  "step:54": {
    "title": "Verify the collection was unchanged by retrieval",
    "overview": "The incompatible search was correctly refused. Inspect the same existing collection using M05 to verify that the three real vectors and source sample remain intact after these requests.",
    "lines": [
      {
        "code": "uv run --locked qdrant-index inspect --collection documents_bge --model-dir \"$model_dir\"",
        "explanation": "Reads the existing collection count and model metadata."
      }
    ],
    "interview": {
      "question": "What demonstrates that retrieval did not reseed the index?",
      "answer": "The same collection retains its three stored point IDs and model contract."
    }
  },
  "file:tests/test_retriever.py": {
    "title": "Create tests/test_retriever.py",
    "overview": "Create the empty tests/test_retriever.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_retriever.py",
        "explanation": "Creates an empty test_retriever.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_retriever.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:56": {
    "title": "Import the real database and regression-test tools",
    "overview": "The command demonstrations returned useful evidence. Start an automated suite with pytest, temporary Qdrant clients, the original fixture encoder and existing embedding types for reproducible verification.",
    "lines": [
      {
        "line": 1,
        "code": "from contextlib import closing",
        "explanation": "Imports automatic resource cleanup."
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
        "line": 5,
        "code": "from qdrant_client import QdrantClient",
        "explanation": "Imports the real Qdrant client."
      },
      {
        "line": 6,
        "code": "from qdrant_document_index.index import Contract, DocumentIndex",
        "explanation": "Imports the previous persistent index and contract."
      },
      {
        "line": 7,
        "code": "from local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks",
        "explanation": "Imports original geometry fixture inputs."
      },
      {
        "line": 8,
        "code": "from local_text_embedding.pipeline import embed_chunks",
        "explanation": "Imports the actual chunk embedding pipeline."
      },
      {
        "line": 9,
        "code": "from local_text_embedding.records import Embedding",
        "explanation": "Imports the typed query embedding."
      }
    ],
    "interview": {
      "question": "Why import closing for a Qdrant client?",
      "answer": "The client needs explicit close and does not implement the context manager protocol itself."
    }
  },
  "step:57": {
    "title": "Construct an isolated temporary collection",
    "overview": "Test utilities are imported. Define an isolated fixture with actual Qdrant disk storage under each test’s temporary path, closing the client when that particular test ends.",
    "lines": [
      {
        "line": 11,
        "code": "from dense_vector_retriever.retriever import DenseRetriever",
        "explanation": "Imports the production retriever."
      },
      {
        "line": 14,
        "code": "@pytest.fixture",
        "explanation": "Marks the setup as a pytest fixture."
      },
      {
        "line": 15,
        "code": "def index(tmp_path):",
        "explanation": "Accepts pytest’s private temporary folder."
      },
      {
        "line": 16,
        "code": "with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:",
        "explanation": "Opens a real disk client with explicit cleanup."
      },
      {
        "line": 17,
        "code": "yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)",
        "explanation": "Creates and yields a compatible empty index."
      }
    ],
    "interview": {
      "question": "Why create a separate disk path for each test?",
      "answer": "Tests cannot leave data or locks that interfere with other tests."
    }
  },
  "step:58": {
    "title": "Prepare three original embedded chunks for tests",
    "overview": "The base fixture provides an empty index. Define another fixture that inserts exactly the same three sample chunks using their actual upstream encoder, avoiding a simulated database.",
    "lines": [
      {
        "line": 20,
        "code": "@pytest.fixture",
        "explanation": "Declares a dependent pytest fixture."
      },
      {
        "line": 21,
        "code": "def seeded(index):",
        "explanation": "Receives the compatible empty index."
      },
      {
        "line": 22,
        "code": "index.add(embed_chunks(sample_chunks(), FixtureEncoder()))",
        "explanation": "Embeds and inserts the known original chunks."
      },
      {
        "line": 23,
        "code": "return index",
        "explanation": "Returns the seeded database index."
      }
    ],
    "interview": {
      "question": "What does the seeded fixture provide?",
      "answer": "A real, model-checked collection containing the three known sample points."
    }
  },
  "step:59": {
    "title": "Prove the ranked top-two hits and gold page",
    "overview": "The actual sample data is ready. Assert that two results are returned with ranks one and two, expected physical pages, actual cosine scores and unchanged provenance.",
    "lines": [
      {
        "line": 26,
        "code": "def test_top_two_gold_page_and_scores(seeded):",
        "explanation": "Defines the main top-two regression check."
      },
      {
        "line": 27,
        "code": "response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)",
        "explanation": "Runs the actual production search."
      },
      {
        "line": 28,
        "code": "assert response.k == 2 and response.model_id == FIXTURE_ID",
        "explanation": "Checks the requested limit and fixture identity."
      },
      {
        "line": 29,
        "code": "assert [hit.rank for hit in response.hits] == [1, 2]",
        "explanation": "Checks ranks are one and two."
      },
      {
        "line": 30,
        "code": "assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]",
        "explanation": "Checks original filenames and physical page numbers."
      },
      {
        "line": 31,
        "code": "assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])",
        "explanation": "Compares actual cosine scores with known geometry."
      },
      {
        "line": 32,
        "code": "assert response.hits[0].text == sample_chunks()[0].text",
        "explanation": "Checks original text content."
      },
      {
        "line": 33,
        "code": "assert response.hits[0].node_id == sample_chunks()[0].node_id",
        "explanation": "Checks the original source chunk hash."
      }
    ],
    "interview": {
      "question": "What gold-page assertion detects incorrect retrieval?",
      "answer": "The expected first hit must be demo.pdf physical page one."
    }
  },
  "step:60": {
    "title": "Check small and oversized valid requests",
    "overview": "The known top-two ranking is correct. Verify k equal to one returns a single gold hit, while k equal to fifty returns only the three available passages.",
    "lines": [
      {
        "line": 36,
        "code": "def test_limit_one(seeded):",
        "explanation": "Defines the one-result limit test."
      },
      {
        "line": 37,
        "code": "hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits",
        "explanation": "Queries with k equal to one."
      },
      {
        "line": 38,
        "code": "assert len(hits) == 1 and hits[0].page == 1",
        "explanation": "Requires one hit and the correct page."
      },
      {
        "line": 41,
        "code": "def test_k_larger_than_collection(seeded):",
        "explanation": "Defines the oversized-valid request test."
      },
      {
        "line": 42,
        "code": "hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits",
        "explanation": "Queries with the maximum accepted k."
      },
      {
        "line": 43,
        "code": "assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]",
        "explanation": "Requires just the three stored pages."
      }
    ],
    "interview": {
      "question": "Why test both k=1 and k=50?",
      "answer": "They verify the lower valid limit and behavior when the collection contains fewer than requested."
    }
  },
  "step:61": {
    "title": "Reject six forms of invalid k",
    "overview": "The valid boundaries work. Parameterize the invalid requests to exercise zero, negative, above maximum, Boolean, float and string values through the same typed public search method.",
    "lines": [
      {
        "line": 46,
        "code": "@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])",
        "explanation": "Runs the test once per invalid value."
      },
      {
        "line": 47,
        "code": "def test_reject_invalid_k(seeded, k):",
        "explanation": "Defines the parameterized regression test."
      },
      {
        "line": 48,
        "code": "with pytest.raises(ValueError, match=\"k must be\"):",
        "explanation": "Requires the explicit k validation error."
      },
      {
        "line": 49,
        "code": "DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)",
        "explanation": "Passes each invalid k directly to search."
      }
    ],
    "interview": {
      "question": "Why include True and a numeric string in invalid cases?",
      "answer": "They are not actual integers for this API, even if convertible to numbers."
    }
  },
  "step:62": {
    "title": "Distinguish valid empty results and blank questions",
    "overview": "Invalid result limits are rejected correctly. Now exercise a compatible collection that has no chunks and a blank question against a populated collection to distinguish two outcomes.",
    "lines": [
      {
        "line": 52,
        "code": "def test_empty_collection(index):",
        "explanation": "Defines the empty collection test."
      },
      {
        "line": 53,
        "code": "assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()",
        "explanation": "Requires an empty immutable hit sequence."
      },
      {
        "line": 54,
        "code": "assert index.count() == 0",
        "explanation": "Confirms the index still has no points."
      },
      {
        "line": 57,
        "code": "def test_blank_question(seeded):",
        "explanation": "Defines the blank question test."
      },
      {
        "line": 58,
        "code": "with pytest.raises(ValueError, match=\"Question must not be empty\"):",
        "explanation": "Requires the explicit question-validation failure."
      },
      {
        "line": 59,
        "code": "DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)",
        "explanation": "Submits a whitespace-only question."
      }
    ],
    "interview": {
      "question": "Should a valid empty collection raise an error?",
      "answer": "No; it produces an empty hit tuple while the original count remains zero."
    }
  },
  "step:63": {
    "title": "Normalize outer whitespace and refuse another model",
    "overview": "Empty and invalid inputs behave differently. Verify the public response strips only outer whitespace, then send a same-sized vector carrying a different embedding model identity to vector retrieval.",
    "lines": [
      {
        "line": 62,
        "code": "def test_strips_outer_whitespace(seeded):",
        "explanation": "Defines the whitespace check."
      },
      {
        "line": 63,
        "code": "response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)",
        "explanation": "Searches the original query with added spaces."
      },
      {
        "line": 64,
        "code": "assert response.question == QUERY",
        "explanation": "Requires the trimmed question in the response."
      },
      {
        "line": 67,
        "code": "def test_wrong_model_same_dimensions(seeded):",
        "explanation": "Defines the exact model identity test."
      },
      {
        "line": 68,
        "code": "retriever = DenseRetriever(seeded, FixtureEncoder())",
        "explanation": "Creates an otherwise compatible retriever."
      },
      {
        "line": 69,
        "code": "with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):",
        "explanation": "Expects the model identity mismatch."
      },
      {
        "line": 70,
        "code": "retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)",
        "explanation": "Passes a different model with identical vector length."
      }
    ],
    "interview": {
      "question": "Can vectors from different models be compared just because they have equal length?",
      "answer": "No. Equal dimensions do not establish a shared embedding space."
    }
  },
  "step:64": {
    "title": "Reject incorrect dimensions and zero direction",
    "overview": "Exact model identity is enforced. Verify the earlier contract also rejects a query vector of the wrong length and a zero vector that cannot have cosine direction.",
    "lines": [
      {
        "line": 73,
        "code": "def test_wrong_dimensions(seeded):",
        "explanation": "Defines the invalid dimensions test."
      },
      {
        "line": 74,
        "code": "retriever = DenseRetriever(seeded, FixtureEncoder())",
        "explanation": "Creates a compatible retriever."
      },
      {
        "line": 75,
        "code": "with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):",
        "explanation": "Requires the vector length error."
      },
      {
        "line": 76,
        "code": "retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)",
        "explanation": "Supplies a two-dimensional fixture vector."
      },
      {
        "line": 79,
        "code": "def test_zero_query(seeded):",
        "explanation": "Defines the zero vector test."
      },
      {
        "line": 80,
        "code": "with pytest.raises(ValueError, match=\"nonzero\"):",
        "explanation": "Requires the nonzero norm error."
      },
      {
        "line": 81,
        "code": "DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)",
        "explanation": "Supplies an all-zero query vector."
      }
    ],
    "interview": {
      "question": "Why reject an all-zero query vector?",
      "answer": "Its norm is zero, so cosine similarity has no defined direction."
    }
  },
  "step:65": {
    "title": "Reject an incompatible query encoder at construction",
    "overview": "Direct vector queries enforce model compatibility. Also verify the public question encoder itself is rejected immediately if its declared identity differs from that of the collection.",
    "lines": [
      {
        "line": 84,
        "code": "def test_wrong_encoder(seeded):",
        "explanation": "Defines the encoder compatibility test."
      },
      {
        "line": 85,
        "code": "encoder = FixtureEncoder()",
        "explanation": "Creates the fixture encoder."
      },
      {
        "line": 86,
        "code": "encoder.model_id = \"other:model\"",
        "explanation": "Changes its identity for the test."
      },
      {
        "line": 87,
        "code": "with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):",
        "explanation": "Expects the explicit constructor error."
      },
      {
        "line": 88,
        "code": "DenseRetriever(seeded, encoder)",
        "explanation": "Attempts to connect the mismatched encoder."
      }
    ],
    "interview": {
      "question": "Why validate the encoder before embedding the question?",
      "answer": "It avoids spending time on a vector that cannot be used with this index."
    }
  },
  "step:66": {
    "title": "Capture ranked evidence before closing a disk client",
    "overview": "The basic request contract is verified. Create another independent persistent database, seed its original documents and record an actual search result before releasing the first client.",
    "lines": [
      {
        "line": 91,
        "code": "def test_reopen_without_writing(tmp_path):",
        "explanation": "Defines the independent reopen test."
      },
      {
        "line": 92,
        "code": "folder = str(tmp_path / \"persisted\")",
        "explanation": "Chooses a private persistent directory."
      },
      {
        "line": 93,
        "code": "contract = Contract(FIXTURE_ID, 3)",
        "explanation": "Defines the matching fixture model contract."
      },
      {
        "line": 94,
        "code": "with closing(QdrantClient(path=folder)) as client:",
        "explanation": "Opens the first client with explicit close."
      },
      {
        "line": 95,
        "code": "original = DocumentIndex(client, \"docs\", contract, create=True)",
        "explanation": "Creates the dedicated existing collection."
      },
      {
        "line": 96,
        "code": "original.add(embed_chunks(sample_chunks(), FixtureEncoder()))",
        "explanation": "Writes the original three sample chunks."
      },
      {
        "line": 97,
        "code": "before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)",
        "explanation": "Captures the full initial ranked response."
      }
    ],
    "interview": {
      "question": "Why preserve the first response before closing the client?",
      "answer": "It creates a baseline for comparison after reopening the persisted collection."
    }
  },
  "step:67": {
    "title": "Reopen and compare source evidence with score tolerance",
    "overview": "The first disk client is closed. Reopen the same collection without writing, compare every ranked evidence field exactly, and compare floating-point scores using a numeric tolerance.",
    "lines": [
      {
        "line": 98,
        "code": "with closing(QdrantClient(path=folder)) as client:",
        "explanation": "Opens a fresh client on the original directory."
      },
      {
        "line": 99,
        "code": "reopened = DocumentIndex(client, \"docs\", contract)",
        "explanation": "Opens the existing collection without creating it."
      },
      {
        "line": 100,
        "code": "after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)",
        "explanation": "Runs the identical search again."
      },
      {
        "line": 101,
        "code": "assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]",
        "explanation": "Compares every nonscore field exactly."
      },
      {
        "line": 102,
        "code": "assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])",
        "explanation": "Compares actual scores with floating-point tolerance."
      },
      {
        "line": 103,
        "code": "assert reopened.count() == 3",
        "explanation": "Confirms the stored point count is unchanged."
      }
    ],
    "interview": {
      "question": "Why allow tiny score differences across disk reopening?",
      "answer": "Floating-point rounding may change slightly while the source, ordering and meaningful similarity remain unchanged."
    }
  },
  "step:68": {
    "title": "Verify missing collections are not created during reads",
    "overview": "The reopen test confirms no reseeding is needed. Attempt to construct an index for a missing collection in a fresh database and prove it is not implicitly created.",
    "lines": [
      {
        "line": 106,
        "code": "def test_missing_collection_is_not_created(tmp_path):",
        "explanation": "Defines the missing collection test."
      },
      {
        "line": 107,
        "code": "with closing(QdrantClient(path=str(tmp_path / \"missing\"))) as client:",
        "explanation": "Opens an independent local client."
      },
      {
        "line": 108,
        "code": "with pytest.raises(ValueError, match=\"Collection not found\"):",
        "explanation": "Expects the explicit collection-not-found error."
      },
      {
        "line": 109,
        "code": "DocumentIndex(client, \"absent\", Contract(FIXTURE_ID, 3))",
        "explanation": "Tries opening without the creation flag."
      },
      {
        "line": 110,
        "code": "assert not client.collection_exists(\"absent\")",
        "explanation": "Asserts no collection was created."
      }
    ],
    "interview": {
      "question": "What happens when an index collection is missing?",
      "answer": "The existing constructor reports that seeding is required and leaves the collection absent."
    }
  },
  "step:69": {
    "title": "Order equal returned scores by point ID",
    "overview": "The missing collection guard is verified. Insert three deliberately tied vectors, request the full returned set, and require equal scores to be ordered by their IDs.",
    "lines": [
      {
        "line": 113,
        "code": "def test_tied_scores_order_within_returned_set(index):",
        "explanation": "Defines a tie-ordering test."
      },
      {
        "line": 114,
        "code": "items = embed_chunks(sample_chunks(), FixtureEncoder())",
        "explanation": "Builds the original sample embedded records."
      },
      {
        "line": 115,
        "code": "items = [replace(item, embedding=items[0].embedding) for item in items]",
        "explanation": "Gives each record the same vector for this test."
      },
      {
        "line": 116,
        "code": "index.add(items)",
        "explanation": "Inserts the tied items into real Qdrant."
      },
      {
        "line": 117,
        "code": "hits = DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits",
        "explanation": "Retrieves all three matches."
      },
      {
        "line": 118,
        "code": "assert [hit.point_id for hit in hits] == sorted(hit.point_id for hit in hits)",
        "explanation": "Checks ascending IDs because scores are identical."
      },
      {
        "line": 119,
        "code": "assert [hit.score for hit in hits] == pytest.approx([1, 1, 1])",
        "explanation": "Checks each score equals one within tolerance."
      }
    ],
    "interview": {
      "question": "What does this tie test guarantee?",
      "answer": "Within the returned set, identical scores are ordered by point ID."
    }
  },
  "step:70": {
    "title": "Reject a deliberately incomplete adapter response",
    "overview": "Actual database ranking is working. Inject one malformed response at the library boundary with absent result lists to verify our defensive validation catches missing adapter data.",
    "lines": [
      {
        "line": 122,
        "code": "def test_reject_incomplete_adapter_results(seeded, monkeypatch):",
        "explanation": "Defines a targeted malformed response test."
      },
      {
        "line": 123,
        "code": "from llama_index.core.vector_stores.types import VectorStoreQueryResult",
        "explanation": "Imports the real adapter result type."
      },
      {
        "line": 124,
        "code": "monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: VectorStoreQueryResult())",
        "explanation": "Injects a response with missing lists."
      },
      {
        "line": 125,
        "code": "with pytest.raises(ValueError, match=\"Incomplete vector store response\"):",
        "explanation": "Expects the incomplete response error."
      },
      {
        "line": 126,
        "code": "DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)",
        "explanation": "Runs search through the production retriever."
      }
    ],
    "interview": {
      "question": "Does this one test simulate a successful database search?",
      "answer": "No. It injects a malformed adapter result specifically to exercise defensive validation."
    }
  },
  "step:71": {
    "title": "Reject score and identifier count mismatches",
    "overview": "Absent response fields are caught. Now inject a response with one score but no nodes or IDs to ensure the retriever never pairs unrelated data or loses evidence.",
    "lines": [
      {
        "line": 129,
        "code": "def test_reject_misaligned_adapter_results(seeded, monkeypatch):",
        "explanation": "Defines the mismatched result test."
      },
      {
        "line": 130,
        "code": "from llama_index.core.vector_stores.types import VectorStoreQueryResult",
        "explanation": "Imports the real adapter result type."
      },
      {
        "line": 131,
        "code": "bad = VectorStoreQueryResult(nodes=[], similarities=[0.9], ids=[])",
        "explanation": "Creates intentionally misaligned result lists."
      },
      {
        "line": 132,
        "code": "monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: bad)",
        "explanation": "Injects the malformed result for this test."
      },
      {
        "line": 133,
        "code": "with pytest.raises(ValueError, match=\"result cardinality\"):",
        "explanation": "Requires the result-cardinality error."
      },
      {
        "line": 134,
        "code": "DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)",
        "explanation": "Exercises the public search method."
      }
    ],
    "interview": {
      "question": "Why require equal lengths of nodes, scores and IDs?",
      "answer": "Each result must preserve an aligned node, score and database identity."
    }
  },
  "step:72": {
    "title": "Reject invalid physical page evidence",
    "overview": "Response shape is validated. Retrieve a genuine node and intentionally replace its physical page with zero at the test boundary; assert that malformed citation coordinates are rejected.",
    "lines": [
      {
        "line": 137,
        "code": "def test_reject_malformed_source_reference(seeded, monkeypatch):",
        "explanation": "Defines a source-reference validation test."
      },
      {
        "line": 138,
        "code": "from llama_index.core.vector_stores.types import VectorStoreQuery",
        "explanation": "Imports the real vector query request."
      },
      {
        "line": 139,
        "code": "real = seeded.store.query(VectorStoreQuery(query_embedding=[0.6, 0.8, 0], similarity_top_k=1))",
        "explanation": "Gets an actual database result for the test."
      },
      {
        "line": 140,
        "code": "real.nodes[0].metadata[\"page\"] = 0",
        "explanation": "Deliberately corrupts its physical page."
      },
      {
        "line": 141,
        "code": "monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: real)",
        "explanation": "Injects the altered response."
      },
      {
        "line": 142,
        "code": "with pytest.raises(ValueError, match=\"Invalid stored source reference\"):",
        "explanation": "Requires the invalid source reference error."
      },
      {
        "line": 143,
        "code": "DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1)",
        "explanation": "Runs search through the production retriever."
      }
    ],
    "interview": {
      "question": "Can physical PDF page zero be returned as evidence?",
      "answer": "No. Physical page numbers start at one in the upstream page records."
    }
  },
  "step:73": {
    "title": "Reject nonfinite returned similarity",
    "overview": "The original page reference must be valid. Also replace one real response score with NaN to verify a nonfinite value cannot participate in ranking or JSON evidence.",
    "lines": [
      {
        "line": 146,
        "code": "def test_reject_nonfinite_score(seeded, monkeypatch):",
        "explanation": "Defines the invalid-score regression test."
      },
      {
        "line": 147,
        "code": "from llama_index.core.vector_stores.types import VectorStoreQuery",
        "explanation": "Imports the actual vector query request."
      },
      {
        "line": 148,
        "code": "real = seeded.store.query(VectorStoreQuery(query_embedding=[0.6, 0.8, 0], similarity_top_k=1))",
        "explanation": "Retrieves one genuine point for the test."
      },
      {
        "line": 149,
        "code": "real.similarities[0] = float(\"nan\")",
        "explanation": "Replaces the score with not-a-number."
      },
      {
        "line": 150,
        "code": "monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: real)",
        "explanation": "Injects the malformed response."
      },
      {
        "line": 151,
        "code": "with pytest.raises(ValueError, match=\"Invalid cosine similarity\"):",
        "explanation": "Requires the invalid cosine similarity error."
      },
      {
        "line": 152,
        "code": "DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1)",
        "explanation": "Exercises the production search path."
      }
    ],
    "interview": {
      "question": "Why reject NaN similarity?",
      "answer": "It is not a meaningful finite cosine score and prevents reliable ranking."
    }
  },
  "step:74": {
    "title": "Run the 23 retrieval regression tests",
    "overview": "The suite covers genuine ranking, persistence and validation plus controlled adapter corruption. Run all twenty-three regression cases to independently verify the typed retrieval behavior before reviewing results.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the actual retrieval pytest regression suite."
      }
    ],
    "interview": {
      "question": "Which cases use actual Qdrant storage?",
      "answer": "All seeded and empty fixtures query real local Qdrant; four tests inject malformed adapter responses."
    }
  },
  "step:75": {
    "title": "Inspect the finished ranked document retriever",
    "overview": "The retrieval layer returns ranked original evidence for exact wording and paraphrased questions. Inspect the captured real results, compare scores and validate the successful test summary.",
    "lines": [],
    "interview": {
      "question": "What evidence should a later answer generator receive?",
      "answer": "Original passage text, source page and identity, rank and similarity."
    }
  },
  "step:76": {
    "title": "Review your dense retrieval skills",
    "overview": "Use this learner-controlled checklist to revisit model identity, top-k validation, source preservation, exact and paraphrased searches, empty results and the independent tests before continuing to the benchmark.",
    "lines": [],
    "interview": {
      "question": "What should you be able to explain before the next project?",
      "answer": "How a query vector retrieves ranked source chunks with a validated model and result limit."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — retrieve ranked evidence for one question",
    "intro": "A RAG system first needs to find relevant document passages, even when a question uses different wording. Reuse D02-M05’s persisted collection and D02-M04’s actual BGE encoder. Encode one question, query Qdrant for the nearest k chunks through LlamaIndex, then return ranked passage text with cosine scores and original file/page coordinates. Compare close wording and a paraphrase without reseeding.",
    "sections": [
      {
        "title": "Top-k and cosine similarity",
        "text": "Each stored point contains an embedding and source evidence. Qdrant compares the question direction to stored vectors, returns at most k matches, and supplies actual cosine scores. Rank one is the highest-scoring returned chunk."
      },
      {
        "title": "Prerequisites and execution boundaries",
        "text": "Complete D02-M03, D02-M04 and D02-M05 in the same checkout. Python 3.12, uv 0.13.15, Bash/Git Bash, initial dependency and tokenizer caching. Fixture mode needs no model weights; real query encoding uses the previously pinned BGE artifacts. The new retrieval layer was tested using actual Qdrant local disk mode; M05 separately verified server persistence. This browser shows a static, interactive replay, not a running database."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the persistent index and encoder interfaces. → Validate the result limit and question; define typed ranked hits. → Request top-k from real Qdrant and preserve original source metadata. → Compare exact and paraphrased BGE queries against the same collection. → Handle empty collections, invalid limits and incompatible models; run real regression tests."
      }
    ],
    "interview": {
      "question": "What is dense vector retrieval?",
      "answer": "Finding stored chunks whose numeric embedding directions are most similar to the query embedding."
    }
  }
};
