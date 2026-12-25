window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the Mini-Projects checkout",
    "overview": "Begin in the repository containing the previous PDF, chunking, and retrieval projects. We will build keyword search over exactly those existing chunks rather than start over.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "Why keep the previous projects in the same checkout?",
      "answer": "This lesson imports their actual packages using relative paths."
    }
  },
  "step:2": {
    "title": "Create the keyword retrieval project",
    "overview": "Create a new project folder for keyword retrieval. Keeping it separate allows the next hybrid search lesson to import both independent retrievers without overwriting previous behavior.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m08-bm25-keyword-retriever/project",
        "explanation": "Creates the separate project directory."
      }
    ],
    "interview": {
      "question": "Why separate the keyword and dense implementations?",
      "answer": "They use different retrieval signals and can later be combined without changing either implementation."
    }
  },
  "step:3": {
    "title": "Enter the keyword project",
    "overview": "The directory exists, so enter it before creating files. Subsequent commands will use paths relative to this separate package rather than accidentally changing the earlier dense retriever.",
    "lines": [
      {
        "code": "cd ai-d02-m08-bm25-keyword-retriever/project",
        "explanation": "Changes the shell working directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "It sets the current working directory used by relative paths."
    }
  },
  "step:4": {
    "title": "Confirm Python version",
    "overview": "Confirm the interpreter used by the earlier packages. Matching their Python version avoids compatibility surprises when the new lexical search module imports the previous chunk and record types.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the current Python version."
      }
    ],
    "interview": {
      "question": "Which Python version does this package require?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Confirm uv version",
    "overview": "The interpreter is ready. Check the dependency manager so we can resolve and install the real BM25 library with the same pinned versions used by earlier projects.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "What does a lock file record?",
      "answer": "Exact resolved dependency versions and distribution hashes for reproducible installation."
    }
  },
  "step:6": {
    "title": "Create src/bm25_keyword_retriever",
    "overview": "Create src/bm25_keyword_retriever for the new Python package. Separating the authored source, regression tests and actual result artifacts lets us inspect each part of this retrieval experiment independently.",
    "lines": [
      {
        "code": "mkdir -p src/bm25_keyword_retriever",
        "explanation": "Creates src/bm25_keyword_retriever and any missing parent directories."
      }
    ],
    "interview": {
      "question": "What belongs in src/bm25_keyword_retriever?",
      "answer": "The new python package."
    }
  },
  "step:7": {
    "title": "Create tests",
    "overview": "Create tests for automated regression tests. Separating the authored source, regression tests and actual result artifacts lets us inspect each part of this retrieval experiment independently.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates tests and any missing parent directories."
      }
    ],
    "interview": {
      "question": "What belongs in tests?",
      "answer": "Automated regression tests."
    }
  },
  "step:8": {
    "title": "Create results",
    "overview": "Create results for captured comparison reports. Separating the authored source, regression tests and actual result artifacts lets us inspect each part of this retrieval experiment independently.",
    "lines": [
      {
        "code": "mkdir -p results",
        "explanation": "Creates results and any missing parent directories."
      }
    ],
    "interview": {
      "question": "What belongs in results?",
      "answer": "Captured comparison reports."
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
    "title": "Exclude generated local files",
    "overview": "Prepare Git to retain authored files and verified reports while excluding the local environment and generated caches. A scratch report can be recreated after running the corpus comparison.",
    "lines": [
      {
        "line": 1,
        "code": "__pycache__/",
        "explanation": "Ignores Python bytecode."
      },
      {
        "line": 2,
        "code": ".venv/",
        "explanation": "Ignores the local environment."
      },
      {
        "line": 3,
        "code": ".pytest_cache/",
        "explanation": "Ignores pytest cache."
      },
      {
        "line": 4,
        "code": "*.egg-info/",
        "explanation": "Ignores generated package metadata."
      },
      {
        "line": 5,
        "code": "bm25-report.json",
        "explanation": "Ignores the scratch report."
      }
    ],
    "interview": {
      "question": "Why ignore the local virtual environment?",
      "answer": "Its dependencies can be installed from the lock file; it is not portable source."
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
    "title": "Define the package build and identity",
    "overview": "Now describe the installable keyword package using the same build system and interpreter range as the earlier lessons. The package will expose a separate keyword search command.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Begins build settings."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools for builds."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Names the build backend."
      },
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Begins project metadata."
      },
      {
        "line": 6,
        "code": "name = \"bm25-keyword-retriever\"",
        "explanation": "Names the distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Assigns the package version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "line": 9,
        "code": "dependencies = [",
        "explanation": "Begins dependency declarations."
      }
    ],
    "interview": {
      "question": "What is the distribution name?",
      "answer": "bm25-keyword-retriever."
    }
  },
  "step:13": {
    "title": "Pin BM25 and register the console command",
    "overview": "The package identity is ready. Pin the actual LlamaIndex BM25 implementation and reuse the previous benchmark package, then expose our own console entry point for local search.",
    "lines": [
      {
        "line": 10,
        "code": "\"chunk-size-benchmark==0.1.0\",",
        "explanation": "Reuses M07 benchmark and its transitive packages."
      },
      {
        "line": 11,
        "code": "\"llama-index-retrievers-bm25==0.9.0\",",
        "explanation": "Pins the real BM25 retriever."
      },
      {
        "line": 12,
        "code": "]",
        "explanation": "Closes the dependency list."
      },
      {
        "line": 14,
        "code": "[project.scripts]",
        "explanation": "Begins command declarations."
      },
      {
        "line": 15,
        "code": "keyword-search = \"bm25_keyword_retriever.cli:main\"",
        "explanation": "Maps keyword-search to cli.main."
      },
      {
        "line": 17,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Begins package discovery settings."
      },
      {
        "line": 18,
        "code": "where = [\"src\"]",
        "explanation": "Finds packages inside src."
      }
    ],
    "interview": {
      "question": "Which library performs the lexical ranking?",
      "answer": "llama-index-retrievers-bm25 version 0.9.0."
    }
  },
  "step:14": {
    "title": "Link the actual preceding projects",
    "overview": "The dependency declarations name the reusable packages. Map each distribution to its existing repository source so our lexical implementation uses the exact same chunks and typed dense interface.",
    "lines": [
      {
        "line": 20,
        "code": "[tool.uv.sources]",
        "explanation": "Begins local dependency mappings."
      },
      {
        "line": 21,
        "code": "chunk-size-benchmark = { path = \"../../ai-d02-m07-chunk-size-benchmark/project\", editable = true }",
        "explanation": "Locates benchmark and gold evaluation."
      },
      {
        "line": 22,
        "code": "dense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }",
        "explanation": "Locates dense retrieval."
      },
      {
        "line": 23,
        "code": "qdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }",
        "explanation": "Locates Qdrant identity and store."
      },
      {
        "line": 24,
        "code": "local-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }",
        "explanation": "Locates pinned BGE embeddings."
      },
      {
        "line": 25,
        "code": "document-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }",
        "explanation": "Locates token-based chunking."
      },
      {
        "line": 26,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Locates page-aware ingestion."
      },
      {
        "line": 27,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Locates source corpus verification."
      }
    ],
    "interview": {
      "question": "Why use the sibling package paths?",
      "answer": "They import the actual earlier implementation rather than reconstructing the same concepts."
    }
  },
  "step:15": {
    "title": "Pin the test runner",
    "overview": "Our library dependencies are mapped. Add the same pytest version to the development group so the tests can verify input guards, keyword ranks, and evidence preservation automatically.",
    "lines": [
      {
        "line": 29,
        "code": "[dependency-groups]",
        "explanation": "Begins development packages."
      },
      {
        "line": 30,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the verified pytest version."
      }
    ],
    "interview": {
      "question": "Does the search command need pytest at runtime?",
      "answer": "No. pytest is used to execute development tests."
    }
  },
  "step:16": {
    "title": "Inspect the package settings",
    "overview": "Inspect the configuration after saving it. Check the new BM25 library, entry point and local source paths before creating the retrieval modules that rely on these dependencies.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the package configuration."
      }
    ],
    "interview": {
      "question": "What can you check with cat before installation?",
      "answer": "That declared dependencies, paths and the console entry point match the intended package."
    }
  },
  "file:src/bm25_keyword_retriever/__init__.py": {
    "title": "Create src/bm25_keyword_retriever/__init__.py",
    "overview": "Create the empty src/bm25_keyword_retriever/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/bm25_keyword_retriever/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/bm25_keyword_retriever/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:18": {
    "title": "Describe the package purpose",
    "overview": "The package settings are complete. Introduce its Python package marker with a short description that clearly distinguishes this keyword retriever from our previously implemented dense vector search.",
    "lines": [
      {
        "line": 1,
        "code": "\"\"\"Keyword retrieval over the earlier page-aware chunks.\"\"\"",
        "explanation": "Documents the purpose of the package."
      }
    ],
    "interview": {
      "question": "What is keyword retrieval?",
      "answer": "Ranking document text by matching query terms, rather than comparing embedding vectors."
    }
  },
  "file:src/bm25_keyword_retriever/retriever.py": {
    "title": "Create src/bm25_keyword_retriever/retriever.py",
    "overview": "Create the empty src/bm25_keyword_retriever/retriever.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/bm25_keyword_retriever/retriever.py",
        "explanation": "Creates an empty retriever.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/bm25_keyword_retriever/retriever.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:20": {
    "title": "Import existing records and the BM25 library",
    "overview": "The package is ready for its core module. Reuse the typed ranked hit, source chunk and point identity from earlier projects, then import the real LlamaIndex retriever.",
    "lines": [
      {
        "line": 1,
        "code": "import math",
        "explanation": "Imports finite-score validation."
      },
      {
        "line": 2,
        "code": "from dataclasses import asdict, dataclass",
        "explanation": "Imports dataclass conversion and definition."
      },
      {
        "line": 4,
        "code": "from dense_vector_retriever.retriever import RankedHit, validate_k",
        "explanation": "Reuses the ranked-hit type and k validation."
      },
      {
        "line": 5,
        "code": "from document_chunker.chunk import Chunk",
        "explanation": "Imports the original chunk record."
      },
      {
        "line": 6,
        "code": "from llama_index.core.schema import TextNode",
        "explanation": "Imports the LlamaIndex text node."
      },
      {
        "line": 7,
        "code": "from llama_index.retrievers.bm25 import BM25Retriever",
        "explanation": "Imports the actual BM25 implementation."
      },
      {
        "line": 8,
        "code": "from qdrant_document_index.index import point_id",
        "explanation": "Reuses deterministic vector point identity."
      }
    ],
    "interview": {
      "question": "What is a TextNode?",
      "answer": "A LlamaIndex record carrying a text passage, metadata and an identifier."
    }
  },
  "step:21": {
    "title": "Keep compound identifiers as exact terms",
    "overview": "BM25 ranks terms using word frequency, rarity and passage length. Define a tokenizer pattern that keeps codes like ERR-42 intact instead of separating their shared prefix.",
    "lines": [
      {
        "line": 10,
        "code": "TOKEN_PATTERN = r\"(?u)\\b\\w+(?:[-.]\\w+)*\\b\"",
        "explanation": "Matches word characters with internal hyphens or dots."
      },
      {
        "line": 11,
        "code": "POLICY = \"en-stopwords-lower-no-stem-compound-v1\"",
        "explanation": "Names the explicit lexical tokenization policy."
      }
    ],
    "interview": {
      "question": "Why keep ERR-42 as one token?",
      "answer": "Splitting the identifier could match another code such as ERR-43 just because both contain ERR."
    }
  },
  "step:22": {
    "title": "Validate original chunk provenance",
    "overview": "The token policy is fixed. Before creating a search node, validate its existing source and character offsets so retrieval results can still point back to original document text.",
    "lines": [
      {
        "line": 14,
        "code": "def lexical_node(chunk: Chunk) -> TextNode:",
        "explanation": "Defines conversion from an original chunk."
      },
      {
        "line": 15,
        "code": "if not chunk.file or chunk.page < 1 or not chunk.text.strip():",
        "explanation": "Requires a source file, positive page and nonblank text."
      },
      {
        "line": 16,
        "code": "raise ValueError(\"Invalid source chunk provenance.\")",
        "explanation": "Rejects invalid source metadata."
      },
      {
        "line": 17,
        "code": "if chunk.start < 0 or chunk.end - chunk.start != len(chunk.text):",
        "explanation": "Checks that start and end describe the full text."
      },
      {
        "line": 18,
        "code": "raise ValueError(\"Invalid source chunk offsets.\")",
        "explanation": "Rejects inconsistent offsets."
      }
    ],
    "interview": {
      "question": "What do chunk offsets describe?",
      "answer": "The start and end character positions of the retrieved text within its normalized source page."
    }
  },
  "step:23": {
    "title": "Reuse the original point ID without indexing metadata",
    "overview": "The chunk is valid. Convert it to a LlamaIndex node with the same deterministic identifier as Qdrant, and prevent source filenames or hashes from becoming searchable words.",
    "lines": [
      {
        "line": 19,
        "code": "metadata = asdict(chunk)",
        "explanation": "Converts the immutable chunk fields into a dictionary."
      },
      {
        "line": 20,
        "code": "text = metadata.pop(\"text\")",
        "explanation": "Separates the searchable passage from metadata."
      },
      {
        "line": 21,
        "code": "return TextNode(id_=point_id(chunk.node_id), text=text, metadata=metadata,",
        "explanation": "Creates a node with the original deterministic point ID."
      },
      {
        "line": 22,
        "code": "excluded_embed_metadata_keys=list(metadata))",
        "explanation": "Excludes metadata keys from indexed text."
      }
    ],
    "interview": {
      "question": "Why exclude metadata from BM25 text?",
      "answer": "Metadata is needed for citations, but matching filenames and IDs would distort the lexical ranking."
    }
  },
  "step:24": {
    "title": "Define the typed keyword search response",
    "overview": "The node conversion preserves the common identity and evidence. Define a compact response record for a keyword query with its original question, requested limit and ranked results.",
    "lines": [
      {
        "line": 25,
        "code": "@dataclass(frozen=True)",
        "explanation": "Declares an immutable record."
      },
      {
        "line": 26,
        "code": "class KeywordResponse:",
        "explanation": "Names the keyword response type."
      },
      {
        "line": 27,
        "code": "question: str",
        "explanation": "Stores the question."
      },
      {
        "line": 28,
        "code": "k: int",
        "explanation": "Stores the requested maximum."
      },
      {
        "line": 29,
        "code": "hits: tuple[RankedHit, ...]",
        "explanation": "Stores the ranked evidence records."
      }
    ],
    "interview": {
      "question": "Why return k with the hits?",
      "answer": "It records the requested maximum even when fewer relevant matches exist."
    }
  },
  "step:25": {
    "title": "Construct and validate the lexical node set",
    "overview": "With our response defined, begin the retriever class. Convert every original chunk into a node and build a lookup by point ID before constructing the BM25 index.",
    "lines": [
      {
        "line": 32,
        "code": "class KeywordRetriever:",
        "explanation": "Defines the keyword retriever class."
      },
      {
        "line": 33,
        "code": "def __init__(self, chunks: list[Chunk]):",
        "explanation": "Accepts original chunk records."
      },
      {
        "line": 34,
        "code": "self.nodes = [lexical_node(chunk) for chunk in chunks]",
        "explanation": "Converts chunks to lexical nodes."
      },
      {
        "line": 35,
        "code": "self.by_id = {node.node_id: node for node in self.nodes}",
        "explanation": "Maps original point IDs to nodes."
      },
      {
        "line": 36,
        "code": "if len(self.by_id) != len(self.nodes):",
        "explanation": "Checks every original node is unique."
      },
      {
        "line": 37,
        "code": "raise ValueError(\"Duplicate chunk node ID.\")",
        "explanation": "Rejects duplicate IDs."
      }
    ],
    "interview": {
      "question": "Why reject duplicate source node IDs?",
      "answer": "They would make the same evidence appear more than once and prevent unambiguous provenance lookup."
    }
  },
  "step:26": {
    "title": "Build the real BM25 index over all nodes",
    "overview": "Our nodes are unique. Construct LlamaIndex BM25 with English stopwords, no stemming, and the compound-token pattern; retrieve all candidates so zero-score filtering and deterministic ties are possible.",
    "lines": [
      {
        "line": 38,
        "code": "self.engine = BM25Retriever.from_defaults(",
        "explanation": "Calls the actual BM25 constructor."
      },
      {
        "line": 39,
        "code": "nodes=self.nodes, similarity_top_k=len(self.nodes), language=\"en\",",
        "explanation": "Indexes the original nodes and allows all candidates."
      },
      {
        "line": 40,
        "code": "skip_stemming=True, token_pattern=TOKEN_PATTERN,",
        "explanation": "Disables stemming and passes the compound pattern."
      },
      {
        "line": 41,
        "code": ") if self.nodes else None",
        "explanation": "Skips index creation for an empty collection."
      }
    ],
    "interview": {
      "question": "Why disable stemming in this identifier-focused lesson?",
      "answer": "Keeping exact word forms prevents unrelated identifier or acronym variants from being conflated."
    }
  },
  "step:27": {
    "title": "Validate search input and handle an empty index",
    "overview": "The index is ready for a question. Apply the earlier top-k guard, reject missing text, trim surrounding whitespace and immediately handle a collection containing no document nodes.",
    "lines": [
      {
        "line": 43,
        "code": "def search(self, question: str, k: int = 3) -> KeywordResponse:",
        "explanation": "Defines search with default k of three."
      },
      {
        "line": 44,
        "code": "validate_k(k)",
        "explanation": "Reuses bounds from the dense retriever."
      },
      {
        "line": 45,
        "code": "if not isinstance(question, str) or not question.strip():",
        "explanation": "Checks query type and nonblank content."
      },
      {
        "line": 46,
        "code": "raise ValueError(\"Question must not be empty.\")",
        "explanation": "Rejects an invalid question."
      },
      {
        "line": 47,
        "code": "question = question.strip()",
        "explanation": "Trims surrounding whitespace."
      },
      {
        "line": 48,
        "code": "if self.engine is None:",
        "explanation": "Checks for an empty underlying index."
      },
      {
        "line": 49,
        "code": "return KeywordResponse(question, k, ())",
        "explanation": "Returns an empty typed result."
      }
    ],
    "interview": {
      "question": "Should an empty collection return invented hits?",
      "answer": "No. It returns an empty ranked result list."
    }
  },
  "step:28": {
    "title": "Obtain real BM25 scores and discard zero matches",
    "overview": "The input is valid, so ask LlamaIndex to score the question. Reject invalid numeric values and discard nonpositive candidates instead of giving the learner arbitrary zero-score evidence.",
    "lines": [
      {
        "line": 50,
        "code": "matches = []",
        "explanation": "Starts an empty match list."
      },
      {
        "line": 51,
        "code": "for scored in self.engine.retrieve(question):",
        "explanation": "Retrieves actual scored candidates."
      },
      {
        "line": 52,
        "code": "if scored.score is None or not math.isfinite(scored.score):",
        "explanation": "Checks each score is finite and present."
      },
      {
        "line": 53,
        "code": "raise ValueError(\"Invalid lexical score.\")",
        "explanation": "Rejects invalid scores."
      },
      {
        "line": 54,
        "code": "if scored.score <= 0:",
        "explanation": "Detects nonpositive evidence."
      },
      {
        "line": 55,
        "code": "continue",
        "explanation": "Skips that candidate."
      }
    ],
    "interview": {
      "question": "Why remove zero-score results?",
      "answer": "A zero lexical score indicates no scored matching terms, not useful positive lexical evidence."
    }
  },
  "step:29": {
    "title": "Recover the exact original passage and metadata",
    "overview": "The candidate has a positive lexical score. Recover its canonical source node by point ID and verify the returned text and metadata have not changed during library retrieval.",
    "lines": [
      {
        "line": 56,
        "code": "node = self.by_id[scored.node.node_id]",
        "explanation": "Looks up the original node."
      },
      {
        "line": 57,
        "code": "if scored.node.text != node.text or scored.node.metadata != node.metadata:",
        "explanation": "Compares retrieved passage and metadata with the original."
      },
      {
        "line": 58,
        "code": "raise ValueError(\"Returned chunk provenance mismatch.\")",
        "explanation": "Rejects changed source provenance."
      },
      {
        "line": 59,
        "code": "m = node.metadata",
        "explanation": "Reads original metadata."
      },
      {
        "line": 60,
        "code": "matches.append((float(scored.score), node.node_id, m, node.text))",
        "explanation": "Stores its raw score and evidence."
      }
    ],
    "interview": {
      "question": "What is preserved in the returned evidence?",
      "answer": "The original node ID, file, physical page, page label, text and offsets."
    }
  },
  "step:30": {
    "title": "Sort evidence, limit k and return ranked hits",
    "overview": "The positive candidates are verified. Sort by descending lexical score and point ID to break ties, then build at most k results without changing their raw scores.",
    "lines": [
      {
        "line": 61,
        "code": "matches.sort(key=lambda row: (-row[0], row[1]))",
        "explanation": "Sorts by score descending and then point ID."
      },
      {
        "line": 62,
        "code": "hits = tuple(RankedHit(identifier, m[\"node_id\"], m[\"file\"], m[\"page\"],",
        "explanation": "Starts the common ranked-hit record."
      },
      {
        "line": 63,
        "code": "m[\"page_label\"], m[\"start\"], m[\"end\"], text, score, rank)",
        "explanation": "Preserves page label, offsets, text and raw score."
      },
      {
        "line": 64,
        "code": "for rank, (score, identifier, m, text) in enumerate(matches[:k], 1))",
        "explanation": "Limits results and assigns ranks beginning at one."
      },
      {
        "line": 65,
        "code": "return KeywordResponse(question, k, hits)",
        "explanation": "Returns a typed keyword response."
      }
    ],
    "interview": {
      "question": "How are equal BM25 scores ordered?",
      "answer": "By ascending stable point ID so repeated searches have deterministic ordering."
    }
  },
  "file:src/bm25_keyword_retriever/experiment.py": {
    "title": "Create src/bm25_keyword_retriever/experiment.py",
    "overview": "Create the empty src/bm25_keyword_retriever/experiment.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/bm25_keyword_retriever/experiment.py",
        "explanation": "Creates an empty experiment.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/bm25_keyword_retriever/experiment.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:32": {
    "title": "Import the existing frozen experiment utilities",
    "overview": "The keyword retriever now has a stable public search interface. Prepare the comparison module with file hashing, temporary paths, corpus validation and the existing page-hit metric.",
    "lines": [
      {
        "line": 1,
        "code": "import hashlib",
        "explanation": "Imports SHA-256 hashing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON parsing and serialization."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 4,
        "code": "from tempfile import TemporaryDirectory",
        "explanation": "Imports disposable directory support."
      },
      {
        "line": 6,
        "code": "from chunk_size_benchmark.benchmark import freeze_corpus",
        "explanation": "Reuses validated frozen corpus loading."
      },
      {
        "line": 7,
        "code": "from chunk_size_benchmark.metrics import hit_at_k, hit_rate",
        "explanation": "Reuses page-hit and hit-rate calculations."
      },
      {
        "line": 8,
        "code": "from chunk_size_benchmark.window import WindowEncoder",
        "explanation": "Reuses the actual BGE window policy."
      }
    ],
    "interview": {
      "question": "Why reuse M07 hit-rate functions?",
      "answer": "They already enforce gold file/page matching and the frozen question denominator."
    }
  },
  "step:33": {
    "title": "Import the real dense retrieval dependencies",
    "overview": "The shared metrics are available. Import the original chunker, pinned BGE model, Qdrant store and dense retriever so lexical and semantic retrieval can be compared on identical chunks.",
    "lines": [
      {
        "line": 9,
        "code": "from dense_vector_retriever.retriever import DenseRetriever",
        "explanation": "Imports M06 dense search."
      },
      {
        "line": 10,
        "code": "from document_chunker.chunk import ChunkConfig, chunk_pages",
        "explanation": "Imports M03 chunk generation."
      },
      {
        "line": 11,
        "code": "from local_text_embedding.bge import BgeEncoder",
        "explanation": "Imports the pinned BGE encoder."
      },
      {
        "line": 12,
        "code": "from local_text_embedding.pipeline import embed_chunks",
        "explanation": "Imports existing passage embedding."
      },
      {
        "line": 13,
        "code": "from page_ingest.records import PageRecord",
        "explanation": "Imports the page record."
      },
      {
        "line": 14,
        "code": "from qdrant_client import QdrantClient",
        "explanation": "Imports the local Qdrant client."
      },
      {
        "line": 15,
        "code": "from qdrant_document_index.index import Contract, DocumentIndex",
        "explanation": "Imports the typed index contract and store."
      }
    ],
    "interview": {
      "question": "Which retrieval method requires the embedding model?",
      "answer": "Dense retrieval; keyword BM25 search only indexes text."
    }
  },
  "step:34": {
    "title": "Define a teaching fixture with codes and paraphrases",
    "overview": "The real comparison dependencies are ready. Choose four controlled fixture passages, including two similar codes, one acronym, a meaningful database passage and unrelated text for contrast.",
    "lines": [
      {
        "line": 17,
        "code": "from .retriever import KeywordRetriever, POLICY",
        "explanation": "Imports our lexical search and policy."
      },
      {
        "line": 19,
        "code": "SIZE, K = 256, 5",
        "explanation": "Sets the measured M07 chunk size and cutoff."
      },
      {
        "line": 20,
        "code": "PASSAGES = (",
        "explanation": "Begins the teaching passages."
      },
      {
        "line": 21,
        "code": "\"Northstar Gateway reports ERR-42 when the TLS certificate expires.\",",
        "explanation": "Defines the ERR-42 and TLS passage."
      },
      {
        "line": 22,
        "code": "\"Northstar Gateway reports ERR-43 when a disk fills up.\",",
        "explanation": "Defines the similar but distinct ERR-43 passage."
      },
      {
        "line": 23,
        "code": "\"A database index lets a query locate matching records quickly without scanning each row.\",",
        "explanation": "Defines the database-index evidence."
      },
      {
        "line": 24,
        "code": "\"A green parrot feeds on berries in a tropical forest.\",",
        "explanation": "Adds an unrelated distractor."
      },
      {
        "line": 25,
        "code": ")",
        "explanation": "Closes the passage tuple."
      }
    ],
    "interview": {
      "question": "What makes these teaching passages a controlled fixture?",
      "answer": "They are small, explicit synthetic texts with known target pages for exact and paraphrased queries."
    }
  },
  "step:35": {
    "title": "Choose the four teaching questions",
    "overview": "The fixture passages are explicit. Define exact-code, product-name, acronym and no-shared-word paraphrase questions so we can observe where keyword matching succeeds and where semantic retrieval adds value.",
    "lines": [
      {
        "line": 26,
        "code": "QUERIES = (\"ERR-42\", \"Northstar\", \"TLS\", \"speedy lookups\")",
        "explanation": "Defines four fixed comparison queries."
      }
    ],
    "interview": {
      "question": "Which question tests semantic meaning without shared words?",
      "answer": "speedy lookups, against the database index passage."
    }
  },
  "step:36": {
    "title": "Create the original page-aware fixture chunks",
    "overview": "The passages and questions have been chosen. Construct page records from the teaching passages and call the earlier chunker at the same 256-token target used by M07.",
    "lines": [
      {
        "line": 29,
        "code": "def fixture_chunks():",
        "explanation": "Defines fixture generation."
      },
      {
        "line": 30,
        "code": "pages = [PageRecord(\"demo.pdf\", i, str(i), \"physical_index\", \"text\", text, text)",
        "explanation": "Creates original page records with text and provenance."
      },
      {
        "line": 31,
        "code": "for i, text in enumerate(PASSAGES, 1)]",
        "explanation": "Assigns physical pages starting at one."
      },
      {
        "line": 32,
        "code": "return chunk_pages(pages, ChunkConfig(SIZE))",
        "explanation": "Calls the actual M03 chunking function."
      }
    ],
    "interview": {
      "question": "Why not invent separate chunk IDs for the fixture?",
      "answer": "The real chunker assigns the stable identities that both retrievers must share."
    }
  },
  "step:37": {
    "title": "Serialize comparable ranked references",
    "overview": "The original fixture chunks are ready. Create a compact report view that retains rank, both IDs, file, page and score without confusing lexical and cosine score scales.",
    "lines": [
      {
        "line": 35,
        "code": "def references(hits):",
        "explanation": "Defines a report conversion helper."
      },
      {
        "line": 36,
        "code": "return [{\"rank\": h.rank, \"node_id\": h.node_id, \"point_id\": h.point_id,",
        "explanation": "Records rank and both stable identifiers."
      },
      {
        "line": 37,
        "code": "\"file\": h.file, \"page\": h.page, \"score\": h.score} for h in hits]",
        "explanation": "Records source page and raw score for each hit."
      }
    ],
    "interview": {
      "question": "Can a BM25 score be directly compared with cosine similarity?",
      "answer": "No. They use different formulas and scales; compare rankings or evaluation metrics instead."
    }
  },
  "step:38": {
    "title": "Build both indexes on the same fixture chunks",
    "overview": "The reference serializer is ready. Create the lexical index and embed the identical chunks using actual BGE CPU inference, then open a disposable local Qdrant database.",
    "lines": [
      {
        "line": 40,
        "code": "def compare_fixture(model_dir: Path) -> dict:",
        "explanation": "Defines a real fixture comparison."
      },
      {
        "line": 41,
        "code": "chunks = fixture_chunks()",
        "explanation": "Generates the original fixture chunks."
      },
      {
        "line": 42,
        "code": "sparse = KeywordRetriever(chunks)",
        "explanation": "Constructs the BM25 index."
      },
      {
        "line": 43,
        "code": "encoder = WindowEncoder(BgeEncoder(model_dir))",
        "explanation": "Loads the pinned BGE encoder and window policy."
      },
      {
        "line": 44,
        "code": "embedded = embed_chunks(chunks, encoder)",
        "explanation": "Embeds each original chunk."
      },
      {
        "line": 45,
        "code": "contract = Contract(encoder.model_id, embedded[0].embedding.dimensions)",
        "explanation": "Defines the vector index identity and dimensions."
      },
      {
        "line": 46,
        "code": "with TemporaryDirectory(prefix=\"bm25-fixture-\") as folder:",
        "explanation": "Creates a temporary database folder."
      },
      {
        "line": 47,
        "code": "client = QdrantClient(path=folder)",
        "explanation": "Opens a real local Qdrant client."
      }
    ],
    "interview": {
      "question": "What stays identical between the fixture retrievers?",
      "answer": "The original chunk IDs, text and provenance; only the method of scoring differs."
    }
  },
  "step:39": {
    "title": "Assert identical point IDs and compare actual search rankings",
    "overview": "The local database is open. Add embedded copies of the same nodes, check exact point identity equality, and run every fixture question through both actual retrieval methods.",
    "lines": [
      {
        "line": 48,
        "code": "try:",
        "explanation": "Begins a protected database operation."
      },
      {
        "line": 49,
        "code": "index = DocumentIndex(client, \"keyword_demo\", contract, create=True)",
        "explanation": "Creates the actual dense collection."
      },
      {
        "line": 50,
        "code": "point_ids = index.add(embedded)",
        "explanation": "Writes all embedded chunks."
      },
      {
        "line": 51,
        "code": "if set(point_ids) != set(sparse.by_id):",
        "explanation": "Compares the complete ID sets."
      },
      {
        "line": 52,
        "code": "raise ValueError(\"Dense and lexical point IDs differ.\")",
        "explanation": "Rejects any identity difference."
      },
      {
        "line": 53,
        "code": "dense = DenseRetriever(index, encoder)",
        "explanation": "Constructs the actual dense retriever."
      },
      {
        "line": 54,
        "code": "rows = [{\"question\": q, \"lexical\": references(sparse.search(q, 3).hits),",
        "explanation": "Records lexical ranks for each question."
      },
      {
        "line": 55,
        "code": "\"dense\": references(dense.search(q, 3).hits)} for q in QUERIES]",
        "explanation": "Records dense ranks for the same questions."
      }
    ],
    "interview": {
      "question": "How does the fixture prove matching index identity sets?",
      "answer": "It compares the full set of returned Qdrant point IDs with all lexical node IDs."
    }
  },
  "step:40": {
    "title": "Close the temporary index and return observed comparisons",
    "overview": "All four questions have been measured. Close the local database regardless of success, then return both actual rankings and the complete shared point identity set for inspection.",
    "lines": [
      {
        "line": 56,
        "code": "finally:",
        "explanation": "Runs cleanup after success or failure."
      },
      {
        "line": 57,
        "code": "client.close()",
        "explanation": "Closes the Qdrant client."
      },
      {
        "line": 58,
        "code": "return {\"model_id\": encoder.model_id, \"point_ids\": sorted(point_ids), \"queries\": rows}",
        "explanation": "Returns model identity, shared point IDs and rankings."
      }
    ],
    "interview": {
      "question": "Why close Qdrant in finally?",
      "answer": "The client is closed even if a search or validation raises an exception."
    }
  },
  "step:41": {
    "title": "Load and validate the frozen dense report",
    "overview": "The fixture comparison works. For the full corpus, reuse M07’s original validated pages and labels, then check the report belongs to the same measured experiment before reusing it.",
    "lines": [
      {
        "line": 61,
        "code": "def compare_corpus(corpus_dir: Path, baseline_path: Path) -> dict:",
        "explanation": "Defines corpus comparison with explicit input paths."
      },
      {
        "line": 62,
        "code": "pages, questions, fingerprint = freeze_corpus(corpus_dir)",
        "explanation": "Loads verified pages, questions and input digests."
      },
      {
        "line": 63,
        "code": "raw = baseline_path.read_bytes()",
        "explanation": "Reads the baseline bytes for hashing."
      },
      {
        "line": 64,
        "code": "baseline = json.loads(raw)",
        "explanation": "Parses the JSON report."
      },
      {
        "line": 65,
        "code": "if (baseline[\"schema\"] != \"d02-m07-v1\" or baseline[\"fingerprint\"] != fingerprint",
        "explanation": "Checks the report schema and input fingerprints."
      },
      {
        "line": 66,
        "code": "or baseline[\"page_count\"] != len(pages) or baseline[\"k\"] != K",
        "explanation": "Checks page count and retrieval cutoff."
      },
      {
        "line": 67,
        "code": "or SIZE not in baseline[\"winning_sizes\"]",
        "explanation": "Requires 256 to be an observed winning size."
      },
      {
        "line": 68,
        "code": "or baseline[\"query_ids\"] != [q.id for q in questions]):",
        "explanation": "Checks the exact frozen question order."
      }
    ],
    "interview": {
      "question": "Why use the saved actual M07 dense report?",
      "answer": "It avoids re-embedding the identical corpus while retaining measured ranks and the frozen evaluation inputs."
    }
  },
  "step:42": {
    "title": "Reject a different benchmark report",
    "overview": "The comparisons must refer to the same frozen dataset and previous configuration. Reject any mismatching report before preparing an index, rather than implicitly comparing unrelated retrieval outcomes.",
    "lines": [
      {
        "line": 69,
        "code": "raise ValueError(\"Dense baseline does not match the frozen experiment.\")",
        "explanation": "Rejects mismatched baseline evidence."
      }
    ],
    "interview": {
      "question": "What if the saved baseline belongs to another corpus?",
      "answer": "Stop with an explicit validation error instead of claiming a controlled comparison."
    }
  },
  "step:43": {
    "title": "Rebuild the same 256-token chunks",
    "overview": "The report matches the frozen inputs. Recreate the selected chunk configuration from the same cleaned source pages, then validate unique identities and exact population before indexing the text.",
    "lines": [
      {
        "line": 70,
        "code": "config = next(c for c in baseline[\"configs\"] if c[\"chunk_size\"] == SIZE)",
        "explanation": "Selects the baseline configuration."
      },
      {
        "line": 71,
        "code": "chunks = chunk_pages(pages, ChunkConfig(SIZE))",
        "explanation": "Recreates chunks using the same M03 function."
      },
      {
        "line": 72,
        "code": "by_id = {chunk.node_id: chunk for chunk in chunks}",
        "explanation": "Maps original chunk IDs."
      },
      {
        "line": 73,
        "code": "if len(by_id) != len(chunks) or len(chunks) != config[\"point_count\"]:",
        "explanation": "Checks uniqueness and dense point population."
      },
      {
        "line": 74,
        "code": "raise ValueError(\"Chunk population differs from the dense baseline.\")",
        "explanation": "Rejects mismatching chunk populations."
      },
      {
        "line": 75,
        "code": "sparse = KeywordRetriever(chunks)",
        "explanation": "Builds the real BM25 index."
      }
    ],
    "interview": {
      "question": "Why choose the 256-token setting?",
      "answer": "It was the measured winner in the preceding fixed M07 benchmark."
    }
  },
  "step:44": {
    "title": "Join each frozen question to the recorded gold page",
    "overview": "Both retrieval methods refer to the same population. Iterate the frozen questions and their saved dense outcomes in matching order, then validate each expected source page before scoring.",
    "lines": [
      {
        "line": 76,
        "code": "rows = []",
        "explanation": "Starts comparison rows."
      },
      {
        "line": 77,
        "code": "for q, dense in zip(questions, config[\"questions\"], strict=True):",
        "explanation": "Pairs questions and dense rows with strict lengths."
      },
      {
        "line": 78,
        "code": "gold = {\"file\": q.file, \"page\": q.page}",
        "explanation": "Builds the exact gold file/page record."
      },
      {
        "line": 79,
        "code": "if dense[\"id\"] != q.id or dense[\"gold\"] != gold:",
        "explanation": "Checks question identity and gold page."
      },
      {
        "line": 80,
        "code": "raise ValueError(\"Frozen question or gold reference changed.\")",
        "explanation": "Rejects changed truth labels."
      }
    ],
    "interview": {
      "question": "What is the gold reference for one question?",
      "answer": "The exact expected filename and one-based physical page from the original labeled dataset."
    }
  },
  "step:45": {
    "title": "Validate recorded dense IDs and provenance",
    "overview": "The question and gold page agree. Verify all five recorded dense hits have valid ranks and unique original node IDs, and each still points to its original evidence.",
    "lines": [
      {
        "line": 81,
        "code": "ranked = dense[\"retrieved\"]",
        "explanation": "Reads the stored dense ranking."
      },
      {
        "line": 82,
        "code": "if (len(ranked) != K or len({h[\"node_id\"] for h in ranked}) != K",
        "explanation": "Checks five unique original IDs."
      },
      {
        "line": 83,
        "code": "or any(h[\"rank\"] != i or h[\"node_id\"] not in by_id",
        "explanation": "Checks original rank and node membership."
      },
      {
        "line": 84,
        "code": "or (h[\"file\"], h[\"page\"]) != (by_id[h[\"node_id\"]].file, by_id[h[\"node_id\"]].page)",
        "explanation": "Checks the file and page against the recreated chunk."
      },
      {
        "line": 85,
        "code": "for i, h in enumerate(ranked, 1))):",
        "explanation": "Enumerates all ranked candidates."
      },
      {
        "line": 86,
        "code": "raise ValueError(\"Dense ranking does not match the original chunk identities.\")",
        "explanation": "Rejects inconsistent source evidence."
      }
    ],
    "interview": {
      "question": "What does the dense-reference check prove?",
      "answer": "Every recorded dense hit resolves to an actual recreated original chunk with matching file and page."
    }
  },
  "step:46": {
    "title": "Calculate dense and lexical outcomes for every question",
    "overview": "The dense ranking is validated. Recompute its page hit, run the same question through real BM25 and record both raw rankings and Boolean hits for independent analysis.",
    "lines": [
      {
        "line": 87,
        "code": "dense_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in ranked], K)",
        "explanation": "Recomputes the dense gold-page hit."
      },
      {
        "line": 88,
        "code": "if dense_hit != dense[\"hit\"]:",
        "explanation": "Checks the saved dense hit label."
      },
      {
        "line": 89,
        "code": "raise ValueError(\"Dense baseline hit label is inconsistent.\")",
        "explanation": "Rejects inconsistent baseline labels."
      },
      {
        "line": 90,
        "code": "lexical = references(sparse.search(q.question, K).hits)",
        "explanation": "Runs real keyword search with fixed k."
      },
      {
        "line": 91,
        "code": "lexical_hit = hit_at_k((q.file, q.page), [(h[\"file\"], h[\"page\"]) for h in lexical], K)",
        "explanation": "Computes the lexical gold-page hit."
      },
      {
        "line": 92,
        "code": "rows.append({\"id\": q.id, \"gold\": gold, \"lexical_hit\": lexical_hit, \"dense_hit\": dense_hit,",
        "explanation": "Starts a paired per-question record."
      },
      {
        "line": 93,
        "code": "\"lexical\": lexical, \"dense\": ranked})",
        "explanation": "Stores both ranked reference lists."
      }
    ],
    "interview": {
      "question": "Can a lexical result list have fewer than five hits?",
      "answer": "Yes. Zero-score candidates are excluded, and the gold-page metric still uses the same maximum cutoff."
    }
  },
  "step:47": {
    "title": "Use the identical denominator and verify baseline arithmetic",
    "overview": "All paired outcomes have been collected. Calculate both hit rates using exactly the same frozen question IDs, and check the independently recomputed dense rate agrees with the report.",
    "lines": [
      {
        "line": 94,
        "code": "ids = {q.id for q in questions}",
        "explanation": "Collects the expected question identifiers."
      },
      {
        "line": 95,
        "code": "rates = {kind: hit_rate(ids, {r[\"id\"]: r[kind + \"_hit\"] for r in rows})",
        "explanation": "Calculates hit rate from exact per-question outcomes."
      },
      {
        "line": 96,
        "code": "for kind in (\"lexical\", \"dense\")}",
        "explanation": "Repeats for both retrieval methods."
      },
      {
        "line": 97,
        "code": "if rates[\"dense\"] != config[\"hit_rate_at_5\"]:",
        "explanation": "Checks the original dense rate."
      },
      {
        "line": 98,
        "code": "raise ValueError(\"Dense baseline rate is inconsistent.\")",
        "explanation": "Rejects inconsistent baseline arithmetic."
      }
    ],
    "interview": {
      "question": "How do we fairly compare the two hit rates?",
      "answer": "Both divide gold-page hits by the same twenty frozen single-page questions."
    }
  },
  "step:48": {
    "title": "Return reproducible corpus comparison evidence",
    "overview": "The hit rates are verified. Return the measured results with both input fingerprints, configuration and original IDs digest, so future hybrid retrieval can audit the exact comparison population.",
    "lines": [
      {
        "line": 99,
        "code": "return {\"schema\": \"d02-m08-v1\", \"policy\": POLICY, \"fingerprint\": fingerprint,",
        "explanation": "Names the report schema and lexical policy."
      },
      {
        "line": 100,
        "code": "\"baseline_sha256\": hashlib.sha256(raw).hexdigest(), \"model_id\": baseline[\"model_id\"],",
        "explanation": "Hashes the original dense report and records model identity."
      },
      {
        "line": 101,
        "code": "\"page_count\": len(pages), \"chunk_size\": SIZE, \"target_overlap\": SIZE // 8,",
        "explanation": "Records physical pages, chunk size and target overlap."
      },
      {
        "line": 102,
        "code": "\"point_count\": len(chunks), \"ids_sha256\": hashlib.sha256(\"\\n\".join(sorted(by_id)).encode()).hexdigest(),",
        "explanation": "Records point count and fingerprint of sorted chunk IDs."
      },
      {
        "line": 103,
        "code": "\"k\": K, \"query_count\": len(questions), \"hit_rate_at_5\": rates, \"questions\": rows}",
        "explanation": "Stores cutoff, denominator, rates and every paired outcome."
      }
    ],
    "interview": {
      "question": "Why retain hashes in the output?",
      "answer": "They identify the exact corpus labels, baseline report and chunk identity population used in the comparison."
    }
  },
  "file:src/bm25_keyword_retriever/cli.py": {
    "title": "Create src/bm25_keyword_retriever/cli.py",
    "overview": "Create the empty src/bm25_keyword_retriever/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/bm25_keyword_retriever/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/bm25_keyword_retriever/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:50": {
    "title": "Import the command tools and retrieval functions",
    "overview": "The retrieval and experiment modules are complete. Build a small command-line entry point that can search the controlled fixture, run actual semantic comparisons and save the corpus result.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports argument parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON output."
      },
      {
        "line": 3,
        "code": "import sys",
        "explanation": "Imports standard error support."
      },
      {
        "line": 4,
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass conversion."
      },
      {
        "line": 5,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 7,
        "code": "from .experiment import compare_corpus, compare_fixture, fixture_chunks",
        "explanation": "Imports comparison and fixture functions."
      },
      {
        "line": 8,
        "code": "from .retriever import KeywordRetriever",
        "explanation": "Imports the real keyword retriever."
      }
    ],
    "interview": {
      "question": "What does a CLI provide to the learner?",
      "answer": "A runnable interface that accepts command arguments and prints structured results or explicit errors."
    }
  },
  "step:51": {
    "title": "Describe the fixture search command",
    "overview": "The command dependencies are available. Define the parser and its first subcommand, accepting a free-text question and optional top-k argument for the four teaching passages.",
    "lines": [
      {
        "line": 11,
        "code": "def main() -> int:",
        "explanation": "Defines the command entry function and exit code."
      },
      {
        "line": 12,
        "code": "parser = argparse.ArgumentParser(description=\"Lexical BM25 retrieval and comparison.\")",
        "explanation": "Creates the main argument parser."
      },
      {
        "line": 13,
        "code": "sub = parser.add_subparsers(dest=\"mode\", required=True)",
        "explanation": "Requires a valid mode."
      },
      {
        "line": 14,
        "code": "search = sub.add_parser(\"fixture\", help=\"Search the four teaching chunks.\")",
        "explanation": "Registers fixture search."
      },
      {
        "line": 15,
        "code": "search.add_argument(\"question\")",
        "explanation": "Accepts the question argument."
      },
      {
        "line": 16,
        "code": "search.add_argument(\"--k\", type=int, default=3)",
        "explanation": "Accepts an integer result limit."
      }
    ],
    "interview": {
      "question": "How do you specify the number of hits?",
      "answer": "Use --k followed by an integer between one and fifty."
    }
  },
  "step:52": {
    "title": "Add real fixture and corpus comparison commands",
    "overview": "The standalone search command is defined. Add another mode for real BGE and Qdrant comparison, plus explicit corpus and dense report inputs for the full-corpus evaluation.",
    "lines": [
      {
        "line": 17,
        "code": "compare = sub.add_parser(\"compare-fixture\", help=\"Compare actual BM25 and BGE/Qdrant.\")",
        "explanation": "Registers the fixture comparison."
      },
      {
        "line": 18,
        "code": "compare.add_argument(\"--model-dir\", type=Path, required=True)",
        "explanation": "Requires the local pinned model directory."
      },
      {
        "line": 19,
        "code": "corpus = sub.add_parser(\"compare-corpus\", help=\"Compare lexical ranks with the M07 dense report.\")",
        "explanation": "Registers the corpus comparison."
      },
      {
        "line": 20,
        "code": "corpus.add_argument(\"--corpus-project\", type=Path, required=True)",
        "explanation": "Requires the existing corpus project."
      },
      {
        "line": 21,
        "code": "corpus.add_argument(\"--dense-report\", type=Path, required=True)",
        "explanation": "Requires the measured dense report."
      },
      {
        "line": 22,
        "code": "corpus.add_argument(\"--output\", type=Path, required=True)",
        "explanation": "Requires a new output path."
      },
      {
        "line": 23,
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied arguments."
      }
    ],
    "interview": {
      "question": "Which comparison reads the saved M07 report?",
      "answer": "compare-corpus; compare-fixture instead runs actual local BGE and Qdrant."
    }
  },
  "step:53": {
    "title": "Dispatch the selected search or experiment",
    "overview": "All modes have explicit arguments. Route each mode to its actual implementation and guard the full report path so a new comparison cannot silently replace previously measured evidence.",
    "lines": [
      {
        "line": 24,
        "code": "try:",
        "explanation": "Starts handled command execution."
      },
      {
        "line": 25,
        "code": "if args.mode == \"fixture\":",
        "explanation": "Checks the lexical fixture mode."
      },
      {
        "line": 26,
        "code": "result = asdict(KeywordRetriever(fixture_chunks()).search(args.question, args.k))",
        "explanation": "Executes search and converts the response to a dictionary."
      },
      {
        "line": 27,
        "code": "elif args.mode == \"compare-fixture\":",
        "explanation": "Checks real fixture comparison mode."
      },
      {
        "line": 28,
        "code": "result = compare_fixture(args.model_dir)",
        "explanation": "Runs the actual BGE and BM25 comparison."
      },
      {
        "line": 29,
        "code": "else:",
        "explanation": "Selects full-corpus mode."
      },
      {
        "line": 30,
        "code": "if args.output.exists():",
        "explanation": "Checks if the requested file exists."
      },
      {
        "line": 31,
        "code": "raise ValueError(\"Output already exists; choose a new report path.\")",
        "explanation": "Refuses to overwrite an existing report."
      }
    ],
    "interview": {
      "question": "Why reject an existing output path?",
      "answer": "It protects previously captured experiment results from accidental replacement."
    }
  },
  "step:54": {
    "title": "Persist the real comparison and print its summary",
    "overview": "The output path is available. Run the verified full-corpus comparison, exclusively create its report file, and print a compact summary while retaining every ranked outcome on disk.",
    "lines": [
      {
        "line": 32,
        "code": "result = compare_corpus(args.corpus_project, args.dense_report)",
        "explanation": "Runs the full-corpus lexical comparison."
      },
      {
        "line": 33,
        "code": "with args.output.open(\"x\", encoding=\"utf-8\") as handle:",
        "explanation": "Opens a new report exclusively."
      },
      {
        "line": 34,
        "code": "json.dump(result, handle, indent=2, ensure_ascii=False)",
        "explanation": "Writes structured JSON to the report."
      },
      {
        "line": 35,
        "code": "handle.write(\"\\n\")",
        "explanation": "Writes a final newline."
      },
      {
        "line": 36,
        "code": "result = {k: v for k, v in result.items() if k != \"questions\"}",
        "explanation": "Omits individual question rows from the console summary."
      },
      {
        "line": 37,
        "code": "print(json.dumps(result, indent=2, ensure_ascii=False))",
        "explanation": "Prints the resulting JSON."
      }
    ],
    "interview": {
      "question": "Why save detailed rankings separately from the console summary?",
      "answer": "They allow independent audit without printing hundreds of retrieved chunk records in every run."
    }
  },
  "step:55": {
    "title": "Return explicit command failures and success status",
    "overview": "The CLI can print successful results. Handle invalid inputs and filesystem problems with a helpful standard-error message and nonzero exit status, then return zero only for success.",
    "lines": [
      {
        "line": 38,
        "code": "except (ValueError, OSError, KeyError, TypeError, StopIteration) as error:",
        "explanation": "Catches expected validation and filesystem errors."
      },
      {
        "line": 39,
        "code": "print(f\"Error: {error}\", file=sys.stderr)",
        "explanation": "Prints the explicit error to standard error."
      },
      {
        "line": 40,
        "code": "return 1",
        "explanation": "Returns nonzero status on failure."
      },
      {
        "line": 41,
        "code": "return 0",
        "explanation": "Returns success status after completion."
      }
    ],
    "interview": {
      "question": "What does exit code one mean here?",
      "answer": "The command did not complete successfully; inspect the error message before retrying."
    }
  },
  "file:tests/test_keyword.py": {
    "title": "Create tests/test_keyword.py",
    "overview": "Create the empty tests/test_keyword.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_keyword.py",
        "explanation": "Creates an empty test_keyword.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_keyword.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:57": {
    "title": "Import regression helpers and actual retrieval code",
    "overview": "The keyword command is runnable. Introduce the test module with pytest, immutable record replacement, LlamaIndex metadata mode and the original identity helper for exercising real retrieval behavior.",
    "lines": [
      {
        "line": 1,
        "code": "from dataclasses import replace",
        "explanation": "Imports record replacement for invalid fixtures."
      },
      {
        "line": 3,
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "line": 4,
        "code": "from llama_index.core.schema import MetadataMode",
        "explanation": "Imports LlamaIndex metadata content mode."
      },
      {
        "line": 6,
        "code": "from bm25_keyword_retriever.experiment import fixture_chunks",
        "explanation": "Imports the original teaching chunk generator."
      },
      {
        "line": 7,
        "code": "from bm25_keyword_retriever.retriever import KeywordRetriever, lexical_node",
        "explanation": "Imports the real retriever and node converter."
      },
      {
        "line": 8,
        "code": "from qdrant_document_index.index import point_id",
        "explanation": "Imports the deterministic point identity function."
      }
    ],
    "interview": {
      "question": "Why import the production KeywordRetriever in tests?",
      "answer": "It verifies the real implementation, not a separate mock ranking formula."
    }
  },
  "step:58": {
    "title": "Share the four-node test index",
    "overview": "The test imports are ready. Create a module-scoped actual lexical retriever fixture so the test suite can repeatedly query the same four original chunks without rebuilding every time.",
    "lines": [
      {
        "line": 11,
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Defines a fixture reused within this module."
      },
      {
        "line": 12,
        "code": "def retriever():",
        "explanation": "Names the fixture function."
      },
      {
        "line": 13,
        "code": "return KeywordRetriever(fixture_chunks())",
        "explanation": "Builds the real BM25 retriever."
      }
    ],
    "interview": {
      "question": "What is a pytest fixture?",
      "answer": "A reusable setup function that supplies a dependency to test cases."
    }
  },
  "step:59": {
    "title": "Test exact code and acronym matches",
    "overview": "The test index is available. Parameterize the distinct error codes and TLS acronym, then check that each query returns one correct page at rank one with positive evidence.",
    "lines": [
      {
        "line": 16,
        "code": "@pytest.mark.parametrize(\"query,page\", [(\"ERR-42\", 1), (\"err-43\", 2), (\"TLS\", 1)])",
        "explanation": "Defines three input and expected page pairs."
      },
      {
        "line": 17,
        "code": "def test_exact_compound_and_acronym(retriever, query, page):",
        "explanation": "Declares the parameterized retrieval test."
      },
      {
        "line": 18,
        "code": "hits = retriever.search(query, 3).hits",
        "explanation": "Runs an actual keyword search."
      },
      {
        "line": 19,
        "code": "assert len(hits) == 1 and hits[0].page == page",
        "explanation": "Checks the unique correct physical page."
      },
      {
        "line": 20,
        "code": "assert hits[0].rank == 1 and hits[0].score > 0",
        "explanation": "Checks rank and positive raw score."
      }
    ],
    "interview": {
      "question": "Why test err-43 in lowercase?",
      "answer": "It verifies case-insensitive matching while retaining the exact compound identifier."
    }
  },
  "step:60": {
    "title": "Test name retrieval, stable ties and top-k",
    "overview": "The exact identifiers passed their assertions. Test the shared Northstar name across two passages, verify deterministic ordering for tied scores and enforce a smaller requested limit.",
    "lines": [
      {
        "line": 23,
        "code": "def test_exact_name_and_k(retriever):",
        "explanation": "Defines the shared-name test."
      },
      {
        "line": 24,
        "code": "both = retriever.search(\"Northstar\", 5).hits",
        "explanation": "Queries both matching chunks."
      },
      {
        "line": 25,
        "code": "assert {hit.page for hit in both} == {1, 2}",
        "explanation": "Checks both expected source pages."
      },
      {
        "line": 26,
        "code": "assert both[0].score == both[1].score",
        "explanation": "Checks the scores are tied."
      },
      {
        "line": 27,
        "code": "assert both[0].point_id < both[1].point_id",
        "explanation": "Verifies deterministic stable-ID ordering."
      },
      {
        "line": 28,
        "code": "assert retriever.search(\"Northstar\", 1).hits == both[:1]",
        "explanation": "Verifies k=1 limits the list."
      }
    ],
    "interview": {
      "question": "What should k=1 do when two results tie?",
      "answer": "Return the first result of the deterministic sorted order, rather than both results."
    }
  },
  "step:61": {
    "title": "Test missing terms and metadata exclusion",
    "overview": "Exact names and codes are covered. Test the paraphrase, a missing word, an English stopword, punctuation and a filename to ensure no arbitrary zero-score evidence is returned.",
    "lines": [
      {
        "line": 31,
        "code": "@pytest.mark.parametrize(\"query\", [\"speedy lookups\", \"unfindable\", \"the\", \"!!!\", \"demo.pdf\"])",
        "explanation": "Defines five no-match query cases."
      },
      {
        "line": 32,
        "code": "def test_no_positive_evidence(retriever, query):",
        "explanation": "Declares the parameterized no-positive-evidence test."
      },
      {
        "line": 33,
        "code": "assert retriever.search(query, 5).hits == ()",
        "explanation": "Requires an empty hit list."
      }
    ],
    "interview": {
      "question": "Why test demo.pdf as a query?",
      "answer": "It appears in source metadata, not passage text; metadata must not become searchable evidence."
    }
  },
  "step:62": {
    "title": "Test invalid limits and blank questions",
    "overview": "The no-evidence behavior is covered. Test invalid result limits and absent question text so the public search method rejects malformed input rather than passing it into the underlying library.",
    "lines": [
      {
        "line": 36,
        "code": "@pytest.mark.parametrize(\"k\", [0, -1, True, 51, 1.5])",
        "explanation": "Defines five invalid k values."
      },
      {
        "line": 37,
        "code": "def test_invalid_k(retriever, k):",
        "explanation": "Declares the invalid-limit test."
      },
      {
        "line": 38,
        "code": "with pytest.raises(ValueError, match=\"k must be an integer\"):",
        "explanation": "Expects the existing limit validation error."
      },
      {
        "line": 39,
        "code": "retriever.search(\"TLS\", k)",
        "explanation": "Calls search with each invalid limit."
      },
      {
        "line": 42,
        "code": "@pytest.mark.parametrize(\"query\", [\"\", \"   \", None])",
        "explanation": "Defines three empty-question inputs."
      },
      {
        "line": 43,
        "code": "def test_empty_question(retriever, query):",
        "explanation": "Declares the empty-question test."
      },
      {
        "line": 44,
        "code": "with pytest.raises(ValueError, match=\"Question must not be empty\"):",
        "explanation": "Expects a clear question error."
      },
      {
        "line": 45,
        "code": "retriever.search(query)",
        "explanation": "Calls search with each invalid question."
      }
    ],
    "interview": {
      "question": "Why reject True as a k value?",
      "answer": "A Boolean is not a valid requested result count, even though Python treats it as an integer subtype."
    }
  },
  "step:63": {
    "title": "Test empty indexes and duplicate chunks",
    "overview": "The argument guards are covered. Exercise an empty node list and repeated original chunks to ensure the index creates no fake matches and never accepts ambiguous duplicate evidence IDs.",
    "lines": [
      {
        "line": 48,
        "code": "def test_empty_collection():",
        "explanation": "Defines the empty-collection test."
      },
      {
        "line": 49,
        "code": "assert KeywordRetriever([]).search(\"TLS\", 5).hits == ()",
        "explanation": "Requires an empty result for no nodes."
      },
      {
        "line": 52,
        "code": "def test_duplicate_chunk_rejected():",
        "explanation": "Defines the duplicate source test."
      },
      {
        "line": 53,
        "code": "chunks = fixture_chunks()",
        "explanation": "Generates valid fixture chunks."
      },
      {
        "line": 54,
        "code": "with pytest.raises(ValueError, match=\"Duplicate chunk\"):",
        "explanation": "Expects duplicate-ID rejection."
      },
      {
        "line": 55,
        "code": "KeywordRetriever(chunks + chunks)",
        "explanation": "Passes duplicated original chunks."
      }
    ],
    "interview": {
      "question": "What happens when the same chunk is supplied twice?",
      "answer": "The retriever rejects duplicate stable identities before indexing."
    }
  },
  "step:64": {
    "title": "Test exact ID, page, offsets and searchable text",
    "overview": "The collection guards are covered. Compare the returned ranked hit against its original chunk fields, check the real dense point ID and prove metadata is excluded from searchable text.",
    "lines": [
      {
        "line": 58,
        "code": "def test_preserve_identity_and_exclude_metadata(retriever):",
        "explanation": "Defines provenance and metadata test."
      },
      {
        "line": 59,
        "code": "chunks = {chunk.node_id: chunk for chunk in fixture_chunks()}",
        "explanation": "Maps original chunks by stable ID."
      },
      {
        "line": 60,
        "code": "hit = retriever.search(\"ERR-42\").hits[0]",
        "explanation": "Obtains the real exact-code hit."
      },
      {
        "line": 61,
        "code": "chunk = chunks[hit.node_id]",
        "explanation": "Finds its original source chunk."
      },
      {
        "line": 62,
        "code": "assert hit.point_id == point_id(chunk.node_id)",
        "explanation": "Checks deterministic vector-point identity."
      },
      {
        "line": 63,
        "code": "assert (hit.file, hit.page, hit.page_label, hit.text, hit.start, hit.end) == (",
        "explanation": "Begins the exact source-field comparison."
      },
      {
        "line": 64,
        "code": "chunk.file, chunk.page, chunk.page_label, chunk.text, chunk.start, chunk.end)",
        "explanation": "Checks the same source metadata and text."
      },
      {
        "line": 65,
        "code": "node = lexical_node(chunk)",
        "explanation": "Converts the original chunk to a node."
      }
    ],
    "interview": {
      "question": "Which identity will later hybrid fusion join on?",
      "answer": "The stable original chunk ID or its deterministic shared point ID, not rank or text alone."
    }
  },
  "step:65": {
    "title": "Prove that only passage text is indexed",
    "overview": "The source fields are verified. Inspect the exact text LlamaIndex gives to its BM25 index and show that it contains the original passage without extra searchable metadata.",
    "lines": [
      {
        "line": 66,
        "code": "assert node.get_content(metadata_mode=MetadataMode.EMBED) == chunk.text",
        "explanation": "Asserts the indexed content equals the original passage."
      }
    ],
    "interview": {
      "question": "What is the embedding content mode used here?",
      "answer": "LlamaIndex exposes node content that excludes keys marked as excluded embedding metadata."
    }
  },
  "step:66": {
    "title": "Test rejected invalid source records",
    "overview": "Finally, exercise invalid provenance, mismatched offsets and a malformed deterministic ID. The converter must refuse such chunks before they can enter the lexical index or corrupt citation evidence.",
    "lines": [
      {
        "line": 69,
        "code": "@pytest.mark.parametrize(\"changes\", [{\"page\": 0}, {\"end\": 10000}, {\"node_id\": \"bad\"}])",
        "explanation": "Defines three corrupted source record cases."
      },
      {
        "line": 70,
        "code": "def test_bad_chunk_rejected(changes):",
        "explanation": "Declares the validation test."
      },
      {
        "line": 71,
        "code": "chunk = replace(fixture_chunks()[0], **changes)",
        "explanation": "Creates a changed copy of one original chunk."
      },
      {
        "line": 72,
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects a validation error."
      },
      {
        "line": 73,
        "code": "lexical_node(chunk)",
        "explanation": "Attempts lexical node conversion."
      }
    ],
    "interview": {
      "question": "Why validate corrupted source data before indexing?",
      "answer": "It prevents search from returning an invalid source page, span or identity."
    }
  },
  "step:67": {
    "title": "List the saved project files",
    "overview": "The implementation and tests are saved. List the project directory to verify its source and test folders exist, alongside the project metadata and supplied dependency lock.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists visible project files and directories."
      }
    ],
    "interview": {
      "question": "Does ls normally show hidden files?",
      "answer": "No; use ls -a to show entries such as .gitignore."
    }
  },
  "step:68": {
    "title": "Inspect the source and test hierarchy",
    "overview": "The project directory is present. Find all authored Python modules and tests to confirm the actual package and test hierarchy before the dependency installation and runtime checks.",
    "lines": [
      {
        "code": "find src tests -type f -name '*.py'",
        "explanation": "Finds Python files recursively inside src and tests."
      }
    ],
    "interview": {
      "question": "Why restrict find to .py files?",
      "answer": "It lists authored Python files without unrelated generated bytecode or environment data."
    }
  },
  "step:69": {
    "title": "Install the locked package",
    "overview": "The source files are ready. Install the recorded dependency lock using Python 3.12 and independent file copies, including the new BM25 package and actual preceding packages.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12 --link-mode copy",
        "explanation": "Installs the exact locked environment without changing the lock file."
      }
    ],
    "interview": {
      "question": "Why use --locked?",
      "answer": "It refuses to silently resolve a changed dependency configuration."
    }
  },
  "step:70": {
    "title": "Run the actual lexical regression tests",
    "overview": "The locked packages are installed. Run the real regression suite for code matching, case normalization, no-match filtering, top-k bounds, identity preservation and invalid input handling.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Executes the native pytest suite in the locked environment."
      }
    ],
    "interview": {
      "question": "What does a passing regression suite demonstrate?",
      "answer": "The tested behavior matches the expected outcomes; it does not prove every possible query will succeed."
    }
  },
  "step:71": {
    "title": "Search the exact identifier ERR-42",
    "overview": "The tests pass. Search the fixture for the compound identifier and inspect the original page, exact text, chunk identity, rank and positive lexical score from BM25.",
    "lines": [
      {
        "code": "uv run --locked keyword-search fixture ERR-42 --k 3",
        "explanation": "Runs the lexical retriever for ERR-42 with k equal to three."
      }
    ],
    "interview": {
      "question": "Why is only one hit returned although k is three?",
      "answer": "Only the exact ERR-42 passage has a positive lexical match under this token policy."
    }
  },
  "step:72": {
    "title": "Observe the lexical paraphrase miss",
    "overview": "The exact code was retrieved successfully. Search the same four-node index using a paraphrase with no shared content terms and observe that BM25 returns no evidence.",
    "lines": [
      {
        "code": "uv run --locked keyword-search fixture \"speedy lookups\"",
        "explanation": "Runs a lexical query without matching content words."
      }
    ],
    "interview": {
      "question": "Why does a meaningful paraphrase sometimes get no BM25 hits?",
      "answer": "BM25 depends on matching indexed terms; semantic meaning without overlapping terms need not produce positive scores."
    }
  },
  "step:73": {
    "title": "Reject an invalid top-k selection",
    "overview": "The lexical miss is a valid empty result. Demonstrate a different outcome by requesting an invalid result limit, which should return a clear command error instead.",
    "lines": [
      {
        "code": "uv run --locked keyword-search fixture TLS --k 0",
        "explanation": "Attempts search with a forbidden zero result limit."
      }
    ],
    "interview": {
      "question": "How does an invalid input differ from a no-match search?",
      "answer": "Invalid input returns a nonzero exit code; a valid no-match query returns an empty result successfully."
    }
  },
  "step:74": {
    "title": "Locate the existing BGE artifacts",
    "overview": "The keyword-only example needs no embeddings. For comparison, locate the pinned BGE model used in M07 so the four teaching chunks can be searched semantically as well.",
    "lines": [
      {
        "code": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
        "explanation": "Sets the path of the previous verified model artifacts."
      }
    ],
    "interview": {
      "question": "Does BM25 require the ONNX model?",
      "answer": "No; only the dense comparison does."
    }
  },
  "step:75": {
    "title": "Run real BM25 and BGE/Qdrant over the same four chunks",
    "overview": "Run both actual retrieval methods over the four identical original chunks. Inspect exact codes, names and acronym results, then contrast the lexical paraphrase miss with dense retrieval.",
    "lines": [
      {
        "code": "uv run --locked keyword-search compare-fixture --model-dir \"$model_dir\"",
        "explanation": "Builds a temporary real Qdrant index and compares rankings against BM25."
      }
    ],
    "interview": {
      "question": "Did the dense retriever find the paraphrased database passage?",
      "answer": "Yes. It ranked demo.pdf page 3 first, while BM25 returned no hits."
    }
  },
  "step:76": {
    "title": "Locate the previously frozen corpus",
    "overview": "The small fixture proves the methods differ. Locate the real frozen corpus to compare how their different signals affect gold-page discovery across the twenty original single-page questions.",
    "lines": [
      {
        "code": "corpus_dir=../../ai-d02-m01-document-corpus/project",
        "explanation": "Sets the path to M01 validated corpus project."
      }
    ],
    "interview": {
      "question": "Why not replace the questions after seeing the fixture?",
      "answer": "Changing evaluation labels would invalidate comparison against the original dense baseline."
    }
  },
  "step:77": {
    "title": "Locate the measured M07 dense report",
    "overview": "The original corpus is located. Point to M07’s recorded dense outcomes so we can compare real lexical ranking against previous measured dense ranking without repeating model inference.",
    "lines": [
      {
        "code": "dense_report=../../ai-d02-m07-chunk-size-benchmark/project/results/full-benchmark.json",
        "explanation": "Sets the path to the earlier captured report."
      }
    ],
    "interview": {
      "question": "Is the full-corpus dense score newly measured in M08?",
      "answer": "No. It is reused from the actual verified M07 run; the fixture dense comparison is newly measured."
    }
  },
  "step:78": {
    "title": "Measure BM25 on the frozen 366-page corpus",
    "overview": "Execute real lexical ranking with the unchanged 256-token chunks and original twenty questions. Recompute both page-hit rates and retain all paired rankings and input fingerprints.",
    "lines": [
      {
        "code": "uv run --locked keyword-search compare-corpus --corpus-project \"$corpus_dir\" --dense-report \"$dense_report\" --output bm25-report.json",
        "explanation": "Runs the actual corpus comparison and writes a new JSON report."
      }
    ],
    "interview": {
      "question": "What did the same frozen dataset reveal?",
      "answer": "BM25 achieved 9 of 20 gold-page hits; the saved dense baseline achieved 8 of 20."
    }
  },
  "step:79": {
    "title": "Compare measured lexical and semantic evidence",
    "overview": "The real comparisons are complete. Inspect the exact identifier result, semantic paraphrase difference and full-corpus Hit Rate@5 without treating unrelated lexical and dense raw scores as interchangeable.",
    "lines": [],
    "interview": {
      "question": "Does the higher BM25 rate prove it is always better?",
      "answer": "No. It is a small fixed development benchmark, not general or held-out performance."
    }
  },
  "step:80": {
    "title": "Review your keyword retrieval skills",
    "overview": "Use the confidence checklist to revisit original chunk IDs, identifier tokenization, positive lexical evidence, top-k ordering and the measured differences before learning to combine both retrieval methods.",
    "lines": [],
    "interview": {
      "question": "What should the next hybrid search lesson combine?",
      "answer": "The independently ranked lexical and dense results, joined using the same stable chunk IDs."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — exact terms and semantic meaning",
    "intro": "Dense retrieval is useful for paraphrases, but exact error codes, names and acronyms can be easier to find with word matching. Build real LlamaIndex BM25 over the same original chunks and deterministic point IDs as the previous dense index. Compare a four-passage example with real BGE/Qdrant, then measure lexical Hit Rate@5 on the original 20-question corpus against its captured dense baseline.",
    "sections": [
      {
        "title": "Term rarity, frequency and length",
        "text": "A rare exact code is often more informative than a common word. BM25 rewards matching terms, dampens the benefit of repeated terms, and adjusts for passage length. It does not need an embedding model."
      },
      {
        "title": "Why compare with dense search?",
        "text": "Dense vectors can discover semantically similar passages without shared words, while exact terms can provide strong lexical evidence. Their raw score magnitudes are not comparable."
      },
      {
        "title": "Execution and learning roadmap",
        "text": "Keep D02-M01 through D02-M07 in the same checkout. Python 3.12, uv 0.13.15 and a locked BM25 package; the keyword-only fixture needs no model or Qdrant server. The real comparison uses the pinned BGE ONNX files; the full lexical comparison needs the original PDFs and M07 saved report. The browser is a static replay of real captured executions. Reuse M03 page-aware chunks, M05 point IDs and M06 ranked hit records. → Keep hyphenated identifiers whole, lowercase terms, remove English stopwords and disable stemming. → Use real BM25 ranking, discard zero scores and return top-k source evidence. → Compare exact codes, names, acronyms and a paraphrase against actual dense retrieval. → Measure the same twenty frozen questions and independently validate all recorded dense source references."
      }
    ],
    "interview": {
      "question": "What is BM25 keyword retrieval?",
      "answer": "A lexical ranking method that uses matching term frequency, inverse document frequency and passage-length normalization."
    }
  }
};
