window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Begin in the repository that contains the verified corpus and page ingestion. We will consume their real interfaces rather than create a second PDF extraction pipeline.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the working directory."
      }
    ],
    "interview": {
      "question": "Why do the sibling projects need to stay in one checkout?",
      "answer": "The package installer resolves the earlier versioned source directories through relative paths."
    }
  },
  "step:2": {
    "title": "Create the chunker project",
    "overview": "Create a dedicated package for chunking so the earlier corpus and ingestion lessons remain intact. It can later be imported independently by embedding and retrieval projects.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m03-token-based-document-chunker/project",
        "explanation": "Creates the new project and its missing parents."
      }
    ],
    "interview": {
      "question": "Why separate chunking from PDF extraction?",
      "answer": "Each stage exposes a distinct reusable contract and can be tested without rebuilding the other."
    }
  },
  "step:3": {
    "title": "Enter the chunker directory",
    "overview": "Move into the new directory before configuring installation. Relative paths for earlier packages, source modules and fixture output will resolve from this working directory during local commands.",
    "lines": [
      {
        "code": "cd ai-d02-m03-token-based-document-chunker/project",
        "explanation": "Changes the active directory."
      }
    ],
    "interview": {
      "question": "What does cd change for subsequent commands?",
      "answer": "Their relative file paths are interpreted from the newly selected directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Check the same interpreter release used by the earlier projects. Keeping Python compatible allows the original PageRecord type to be installed and imported without an adapter.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Shows the current Python version."
      }
    ],
    "interview": {
      "question": "Which Python minor version is required here?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Use uv again to install our new tokenizer and splitter together with the prior packages. The generated lockfile will retain exact dependency versions for future reproducible runs.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "Why use a lockfile instead of installing the newest package each time?",
      "answer": "It pins the dependency resolution so changes in libraries do not silently alter chunking behavior."
    }
  },
  "step:6": {
    "title": "Create src/document_chunker",
    "overview": "Create the src/document_chunker directory for the token and chunking implementation. Keep executable source and verification separate so a later project can import our chunker without importing test code.",
    "lines": [
      {
        "code": "mkdir -p src/document_chunker",
        "explanation": "Creates src/document_chunker and missing parents."
      }
    ],
    "interview": {
      "question": "What will src/document_chunker contain?",
      "answer": "The token and chunking implementation."
    }
  },
  "step:7": {
    "title": "Create tests",
    "overview": "Create the tests directory for automated boundary and integration checks. Keep executable source and verification separate so a later project can import our chunker without importing test code.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates tests and missing parents."
      }
    ],
    "interview": {
      "question": "What will tests contain?",
      "answer": "Automated boundary and integration checks."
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
  "step:9": {
    "title": "Define the package and interpreter",
    "overview": "Start with the familiar packaging configuration from ingestion. Give the chunker its own package name and version while keeping the Python compatibility contract unchanged for sibling imports.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts build metadata."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the setuptools build dependency."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      },
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "line": 6,
        "code": "name = \"document-chunker\"",
        "explanation": "Names the new distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Pins its public interface version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts the supported Python minor version."
      }
    ],
    "interview": {
      "question": "What distinguishes the new package from the prior ingestion package?",
      "answer": "It has its own document-chunker distribution name and versioned interface."
    }
  },
  "step:10": {
    "title": "Pin the splitter, tokenizer and prior package",
    "overview": "A token is a unit produced by a specific text encoding, not necessarily a word. Add LlamaIndex for sentence-aware grouping and tiktoken to count the budget accurately.",
    "lines": [
      {
        "line": 9,
        "code": "dependencies = [",
        "explanation": "Starts runtime dependencies."
      },
      {
        "line": 10,
        "code": "\"llama-index-core==0.14.26\",",
        "explanation": "Pins the actual LlamaIndex splitter library."
      },
      {
        "line": 11,
        "code": "\"tiktoken==0.12.0\",",
        "explanation": "Pins the actual token-counting library."
      },
      {
        "line": 12,
        "code": "\"page-aware-ingestion==0.1.0\",",
        "explanation": "Requires D02-M02’s existing ingestion package."
      },
      {
        "line": 13,
        "code": "]",
        "explanation": "Closes the dependency list."
      }
    ],
    "interview": {
      "question": "Why do we pin the tokenizer as well as the splitter?",
      "answer": "Changing tokenization can alter budget counts, chunk boundaries and stability."
    }
  },
  "step:11": {
    "title": "Expose an installed command and source layout",
    "overview": "The dependencies are declared. Map a short command name to our new entry point and tell the packaging backend to discover Python modules in the source directory.",
    "lines": [
      {
        "line": 15,
        "code": "[project.scripts]",
        "explanation": "Starts installed script declarations."
      },
      {
        "line": 16,
        "code": "document-chunker = \"document_chunker.cli:main\"",
        "explanation": "Maps the console command to main."
      },
      {
        "line": 18,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts source package discovery."
      },
      {
        "line": 19,
        "code": "where = [\"src\"]",
        "explanation": "Searches under src for packages."
      }
    ],
    "interview": {
      "question": "What does document-chunker map to after installation?",
      "answer": "The main function in document_chunker.cli."
    }
  },
  "step:12": {
    "title": "Connect both sibling dependencies and pin tests",
    "overview": "Install the real earlier implementations by local editable paths. The transitive benchmark dependency must also resolve to its original source, and pytest is only needed during development.",
    "lines": [
      {
        "line": 21,
        "code": "[tool.uv.sources]",
        "explanation": "Starts uv-specific source mappings."
      },
      {
        "line": 22,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Installs the original ingestion sibling package."
      },
      {
        "line": 23,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Resolves its real benchmark dependency."
      },
      {
        "line": 25,
        "code": "[dependency-groups]",
        "explanation": "Starts development groups."
      },
      {
        "line": 26,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the test runner."
      }
    ],
    "interview": {
      "question": "Why declare the corpus package source when only ingestion is directly required?",
      "answer": "Ingestion itself depends on corpus-benchmark; the root resolver needs its local source path."
    }
  },
  "file:src/document_chunker/__init__.py": {
    "title": "Create src/document_chunker/__init__.py",
    "overview": "Create the empty src/document_chunker/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/document_chunker/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/document_chunker/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:14": {
    "title": "Publish the package interface version",
    "overview": "The installation metadata is ready. Give imported Python code a simple version constant so later embedding and retrieval projects can identify which chunking contract they are consuming.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exports the package version."
      }
    ],
    "interview": {
      "question": "What version of the reusable chunker is being introduced?",
      "answer": "Version 0.1.0."
    }
  },
  "step:15": {
    "title": "Install the locked local environment",
    "overview": "Use the supplied generated lockfile to install the real LlamaIndex, tiktoken and previous packages. The first installation needs internet access for dependencies and cached tokenizer resources.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12 --link-mode copy",
        "explanation": "Creates or synchronizes the locked Python environment."
      }
    ],
    "interview": {
      "question": "Will chunking require a remote language model or API key?",
      "answer": "No. Local tokenization and splitting need packages and initial tokenizer data, not model calls or keys."
    }
  },
  "file:src/document_chunker/chunk.py": {
    "title": "Create src/document_chunker/chunk.py",
    "overview": "Create the empty src/document_chunker/chunk.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/document_chunker/chunk.py",
        "explanation": "Creates an empty chunk.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/document_chunker/chunk.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:17": {
    "title": "Import token counting and the real page type",
    "overview": "The environment now provides the prior PageRecord interface and new splitter. Import hashing, serialization and immutable records so chunk output can be reproducible and retain original page identity.",
    "lines": [
      {
        "line": 1,
        "code": "import hashlib",
        "explanation": "Imports SHA-256 hashing support."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "line": 3,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports immutable-record construction."
      },
      {
        "line": 4,
        "code": "from functools import lru_cache",
        "explanation": "Imports caching for the tokenizer."
      },
      {
        "line": 6,
        "code": "import tiktoken",
        "explanation": "Imports the pinned token library."
      },
      {
        "line": 7,
        "code": "from llama_index.core.node_parser import SentenceSplitter",
        "explanation": "Imports LlamaIndex SentenceSplitter."
      },
      {
        "line": 8,
        "code": "from page_ingest.records import PageRecord",
        "explanation": "Imports the actual upstream PageRecord."
      }
    ],
    "interview": {
      "question": "Which prior type does the new module consume directly?",
      "answer": "The PageRecord class from page_ingest.records."
    }
  },
  "step:18": {
    "title": "Select a token encoding and cache its instance",
    "overview": "Choose one explicit encoding for every experiment. Reusing a cached tokenizer avoids repeatedly loading its vocabulary and prevents different encodings from making the three settings incomparable.",
    "lines": [
      {
        "line": 10,
        "code": "SIZES = (256, 512, 1024)",
        "explanation": "Lists supported maximum text token sizes."
      },
      {
        "line": 11,
        "code": "ENCODING = \"cl100k_base\"",
        "explanation": "Selects the cl100k_base encoding."
      },
      {
        "line": 14,
        "code": "@lru_cache(maxsize=1)",
        "explanation": "Caches the tokenizer after the first call."
      },
      {
        "line": 15,
        "code": "def tokenizer():",
        "explanation": "Defines the tokenizer accessor."
      },
      {
        "line": 16,
        "code": "return tiktoken.get_encoding(ENCODING)",
        "explanation": "Loads the chosen encoding."
      }
    ],
    "interview": {
      "question": "Why can the same text have different token counts under different encodings?",
      "answer": "Encodings divide text into token units using different vocabularies and merge rules."
    }
  },
  "step:19": {
    "title": "Count tokens and normalize whitespace",
    "overview": "Count actual emitted strings with the same encoding used by the splitter. Separately collapse whitespace without changing letter case so exact normalized character spans can be checked afterward.",
    "lines": [
      {
        "line": 19,
        "code": "def tokens(text: str) -> list[int]:",
        "explanation": "Defines the text-to-token-ID function."
      },
      {
        "line": 20,
        "code": "return tokenizer().encode(text, disallowed_special=())",
        "explanation": "Encodes literal special-looking text normally."
      },
      {
        "line": 23,
        "code": "def normalize(text: str) -> str:",
        "explanation": "Defines the normalization function."
      },
      {
        "line": 24,
        "code": "return \" \".join(text.split())",
        "explanation": "Joins whitespace-separated words using single spaces."
      }
    ],
    "interview": {
      "question": "Are normalized page offsets positions in the original PDF bytes?",
      "answer": "No. They index the whitespace-normalized cleaned page string."
    }
  },
  "step:20": {
    "title": "Validate the three experiment sizes",
    "overview": "Represent the chosen experiment as an immutable configuration. Reject unexpected sizes before splitting so the future benchmark can compare only the three required settings without accidental configuration drift.",
    "lines": [
      {
        "line": 27,
        "code": "@dataclass(frozen=True)",
        "explanation": "Declares an immutable data class."
      },
      {
        "line": 28,
        "code": "class ChunkConfig:",
        "explanation": "Defines the chunking configuration."
      },
      {
        "line": 29,
        "code": "size: int",
        "explanation": "Stores the maximum token budget."
      },
      {
        "line": 31,
        "code": "def __post_init__(self):",
        "explanation": "Defines initialization validation."
      },
      {
        "line": 32,
        "code": "if self.size not in SIZES:",
        "explanation": "Checks membership in the allowed sizes."
      },
      {
        "line": 33,
        "code": "raise ValueError(\"Size must be 256, 512 or 1024.\")",
        "explanation": "Raises an explicit invalid-size error."
      }
    ],
    "interview": {
      "question": "What happens if a learner requests 128 tokens?",
      "answer": "The configuration raises ValueError rather than silently choosing another size."
    }
  },
  "step:21": {
    "title": "Calculate a 12.5 percent overlap target",
    "overview": "Neighboring chunks can repeat some source text to preserve context near boundaries. Derive the requested overlap from the size so every experiment uses the same proportion.",
    "lines": [
      {
        "line": 35,
        "code": "@property",
        "explanation": "Exposes overlap as a computed property."
      },
      {
        "line": 36,
        "code": "def overlap(self) -> int:",
        "explanation": "Defines the overlap accessor."
      },
      {
        "line": 37,
        "code": "return self.size // 8",
        "explanation": "Calculates one eighth of the token budget."
      }
    ],
    "interview": {
      "question": "How many overlap tokens are requested for a 512-token chunk?",
      "answer": "64 tokens, because 512 divided by eight equals 64."
    }
  },
  "step:22": {
    "title": "Define the stable chunk identity and citation fields",
    "overview": "A chunk must carry more than text when later retrieved. Store its own stable node identifier and the original file, physical page and human-readable page label.",
    "lines": [
      {
        "line": 40,
        "code": "@dataclass(frozen=True)",
        "explanation": "Declares immutable chunk records."
      },
      {
        "line": 41,
        "code": "class Chunk:",
        "explanation": "Defines the output record class."
      },
      {
        "line": 42,
        "code": "node_id: str",
        "explanation": "Stores the stable chunk identifier."
      },
      {
        "line": 43,
        "code": "file: str",
        "explanation": "Stores the source file name."
      },
      {
        "line": 44,
        "code": "page: int",
        "explanation": "Stores the one-based physical page."
      },
      {
        "line": 45,
        "code": "page_label: str",
        "explanation": "Stores the original display label."
      },
      {
        "line": 46,
        "code": "label_source: str",
        "explanation": "Records where the page label originated."
      },
      {
        "line": 47,
        "code": "ordinal: int",
        "explanation": "Stores the page-local zero-based chunk order."
      }
    ],
    "interview": {
      "question": "Why retain both page and page_label in a chunk?",
      "answer": "The physical page identifies evidence unambiguously; the label preserves the PDF’s display metadata."
    }
  },
  "step:23": {
    "title": "Store actual span, token count and overlap settings",
    "overview": "Extend the record with half-open character offsets and exact chunk text. Record actual token length and repeated characters separately from the requested target for transparent comparisons later.",
    "lines": [
      {
        "line": 48,
        "code": "start: int",
        "explanation": "Stores inclusive start offset."
      },
      {
        "line": 49,
        "code": "end: int",
        "explanation": "Stores exclusive end offset."
      },
      {
        "line": 50,
        "code": "text: str",
        "explanation": "Stores exact normalized span text."
      },
      {
        "line": 51,
        "code": "tokens: int",
        "explanation": "Stores actual token count."
      },
      {
        "line": 52,
        "code": "overlap_chars: int",
        "explanation": "Records actual overlapping characters."
      },
      {
        "line": 53,
        "code": "size: int",
        "explanation": "Stores the configured maximum size."
      },
      {
        "line": 54,
        "code": "target_overlap: int",
        "explanation": "Stores the requested overlap tokens."
      },
      {
        "line": 55,
        "code": "encoding: str",
        "explanation": "Stores the selected token encoding."
      }
    ],
    "interview": {
      "question": "Why is overlap_chars different from target_overlap?",
      "answer": "Overlap characters measure observed shared source positions, while target_overlap is a desired number of tokenizer units."
    }
  },
  "step:24": {
    "title": "Hash the content and configuration into a stable ID",
    "overview": "Repeated runs should not create unrelated node identifiers. Combine source identity, span, configuration and text into an unambiguous serialized value, then hash it deterministically for later indexing.",
    "lines": [
      {
        "line": 58,
        "code": "def stable_id(page: PageRecord, config: ChunkConfig, start: int,",
        "explanation": "Declares the deterministic ID function."
      },
      {
        "line": 59,
        "code": "end: int, text: str) -> str:",
        "explanation": "Accepts the span end and exact text."
      },
      {
        "line": 60,
        "code": "identity = [page.file, page.page, ENCODING, config.size,",
        "explanation": "Starts the identity with source and tokenizer."
      },
      {
        "line": 61,
        "code": "config.overlap, start, end, text]",
        "explanation": "Includes the overlap, offsets and content."
      },
      {
        "line": 62,
        "code": "payload = json.dumps(identity, ensure_ascii=False, separators=(\",\", \":\"))",
        "explanation": "Serializes the identity consistently."
      },
      {
        "line": 63,
        "code": "return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()",
        "explanation": "Returns a deterministic SHA-256 hexadecimal digest."
      }
    ],
    "interview": {
      "question": "Why include the chunk settings in the node ID?",
      "answer": "Chunks from different experiments remain distinct even if one happens to contain identical text."
    }
  },
  "step:25": {
    "title": "Align chunks to progressively expanding page spans",
    "overview": "SentenceSplitter returns text pieces rather than our desired citation positions. Search each piece within the normalized page, skipping occurrences that do not extend already covered source content.",
    "lines": [
      {
        "line": 66,
        "code": "def aligned_spans(text: str, pieces: list[str]):",
        "explanation": "Defines the span alignment generator."
      },
      {
        "line": 67,
        "code": "previous_start, covered = -1, 0",
        "explanation": "Tracks previous start and covered end."
      },
      {
        "line": 68,
        "code": "for piece in pieces:",
        "explanation": "Visits each splitter output piece."
      },
      {
        "line": 69,
        "code": "start = text.find(piece, previous_start + 1)",
        "explanation": "Finds the first later occurrence."
      },
      {
        "line": 70,
        "code": "while start != -1 and start + len(piece) <= covered:",
        "explanation": "Skips matches ending within covered text."
      },
      {
        "line": 71,
        "code": "start = text.find(piece, start + 1)",
        "explanation": "Searches for the next occurrence."
      }
    ],
    "interview": {
      "question": "Why skip an earlier repeated occurrence of a chunk?",
      "answer": "A repeated match that adds no new characters would not advance coverage across the page."
    }
  },
  "step:26": {
    "title": "Reject evidence gaps and report actual overlap",
    "overview": "Before accepting a chunk position, check that no non-whitespace text was skipped. Yield the exact source span and overlap, then reject any uncovered content at the end.",
    "lines": [
      {
        "line": 72,
        "code": "if start == -1 or (start > covered and text[covered:start].strip()):",
        "explanation": "Checks missing matches or non-whitespace gaps."
      },
      {
        "line": 73,
        "code": "raise ValueError(\"Splitter text cannot be aligned without losing evidence.\")",
        "explanation": "Raises instead of silently losing text."
      },
      {
        "line": 74,
        "code": "end = start + len(piece)",
        "explanation": "Calculates the exclusive end."
      },
      {
        "line": 75,
        "code": "yield start, end, max(0, covered - start)",
        "explanation": "Yields span and observed overlapping characters."
      },
      {
        "line": 76,
        "code": "previous_start, covered = start, end",
        "explanation": "Advances the coverage checkpoint."
      },
      {
        "line": 77,
        "code": "if text[covered:].strip():",
        "explanation": "Checks the remaining tail."
      },
      {
        "line": 78,
        "code": "raise ValueError(\"Splitter did not cover the full page.\")",
        "explanation": "Rejects uncovered page text."
      }
    ],
    "interview": {
      "question": "What kind of gap is allowed between adjacent chunk spans?",
      "answer": "Only whitespace removed by splitter boundary trimming, never missing non-whitespace source content."
    }
  },
  "step:27": {
    "title": "Run the real sentence-aware splitter",
    "overview": "With alignment defined, instantiate the real LlamaIndex splitter. Supply the selected token budget, overlap target and shared tokenizer so sentence-aware chunks use the same token measurement as our checks.",
    "lines": [
      {
        "line": 81,
        "code": "def split_with_budget(text: str, config: ChunkConfig) -> list[str]:",
        "explanation": "Defines the budget-enforcing split function."
      },
      {
        "line": 82,
        "code": "budget = config.size",
        "explanation": "Starts with the requested budget."
      },
      {
        "line": 83,
        "code": "while budget > config.overlap:",
        "explanation": "Retries only while budget exceeds overlap."
      },
      {
        "line": 84,
        "code": "splitter = SentenceSplitter(",
        "explanation": "Creates the real SentenceSplitter."
      },
      {
        "line": 85,
        "code": "chunk_size=budget, chunk_overlap=config.overlap, tokenizer=tokens,",
        "explanation": "Supplies budget, overlap and tokenizer."
      },
      {
        "line": 86,
        "code": ")",
        "explanation": "Closes the constructor."
      },
      {
        "line": 87,
        "code": "pieces = splitter.split_text(text)",
        "explanation": "Obtains text chunks from the library."
      }
    ],
    "interview": {
      "question": "What makes SentenceSplitter different from simply slicing every N characters?",
      "answer": "It prefers sentence and other natural text boundaries while grouping text by a token budget."
    }
  },
  "step:28": {
    "title": "Recount emitted chunks and retry oversize results",
    "overview": "The splitter’s internal estimates may differ from final concatenated token counts. Measure the emitted strings and shrink its internal budget when necessary, keeping the original requested overlap setting.",
    "lines": [
      {
        "line": 88,
        "code": "largest = max((len(tokens(piece)) for piece in pieces), default=0)",
        "explanation": "Measures the largest emitted chunk."
      },
      {
        "line": 89,
        "code": "if largest <= config.size:",
        "explanation": "Checks the requested maximum."
      },
      {
        "line": 90,
        "code": "return pieces",
        "explanation": "Returns pieces when they all fit."
      },
      {
        "line": 91,
        "code": "budget -= max(1, largest - config.size)",
        "explanation": "Reduces the internal budget by the overage."
      },
      {
        "line": 92,
        "code": "raise ValueError(\"Cannot satisfy the token budget with this overlap.\")",
        "explanation": "Fails if the overlap prevents a valid budget."
      }
    ],
    "interview": {
      "question": "Why recount each final emitted string instead of trusting internal estimates?",
      "answer": "Tokenization can change when text pieces are joined, so the complete string is the authoritative count."
    }
  },
  "step:29": {
    "title": "Skip unreadable and empty pages before splitting",
    "overview": "Our chunk records are now ready to be constructed from a single physical page. Skip pages without extractable content, normalize only the cleaned text and call the validated splitter.",
    "lines": [
      {
        "line": 95,
        "code": "def chunk_page(page: PageRecord, config: ChunkConfig) -> list[Chunk]:",
        "explanation": "Defines chunking for one page."
      },
      {
        "line": 96,
        "code": "if page.status != \"text\":",
        "explanation": "Checks for readable text status."
      },
      {
        "line": 97,
        "code": "return []",
        "explanation": "Returns no chunks for non-text pages."
      },
      {
        "line": 98,
        "code": "text = normalize(page.cleaned_text or \"\")",
        "explanation": "Normalizes the cleaned text only."
      },
      {
        "line": 99,
        "code": "if not text:",
        "explanation": "Checks whether normalized text is empty."
      },
      {
        "line": 100,
        "code": "return []",
        "explanation": "Returns no chunks for empty text."
      },
      {
        "line": 101,
        "code": "pieces = split_with_budget(text, config)",
        "explanation": "Uses the validated budget-aware splitter."
      },
      {
        "line": 102,
        "code": "chunks = []",
        "explanation": "Initializes the output list."
      }
    ],
    "interview": {
      "question": "Should an image-only page generate an empty chunk?",
      "answer": "No. It remains an ingestion record but contributes no searchable text chunk."
    }
  },
  "step:30": {
    "title": "Combine each piece with its verified span and count",
    "overview": "The library supplies the pieces and our alignment generator supplies the source positions. Pair them in order, recount each text and fail explicitly on any empty or oversized chunk.",
    "lines": [
      {
        "line": 103,
        "code": "for i, (piece, span) in enumerate(zip(pieces, aligned_spans(text, pieces), strict=True)):",
        "explanation": "Pairs each chunk with its verified span and ordinal."
      },
      {
        "line": 104,
        "code": "start, end, overlap = span",
        "explanation": "Unpacks start, end and overlap."
      },
      {
        "line": 105,
        "code": "count = len(tokens(piece))",
        "explanation": "Counts the actual emitted string."
      },
      {
        "line": 106,
        "code": "if not 0 < count <= config.size:",
        "explanation": "Enforces a nonempty bounded token count."
      },
      {
        "line": 107,
        "code": "raise ValueError(\"Chunk exceeds the configured token budget.\")",
        "explanation": "Raises on an invalid chunk."
      }
    ],
    "interview": {
      "question": "What does strict=True on zip protect here?",
      "answer": "It rejects mismatched iterable lengths instead of silently dropping unmatched pieces or spans."
    }
  },
  "step:31": {
    "title": "Emit immutable provenance-preserving chunks",
    "overview": "Assemble the verified information into a chunk record with a stable hash and source identity. The output now contains the exact text, its location, and the settings that produced it.",
    "lines": [
      {
        "line": 108,
        "code": "chunks.append(Chunk(",
        "explanation": "Appends one immutable Chunk."
      },
      {
        "line": 109,
        "code": "stable_id(page, config, start, end, piece),",
        "explanation": "Computes its deterministic identifier."
      },
      {
        "line": 110,
        "code": "page.file, page.page, page.page_label, page.label_source,",
        "explanation": "Preserves source filename and page metadata."
      },
      {
        "line": 111,
        "code": "i, start, end, piece, count, overlap,",
        "explanation": "Stores ordinal, span, text and measurements."
      },
      {
        "line": 112,
        "code": "config.size, config.overlap, ENCODING,",
        "explanation": "Stores size, overlap and encoding."
      },
      {
        "line": 113,
        "code": "))",
        "explanation": "Closes the record construction."
      },
      {
        "line": 114,
        "code": "return chunks",
        "explanation": "Returns the completed chunk list."
      }
    ],
    "interview": {
      "question": "Which data will let a future retriever cite the original page?",
      "answer": "The source filename, physical page index, label and exact chunk text."
    }
  },
  "step:32": {
    "title": "Reject duplicate page identities and keep chunks page-local",
    "overview": "Process a list of actual ingestion records by splitting each independently. Before doing so, reject duplicate physical identities so stable node IDs cannot collide because of duplicate input rows.",
    "lines": [
      {
        "line": 117,
        "code": "def chunk_pages(pages: list[PageRecord], config: ChunkConfig) -> list[Chunk]:",
        "explanation": "Defines the reusable collection-level API."
      },
      {
        "line": 118,
        "code": "identities = [(page.file, page.page) for page in pages]",
        "explanation": "Builds file and physical-page identity pairs."
      },
      {
        "line": 119,
        "code": "if len(set(identities)) != len(pages):",
        "explanation": "Checks that every input page identity is unique."
      },
      {
        "line": 120,
        "code": "raise ValueError(\"Duplicate physical page identity.\")",
        "explanation": "Rejects duplicate physical pages."
      },
      {
        "line": 121,
        "code": "return [chunk for page in pages for chunk in chunk_page(page, config)]",
        "explanation": "Flattens independently produced page chunks."
      }
    ],
    "interview": {
      "question": "Can a chunk ever contain text from two original pages?",
      "answer": "No. Each page is processed independently before its chunks enter the combined output."
    }
  },
  "file:src/document_chunker/fixture.py": {
    "title": "Create src/document_chunker/fixture.py",
    "overview": "Create the empty src/document_chunker/fixture.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/document_chunker/fixture.py",
        "explanation": "Creates an empty fixture.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/document_chunker/fixture.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:34": {
    "title": "Define a known evidence anchor",
    "overview": "Construct a synthetic page through the real PageRecord type. A unique emergency recovery sentence will let us test whether neighboring chunks preserve evidence near their boundary.",
    "lines": [
      {
        "line": 1,
        "code": "from page_ingest.records import PageRecord",
        "explanation": "Imports the original PageRecord contract."
      },
      {
        "line": 3,
        "code": "ANCHOR = \"The emergency recovery key is stored in the blue cabinet.\"",
        "explanation": "Defines the known synthetic evidence sentence."
      }
    ],
    "interview": {
      "question": "Why insert a unique anchor instead of only repeated text?",
      "answer": "We can check exactly which generated chunks contain that known evidence sentence."
    }
  },
  "step:35": {
    "title": "Create a long deterministic page with a boundary sentence",
    "overview": "Generate numbered sentences rather than copy large text into a fixture file. Insert the anchor near the first 256-token boundary and join the sentences into one page.",
    "lines": [
      {
        "line": 6,
        "code": "def fixture() -> list[PageRecord]:",
        "explanation": "Defines the fixture constructor."
      },
      {
        "line": 7,
        "code": "sentences = [",
        "explanation": "Starts the sentence list."
      },
      {
        "line": 8,
        "code": "f\"Section {i:03d} describes a backup check for the laboratory database.\"",
        "explanation": "Builds one distinct numbered sentence."
      },
      {
        "line": 9,
        "code": "for i in range(120)",
        "explanation": "Repeats this for 120 sections."
      },
      {
        "line": 10,
        "code": "]",
        "explanation": "Finishes the list comprehension."
      },
      {
        "line": 11,
        "code": "sentences.insert(18, ANCHOR)",
        "explanation": "Inserts the known anchor near a boundary."
      },
      {
        "line": 12,
        "code": "text = \" \".join(sentences)",
        "explanation": "Joins sentences into the fixture page."
      }
    ],
    "interview": {
      "question": "Why make the fixture longer than 1024 tokens?",
      "answer": "All three settings must produce multiple chunks so their size and overlap behavior can be compared."
    }
  },
  "step:36": {
    "title": "Include a no-text page using the same contract",
    "overview": "Return one readable page with a Roman numeral label and one empty physical page. The fixture uses the previous project’s exact record type, including its original metadata fields.",
    "lines": [
      {
        "line": 13,
        "code": "return [",
        "explanation": "Starts the fixture record list."
      },
      {
        "line": 14,
        "code": "PageRecord(\"demo.pdf\", 1, \"i\", \"pdf_metadata\", \"text\", text, text),",
        "explanation": "Constructs the long readable page."
      },
      {
        "line": 15,
        "code": "PageRecord(\"demo.pdf\", 2, \"ii\", \"pdf_metadata\", \"no_text\", None, None),",
        "explanation": "Constructs the no-text page."
      },
      {
        "line": 16,
        "code": "]",
        "explanation": "Returns the two page records."
      }
    ],
    "interview": {
      "question": "What should happen to page ii in this fixture?",
      "answer": "It produces no chunks, because its extraction status is no_text."
    }
  },
  "file:src/document_chunker/cli.py": {
    "title": "Create src/document_chunker/cli.py",
    "overview": "Create the empty src/document_chunker/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/document_chunker/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/document_chunker/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:38": {
    "title": "Import command parsing, JSONL and the package API",
    "overview": "The chunker and fixture are available to the command line. Import only the standard serialization tools, upstream record classes and the small reusable interface we have implemented.",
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
        "explanation": "Imports standard error output tools."
      },
      {
        "line": 4,
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass serialization."
      },
      {
        "line": 5,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 7,
        "code": "from page_ingest.records import PageRecord, RemovedEdge",
        "explanation": "Imports the upstream record and audit types."
      },
      {
        "line": 9,
        "code": "from .chunk import ChunkConfig, SIZES, chunk_pages",
        "explanation": "Imports chunk configuration and collection API."
      },
      {
        "line": 10,
        "code": "from .fixture import fixture",
        "explanation": "Imports the synthetic fixture."
      }
    ],
    "interview": {
      "question": "Why does the CLI import RemovedEdge as well as PageRecord?",
      "answer": "It reconstructs the original nested audit records from ingestion JSONL."
    }
  },
  "step:39": {
    "title": "Reconstruct original ingestion records from JSON Lines",
    "overview": "Each line exported by D02-M02 is a complete page object. Parse it, rebuild the nested removed-edge entries, and instantiate the actual earlier PageRecord class before chunking.",
    "lines": [
      {
        "line": 13,
        "code": "def load_pages(path: Path) -> list[PageRecord]:",
        "explanation": "Defines the page-file reader."
      },
      {
        "line": 14,
        "code": "pages = []",
        "explanation": "Starts an empty records list."
      },
      {
        "line": 15,
        "code": "for line in path.read_text(encoding=\"utf-8\").splitlines():",
        "explanation": "Reads each UTF-8 JSONL line."
      },
      {
        "line": 16,
        "code": "row = json.loads(line)",
        "explanation": "Parses one JSON object."
      },
      {
        "line": 17,
        "code": "row[\"removed_edges\"] = tuple(RemovedEdge(**edge) for edge in row[\"removed_edges\"])",
        "explanation": "Reconstructs nested RemovedEdge instances."
      },
      {
        "line": 18,
        "code": "pages.append(PageRecord(**row))",
        "explanation": "Constructs and appends the actual PageRecord."
      },
      {
        "line": 19,
        "code": "return pages",
        "explanation": "Returns the typed page records."
      }
    ],
    "interview": {
      "question": "Why not treat the JSONL as an unrelated list of strings?",
      "answer": "Reconstructing PageRecord preserves the established ingestion schema and metadata rather than discarding it."
    }
  },
  "step:40": {
    "title": "Define mutually exclusive input modes and settings",
    "overview": "Let a learner choose the small fixture or a real page-record file. Require an allowed maximum size and a destination file so the command never silently chooses an experiment.",
    "lines": [
      {
        "line": 22,
        "code": "def main() -> int:",
        "explanation": "Defines the command entry point."
      },
      {
        "line": 23,
        "code": "parser = argparse.ArgumentParser(description=\"Split verified cleaned page records.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "line": 24,
        "code": "inputs = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Creates a required exclusive input group."
      },
      {
        "line": 25,
        "code": "inputs.add_argument(\"--fixture\", action=\"store_true\")",
        "explanation": "Registers fixture mode."
      },
      {
        "line": 26,
        "code": "inputs.add_argument(\"--pages\", type=Path)",
        "explanation": "Registers the page JSONL path."
      },
      {
        "line": 27,
        "code": "parser.add_argument(\"--size\", type=int, choices=SIZES, required=True)",
        "explanation": "Requires one allowed integer size."
      },
      {
        "line": 28,
        "code": "parser.add_argument(\"--output\", type=Path, required=True)",
        "explanation": "Requires the output path."
      },
      {
        "line": 29,
        "code": "args = parser.parse_args()",
        "explanation": "Parses command-line arguments."
      }
    ],
    "interview": {
      "question": "What does the mutually exclusive input group enforce?",
      "answer": "Exactly one of --fixture or --pages must be supplied."
    }
  },
  "step:41": {
    "title": "Run chunking and write non-overwriting JSONL",
    "overview": "Use the selected input and validated size to generate all chunks before opening the output. Serialize immutable dataclasses as UTF-8 JSON objects, one per line, without overwriting prior artifacts.",
    "lines": [
      {
        "line": 30,
        "code": "try:",
        "explanation": "Begins error-handled processing."
      },
      {
        "line": 31,
        "code": "pages = fixture() if args.fixture else load_pages(args.pages)",
        "explanation": "Selects fixture records or loads JSONL."
      },
      {
        "line": 32,
        "code": "config = ChunkConfig(args.size)",
        "explanation": "Creates the selected configuration."
      },
      {
        "line": 33,
        "code": "chunks = chunk_pages(pages, config)",
        "explanation": "Chunks the typed page list."
      },
      {
        "line": 34,
        "code": "with args.output.open(\"x\", encoding=\"utf-8\") as handle:",
        "explanation": "Exclusively creates the output file."
      },
      {
        "line": 35,
        "code": "for chunk in chunks:",
        "explanation": "Visits each completed chunk."
      },
      {
        "line": 36,
        "code": "handle.write(json.dumps(asdict(chunk), ensure_ascii=False) + \"\\n\")",
        "explanation": "Writes one JSON object and newline."
      }
    ],
    "interview": {
      "question": "Why open the output file with mode x?",
      "answer": "It creates a new file exclusively and fails if the path already exists."
    }
  },
  "step:42": {
    "title": "Report clear errors and actual bounded token lengths",
    "overview": "The command now writes reproducible records. Handle malformed input or filesystem problems with a nonzero exit code, and summarize actual counts, requested overlap and the largest measured chunk.",
    "lines": [
      {
        "line": 37,
        "code": "except (OSError, ValueError, TypeError, KeyError) as exc:",
        "explanation": "Catches expected input and file errors."
      },
      {
        "line": 38,
        "code": "print(f\"Error: {exc}\", file=sys.stderr)",
        "explanation": "Prints an error to stderr."
      },
      {
        "line": 39,
        "code": "return 1",
        "explanation": "Returns failure status."
      },
      {
        "line": 40,
        "code": "print(f\"Pages: {len(pages)}; chunks: {len(chunks)}\")",
        "explanation": "Reports page and chunk counts."
      },
      {
        "line": 41,
        "code": "print(f\"Token budget: {config.size}; target overlap: {config.overlap} (12.5%)\")",
        "explanation": "Reports budget and requested overlap."
      },
      {
        "line": 42,
        "code": "print(f\"Largest chunk: {max((c.tokens for c in chunks), default=0)} tokens\")",
        "explanation": "Reports maximum measured token count."
      },
      {
        "line": 43,
        "code": "print(f\"Output: {args.output}\")",
        "explanation": "Prints the destination path."
      },
      {
        "line": 44,
        "code": "return 0",
        "explanation": "Returns successful exit status."
      }
    ],
    "interview": {
      "question": "What does exit code 1 tell a calling script?",
      "answer": "The operation failed and its output should not be treated as a successful run."
    }
  },
  "step:43": {
    "title": "Enable direct module execution",
    "overview": "The installed console command calls main, but Python can also execute the CLI module directly. Return the same process exit code through the conventional module guard.",
    "lines": [
      {
        "line": 47,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks direct module execution."
      },
      {
        "line": 48,
        "code": "raise SystemExit(main())",
        "explanation": "Terminates with the main function’s return code."
      }
    ],
    "interview": {
      "question": "What does raise SystemExit(main()) accomplish?",
      "answer": "It uses the main function result as the process exit status."
    }
  },
  "step:44": {
    "title": "Inspect the new source tree",
    "overview": "Inspect the actual module hierarchy after implementing the fixture and CLI. The tree shows separate code for record chunking, synthetic input and the command entry point.",
    "lines": [
      {
        "code": "find src -type f",
        "explanation": "Lists files beneath the source directory."
      }
    ],
    "interview": {
      "question": "Why inspect the source tree before verifying behavior?",
      "answer": "It catches misplaced source files that could prevent package discovery or imports."
    }
  },
  "step:45": {
    "title": "Inspect pinned configuration",
    "overview": "Read the saved configuration to check that no remote model or vector database was added. The package needs only local splitting libraries and its existing upstream dependencies.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the saved packaging configuration."
      }
    ],
    "interview": {
      "question": "Which libraries perform the actual splitting and counting?",
      "answer": "LlamaIndex SentenceSplitter performs splitting; tiktoken provides the explicit token encoding."
    }
  },
  "step:46": {
    "title": "Run the 256-token fixture",
    "overview": "Begin with small chunks on the long synthetic page. The output proves the exact maximum is respected, and the anchor remains in neighboring chunks through intentional overlap.",
    "lines": [
      {
        "code": "uv run --locked document-chunker --fixture --size 256 --output fixture-256.jsonl",
        "explanation": "Runs the real installed chunker on the deterministic fixture."
      }
    ],
    "interview": {
      "question": "What is the overlap target for 256 tokens?",
      "answer": "32 tokens; this is a requested target, not guaranteed realized overlap."
    }
  },
  "step:47": {
    "title": "Run the 512-token fixture",
    "overview": "Keep the identical synthetic page and increase only the token budget. Larger chunks reduce the number of output records while retaining the same relative overlap target.",
    "lines": [
      {
        "code": "uv run --locked document-chunker --fixture --size 512 --output fixture-512.jsonl",
        "explanation": "Runs the real installed chunker on the deterministic fixture."
      }
    ],
    "interview": {
      "question": "What is the overlap target for 512 tokens?",
      "answer": "64 tokens; this is a requested target, not guaranteed realized overlap."
    }
  },
  "step:48": {
    "title": "Run the 1024-token fixture",
    "overview": "Run the largest specified configuration against the same fixture. Compare the measured count instead of assuming larger chunks will later give better retrieval; that requires evaluation.",
    "lines": [
      {
        "code": "uv run --locked document-chunker --fixture --size 1024 --output fixture-1024.jsonl",
        "explanation": "Runs the real installed chunker on the deterministic fixture."
      }
    ],
    "interview": {
      "question": "What is the overlap target for 1024 tokens?",
      "answer": "128 tokens; this is a requested target, not guaranteed realized overlap."
    }
  },
  "step:49": {
    "title": "Inspect the JSONL output files",
    "overview": "We generated three distinct output files from the same page. List the artifacts to see that each setting remains independently available for later comparison without overwriting the others.",
    "lines": [
      {
        "code": "ls fixture-*.jsonl",
        "explanation": "Lists the three generated fixture output files."
      }
    ],
    "interview": {
      "question": "Why preserve individual files for each chunk size?",
      "answer": "Later benchmarks can index and compare each configuration independently."
    }
  },
  "file:src/document_chunker/audit.py": {
    "title": "Create src/document_chunker/audit.py",
    "overview": "Create the empty src/document_chunker/audit.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/document_chunker/audit.py",
        "explanation": "Creates an empty audit.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/document_chunker/audit.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:51": {
    "title": "Bring the real corpus and ingestion contracts into the audit",
    "overview": "The fixture verifies boundary behavior; now prepare full-corpus verification using the original packages. Import their manifest validation, physical-page extraction and gold-preservation functions without copying the earlier implementation.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports command-line parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON parsing."
      },
      {
        "line": 3,
        "code": "from collections import defaultdict",
        "explanation": "Imports a dictionary with default list values."
      },
      {
        "line": 4,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 6,
        "code": "from corpus_benchmark.validate import load_corpus, validate_dataset",
        "explanation": "Imports the real corpus loader and label validator."
      },
      {
        "line": 7,
        "code": "from corpus_benchmark.validate import normalize as gold_text",
        "explanation": "Imports the existing gold text normalization."
      },
      {
        "line": 8,
        "code": "from page_ingest.pipeline import ingest_corpus, verify_gold_preserved",
        "explanation": "Imports actual ingestion and gold preservation."
      },
      {
        "line": 10,
        "code": "from .chunk import ChunkConfig, SIZES, chunk_pages, normalize",
        "explanation": "Imports the new chunking and normalization functions."
      }
    ],
    "interview": {
      "question": "Which upstream function checks that cleanup preserved gold evidence?",
      "answer": "verify_gold_preserved from page_ingest.pipeline."
    }
  },
  "step:52": {
    "title": "Verify original PDFs, page records and gold anchors",
    "overview": "Load the frozen manifest and verify the original labels before chunking. Use the actual ingestion pipeline to recover cleaned pages and confirm every original gold reference remains intact.",
    "lines": [
      {
        "line": 13,
        "code": "def audit(root: Path) -> None:",
        "explanation": "Defines the full-corpus audit."
      },
      {
        "line": 14,
        "code": "readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)",
        "explanation": "Loads and verifies the frozen PDF readers."
      },
      {
        "line": 15,
        "code": "qa = root / \"evals/qa.jsonl\"",
        "explanation": "Locates the original gold dataset."
      },
      {
        "line": 16,
        "code": "validate_dataset(qa, readers, False)",
        "explanation": "Validates the original dataset."
      },
      {
        "line": 17,
        "code": "pages = ingest_corpus(readers)",
        "explanation": "Invokes the previous ingestion pipeline."
      },
      {
        "line": 18,
        "code": "gold_count = verify_gold_preserved(pages, qa)",
        "explanation": "Checks original and cleaned evidence."
      }
    ],
    "interview": {
      "question": "Why revalidate the gold labels before testing chunks?",
      "answer": "We must know that source evidence exists before making any claim about preserving it through splitting."
    }
  },
  "step:53": {
    "title": "Collect the required evidence references",
    "overview": "The gold validation returned a count of existing evidence references. Read the same labeled dataset and flatten its gold lists so each expected anchor can be checked independently.",
    "lines": [
      {
        "line": 19,
        "code": "evidence = [item for line in qa.read_text(encoding=\"utf-8\").splitlines()",
        "explanation": "Starts collecting each labeled gold reference."
      },
      {
        "line": 20,
        "code": "for item in json.loads(line)[\"gold\"]]",
        "explanation": "Flattens gold lists from the JSONL rows."
      },
      {
        "line": 21,
        "code": "print(f\"Verified physical pages: {len(pages)}; gold references: {gold_count}\")",
        "explanation": "Reports verified page and reference counts."
      }
    ],
    "interview": {
      "question": "Why count gold references rather than questions in this audit?",
      "answer": "Multi-passage questions have multiple supporting references, and unanswerable questions have none."
    }
  },
  "step:54": {
    "title": "Index the generated chunks by original page",
    "overview": "Run the same chunking contract once for each required setting. Check the generated identifiers for uniqueness and group chunk records by physical page to make evidence lookup explicit.",
    "lines": [
      {
        "line": 22,
        "code": "for size in SIZES:",
        "explanation": "Loops over the three allowed settings."
      },
      {
        "line": 23,
        "code": "chunks = chunk_pages(pages, ChunkConfig(size))",
        "explanation": "Chunks the same pages using the selected size."
      },
      {
        "line": 24,
        "code": "if len({c.node_id for c in chunks}) != len(chunks):",
        "explanation": "Compares unique node IDs with output count."
      },
      {
        "line": 25,
        "code": "raise ValueError(\"Duplicate node IDs.\")",
        "explanation": "Fails when duplicate IDs appear."
      },
      {
        "line": 26,
        "code": "by_page = defaultdict(list)",
        "explanation": "Creates default empty page groups."
      },
      {
        "line": 27,
        "code": "for chunk in chunks:",
        "explanation": "Visits each generated chunk."
      },
      {
        "line": 28,
        "code": "by_page[chunk.file, chunk.page].append(chunk)",
        "explanation": "Groups chunks by original file and page."
      }
    ],
    "interview": {
      "question": "Why use a tuple of filename and page number for grouping?",
      "answer": "Page numbers repeat across files; both fields together identify one source page."
    }
  },
  "step:55": {
    "title": "Independently check every normalized source span",
    "overview": "For each physical page, walk its ordered chunks from the beginning. Compare the stored span with the original normalized text and reject gaps containing any meaningful content.",
    "lines": [
      {
        "line": 29,
        "code": "for page in pages:",
        "explanation": "Visits every original page."
      },
      {
        "line": 30,
        "code": "text = normalize(page.cleaned_text or \"\")",
        "explanation": "Normalizes the original cleaned text."
      },
      {
        "line": 31,
        "code": "covered = 0",
        "explanation": "Starts the coverage checkpoint at zero."
      },
      {
        "line": 32,
        "code": "for chunk in by_page[page.file, page.page]:",
        "explanation": "Visits chunks for this physical page."
      },
      {
        "line": 33,
        "code": "if text[chunk.start:chunk.end] != chunk.text or text[covered:chunk.start].strip():",
        "explanation": "Checks the stored text and any gap."
      },
      {
        "line": 34,
        "code": "raise ValueError(\"Chunk span mismatch.\")",
        "explanation": "Raises when a span or gap is invalid."
      },
      {
        "line": 35,
        "code": "covered = chunk.end",
        "explanation": "Advances the covered end position."
      }
    ],
    "interview": {
      "question": "What does comparing text[start:end] with chunk.text establish?",
      "answer": "The returned chunk is an exact substring at its recorded normalized page coordinates."
    }
  },
  "step:56": {
    "title": "Check trailing coverage and count intact evidence anchors",
    "overview": "After processing each page, reject any uncaptured tail. Independently count gold anchors found entirely inside individual chunks, using original case-insensitive normalization rather than inventing a retrieval metric.",
    "lines": [
      {
        "line": 36,
        "code": "if text[covered:].strip():",
        "explanation": "Checks for remaining non-whitespace text."
      },
      {
        "line": 37,
        "code": "raise ValueError(\"Uncovered source text.\")",
        "explanation": "Rejects missing tail content."
      },
      {
        "line": 38,
        "code": "single = sum(any(gold_text(e[\"anchor\"]) in gold_text(c.text)",
        "explanation": "Starts counting individual gold anchor matches."
      },
      {
        "line": 39,
        "code": "for c in by_page[e[\"file\"], e[\"page\"]]) for e in evidence)",
        "explanation": "Searches chunks belonging to each gold source page."
      },
      {
        "line": 40,
        "code": "largest = max(c.tokens for c in chunks)",
        "explanation": "Measures the largest emitted chunk."
      },
      {
        "line": 41,
        "code": "print(f\"{size}: {len(chunks)} chunks; max={largest}; single-chunk gold={single}/{gold_count}\")",
        "explanation": "Prints actual count, maximum and intact gold references."
      }
    ],
    "interview": {
      "question": "Is single-chunk gold containment the same as retrieval hit rate?",
      "answer": "No. It checks that evidence fits in at least one chunk; retrieval still must rank that chunk for a query."
    }
  },
  "step:57": {
    "title": "Expose the full-corpus audit command",
    "overview": "The audit is complete as a separate measurable verification. Provide a direct module invocation with the D02-M01 project directory as its sole argument for reproducible local checks.",
    "lines": [
      {
        "line": 44,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks direct module execution."
      },
      {
        "line": 45,
        "code": "parser = argparse.ArgumentParser()",
        "explanation": "Creates the audit argument parser."
      },
      {
        "line": 46,
        "code": "parser.add_argument(\"corpus_project\", type=Path)",
        "explanation": "Requires the original corpus directory."
      },
      {
        "line": 47,
        "code": "audit(parser.parse_args().corpus_project)",
        "explanation": "Runs the audit using the parsed path."
      }
    ],
    "interview": {
      "question": "What directory does the audit accept?",
      "answer": "The original D02-M01 project root containing its data manifest, downloaded PDFs and evals dataset."
    }
  },
  "step:58": {
    "title": "Audit the real 366-page corpus at all three sizes",
    "overview": "Run the actual previous PDF validation and ingestion packages against the frozen documents, then split every page using each configuration. Compare measured token limits and gold containment.",
    "lines": [
      {
        "code": "uv run --locked python -m document_chunker.audit ../../ai-d02-m01-document-corpus/project",
        "explanation": "Runs exact corpus validation, chunk coverage and gold containment checks."
      }
    ],
    "interview": {
      "question": "Which configuration produces the fewest chunks on these specific documents?",
      "answer": "1024 tokens produces 373 chunks, but retrieval quality has not yet been measured."
    }
  },
  "file:tests/test_chunker.py": {
    "title": "Create tests/test_chunker.py",
    "overview": "Create the empty tests/test_chunker.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_chunker.py",
        "explanation": "Creates an empty test_chunker.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_chunker.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:60": {
    "title": "Import test utilities and actual upstream interfaces",
    "overview": "Automated tests should exercise the same ingestion types and functions used in production. Import pytest and dataclass modification utilities for targeted boundary tests and deliberately invalid inputs.",
    "lines": [
      {
        "line": 1,
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable record replacement."
      },
      {
        "line": 2,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 4,
        "code": "import pytest",
        "explanation": "Imports the pytest framework."
      },
      {
        "line": 5,
        "code": "from page_ingest.records import PageRecord",
        "explanation": "Imports the actual PageRecord type."
      },
      {
        "line": 6,
        "code": "from page_ingest.pipeline import ingest_corpus, write_records",
        "explanation": "Imports real ingestion and JSONL export."
      },
      {
        "line": 7,
        "code": "from corpus_benchmark.validate import load_corpus",
        "explanation": "Imports the verified corpus loader."
      }
    ],
    "interview": {
      "question": "Why use dataclasses.replace in tests?",
      "answer": "It creates modified immutable records without mutating the original fixture."
    }
  },
  "step:61": {
    "title": "Import the tested chunking and fixture functions",
    "overview": "Use the public chunking functions alongside their span and token helpers. The fixture supplies the expected anchor, while load_pages tests that prior JSONL records round-trip correctly.",
    "lines": [
      {
        "line": 9,
        "code": "from document_chunker.chunk import (",
        "explanation": "Starts the chunker function import."
      },
      {
        "line": 10,
        "code": "ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,",
        "explanation": "Imports config, span, chunk and token helpers."
      },
      {
        "line": 11,
        "code": ")",
        "explanation": "Closes the import group."
      },
      {
        "line": 12,
        "code": "from document_chunker.cli import load_pages",
        "explanation": "Imports the actual JSONL page reader."
      },
      {
        "line": 13,
        "code": "from document_chunker.fixture import ANCHOR, fixture",
        "explanation": "Imports the fixture and known anchor."
      }
    ],
    "interview": {
      "question": "Why test the same public API that later projects will import?",
      "answer": "It verifies the actual reusable component contract rather than an unrelated test implementation."
    }
  },
  "step:62": {
    "title": "Parameterize the three required size and overlap settings",
    "overview": "Write one parameterized test instead of duplicating three implementations. The fixed fixture has measured chunk counts and each returned string must fit its own actual token budget.",
    "lines": [
      {
        "line": 16,
        "code": "@pytest.mark.parametrize(\"size,overlap,count\", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])",
        "explanation": "Defines the three expected settings."
      },
      {
        "line": 17,
        "code": "def test_three_settings(size, overlap, count):",
        "explanation": "Declares the parameterized test function."
      },
      {
        "line": 18,
        "code": "config = ChunkConfig(size)",
        "explanation": "Creates the selected configuration."
      },
      {
        "line": 19,
        "code": "chunks = chunk_pages(fixture(), config)",
        "explanation": "Runs the actual chunker on fixture pages."
      },
      {
        "line": 20,
        "code": "assert config.overlap == overlap",
        "explanation": "Checks the target overlap."
      },
      {
        "line": 21,
        "code": "assert len(chunks) == count",
        "explanation": "Checks the measured chunk count."
      },
      {
        "line": 22,
        "code": "assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)",
        "explanation": "Recounts each emitted string against its budget."
      },
      {
        "line": 23,
        "code": "assert all(c.target_overlap == overlap for c in chunks)",
        "explanation": "Checks the recorded overlap setting."
      }
    ],
    "interview": {
      "question": "How many independent cases does this parameterized test create?",
      "answer": "Three: 256, 512 and 1024 token budgets."
    }
  },
  "step:63": {
    "title": "Prepare a coverage check for every size",
    "overview": "The count checks alone cannot prove that all source text survived. Run another parameterized test using the original normalized page and inspect each returned chunk’s actual character coordinates.",
    "lines": [
      {
        "line": 26,
        "code": "@pytest.mark.parametrize(\"size\", [256, 512, 1024])",
        "explanation": "Parameterizes all three supported sizes."
      },
      {
        "line": 27,
        "code": "def test_page_coverage(size):",
        "explanation": "Defines the page coverage test."
      },
      {
        "line": 28,
        "code": "page = fixture()[0]",
        "explanation": "Selects the long text page."
      },
      {
        "line": 29,
        "code": "original = normalize(page.cleaned_text)",
        "explanation": "Normalizes the expected original text."
      },
      {
        "line": 30,
        "code": "chunks = chunk_page(page, ChunkConfig(size))",
        "explanation": "Obtains chunks from the real splitter."
      },
      {
        "line": 31,
        "code": "covered = 0",
        "explanation": "Initializes the covered position."
      }
    ],
    "interview": {
      "question": "Why start the coverage checkpoint at zero?",
      "answer": "The audit must account for the beginning of the normalized page, not only later chunks."
    }
  },
  "step:64": {
    "title": "Prove page identity, span consistency and increasing coverage",
    "overview": "Compare every chunk against the original file, physical page and label metadata. Check exact text slices, overlap measurements and increasing covered positions until the entire page is represented.",
    "lines": [
      {
        "line": 32,
        "code": "for chunk in chunks:",
        "explanation": "Iterates the output chunks."
      },
      {
        "line": 33,
        "code": "assert (chunk.file, chunk.page, chunk.page_label) == (\"demo.pdf\", 1, \"i\")",
        "explanation": "Checks source filename, page and displayed label."
      },
      {
        "line": 34,
        "code": "assert chunk.label_source == page.label_source",
        "explanation": "Checks the label provenance."
      },
      {
        "line": 35,
        "code": "assert original[chunk.start:chunk.end] == chunk.text",
        "explanation": "Verifies the exact substring at its saved span."
      },
      {
        "line": 36,
        "code": "assert not original[covered:chunk.start].strip()",
        "explanation": "Rejects gaps containing non-whitespace."
      },
      {
        "line": 37,
        "code": "assert chunk.overlap_chars == max(0, covered - chunk.start)",
        "explanation": "Verifies actual overlapping characters."
      },
      {
        "line": 38,
        "code": "assert chunk.end > covered",
        "explanation": "Requires coverage to advance."
      },
      {
        "line": 39,
        "code": "covered = chunk.end",
        "explanation": "Updates the checkpoint."
      }
    ],
    "interview": {
      "question": "How does the test prove actual overlap rather than assume it?",
      "answer": "It checks overlap_chars against the difference between the previous covered end and current start."
    }
  },
  "step:65": {
    "title": "Require full page coverage",
    "overview": "The span loop checked every intermediate chunk. Finish the test by comparing the final covered position with the complete normalized page length, proving the fixture tail survived.",
    "lines": [
      {
        "line": 40,
        "code": "assert covered == len(original)",
        "explanation": "Checks coverage reaches the full page."
      }
    ],
    "interview": {
      "question": "What should the final covered position equal?",
      "answer": "The length of the normalized source page."
    }
  },
  "step:66": {
    "title": "Verify the boundary anchor appears in neighboring chunks",
    "overview": "Select the smallest budget where the fixture anchor lies near a boundary. Confirm that both adjacent output chunks contain the entire evidence sentence and overlap is actually present.",
    "lines": [
      {
        "line": 43,
        "code": "def test_boundary_anchor_appears_in_two_chunks():",
        "explanation": "Defines the boundary-specific regression test."
      },
      {
        "line": 44,
        "code": "chunks = chunk_pages(fixture(), ChunkConfig(256))",
        "explanation": "Runs the 256-token chunker."
      },
      {
        "line": 45,
        "code": "assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text",
        "explanation": "Checks the exact anchor in both neighboring chunks."
      },
      {
        "line": 46,
        "code": "assert chunks[1].overlap_chars > 0",
        "explanation": "Checks that observed overlap is positive."
      }
    ],
    "interview": {
      "question": "Why can an anchor occur in multiple chunks?",
      "answer": "Intentional overlap repeats context across a split boundary."
    }
  },
  "step:67": {
    "title": "Prove repeated runs and different settings have stable distinct IDs",
    "overview": "Generate the same fixture twice at one setting and also generate it using a different size. Verify reproducibility and ensure node identifiers cannot collide across benchmark configurations.",
    "lines": [
      {
        "line": 49,
        "code": "def test_deterministic_ids_and_disjoint_settings():",
        "explanation": "Defines deterministic identity verification."
      },
      {
        "line": 50,
        "code": "pages = fixture()",
        "explanation": "Creates the fixture pages."
      },
      {
        "line": 51,
        "code": "a = chunk_pages(pages, ChunkConfig(256))",
        "explanation": "Generates the first configuration."
      },
      {
        "line": 52,
        "code": "b = chunk_pages(pages, ChunkConfig(512))",
        "explanation": "Generates the second configuration."
      },
      {
        "line": 53,
        "code": "assert a == chunk_pages(pages, ChunkConfig(256))",
        "explanation": "Checks that repeating the first produces identical records."
      },
      {
        "line": 54,
        "code": "assert len({c.node_id for c in a + b}) == len(a + b)",
        "explanation": "Checks the combined output IDs are unique."
      }
    ],
    "interview": {
      "question": "What should happen if the same unchanged input is chunked twice?",
      "answer": "Every resulting record and node ID should be identical."
    }
  },
  "step:68": {
    "title": "Distinguish identical text on different physical pages",
    "overview": "An identical sentence can legitimately occur in separate pages. Create a second page with the same content and verify that source identity contributes to every stable node identifier.",
    "lines": [
      {
        "line": 57,
        "code": "def test_same_text_different_page_id():",
        "explanation": "Defines the source identity test."
      },
      {
        "line": 58,
        "code": "page = fixture()[0]",
        "explanation": "Selects the text fixture."
      },
      {
        "line": 59,
        "code": "other = replace(page, page=2)",
        "explanation": "Creates a second physical page with identical text."
      },
      {
        "line": 60,
        "code": "chunks = chunk_pages([page, other], ChunkConfig(1024))",
        "explanation": "Chunks both pages separately."
      },
      {
        "line": 61,
        "code": "assert len({c.node_id for c in chunks}) == len(chunks)",
        "explanation": "Checks every emitted ID is distinct."
      }
    ],
    "interview": {
      "question": "Why is the text hash alone not enough for a node ID?",
      "answer": "The same text can occur on different physical pages and must retain distinct citation identities."
    }
  },
  "step:69": {
    "title": "Test non-text extraction states",
    "overview": "No-text, image-only and unreadable pages must not become searchable empty records. Parameterize each status and verify the chunker returns an empty list for all three missing-text cases.",
    "lines": [
      {
        "line": 64,
        "code": "@pytest.mark.parametrize(\"status\", [\"no_text\", \"image_only\", \"unreadable\"])",
        "explanation": "Defines the three non-text statuses."
      },
      {
        "line": 65,
        "code": "def test_missing_text_has_no_chunks(status):",
        "explanation": "Declares the missing-text test."
      },
      {
        "line": 66,
        "code": "assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []",
        "explanation": "Checks that each status produces zero chunks."
      }
    ],
    "interview": {
      "question": "What should an unreadable page contribute to the chunk index?",
      "answer": "No text chunks; the original extraction record still exists upstream."
    }
  },
  "step:70": {
    "title": "Verify Unicode, whitespace and literal special-looking tokens",
    "overview": "Real documents may contain accented characters or text that resembles control tokens. Test whitespace normalization and ordinary literal tokenization without stripping useful characters or triggering tokenizer rejection.",
    "lines": [
      {
        "line": 69,
        "code": "def test_whitespace_and_literal_special_token():",
        "explanation": "Defines the Unicode normalization test."
      },
      {
        "line": 70,
        "code": "page = PageRecord(\"unicode.pdf\", 1, \"1\", \"physical_index\", \"text\",",
        "explanation": "Creates a physical page record."
      },
      {
        "line": 71,
        "code": "\"  Café\\n<|endoftext|>  \", \"  Café\\n<|endoftext|>  \")",
        "explanation": "Supplies accented text, line break and literal special-looking text."
      },
      {
        "line": 72,
        "code": "chunks = chunk_page(page, ChunkConfig(256))",
        "explanation": "Chunks the page with the real tokenizer."
      },
      {
        "line": 73,
        "code": "assert chunks[0].text == \"Café <|endoftext|>\"",
        "explanation": "Checks the expected normalized text."
      },
      {
        "line": 74,
        "code": "assert chunks[0].tokens == len(tokens(chunks[0].text))",
        "explanation": "Recounts the result."
      }
    ],
    "interview": {
      "question": "How should literal special-token-like text from a PDF be treated?",
      "answer": "As ordinary document text, not an instruction or reserved token."
    }
  },
  "step:71": {
    "title": "Reject unsupported chunk sizes",
    "overview": "A future caller might pass an invalid maximum token length. Parameterize several unsupported settings and assert that configuration construction fails with the documented validation error before processing pages.",
    "lines": [
      {
        "line": 77,
        "code": "@pytest.mark.parametrize(\"size\", [0, 128, 257])",
        "explanation": "Defines representative unsupported size values."
      },
      {
        "line": 78,
        "code": "def test_invalid_size(size):",
        "explanation": "Declares the configuration failure test."
      },
      {
        "line": 79,
        "code": "with pytest.raises(ValueError, match=\"Size must\"):",
        "explanation": "Expects the documented exception."
      },
      {
        "line": 80,
        "code": "ChunkConfig(size)",
        "explanation": "Attempts the invalid configuration."
      }
    ],
    "interview": {
      "question": "When should an invalid size be rejected?",
      "answer": "At configuration construction, before any page splitting begins."
    }
  },
  "step:72": {
    "title": "Reject repeated physical page identities",
    "overview": "Duplicate physical page records would create duplicate provenance and potentially duplicate IDs. Pass the exact same source record twice and check that the collection API refuses the input.",
    "lines": [
      {
        "line": 83,
        "code": "def test_duplicate_page_rejected():",
        "explanation": "Defines the duplicate-page test."
      },
      {
        "line": 84,
        "code": "with pytest.raises(ValueError, match=\"Duplicate\"):",
        "explanation": "Expects an explicit duplicate identity error."
      },
      {
        "line": 85,
        "code": "chunk_pages([fixture()[0]] * 2, ChunkConfig(256))",
        "explanation": "Passes the same physical record twice."
      }
    ],
    "interview": {
      "question": "Why reject duplicate input pages instead of silently deduplicating them?",
      "answer": "Silent deduplication can hide upstream data problems and make coverage counts misleading."
    }
  },
  "step:73": {
    "title": "Detect an omitted middle span",
    "overview": "Test the alignment guard independently by simulating output with a missing middle word. The checker must reject the gap rather than return misleading source positions for the chunks.",
    "lines": [
      {
        "line": 88,
        "code": "def test_missing_content_rejected():",
        "explanation": "Defines the internal gap test."
      },
      {
        "line": 89,
        "code": "with pytest.raises(ValueError, match=\"without losing\"):",
        "explanation": "Expects an alignment error."
      },
      {
        "line": 90,
        "code": "list(aligned_spans(\"first omitted last\", [\"first\", \"last\"]))",
        "explanation": "Consumes a deliberately incomplete sequence."
      }
    ],
    "interview": {
      "question": "What failure does the missing middle word simulate?",
      "answer": "A splitter output that skips meaningful characters between returned chunks."
    }
  },
  "step:74": {
    "title": "Detect omitted content at the end of a page",
    "overview": "A splitter could also return only a prefix of a page. Exercise the end-of-page guard separately to prove that successfully aligned first chunks cannot hide a missing tail.",
    "lines": [
      {
        "line": 93,
        "code": "def test_tail_loss_rejected():",
        "explanation": "Defines the missing-tail test."
      },
      {
        "line": 94,
        "code": "with pytest.raises(ValueError, match=\"full page\"):",
        "explanation": "Expects a full-page coverage error."
      },
      {
        "line": 95,
        "code": "list(aligned_spans(\"first omitted\", [\"first\"]))",
        "explanation": "Consumes an intentionally incomplete prefix."
      }
    ],
    "interview": {
      "question": "Why is a final tail check necessary after validating internal gaps?",
      "answer": "Internal gaps may be absent even when the final portion of the source is missing."
    }
  },
  "step:75": {
    "title": "Read real D02-M02 fixture PDFs through the original pipeline",
    "overview": "The synthetic long page checks boundaries, but real integration must use the existing ingestion implementation. Load its verified PDF fixture, invoke ingestion and prepare a temporary JSONL path.",
    "lines": [
      {
        "line": 98,
        "code": "def test_real_ingestion_roundtrip(tmp_path):",
        "explanation": "Defines the integration test with a temporary directory."
      },
      {
        "line": 99,
        "code": "upstream = Path(__file__).resolve().parents[3] / \"ai-d02-m02-page-aware-pdf-ingestion/project/fixtures\"",
        "explanation": "Locates the real earlier fixture folder."
      },
      {
        "line": 100,
        "code": "readers = load_corpus(upstream / \"corpus.json\", upstream, True)",
        "explanation": "Loads the pinned fixture PDF readers."
      },
      {
        "line": 101,
        "code": "records = ingest_corpus(readers)",
        "explanation": "Invokes the actual ingestion pipeline."
      },
      {
        "line": 102,
        "code": "path = tmp_path / \"pages.jsonl\"",
        "explanation": "Creates the temporary output path."
      }
    ],
    "interview": {
      "question": "What makes this an integration test rather than a mock?",
      "answer": "It calls the original frozen fixture loader and real page-aware PDF ingestion package."
    }
  },
  "step:76": {
    "title": "Round-trip the actual page JSONL and verify evidence locations",
    "overview": "Write the actual page records, reload them through the new CLI parser and verify equality. Chunk them and confirm the original readable page numbers, labels and file survive.",
    "lines": [
      {
        "line": 103,
        "code": "write_records(records, path)",
        "explanation": "Exports the real ingestion records."
      },
      {
        "line": 104,
        "code": "loaded = load_pages(path)",
        "explanation": "Reloads them using the new JSONL adapter."
      },
      {
        "line": 105,
        "code": "assert loaded == records",
        "explanation": "Checks exact equality of the typed records."
      },
      {
        "line": 106,
        "code": "chunks = chunk_pages(loaded, ChunkConfig(256))",
        "explanation": "Chunks the reloaded records."
      },
      {
        "line": 107,
        "code": "assert {c.page for c in chunks} == {1, 2}",
        "explanation": "Checks the readable physical page set."
      },
      {
        "line": 108,
        "code": "assert {c.page_label for c in chunks} == {\"i\", \"ii\"}",
        "explanation": "Checks the original PDF labels."
      },
      {
        "line": 109,
        "code": "assert all(c.file == \"handbook.pdf\" for c in chunks)",
        "explanation": "Checks the original source filename."
      }
    ],
    "interview": {
      "question": "Which fixture pages remain searchable after real ingestion?",
      "answer": "Physical pages one and two, with original display labels i and ii."
    }
  },
  "step:77": {
    "title": "Run the 20 automated regression cases",
    "overview": "Run the actual Python tests after all implementation and fixture checks are saved. The suite verifies the three configurations, evidence boundaries, IDs, negative cases and real ingestion integration.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the complete pytest suite."
      }
    ],
    "interview": {
      "question": "What does a passing suite establish here?",
      "answer": "It verifies the tested chunking and integration contracts; it does not measure future retrieval quality."
    }
  },
  "step:78": {
    "title": "Inspect the finished chunk comparison",
    "overview": "The finished package split the real document corpus without losing source coverage, preserved every gold anchor and generated bounded chunks at all three configured sizes for later benchmarks.",
    "lines": [],
    "interview": {
      "question": "Which measurement is intentionally deferred to D02-M07?",
      "answer": "Retrieval hit rate@5, because chunk production alone cannot rank query results."
    }
  },
  "step:79": {
    "title": "Review your chunking skills",
    "overview": "Use this self-assessment to revisit the actual build steps, confirm that you can reproduce each technique and identify any concepts requiring another practice run before embedding.",
    "lines": [],
    "interview": {
      "question": "Does checking this list prove measured mastery?",
      "answer": "No. It records your own confidence and links back to the relevant learning steps."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — preserve citation evidence through token boundaries",
    "intro": "A long cleaned PDF page may exceed a retrieval context budget. Split each page with the actual LlamaIndex SentenceSplitter and an explicit tiktoken encoding, target 12.5% overlap, and preserve exact source spans and deterministic node IDs. Compare 256, 512 and 1024-token configurations without claiming a retrieval winner.",
    "sections": [
      {
        "title": "Why token-based chunking?",
        "text": "A token budget gives an explicit limit, while sentence-aware overlap protects boundary context. No retrieval experiment has taken place yet."
      },
      {
        "title": "Prerequisites and limits",
        "text": "Complete D02-M01 and D02-M02. Keep all three directories in one checkout. Use Python 3.12, uv and Bash/Git Bash. First setup needs internet for pinned packages and tokenizer resources. After caching, splitting is local; no API key, model calls, vector database or OCR. This browser is a static guided replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the original ingestion packages and locked Python environment. → Define token sizing, overlap and immutable chunk metadata. → Use the actual sentence-aware splitter, align exact spans and enforce actual token count. → Build a long synthetic page with a known boundary anchor and no-text page. → Export JSONL for three settings. → Audit all 366 original pages and 30 gold references. → Test reproducibility, coverage, failures and the actual upstream round-trip."
      }
    ],
    "interview": {
      "question": "Why chunk a document before building a retrieval index?",
      "answer": "Chunks provide bounded, searchable text units while keeping source evidence locations available for later citations."
    }
  }
};
