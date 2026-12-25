window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the Mini-Projects checkout",
    "overview": "Start inside the repository containing the earlier corpus, chunker, model and retriever. This experiment combines those actual packages so changing chunk size is our controlled comparison.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "Why keep all prerequisites in the same checkout?",
      "answer": "The new package resolves the earlier actual source packages through relative paths."
    }
  },
  "step:2": {
    "title": "Create the benchmark project",
    "overview": "Create an independent package for comparing the chunk sizes. Keeping the experiment separate protects earlier indexing behavior and stores the measured report beside the runnable benchmark.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m07-chunk-size-benchmark/project",
        "explanation": "Creates the benchmark package directory."
      }
    ],
    "interview": {
      "question": "Why not modify the existing chunker for this lesson?",
      "answer": "The chunker already exposes its three configurations; the benchmark should reuse that interface."
    }
  },
  "step:3": {
    "title": "Enter the benchmark project",
    "overview": "The experiment directory is ready. Enter it before creating the package settings and modules, so the commands operate relative to the intended benchmark project folder.",
    "lines": [
      {
        "code": "cd ai-d02-m07-chunk-size-benchmark/project",
        "explanation": "Changes the shell working directory."
      }
    ],
    "interview": {
      "question": "What does cd accomplish here?",
      "answer": "It selects the folder where subsequent relative file paths are resolved."
    }
  },
  "step:4": {
    "title": "Confirm Python",
    "overview": "All previous retrieval packages use Python 3.12. Confirm the active runtime before we install those same versions and implement the controlled experiment using their existing APIs.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python version."
      }
    ],
    "interview": {
      "question": "Why match the earlier Python version?",
      "answer": "The existing model and vector database packages were tested against that interpreter."
    }
  },
  "step:5": {
    "title": "Confirm uv",
    "overview": "The interpreter is confirmed. Use the same package manager and dependency lock approach as earlier projects to avoid changing the underlying retrieval stack during the experiment.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "What does dependency pinning help control?",
      "answer": "It keeps library versions and therefore retrieval implementation consistent between configurations."
    }
  },
  "step:6": {
    "title": "Create src/chunk_size_benchmark",
    "overview": "Create src/chunk_size_benchmark for the benchmark, metrics and window adapter modules. Keep authored modules, automated regression checks and measured outputs separate so each result can be inspected and reproduced.",
    "lines": [
      {
        "code": "mkdir -p src/chunk_size_benchmark",
        "explanation": "Creates the src/chunk_size_benchmark directory and any missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in src/chunk_size_benchmark?",
      "answer": "The benchmark, metrics and window adapter modules."
    }
  },
  "step:7": {
    "title": "Create tests",
    "overview": "Create tests for independent checks of the measurement logic. Keep authored modules, automated regression checks and measured outputs separate so each result can be inspected and reproduced.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the tests directory and any missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in tests?",
      "answer": "Independent checks of the measurement logic."
    }
  },
  "step:8": {
    "title": "Create results",
    "overview": "Create results for the actual saved benchmark report. Keep authored modules, automated regression checks and measured outputs separate so each result can be inspected and reproduced.",
    "lines": [
      {
        "code": "mkdir -p results",
        "explanation": "Creates the results directory and any missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in results?",
      "answer": "The actual saved benchmark report."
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
    "title": "Exclude unrelated generated files",
    "overview": "A benchmark produces local environments and run outputs in addition to authored files. Exclude Python caches and a default scratch report while retaining the verified named report.",
    "lines": [
      {
        "line": 1,
        "code": "__pycache__/",
        "explanation": "Ignores Python bytecode caches."
      },
      {
        "line": 2,
        "code": ".venv/",
        "explanation": "Ignores the local dependency environment."
      },
      {
        "line": 3,
        "code": ".pytest_cache/",
        "explanation": "Ignores pytest cache data."
      },
      {
        "line": 4,
        "code": "*.egg-info/",
        "explanation": "Ignores generated package metadata."
      },
      {
        "line": 5,
        "code": "benchmark.json",
        "explanation": "Ignores the default scratch output filename."
      }
    ],
    "interview": {
      "question": "Why retain one measured result while ignoring scratch reports?",
      "answer": "The verified report documents the actual benchmark; temporary runs need not be committed."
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
    "title": "Describe the benchmark package and its direct dependency",
    "overview": "Declare the new installable package, use Python 3.12 and depend on the existing M06 retrieval layer. All earlier index, embedding and corpus libraries remain transitive dependencies.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts build-system metadata."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the build dependency."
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
        "code": "name = \"chunk-size-benchmark\"",
        "explanation": "Names the new distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Sets version 0.1.0."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "line": 9,
        "code": "dependencies = [\"dense-vector-retriever==0.1.0\"]",
        "explanation": "Depends on actual M06 retrieval."
      }
    ],
    "interview": {
      "question": "Which package supplies the earlier typed search interface?",
      "answer": "dense-vector-retriever version 0.1.0."
    }
  },
  "step:13": {
    "title": "Register the benchmark command",
    "overview": "The package has a distribution name and dependency. Register a console command for the experiment and define where setuptools should discover the new Python package source.",
    "lines": [
      {
        "line": 11,
        "code": "[project.scripts]",
        "explanation": "Starts executable command settings."
      },
      {
        "line": 12,
        "code": "chunk-benchmark = \"chunk_size_benchmark.cli:main\"",
        "explanation": "Maps chunk-benchmark to cli.main."
      },
      {
        "line": 14,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "line": 15,
        "code": "where = [\"src\"]",
        "explanation": "Looks for packages under src."
      }
    ],
    "interview": {
      "question": "What Python function handles chunk-benchmark?",
      "answer": "The main function of chunk_size_benchmark.cli."
    }
  },
  "step:14": {
    "title": "Map actual sibling package sources",
    "overview": "The direct dependency references M06, which in turn uses earlier libraries. Provide their real relative source locations so the experiment imports the same tested retrieval stack.",
    "lines": [
      {
        "line": 17,
        "code": "[tool.uv.sources]",
        "explanation": "Starts uv source declarations."
      },
      {
        "line": 18,
        "code": "dense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }",
        "explanation": "Locates M06 ranked retrieval."
      },
      {
        "line": 19,
        "code": "qdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }",
        "explanation": "Locates M05 persistent Qdrant."
      },
      {
        "line": 20,
        "code": "local-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }",
        "explanation": "Locates M04 actual BGE encoder."
      },
      {
        "line": 21,
        "code": "document-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }",
        "explanation": "Locates M03 token chunking."
      },
      {
        "line": 22,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Locates M02 cleaned-page ingestion."
      },
      {
        "line": 23,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Locates M01 corpus validation."
      }
    ],
    "interview": {
      "question": "Why map all six earlier packages locally?",
      "answer": "It uses the actual repository implementations instead of unrelated or duplicated distributions."
    }
  },
  "step:15": {
    "title": "Pin the independent test runner",
    "overview": "The package dependencies now resolve through the previous source. Add the tested pytest version as a development dependency so the measurement functions can be verified independently.",
    "lines": [
      {
        "line": 25,
        "code": "[dependency-groups]",
        "explanation": "Starts development dependency settings."
      },
      {
        "line": 26,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the previously tested pytest version."
      }
    ],
    "interview": {
      "question": "Why is pytest a development dependency?",
      "answer": "It is required to run regression tests, not for a normal benchmark invocation."
    }
  },
  "step:16": {
    "title": "Inspect the saved package configuration",
    "overview": "The package configuration is saved. Inspect it before authoring the experiment to check that each sibling path and the command entry point refer to real source.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the saved project settings."
      }
    ],
    "interview": {
      "question": "What does cat do to a text configuration?",
      "answer": "It displays contents without modifying them."
    }
  },
  "file:src/chunk_size_benchmark/__init__.py": {
    "title": "Create src/chunk_size_benchmark/__init__.py",
    "overview": "Create the empty src/chunk_size_benchmark/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/chunk_size_benchmark/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/chunk_size_benchmark/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:18": {
    "title": "Declare the benchmark purpose",
    "overview": "The distribution is configured, so add the package marker describing its controlled retrieval experiment. This gives readers a clear purpose before seeing the metric and implementation modules.",
    "lines": [
      {
        "line": 1,
        "code": "\"\"\"Controlled retrieval experiment over frozen document questions.\"\"\"",
        "explanation": "Documents the purpose of the benchmark package."
      }
    ],
    "interview": {
      "question": "What is a controlled experiment in this lesson?",
      "answer": "Compare the chosen chunk sizes while keeping corpus, queries, model policy and k fixed."
    }
  },
  "file:src/chunk_size_benchmark/metrics.py": {
    "title": "Create src/chunk_size_benchmark/metrics.py",
    "overview": "Create the empty src/chunk_size_benchmark/metrics.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/chunk_size_benchmark/metrics.py",
        "explanation": "Creates an empty metrics.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/chunk_size_benchmark/metrics.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:20": {
    "title": "Define the immutable gold question record",
    "overview": "Before ranking anything, define the evidence label for one frozen question. Retain its unique identifier, original text, document filename and physical page so each trial uses identical truth.",
    "lines": [
      {
        "line": 1,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the dataclass decorator."
      },
      {
        "line": 4,
        "code": "@dataclass(frozen=True)",
        "explanation": "Declares an immutable record."
      },
      {
        "line": 5,
        "code": "class GoldQuestion:",
        "explanation": "Names the gold question type."
      },
      {
        "line": 6,
        "code": "id: str",
        "explanation": "Stores the stable question identifier."
      },
      {
        "line": 7,
        "code": "question: str",
        "explanation": "Stores the original question wording."
      },
      {
        "line": 8,
        "code": "file: str",
        "explanation": "Stores the expected document filename."
      },
      {
        "line": 9,
        "code": "page: int",
        "explanation": "Stores the one-based physical page."
      }
    ],
    "interview": {
      "question": "What is a gold page?",
      "answer": "The reference source page expected to contain the evidence for a labeled question."
    }
  },
  "step:21": {
    "title": "Compute a Boolean page hit at k",
    "overview": "The reference record is defined. Compare the exact file and page pair with the first k ranked chunks, returning one Boolean result for each complete question.",
    "lines": [
      {
        "line": 12,
        "code": "def hit_at_k(gold: tuple[str, int], ranked: list[tuple[str, int]], k: int) -> bool:",
        "explanation": "Defines the reusable page-hit calculation."
      },
      {
        "line": 13,
        "code": "if type(k) is not int or k < 1:",
        "explanation": "Requires a positive integer cutoff."
      },
      {
        "line": 14,
        "code": "raise ValueError(\"k must be a positive integer.\")",
        "explanation": "Reports an invalid cutoff."
      },
      {
        "line": 15,
        "code": "return gold in ranked[:k]",
        "explanation": "Tests membership in the first k ranked results."
      }
    ],
    "interview": {
      "question": "Why compare file and page together?",
      "answer": "Different PDFs can have the same physical page number. Both must match the gold reference."
    }
  },
  "step:22": {
    "title": "Calculate Hit Rate with the frozen denominator",
    "overview": "One question yields one hit or miss. Check that the outcomes cover exactly the frozen query IDs and contain only Boolean values before averaging the hit count.",
    "lines": [
      {
        "line": 18,
        "code": "def hit_rate(expected: set[str], outcomes: dict[str, bool]) -> float:",
        "explanation": "Defines metric aggregation over the expected IDs."
      },
      {
        "line": 19,
        "code": "if not expected or set(outcomes) != expected:",
        "explanation": "Requires a nonempty exact matching question set."
      },
      {
        "line": 20,
        "code": "raise ValueError(\"Outcomes must match the nonempty frozen ID set.\")",
        "explanation": "Rejects missing or extra outcomes."
      },
      {
        "line": 21,
        "code": "if any(type(value) is not bool for value in outcomes.values()):",
        "explanation": "Requires each outcome to be Boolean."
      },
      {
        "line": 22,
        "code": "raise ValueError(\"Outcomes must be Boolean page hits.\")",
        "explanation": "Reports invalid outcome data."
      },
      {
        "line": 23,
        "code": "return sum(outcomes.values()) / len(expected)",
        "explanation": "Divides the number of hits by the expected count."
      }
    ],
    "interview": {
      "question": "How is Hit Rate@5 calculated on twenty questions?",
      "answer": "Divide the number of questions with their gold page in the first five chunks by twenty."
    }
  },
  "step:23": {
    "title": "Find all measured winning chunk sizes",
    "overview": "The rate uses a fixed denominator, so compare the integer hit counts directly. Return every configuration attaining the highest count instead of selecting an arbitrary winner on ties.",
    "lines": [
      {
        "line": 26,
        "code": "def winners(hit_counts: dict[int, int]) -> list[int]:",
        "explanation": "Defines a winner selector for measured counts."
      },
      {
        "line": 27,
        "code": "if not hit_counts or any(type(n) is not int or n < 0 for n in hit_counts.values()):",
        "explanation": "Requires nonnegative integer hit counts."
      },
      {
        "line": 28,
        "code": "raise ValueError(\"Expected nonnegative integer hit counts.\")",
        "explanation": "Rejects invalid measurements."
      },
      {
        "line": 29,
        "code": "best = max(hit_counts.values())",
        "explanation": "Finds the largest observed hit count."
      },
      {
        "line": 30,
        "code": "return sorted(size for size, count in hit_counts.items() if count == best)",
        "explanation": "Returns all sizes matching the largest count in sorted order."
      }
    ],
    "interview": {
      "question": "What happens when two configurations tie?",
      "answer": "Both winning sizes are reported; no unsupported preference is invented."
    }
  },
  "file:src/chunk_size_benchmark/window.py": {
    "title": "Create src/chunk_size_benchmark/window.py",
    "overview": "Create the empty src/chunk_size_benchmark/window.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/chunk_size_benchmark/window.py",
        "explanation": "Creates an empty window.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/chunk_size_benchmark/window.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:25": {
    "title": "Reuse the actual BGE model and name the window policy",
    "overview": "The chunker supports sizes larger than BGE’s input limit. Import the actual model and normalization helper, then define a fixed model-window policy shared by every configuration.",
    "lines": [
      {
        "line": 1,
        "code": "import math",
        "explanation": "Imports accurate floating-point summation."
      },
      {
        "line": 2,
        "code": "from functools import lru_cache",
        "explanation": "Imports bounded result caching."
      },
      {
        "line": 4,
        "code": "from local_text_embedding.bge import BgeEncoder, MAX_TOKENS",
        "explanation": "Imports the existing BGE encoder and model token limit."
      },
      {
        "line": 5,
        "code": "from local_text_embedding.records import Embedding",
        "explanation": "Imports the typed embedding record."
      },
      {
        "line": 6,
        "code": "from local_text_embedding.similarity import unit",
        "explanation": "Imports the nonzero vector normalization helper."
      },
      {
        "line": 8,
        "code": "WINDOW_CONTENT = 480",
        "explanation": "Targets 480 content tokens per split window."
      },
      {
        "line": 9,
        "code": "POLICY = \"nonoverlap-window480-unit-mean-v1\"",
        "explanation": "Names the exact new encoding policy."
      }
    ],
    "interview": {
      "question": "Why cannot BGE directly encode every 1024-token chunk?",
      "answer": "Its own tokenizer and model have a 512-token input limit, independent of cl100k chunk size."
    }
  },
  "step:26": {
    "title": "Measure the actual model token length",
    "overview": "The policy is defined, but the chunker uses a different tokenizer. Begin the passage splitter by rejecting blank text and measuring the exact encoder input before splitting.",
    "lines": [
      {
        "line": 12,
        "code": "def windows(text: str, tokenizer) -> list[str]:",
        "explanation": "Defines a splitter for the actual model tokenizer."
      },
      {
        "line": 13,
        "code": "if not text.strip():",
        "explanation": "Rejects whitespace-only passages."
      },
      {
        "line": 14,
        "code": "raise ValueError(\"Passage must not be empty.\")",
        "explanation": "Reports invalid passage input."
      },
      {
        "line": 15,
        "code": "parts = []",
        "explanation": "Creates the list of exact text parts."
      },
      {
        "line": 16,
        "code": "remaining = text",
        "explanation": "Starts with the complete original text."
      },
      {
        "line": 17,
        "code": "while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:",
        "explanation": "Checks actual token count including special tokens."
      },
      {
        "line": 18,
        "code": "content = tokenizer.encode(remaining, add_special_tokens=False)",
        "explanation": "Obtains content token offsets without special tokens."
      }
    ],
    "interview": {
      "question": "Why count BGE tokens separately from chunker tokens?",
      "answer": "Different tokenizers can produce different numbers of tokens for the same text."
    }
  },
  "step:27": {
    "title": "Choose and verify a safe character boundary",
    "overview": "Long passages need model-compatible segments without truncation. Use the tokenizer’s character offset near the fixed window target, then shrink unsafe boundaries until the encoded prefix fits.",
    "lines": [
      {
        "line": 19,
        "code": "cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2",
        "explanation": "Chooses a character cut from content token offsets."
      },
      {
        "line": 20,
        "code": "if not 0 < cut < len(remaining):",
        "explanation": "Checks the boundary moves forward through the text."
      },
      {
        "line": 21,
        "code": "cut = len(remaining) // 2",
        "explanation": "Falls back to splitting the remaining characters in half."
      },
      {
        "line": 22,
        "code": "while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:",
        "explanation": "Recounts the proposed prefix against the actual model budget."
      },
      {
        "line": 23,
        "code": "cut //= 2",
        "explanation": "Shrinks an oversized proposed prefix."
      },
      {
        "line": 24,
        "code": "if cut <= 0 or not remaining[:cut].strip():",
        "explanation": "Rejects invalid or blank prefixes."
      },
      {
        "line": 25,
        "code": "raise ValueError(\"Cannot split a passage into safe model windows.\")",
        "explanation": "Reports inability to create a safe window."
      }
    ],
    "interview": {
      "question": "What is a token offset?",
      "answer": "The character position where that token begins or ends in the original text."
    }
  },
  "step:28": {
    "title": "Preserve every remaining character of the chunk",
    "overview": "A safe prefix fits the model limit. Keep that exact prefix, advance through the remaining original text, and append any final suffix without deleting whitespace or characters.",
    "lines": [
      {
        "line": 26,
        "code": "parts.append(remaining[:cut])",
        "explanation": "Appends the exact accepted text prefix."
      },
      {
        "line": 27,
        "code": "remaining = remaining[cut:]",
        "explanation": "Advances to the untouched remainder."
      },
      {
        "line": 28,
        "code": "if remaining.strip():",
        "explanation": "Checks for remaining nonblank text."
      },
      {
        "line": 29,
        "code": "parts.append(remaining)",
        "explanation": "Appends the final nonblank suffix."
      },
      {
        "line": 30,
        "code": "elif remaining and parts:",
        "explanation": "Handles a trailing whitespace-only remainder."
      },
      {
        "line": 31,
        "code": "parts[-1] += remaining",
        "explanation": "Preserves trailing whitespace on the final window."
      }
    ],
    "interview": {
      "question": "Are these model windows new Qdrant points?",
      "answer": "No. They are intermediate model inputs; each original chunk still receives one pooled vector."
    }
  },
  "step:29": {
    "title": "Verify complete text coverage and model-safe lengths",
    "overview": "All model windows have been prepared. Join them to verify exact original coverage, then independently recount every emitted piece so oversize inputs cannot silently reach BGE.",
    "lines": [
      {
        "line": 32,
        "code": "if \"\".join(parts) != text:",
        "explanation": "Compares concatenated parts to the original text."
      },
      {
        "line": 33,
        "code": "raise ValueError(\"Model windows lost original passage characters.\")",
        "explanation": "Rejects lost or altered characters."
      },
      {
        "line": 34,
        "code": "if any(len(tokenizer.encode(part).ids) > MAX_TOKENS for part in parts):",
        "explanation": "Rechecks every window’s token count."
      },
      {
        "line": 35,
        "code": "raise ValueError(\"Model window exceeds the token limit.\")",
        "explanation": "Rejects a window that exceeds the model limit."
      },
      {
        "line": 36,
        "code": "return parts",
        "explanation": "Returns the verified list of original text parts."
      }
    ],
    "interview": {
      "question": "How does the splitter prove it did not truncate evidence?",
      "answer": "Concatenating all emitted parts must reproduce the complete original passage exactly."
    }
  },
  "step:30": {
    "title": "Introduce a separate model identity for pooled chunks",
    "overview": "The verified splitter can handle longer inputs. Wrap the existing BGE encoder with a new explicit policy identity so the experiment never mixes these vectors with an older index.",
    "lines": [
      {
        "line": 39,
        "code": "class WindowEncoder:",
        "explanation": "Defines the new encoder adapter."
      },
      {
        "line": 40,
        "code": "def __init__(self, base: BgeEncoder):",
        "explanation": "Receives the actual earlier encoder."
      },
      {
        "line": 41,
        "code": "self.base = base",
        "explanation": "Stores the underlying encoder instance."
      },
      {
        "line": 42,
        "code": "self.model_id = base.model_id + \":\" + POLICY",
        "explanation": "Builds the model identity including window policy."
      },
      {
        "line": 43,
        "code": "self.window_counts = {}",
        "explanation": "Tracks how many windows each original chunk used."
      }
    ],
    "interview": {
      "question": "Why append the window policy to the embedding identity?",
      "answer": "Pooling changes how document chunks are encoded, so it must be part of the compatibility contract."
    }
  },
  "step:31": {
    "title": "Reuse one cached vector per unchanged question",
    "overview": "Our adapter now names its encoding policy. Cache identical inputs and keep the prior query-mode prefix unchanged, returning normal BGE question vectors under the shared experiment identity.",
    "lines": [
      {
        "line": 45,
        "code": "@lru_cache(maxsize=4096)",
        "explanation": "Caches up to 4096 exact encode inputs."
      },
      {
        "line": 46,
        "code": "def encode(self, text: str, *, query: bool = False) -> Embedding:",
        "explanation": "Defines the common embedding interface."
      },
      {
        "line": 47,
        "code": "if query:",
        "explanation": "Detects question encoding mode."
      },
      {
        "line": 48,
        "code": "vector = self.base.encode(text, query=True)",
        "explanation": "Delegates questions to actual BGE query mode."
      },
      {
        "line": 49,
        "code": "return Embedding(self.model_id, vector.values)",
        "explanation": "Returns the same query values with the experiment identity."
      }
    ],
    "interview": {
      "question": "Why encode each question once for the whole comparison?",
      "answer": "Identical query vectors ensure changes in retrieval arise from the indexed chunk configurations."
    }
  },
  "step:32": {
    "title": "Encode every model-safe window of a document chunk",
    "overview": "Questions use the original query behavior. Split each document chunk into verified model windows, encode them all with BGE, and record their count for the benchmark report.",
    "lines": [
      {
        "line": 50,
        "code": "parts = windows(text, self.base.tokenizer)",
        "explanation": "Produces model-safe passage windows."
      },
      {
        "line": 51,
        "code": "vectors = [self.base.encode(part) for part in parts]",
        "explanation": "Encodes every window with BGE."
      },
      {
        "line": 52,
        "code": "self.window_counts[text] = len(vectors)",
        "explanation": "Records the number of windows for this chunk."
      },
      {
        "line": 53,
        "code": "if any(v.model_id != self.base.model_id for v in vectors):",
        "explanation": "Checks every window uses the base model identity."
      },
      {
        "line": 54,
        "code": "raise ValueError(\"Window encoder model identity mismatch.\")",
        "explanation": "Rejects incompatible intermediate embeddings."
      }
    ],
    "interview": {
      "question": "What does multi_window_chunks measure?",
      "answer": "The number of original indexed chunks requiring more than one BGE model input."
    }
  },
  "step:33": {
    "title": "Pool window embeddings into one normalized chunk vector",
    "overview": "All window embeddings belong to the same model. Average each vector coordinate across the separate normalized windows, then renormalize to one dense vector for the original chunk.",
    "lines": [
      {
        "line": 55,
        "code": "merged = tuple(math.fsum(column) / len(vectors)",
        "explanation": "Computes the mean of each coordinate."
      },
      {
        "line": 56,
        "code": "for column in zip(*(v.values for v in vectors), strict=True))",
        "explanation": "Transposes equal-length vector coordinates into columns."
      },
      {
        "line": 57,
        "code": "return Embedding(self.model_id, unit(merged))",
        "explanation": "Returns one normalized vector under the experiment identity."
      }
    ],
    "interview": {
      "question": "What changes when a passage needs multiple windows?",
      "answer": "Its vector becomes the normalized mean of the window vectors, while its original source text remains intact."
    }
  },
  "file:src/chunk_size_benchmark/benchmark.py": {
    "title": "Create src/chunk_size_benchmark/benchmark.py",
    "overview": "Create the empty src/chunk_size_benchmark/benchmark.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/chunk_size_benchmark/benchmark.py",
        "explanation": "Creates an empty benchmark.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/chunk_size_benchmark/benchmark.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:35": {
    "title": "Import hash, JSON and temporary storage tools",
    "overview": "The metric and model policy are now available. Import the tools for freezing input fingerprints, reading labels and creating independent temporary database directories for the trials.",
    "lines": [
      {
        "line": 1,
        "code": "import hashlib",
        "explanation": "Imports SHA-256 fingerprinting support."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON parsing."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 4,
        "code": "from tempfile import TemporaryDirectory",
        "explanation": "Imports automatic temporary directory cleanup."
      }
    ],
    "interview": {
      "question": "Why use temporary directories for each trial?",
      "answer": "Each configuration gets an isolated fresh index, with no older points affecting its ranking."
    }
  },
  "step:36": {
    "title": "Import the real upstream corpus and retrieval APIs",
    "overview": "The experiment should measure the existing RAG pipeline rather than a toy retrieval replacement. Import its real corpus validator, page ingestion, chunker, encoder pipeline, Qdrant and retriever.",
    "lines": [
      {
        "line": 6,
        "code": "from corpus_benchmark.validate import load_corpus, validate_dataset",
        "explanation": "Imports validated corpus and labeled question loading."
      },
      {
        "line": 7,
        "code": "from document_chunker.chunk import ChunkConfig, SIZES, chunk_pages",
        "explanation": "Imports actual chunk settings and page chunking."
      },
      {
        "line": 8,
        "code": "from local_text_embedding.pipeline import embed_chunks",
        "explanation": "Imports the existing chunk embedding pipeline."
      },
      {
        "line": 9,
        "code": "from page_ingest.pipeline import ingest_corpus, verify_gold_preserved",
        "explanation": "Imports cleaned ingestion and gold anchor verification."
      },
      {
        "line": 10,
        "code": "from qdrant_client import QdrantClient",
        "explanation": "Imports the real Qdrant client."
      },
      {
        "line": 11,
        "code": "from qdrant_document_index.index import Contract, DocumentIndex",
        "explanation": "Imports the existing compatible index contract."
      },
      {
        "line": 12,
        "code": "from dense_vector_retriever.retriever import DenseRetriever",
        "explanation": "Imports the actual typed dense retriever."
      }
    ],
    "interview": {
      "question": "Which code runs actual nearest-neighbor search?",
      "answer": "The M06 DenseRetriever over the M05 DocumentIndex and real Qdrant adapter."
    }
  },
  "step:37": {
    "title": "Set a single retrieval cutoff for every trial",
    "overview": "The reusable pipeline components are imported. Import the deterministic gold page metric, then declare k equal to five as a shared setting for all three comparisons.",
    "lines": [
      {
        "line": 14,
        "code": "from .metrics import GoldQuestion, hit_at_k, hit_rate, winners",
        "explanation": "Imports the gold question, metric and winner functions."
      },
      {
        "line": 16,
        "code": "K = 5",
        "explanation": "Sets the experiment retrieval cutoff to five."
      }
    ],
    "interview": {
      "question": "Why keep k fixed across the chunk sizes?",
      "answer": "Changing k would change the chance of retrieving a gold page and invalidate the comparison."
    }
  },
  "step:38": {
    "title": "Validate and ingest the frozen corpus once",
    "overview": "The experiment has a fixed cutoff. Load the earlier manifest and labels, validate the actual PDF digests and question set, then ingest cleaned pages while verifying gold evidence preservation.",
    "lines": [
      {
        "line": 19,
        "code": "def freeze_corpus(root: Path):",
        "explanation": "Defines the corpus preparation function."
      },
      {
        "line": 20,
        "code": "manifest = root / \"data/corpus.json\"",
        "explanation": "Locates the existing corpus manifest."
      },
      {
        "line": 21,
        "code": "labels = root / \"evals/qa.jsonl\"",
        "explanation": "Locates the frozen question set."
      },
      {
        "line": 22,
        "code": "readers = load_corpus(manifest, root / \"data/pdfs\", False)",
        "explanation": "Validates and opens the actual source PDFs."
      },
      {
        "line": 23,
        "code": "validate_dataset(labels, readers, False)",
        "explanation": "Validates all labeled questions against those PDFs."
      },
      {
        "line": 24,
        "code": "pages = ingest_corpus(readers)",
        "explanation": "Extracts and cleans the physical pages."
      },
      {
        "line": 25,
        "code": "verify_gold_preserved(pages, labels)",
        "explanation": "Verifies that cleanup preserved all labeled evidence."
      }
    ],
    "interview": {
      "question": "Why validate gold anchors before chunking?",
      "answer": "The labeled evidence must exist in the original and cleaned pages before the search experiment runs."
    }
  },
  "step:39": {
    "title": "Freeze twenty single-page queries and input fingerprints",
    "overview": "The corpus has been validated and ingested. Read the original labels, select only the twenty single-page questions, hash the input files and check that query IDs are unique.",
    "lines": [
      {
        "line": 26,
        "code": "rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]",
        "explanation": "Parses the original JSONL label records."
      },
      {
        "line": 27,
        "code": "questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],",
        "explanation": "Constructs immutable gold question values."
      },
      {
        "line": 28,
        "code": "r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")",
        "explanation": "Includes only single-page labeled questions."
      },
      {
        "line": 29,
        "code": "fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()",
        "explanation": "Begins SHA-256 input fingerprint mapping."
      },
      {
        "line": 30,
        "code": "for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}",
        "explanation": "Hashes the exact manifest and label file bytes."
      },
      {
        "line": 31,
        "code": "if len(questions) != 20 or len({q.id for q in questions}) != 20:",
        "explanation": "Requires twenty distinct frozen question IDs."
      },
      {
        "line": 32,
        "code": "raise ValueError(\"Expected the twenty frozen single-page questions.\")",
        "explanation": "Rejects an inconsistent question set."
      },
      {
        "line": 33,
        "code": "return pages, questions, fingerprint",
        "explanation": "Returns the same pages, questions and fingerprints."
      }
    ],
    "interview": {
      "question": "Why exclude multi-page and unanswerable questions here?",
      "answer": "This experiment measures one gold page per query; multi-page coverage and refusal need different metrics."
    }
  },
  "step:40": {
    "title": "Search each trial using the identical query vectors",
    "overview": "The pages and questions are frozen. Connect the existing retriever to one current trial index, pair each labeled question with its precomputed embedding, and gather ranked source pages.",
    "lines": [
      {
        "line": 36,
        "code": "def evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:",
        "explanation": "Defines evaluation for one stored index."
      },
      {
        "line": 37,
        "code": "retriever = DenseRetriever(index, encoder)",
        "explanation": "Creates the actual dense retriever."
      },
      {
        "line": 38,
        "code": "rows = []",
        "explanation": "Prepares one result row list."
      },
      {
        "line": 39,
        "code": "for question, vector in zip(questions, vectors, strict=True):",
        "explanation": "Pairs each frozen question with its precomputed vector."
      },
      {
        "line": 40,
        "code": "hits = retriever.search_vector(vector, K)",
        "explanation": "Queries Qdrant using the fixed top-five cutoff."
      },
      {
        "line": 41,
        "code": "ranked = [(hit.file, hit.page) for hit in hits]",
        "explanation": "Collects the ranked document and physical page pairs."
      },
      {
        "line": 42,
        "code": "gold = (question.file, question.page)",
        "explanation": "Reads the reference gold pair."
      }
    ],
    "interview": {
      "question": "Why not separately re-encode queries for each size?",
      "answer": "Reusing the same vectors eliminates another possible source of variation."
    }
  },
  "step:41": {
    "title": "Record one hit and each returned evidence reference",
    "overview": "Five ranked chunks have been requested for a question. Record its stable ID and expected gold page, determine the Boolean hit, and keep ordered source references for an audit.",
    "lines": [
      {
        "line": 43,
        "code": "rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},",
        "explanation": "Creates a result row with the frozen ID and gold reference."
      },
      {
        "line": 44,
        "code": "\"hit\": hit_at_k(gold, ranked, K),",
        "explanation": "Computes a single Boolean hit at the fixed cutoff."
      },
      {
        "line": 45,
        "code": "\"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,",
        "explanation": "Stores the rank and original document/page reference."
      },
      {
        "line": 46,
        "code": "\"node_id\": h.node_id, \"score\": h.score} for h in hits]})",
        "explanation": "Stores the original chunk ID and actual cosine score."
      },
      {
        "line": 47,
        "code": "return rows",
        "explanation": "Returns all question measurement rows."
      }
    ],
    "interview": {
      "question": "Does returning the same gold page three times count as three hits?",
      "answer": "No. The metric records one Boolean hit per question, regardless of duplicate matching chunks."
    }
  },
  "step:42": {
    "title": "Precompute query embeddings and the common model contract",
    "overview": "Evaluation can now measure one index. Prepare the outer experiment by rejecting missing or repeated question identities, encoding questions once, and establishing the common vector dimensionality and identity.",
    "lines": [
      {
        "line": 50,
        "code": "def run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:",
        "explanation": "Defines the complete benchmark function."
      },
      {
        "line": 51,
        "code": "expected = {q.id for q in questions}",
        "explanation": "Collects unique expected question IDs."
      },
      {
        "line": 52,
        "code": "if not expected or len(expected) != len(questions):",
        "explanation": "Rejects an empty or duplicate question set."
      },
      {
        "line": 53,
        "code": "raise ValueError(\"Question IDs must be nonempty and unique.\")",
        "explanation": "Reports why the question identities are invalid."
      },
      {
        "line": 54,
        "code": "vectors = [encoder.encode(q.question, query=True) for q in questions]",
        "explanation": "Encodes all frozen questions in actual query mode."
      },
      {
        "line": 55,
        "code": "contract = Contract(encoder.model_id, vectors[0].dimensions)",
        "explanation": "Constructs the common index model contract."
      }
    ],
    "interview": {
      "question": "What must be shared by all trial collections?",
      "answer": "The exact encoder identity, vector dimensions, cosine distance and query embeddings."
    }
  },
  "step:43": {
    "title": "Create each chunk configuration with the same source pages",
    "overview": "The common contract is fixed. Iterate over the actual chunker’s three supported sizes, produce page-aware chunks from the same input pages, embed them and count multi-window passages.",
    "lines": [
      {
        "line": 56,
        "code": "configs = []",
        "explanation": "Prepares an empty list of trial reports."
      },
      {
        "line": 57,
        "code": "for size in SIZES:",
        "explanation": "Iterates over the three supported sizes."
      },
      {
        "line": 58,
        "code": "config = ChunkConfig(size)",
        "explanation": "Builds the existing chunk configuration."
      },
      {
        "line": 59,
        "code": "chunks = chunk_pages(pages, config)",
        "explanation": "Chunks the exact same cleaned source pages."
      },
      {
        "line": 60,
        "code": "progress(f\"Size {size}: embedding {len(chunks)} chunks\")",
        "explanation": "Reports which configuration is being embedded."
      },
      {
        "line": 61,
        "code": "embedded = embed_chunks(chunks, encoder)",
        "explanation": "Embeds original chunks using the shared encoding policy."
      },
      {
        "line": 62,
        "code": "long_count = sum(encoder.window_counts[c.text] > 1 for c in chunks)",
        "explanation": "Counts original chunks requiring multiple model windows."
      }
    ],
    "interview": {
      "question": "What overlap is requested for each configuration?",
      "answer": "12.5 percent: 32, 64 and 128 cl100k tokens respectively."
    }
  },
  "step:44": {
    "title": "Store the trial in a fresh real Qdrant index",
    "overview": "One set of original chunks is embedded. Allocate an isolated temporary database, create a uniquely named collection for this size, and upsert the actual embedded records.",
    "lines": [
      {
        "line": 63,
        "code": "with TemporaryDirectory(prefix=f\"chunk-{size}-\") as folder:",
        "explanation": "Creates a temporary directory for this configuration."
      },
      {
        "line": 64,
        "code": "client = QdrantClient(path=folder)",
        "explanation": "Opens a real local disk Qdrant client."
      },
      {
        "line": 65,
        "code": "try:",
        "explanation": "Starts resource-safe trial execution."
      },
      {
        "line": 66,
        "code": "index = DocumentIndex(client, f\"chunks_{size}\", contract, create=True)",
        "explanation": "Creates a fresh explicitly named compatible collection."
      },
      {
        "line": 67,
        "code": "index.add(embedded)",
        "explanation": "Writes embedded chunks through M05’s actual adapter."
      },
      {
        "line": 68,
        "code": "count = index.count()",
        "explanation": "Obtains the exact database point count."
      }
    ],
    "interview": {
      "question": "Why create a separate collection for each size?",
      "answer": "Old chunks from another size would contaminate the ranked candidates and invalidate the measured comparison."
    }
  },
  "step:45": {
    "title": "Validate the point count and run all frozen queries",
    "overview": "The current index contains its embedded chunks. Compare the stored count against the actual chunker output, run every frozen question against it, then close the local database client.",
    "lines": [
      {
        "line": 69,
        "code": "if count != len(chunks):",
        "explanation": "Checks exact stored count equals the input chunk count."
      },
      {
        "line": 70,
        "code": "raise ValueError(\"Stored point count differs from input chunks.\")",
        "explanation": "Rejects a count mismatch."
      },
      {
        "line": 71,
        "code": "rows = evaluate(index, encoder, questions, vectors)",
        "explanation": "Evaluates all frozen questions with their identical vectors."
      },
      {
        "line": 72,
        "code": "finally:",
        "explanation": "Starts guaranteed resource cleanup."
      },
      {
        "line": 73,
        "code": "client.close()",
        "explanation": "Closes the Qdrant client before deleting temporary storage."
      }
    ],
    "interview": {
      "question": "Why verify point count before scoring questions?",
      "answer": "Missing or duplicate indexed chunks would affect ranking and invalidate the comparison."
    }
  },
  "step:46": {
    "title": "Aggregate the trial’s measured Hit Rate@5",
    "overview": "All question rows for the current configuration are available. Build the Boolean map, validate its full denominator, and record the hit count, rate, overlap and index statistics.",
    "lines": [
      {
        "line": 74,
        "code": "outcomes = {row[\"id\"]: row[\"hit\"] for row in rows}",
        "explanation": "Builds the question-ID-to-hit mapping."
      },
      {
        "line": 75,
        "code": "rate = hit_rate(expected, outcomes)",
        "explanation": "Computes the validated measured hit rate."
      },
      {
        "line": 76,
        "code": "configs.append({\"chunk_size\": size, \"target_overlap\": config.overlap,",
        "explanation": "Starts the per-size result record with overlap."
      },
      {
        "line": 77,
        "code": "\"point_count\": count, \"multi_window_chunks\": long_count,",
        "explanation": "Records stored points and multi-window chunk count."
      },
      {
        "line": 78,
        "code": "\"hit_count\": sum(outcomes.values()), \"question_count\": len(expected),",
        "explanation": "Records hit count and denominator."
      },
      {
        "line": 79,
        "code": "\"hit_rate_at_5\": rate, \"questions\": rows})",
        "explanation": "Stores the rate and audit rows for all questions."
      },
      {
        "line": 80,
        "code": "progress(f\"Size {size}: {sum(outcomes.values())}/{len(expected)} gold page hits\")",
        "explanation": "Reports the actual number of gold-page hits."
      }
    ],
    "interview": {
      "question": "How does the report preserve the metric denominator?",
      "answer": "It stores the question count and checks that each expected question ID has exactly one outcome."
    }
  },
  "step:47": {
    "title": "Choose the measured winner and save experiment identity",
    "overview": "The three trial measurement records are ready. Select all measured winners, then return the full experiment identity, fixed question order, model, cutoff and per-configuration ranked evidence.",
    "lines": [
      {
        "line": 81,
        "code": "best = winners({c[\"chunk_size\"]: c[\"hit_count\"] for c in configs})",
        "explanation": "Chooses every maximum-hit chunk size."
      },
      {
        "line": 82,
        "code": "return {\"schema\": \"d02-m07-v1\", \"fingerprint\": fingerprint,",
        "explanation": "Records the report schema and input fingerprints."
      },
      {
        "line": 83,
        "code": "\"page_count\": len(pages), \"query_ids\": [q.id for q in questions],",
        "explanation": "Stores the page count and frozen ordered question IDs."
      },
      {
        "line": 84,
        "code": "\"model_id\": encoder.model_id, \"dimensions\": contract.dimensions,",
        "explanation": "Stores exact model identity and dimensions."
      },
      {
        "line": 85,
        "code": "\"k\": K, \"configs\": configs, \"winning_sizes\": best}",
        "explanation": "Returns fixed cutoff, all trials and measured winning sizes."
      }
    ],
    "interview": {
      "question": "Why retain manifest and label digests in the report?",
      "answer": "They identify the exact frozen inputs so later changes cannot masquerade as the same benchmark."
    }
  },
  "file:src/chunk_size_benchmark/cli.py": {
    "title": "Create src/chunk_size_benchmark/cli.py",
    "overview": "Create the empty src/chunk_size_benchmark/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/chunk_size_benchmark/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/chunk_size_benchmark/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:49": {
    "title": "Import CLI and actual benchmark functions",
    "overview": "The benchmark engine is complete. Add a small command that reads the corpus and model paths, executes the real experiment, and writes its structured measurement output.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports command-line argument parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports structured JSON output."
      },
      {
        "line": 3,
        "code": "import sys",
        "explanation": "Imports stdout and stderr support."
      },
      {
        "line": 4,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 6,
        "code": "from local_text_embedding.bge import BgeEncoder",
        "explanation": "Imports the actual pinned BGE model."
      },
      {
        "line": 8,
        "code": "from .benchmark import freeze_corpus, run_benchmark",
        "explanation": "Imports corpus preparation and experiment functions."
      },
      {
        "line": 9,
        "code": "from .window import WindowEncoder",
        "explanation": "Imports the common windowed encoder policy."
      }
    ],
    "interview": {
      "question": "Why separate the CLI from benchmark logic?",
      "answer": "Tests and later lessons can call the reusable benchmark engine without relying on shell arguments."
    }
  },
  "step:50": {
    "title": "Require explicit corpus, model and output locations",
    "overview": "The necessary command utilities are available. Require paths to the existing corpus project, pinned BGE artifact folder and fresh report location so the learner controls the experiment inputs.",
    "lines": [
      {
        "line": 12,
        "code": "def main() -> int:",
        "explanation": "Defines the entry point."
      },
      {
        "line": 13,
        "code": "parser = argparse.ArgumentParser(description=\"Run the frozen three-size retrieval benchmark.\")",
        "explanation": "Describes the command."
      },
      {
        "line": 14,
        "code": "parser.add_argument(\"--corpus-project\", type=Path, required=True)",
        "explanation": "Requires a path to the existing corpus."
      },
      {
        "line": 15,
        "code": "parser.add_argument(\"--model-dir\", type=Path, required=True)",
        "explanation": "Requires the pinned artifact directory."
      },
      {
        "line": 16,
        "code": "parser.add_argument(\"--output\", type=Path, required=True)",
        "explanation": "Requires a report output path."
      },
      {
        "line": 17,
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied arguments."
      }
    ],
    "interview": {
      "question": "What does --corpus-project refer to?",
      "answer": "The existing M01 project with its validated manifest, PDFs and frozen labels."
    }
  },
  "step:51": {
    "title": "Validate input paths and execute the full experiment",
    "overview": "The command has explicit locations. Refuse overwriting a measured report, prepare the validated source pages and labels, load the actual BGE encoder, then run all three index configurations.",
    "lines": [
      {
        "line": 18,
        "code": "try:",
        "explanation": "Starts controlled exception handling."
      },
      {
        "line": 19,
        "code": "if args.output.exists():",
        "explanation": "Checks whether the destination exists."
      },
      {
        "line": 20,
        "code": "raise ValueError(\"Output already exists; choose a new report path.\")",
        "explanation": "Refuses to overwrite an existing report."
      },
      {
        "line": 21,
        "code": "pages, questions, fingerprint = freeze_corpus(args.corpus_project)",
        "explanation": "Validates and freezes the actual corpus inputs."
      },
      {
        "line": 22,
        "code": "encoder = WindowEncoder(BgeEncoder(args.model_dir))",
        "explanation": "Loads the checked real BGE artifacts and window policy."
      },
      {
        "line": 23,
        "code": "report = run_benchmark(pages, questions, fingerprint, encoder,",
        "explanation": "Runs the three-size retrieval benchmark."
      },
      {
        "line": 24,
        "code": "progress=lambda message: print(message, file=sys.stderr, flush=True))",
        "explanation": "Sends live progress to stderr immediately."
      }
    ],
    "interview": {
      "question": "Why reject a report path that already exists?",
      "answer": "It protects previous observed measurements from accidental replacement."
    }
  },
  "step:52": {
    "title": "Write every observation and print a compact summary",
    "overview": "The benchmark has produced its full measurement record. Save it using exclusive file creation, including all gold and retrieved pages, then print a compact summary for comparisons.",
    "lines": [
      {
        "line": 25,
        "code": "with args.output.open(\"x\", encoding=\"utf-8\") as handle:",
        "explanation": "Opens a new report exclusively."
      },
      {
        "line": 26,
        "code": "json.dump(report, handle, indent=2, ensure_ascii=False)",
        "explanation": "Writes complete structured measurements."
      },
      {
        "line": 27,
        "code": "handle.write(\"\\n\")",
        "explanation": "Ends the JSON file with a newline."
      },
      {
        "line": 28,
        "code": "summary = [{key: c[key] for key in (\"chunk_size\", \"target_overlap\", \"point_count\",",
        "explanation": "Selects summary fields per chunk size."
      },
      {
        "line": 29,
        "code": "\"multi_window_chunks\", \"hit_count\", \"question_count\", \"hit_rate_at_5\")}",
        "explanation": "Includes counts, rates and window statistics."
      },
      {
        "line": 30,
        "code": "for c in report[\"configs\"]]",
        "explanation": "Builds the summary across every measured size."
      },
      {
        "line": 31,
        "code": "print(json.dumps({\"configs\": summary, \"winning_sizes\": report[\"winning_sizes\"]}, indent=2))",
        "explanation": "Prints the summary and measured winners."
      }
    ],
    "interview": {
      "question": "Why keep per-question rows rather than only three percentages?",
      "answer": "They allow independent verification of every hit/miss and later diagnosis of retrieval mistakes."
    }
  },
  "step:53": {
    "title": "Report failures and finish the console command",
    "overview": "The command writes measured output on success. Handle controlled validation or runtime failures by writing an error to stderr and exiting nonzero, then expose the runnable module entry point.",
    "lines": [
      {
        "line": 32,
        "code": "except (OSError, ValueError, RuntimeError, KeyError, TypeError) as exc:",
        "explanation": "Catches expected validation and runtime exceptions."
      },
      {
        "line": 33,
        "code": "print(f\"Error: {exc}\", file=sys.stderr)",
        "explanation": "Prints the actual error to stderr."
      },
      {
        "line": 34,
        "code": "return 1",
        "explanation": "Returns failure status one."
      },
      {
        "line": 35,
        "code": "return 0",
        "explanation": "Returns zero after successful completion."
      },
      {
        "line": 38,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether the module is run directly."
      },
      {
        "line": 39,
        "code": "raise SystemExit(main())",
        "explanation": "Propagates the command status to the shell."
      }
    ],
    "interview": {
      "question": "What does a nonzero command status indicate?",
      "answer": "The benchmark did not finish successfully; it must not be treated as a valid calculated result."
    }
  },
  "file:tests/test_benchmark.py": {
    "title": "Create tests/test_benchmark.py",
    "overview": "Create the empty tests/test_benchmark.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_benchmark.py",
        "explanation": "Creates an empty test_benchmark.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_benchmark.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:55": {
    "title": "Import metric, window and real benchmark test interfaces",
    "overview": "Before running the costly full corpus experiment, create independent automated tests for the metric arithmetic, safe model windows and actual isolated index execution using a small controlled fixture.",
    "lines": [
      {
        "line": 1,
        "code": "from types import SimpleNamespace",
        "explanation": "Imports a small structure for synthetic tokenizer output."
      },
      {
        "line": 3,
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "line": 5,
        "code": "from local_text_embedding.records import Embedding",
        "explanation": "Imports the real typed embedding record."
      },
      {
        "line": 6,
        "code": "from page_ingest.records import PageRecord",
        "explanation": "Imports actual page records."
      },
      {
        "line": 8,
        "code": "from chunk_size_benchmark.benchmark import run_benchmark",
        "explanation": "Imports the production benchmark function."
      },
      {
        "line": 9,
        "code": "from chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners",
        "explanation": "Imports gold question and metric functions."
      },
      {
        "line": 10,
        "code": "from chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows",
        "explanation": "Imports the window policy, adapter and splitter."
      }
    ],
    "interview": {
      "question": "Why test the formulas separately before measuring the corpus?",
      "answer": "A retrieval experiment is only meaningful if its scoring arithmetic and denominator are correct."
    }
  },
  "step:56": {
    "title": "Define a deterministic tokenizer for limit checks",
    "overview": "The tests need a controlled way to force long inputs without actual model inference. Define a character-based tokenizer with predictable offsets and optional special token counts.",
    "lines": [
      {
        "line": 13,
        "code": "class CharTokenizer:",
        "explanation": "Defines the test-only tokenizer."
      },
      {
        "line": 14,
        "code": "def encode(self, text, add_special_tokens=True):",
        "explanation": "Accepts text and the special token option."
      },
      {
        "line": 15,
        "code": "count = len(text) + (2 if add_special_tokens else 0)",
        "explanation": "Counts each character and optional two special tokens."
      },
      {
        "line": 16,
        "code": "return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])",
        "explanation": "Returns deterministic IDs and character offsets."
      }
    ],
    "interview": {
      "question": "Is this tokenizer the actual BGE tokenizer?",
      "answer": "No. It is a tiny independent fixture used only to test window splitting boundaries."
    }
  },
  "step:57": {
    "title": "Define a predictable geometry encoder for the fixture",
    "overview": "The synthetic tokenizer makes model length checks reproducible. Define a test-only encoder that enforces the same maximum limit and returns known vectors based on sample text.",
    "lines": [
      {
        "line": 19,
        "code": "class ToyEncoder:",
        "explanation": "Defines the fixture encoder."
      },
      {
        "line": 20,
        "code": "model_id = \"test:geometry-v1\"",
        "explanation": "Names its separate fixture identity."
      },
      {
        "line": 21,
        "code": "tokenizer = CharTokenizer()",
        "explanation": "Connects the deterministic character tokenizer."
      },
      {
        "line": 23,
        "code": "def encode(self, text, *, query=False):",
        "explanation": "Defines the usual encode interface."
      },
      {
        "line": 24,
        "code": "if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:",
        "explanation": "Checks actual fixture token count."
      },
      {
        "line": 25,
        "code": "raise ValueError(\"Too many tokens.\")",
        "explanation": "Refuses oversize inputs."
      },
      {
        "line": 26,
        "code": "vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)",
        "explanation": "Assigns one of two predictable geometric vectors."
      },
      {
        "line": 27,
        "code": "return Embedding(self.model_id, vector)",
        "explanation": "Returns a typed fixture embedding."
      }
    ],
    "interview": {
      "question": "What does the toy encoder let us verify?",
      "answer": "Controlled ranking and window behavior without claiming semantic language model inference."
    }
  },
  "step:58": {
    "title": "Check an exact file-page match within the cutoff",
    "overview": "The deterministic helpers are ready. Start with a hand-checkable ranking containing the gold page at rank three, and prove that hit status changes with the cutoff.",
    "lines": [
      {
        "line": 30,
        "code": "def test_exact_page_hit_at_five():",
        "explanation": "Defines a precise page-hit test."
      },
      {
        "line": 31,
        "code": "gold = (\"a.pdf\", 2)",
        "explanation": "Chooses the expected file and physical page."
      },
      {
        "line": 32,
        "code": "ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]",
        "explanation": "Creates a three-item ranked reference list."
      },
      {
        "line": 33,
        "code": "assert hit_at_k(gold, ranked, 5)",
        "explanation": "Requires a hit inside the first five."
      },
      {
        "line": 34,
        "code": "assert not hit_at_k(gold, ranked, 2)",
        "explanation": "Requires a miss within only two results."
      }
    ],
    "interview": {
      "question": "Does page two in a different PDF count as the gold page?",
      "answer": "No. A match requires both the exact filename and page number."
    }
  },
  "step:59": {
    "title": "Prove the sixth-ranked gold page is a miss",
    "overview": "The basic hit function works for a short list. Build a ranking whose first five candidates miss and whose sixth item is gold, then confirm the cutoff.",
    "lines": [
      {
        "line": 37,
        "code": "def test_rank_six_is_not_a_hit():",
        "explanation": "Defines the cutoff boundary test."
      },
      {
        "line": 38,
        "code": "gold = (\"a.pdf\", 2)",
        "explanation": "Chooses the expected physical page."
      },
      {
        "line": 39,
        "code": "ranked = [(\"a.pdf\", 1)] * 5 + [gold]",
        "explanation": "Places gold only at rank six."
      },
      {
        "line": 40,
        "code": "assert not hit_at_k(gold, ranked, 5)",
        "explanation": "Requires a miss at cutoff five."
      }
    ],
    "interview": {
      "question": "Is a gold chunk at rank six a Hit Rate@5 success?",
      "answer": "No. It lies outside the first five retrieved chunks."
    }
  },
  "step:60": {
    "title": "Count duplicated gold chunks once per question",
    "overview": "Gold evidence can occur in overlapping chunks from one page. Construct a two-question example where one query retrieves repeated gold chunks, and verify the denominator remains two.",
    "lines": [
      {
        "line": 43,
        "code": "def test_duplicate_chunks_count_once_per_question():",
        "explanation": "Defines the duplicate-page metric test."
      },
      {
        "line": 44,
        "code": "gold = (\"a.pdf\", 2)",
        "explanation": "Chooses the expected source pair."
      },
      {
        "line": 45,
        "code": "assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5",
        "explanation": "Verifies one hit across two questions equals one half."
      }
    ],
    "interview": {
      "question": "Why is the expected hit rate 0.5 here?",
      "answer": "One of two questions hits; repeated gold chunks for that question do not add more hits."
    }
  },
  "step:61": {
    "title": "Reject invalid cutoff values",
    "overview": "The hand-calculated rates are correct. Parameterize the cutoff validation using zero, negative, Boolean and fractional values to confirm the function only accepts a positive integer k.",
    "lines": [
      {
        "line": 48,
        "code": "@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])",
        "explanation": "Supplies multiple deliberately invalid cutoff values."
      },
      {
        "line": 49,
        "code": "def test_invalid_k(k):",
        "explanation": "Defines the parameterized validation test."
      },
      {
        "line": 50,
        "code": "with pytest.raises(ValueError, match=\"positive integer\"):",
        "explanation": "Requires the expected integer validation error."
      },
      {
        "line": 51,
        "code": "hit_at_k((\"a.pdf\", 1), [], k)",
        "explanation": "Calls the same production page-hit function."
      }
    ],
    "interview": {
      "question": "Why is a cutoff of zero invalid?",
      "answer": "It cannot describe a meaningful positive top-k retrieval request."
    }
  },
  "step:62": {
    "title": "Reject incomplete, extra and invalid outcome sets",
    "overview": "The cutoff is guarded. Now exercise metric inputs with empty expectations, missing predictions, extra predictions and a non-Boolean outcome to ensure the denominator remains exact.",
    "lines": [
      {
        "line": 54,
        "code": "@pytest.mark.parametrize(\"ids,outcomes\", [",
        "explanation": "Starts parameterization of expected IDs and outcomes."
      },
      {
        "line": 55,
        "code": "(set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),",
        "explanation": "Includes empty, missing and extra outcome cases."
      },
      {
        "line": 56,
        "code": "({\"Q1\"}, {\"Q1\": 1}),",
        "explanation": "Includes an invalid integer outcome instead of Boolean."
      },
      {
        "line": 57,
        "code": "])",
        "explanation": "Closes the parameter declaration."
      },
      {
        "line": 58,
        "code": "def test_invalid_outcome_denominator(ids, outcomes):",
        "explanation": "Defines the denominator-validation test."
      },
      {
        "line": 59,
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires a validation failure."
      },
      {
        "line": 60,
        "code": "hit_rate(ids, outcomes)",
        "explanation": "Runs the actual aggregate metric."
      }
    ],
    "interview": {
      "question": "Can a missing prediction be silently omitted from the denominator?",
      "answer": "No. Outcome IDs must exactly match the frozen expected set."
    }
  },
  "step:63": {
    "title": "Verify unique winners, ties and empty retrieval misses",
    "overview": "Outcome matching is strict. Exercise measured winner selection for a unique maximum and a tied maximum, then prove that an empty ranked result cannot count as a hit.",
    "lines": [
      {
        "line": 63,
        "code": "def test_winner_and_tie_are_measured():",
        "explanation": "Defines the measured winner and tie test."
      },
      {
        "line": 64,
        "code": "assert winners({256: 12, 512: 14, 1024: 13}) == [512]",
        "explanation": "Checks a single highest-count size."
      },
      {
        "line": 65,
        "code": "assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]",
        "explanation": "Checks both joint winning sizes."
      },
      {
        "line": 68,
        "code": "def test_empty_results_are_miss():",
        "explanation": "Defines the empty retrieval test."
      },
      {
        "line": 69,
        "code": "assert not hit_at_k((\"a.pdf\", 1), [], 5)",
        "explanation": "Requires an empty ranked list to be a miss."
      }
    ],
    "interview": {
      "question": "Why return a list of winning sizes?",
      "answer": "It makes every equally best configuration visible when measured counts tie."
    }
  },
  "step:64": {
    "title": "Reassemble a long passage and check every model window",
    "overview": "Metric behavior is verified. Now test a synthetic passage that exceeds the model limit; require multiple windows, exact text reconstruction and an independently checked limit per window.",
    "lines": [
      {
        "line": 72,
        "code": "def test_window_no_character_loss_and_limit():",
        "explanation": "Defines the long-window coverage test."
      },
      {
        "line": 73,
        "code": "text = \"database \" * 180 + \"end\"",
        "explanation": "Creates a passage requiring multiple model windows."
      },
      {
        "line": 74,
        "code": "parts = windows(text, CharTokenizer())",
        "explanation": "Runs the production splitter with the deterministic tokenizer."
      },
      {
        "line": 75,
        "code": "assert len(parts) > 1 and \"\".join(parts) == text",
        "explanation": "Requires exact reconstruction and multiple windows."
      },
      {
        "line": 76,
        "code": "assert all(len(CharTokenizer().encode(p).ids) <= MAX_TOKENS for p in parts)",
        "explanation": "Checks every emitted piece fits the model limit."
      }
    ],
    "interview": {
      "question": "What assertion detects dropped original text?",
      "answer": "Joining the windows must exactly equal the original passage string."
    }
  },
  "step:65": {
    "title": "Check short single-window passages and reject blank input",
    "overview": "The long passage is fully preserved. Verify that a short passage is not unnecessarily segmented, and that whitespace-only content is rejected rather than producing a meaningless vector.",
    "lines": [
      {
        "line": 79,
        "code": "def test_window_single_pass_and_empty_guard():",
        "explanation": "Defines the short and blank window test."
      },
      {
        "line": 80,
        "code": "assert windows(\"database\", CharTokenizer()) == [\"database\"]",
        "explanation": "Requires one unchanged short passage."
      },
      {
        "line": 81,
        "code": "with pytest.raises(ValueError, match=\"empty\"):",
        "explanation": "Requires a blank passage error."
      },
      {
        "line": 82,
        "code": "windows(\"   \", CharTokenizer())",
        "explanation": "Submits whitespace-only text."
      }
    ],
    "interview": {
      "question": "What should happen to a short model-compatible passage?",
      "answer": "It stays a single window containing exactly its original text."
    }
  },
  "step:66": {
    "title": "Verify pooled and query vectors use the same policy identity",
    "overview": "Window splitting handles both short and long passages. Encode one long fixture passage and one query, check the multi-window count, shared policy identity and normalized output length.",
    "lines": [
      {
        "line": 85,
        "code": "def test_pooled_chunks_and_query_share_policy_identity():",
        "explanation": "Defines the pooled encoding test."
      },
      {
        "line": 86,
        "code": "encoder = WindowEncoder(ToyEncoder())",
        "explanation": "Wraps the test-only geometry encoder."
      },
      {
        "line": 87,
        "code": "text = \"database \" * 180 + \"end\"",
        "explanation": "Creates a long sample passage."
      },
      {
        "line": 88,
        "code": "doc = encoder.encode(text)",
        "explanation": "Encodes its pooled document vector."
      },
      {
        "line": 89,
        "code": "query = encoder.encode(\"database\", query=True)",
        "explanation": "Encodes the query using query mode."
      },
      {
        "line": 90,
        "code": "assert encoder.window_counts[text] > 1",
        "explanation": "Requires multiple document model windows."
      },
      {
        "line": 91,
        "code": "assert doc.model_id == query.model_id == ToyEncoder.model_id + \":\" + POLICY",
        "explanation": "Checks the exact shared experiment identity."
      },
      {
        "line": 92,
        "code": "assert doc.values[0] ** 2 + doc.values[1] ** 2 == pytest.approx(1)",
        "explanation": "Checks squared vector norm is one."
      }
    ],
    "interview": {
      "question": "Why normalize the pooled embedding again?",
      "answer": "A mean of unit vectors need not itself have unit length."
    }
  },
  "step:67": {
    "title": "Run three real Qdrant fixture indexes with identical inputs",
    "overview": "The metric and encoding helpers are verified. Create two in-memory source page records and one labeled query, then execute the production benchmark over three actual temporary Qdrant indexes.",
    "lines": [
      {
        "line": 95,
        "code": "def test_controlled_three_index_fixture():",
        "explanation": "Defines the three-index integration test."
      },
      {
        "line": 96,
        "code": "pages = [PageRecord(\"a.pdf\", i, str(i), \"physical_index\", \"text\", text, text)",
        "explanation": "Creates original page records."
      },
      {
        "line": 97,
        "code": "for i, text in [(1, \"database index enables fast search.\"), (2, \"A tropical bird eats fruit.\")]]",
        "explanation": "Adds one relevant and one irrelevant passage."
      },
      {
        "line": 98,
        "code": "questions = (GoldQuestion(\"Q1\", \"database\", \"a.pdf\", 1),)",
        "explanation": "Constructs one frozen gold question."
      },
      {
        "line": 99,
        "code": "result = run_benchmark(pages, questions, {\"fixture\": \"yes\"}, WindowEncoder(ToyEncoder()))",
        "explanation": "Runs the real benchmark with the toy encoder."
      },
      {
        "line": 100,
        "code": "assert result[\"query_ids\"] == [\"Q1\"] and result[\"k\"] == 5",
        "explanation": "Checks fixed question ID and retrieval cutoff."
      },
      {
        "line": 101,
        "code": "assert result[\"winning_sizes\"] == [256, 512, 1024]",
        "explanation": "Requires the three configurations tie in this fixture."
      },
      {
        "line": 102,
        "code": "assert [c[\"target_overlap\"] for c in result[\"configs\"]] == [32, 64, 128]",
        "explanation": "Checks the three actual overlap targets."
      }
    ],
    "interview": {
      "question": "Why distinguish this fixture result from the full benchmark?",
      "answer": "It proves experiment plumbing with toy geometry, not performance of real BGE on the frozen corpus."
    }
  },
  "step:68": {
    "title": "Verify each fixture trial stored and retrieved the expected page",
    "overview": "The tiny experiment completed for all three sizes. Independently check each trial stored exactly two records, retrieved the gold page first and produced the expected one-question hit rate.",
    "lines": [
      {
        "line": 103,
        "code": "for config in result[\"configs\"]:",
        "explanation": "Iterates through the three measured fixture configurations."
      },
      {
        "line": 104,
        "code": "assert config[\"point_count\"] == 2 and config[\"hit_count\"] == 1",
        "explanation": "Checks stored count and hit count."
      },
      {
        "line": 105,
        "code": "assert config[\"questions\"][0][\"retrieved\"][0][\"page\"] == 1",
        "explanation": "Requires the first result matches the gold physical page."
      },
      {
        "line": 106,
        "code": "assert config[\"hit_rate_at_5\"] == 1.0",
        "explanation": "Checks the measured fixture hit rate."
      }
    ],
    "interview": {
      "question": "What rate should one successful fixture question produce?",
      "answer": "One divided by one equals 1.0, or 100 percent on this tiny fixture."
    }
  },
  "step:69": {
    "title": "Install the exact locked environment",
    "overview": "All authored modules and tests are ready. Resolve the earlier pinned packages using the committed lockfile and copy mode before running the independent checks and real benchmark.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12 --link-mode copy",
        "explanation": "Installs all locked dependencies into this project environment."
      }
    ],
    "interview": {
      "question": "Why use the same locked dependency versions across trials?",
      "answer": "Changing libraries could affect extraction, chunking, embedding or ranking and confound the comparison."
    }
  },
  "step:70": {
    "title": "List the project directory",
    "overview": "The environment is installed. Inspect the visible and hidden project entries, distinguishing source, tests and saved observations from generated dependencies and package caches before execution.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Lists the visible and hidden project entries."
      }
    ],
    "interview": {
      "question": "Which directory should contain measured reports?",
      "answer": "results contains the verified saved benchmark observations."
    }
  },
  "step:71": {
    "title": "Find the new Python source modules",
    "overview": "The project directory has been inspected. Find its actual Python modules inside src so the learner can verify which authored sources participate in this particular experiment.",
    "lines": [
      {
        "code": "find src -name \"*.py\"",
        "explanation": "Finds Python files under the authored source directory."
      }
    ],
    "interview": {
      "question": "Why search src instead of the whole environment?",
      "answer": "It avoids thousands of installed dependency files unrelated to the new implementation."
    }
  },
  "step:72": {
    "title": "Run all seventeen independent regression tests",
    "overview": "The benchmark code is ready to verify. Run all seventeen regression cases, including the metric hand calculations, window coverage guarantees and a real Qdrant three-index fixture.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the actual pytest regression suite."
      }
    ],
    "interview": {
      "question": "What has the fixture verified so far?",
      "answer": "Experiment wiring, controlled geometry and exact metric arithmetic; it has not measured the real corpus."
    }
  },
  "step:73": {
    "title": "Locate the existing frozen dataset",
    "overview": "The tests pass, so prepare the full real experiment. Point to the earlier frozen corpus directory rather than creating another dataset or modifying any question labels.",
    "lines": [
      {
        "code": "corpus_dir=../../ai-d02-m01-document-corpus/project",
        "explanation": "Sets the relative source-corpus path."
      }
    ],
    "interview": {
      "question": "Which question types enter this retrieval benchmark?",
      "answer": "Only the twenty original single-page questions from the thirty-question frozen dataset."
    }
  },
  "step:74": {
    "title": "Locate the verified BGE model artifacts",
    "overview": "The corpus location is fixed. Point to the existing BGE tokenizer and ONNX weights, which the encoder verifies against their pinned checksums before generating any vectors.",
    "lines": [
      {
        "code": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
        "explanation": "Sets the relative model artifact location."
      }
    ],
    "interview": {
      "question": "Why reuse the model artifacts instead of downloading a newer model?",
      "answer": "A changed embedding model would make the chunk-size comparison uncontrolled."
    }
  },
  "step:75": {
    "title": "Run the full three-size corpus benchmark",
    "overview": "Run the controlled experiment using the frozen corpus and actual pinned model. Each size gets a fresh index and identical question vectors; save the real measured outcomes.",
    "lines": [
      {
        "code": "uv run --locked chunk-benchmark --corpus-project \"$corpus_dir\" --model-dir \"$model_dir\" --output benchmark.json",
        "explanation": "Runs the actual full experiment and saves a new JSON report."
      }
    ],
    "interview": {
      "question": "Does the total point count have to match between sizes?",
      "answer": "No. Chunk size changes the number of original points; each count must match that size’s actual chunks."
    }
  },
  "step:76": {
    "title": "Inspect one frozen question across every size",
    "overview": "The overall rates are measured, but percentages alone hide individual outcomes. Inspect the same question ID across the three report rows and compare the returned gold-page evidence.",
    "lines": [
      {
        "code": "uv run --locked python -c 'import json; r=json.load(open(\"benchmark.json\")); print(json.dumps({str(c[\"chunk_size\"]):next(q for q in c[\"questions\"] if q[\"id\"]==\"Q03\") for c in r[\"configs\"]},indent=2))'",
        "explanation": "Reads one question’s actual ranked references from all three configurations."
      }
    ],
    "interview": {
      "question": "How can a measured hit be verified independently?",
      "answer": "Compare the stored gold file and page against the ordered first five retrieved references."
    }
  },
  "step:77": {
    "title": "Protect an existing measured report from overwrite",
    "overview": "The report already exists and contains actual measurement evidence. Attempt to reuse that path to demonstrate deliberate overwrite protection before corpus loading or model inference starts.",
    "lines": [
      {
        "code": "uv run --locked chunk-benchmark --corpus-project \"$corpus_dir\" --model-dir \"$model_dir\" --output benchmark.json",
        "explanation": "Attempts the same report destination and is rejected."
      }
    ],
    "interview": {
      "question": "Why keep the first completed report immutable?",
      "answer": "It preserves the original measured evidence for comparison with a separate future run."
    }
  },
  "step:78": {
    "title": "Compare the actual benchmark results",
    "overview": "All three actual indexes are measured with the same twenty questions. Compare their observed hit rates, stored point counts and window usage; inspect the winning configuration without guessing.",
    "lines": [],
    "interview": {
      "question": "What does the measured winner mean?",
      "answer": "It had the highest Hit Rate@5 on these exact frozen questions under this particular model policy."
    }
  },
  "step:79": {
    "title": "Review your retrieval benchmark skills",
    "overview": "Use the confidence checklist to revisit frozen datasets, top-five page matching, bounded model windows, separate indexes and measured winner selection before moving on to sparse retrieval.",
    "lines": [],
    "interview": {
      "question": "What should be controlled before comparing another chunking strategy?",
      "answer": "The same corpus, frozen question IDs, expected pages, embedding policy, query vectors and top-k setting."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — measure chunk size instead of guessing",
    "intro": "A RAG system can retrieve different evidence when the same cleaned document pages are chunked into smaller or larger passages. Build three separate Qdrant indexes with 256, 512 and 1024 cl100k-token targets and 12.5% overlap, hold the corpus and 20 single-page question vectors constant, and measure whether each gold file/page appears among the first five retrieved chunks. BGE accepts at most 512 model tokens, so a fixed nontruncating window-pooling policy applies to every configuration.",
    "sections": [
      {
        "title": "Why measure rather than guess?",
        "text": "Smaller chunks may focus retrieval on one fact but lose context; larger chunks may preserve context yet combine different topics. Compare actual rankings under one frozen experiment. Hit Rate counts each question once, even if several returned chunks come from its gold page."
      },
      {
        "title": "Model limit and experiment boundary",
        "text": "Keep D02-M01 through D02-M06 in the same checkout. Python 3.12 and uv 0.13.15, pinned corpus PDFs and original labels, pinned BGE ONNX artifacts, initial dependency/tokenizer downloads. D01-M25 is still pending; this project contains only a reusable hit-rate utility required for this experiment. The browser is a static replay; all full-corpus results were actually measured with BGE CPU inference and local Qdrant."
      },
      {
        "title": "Learning roadmap",
        "text": "Freeze the original corpus and 20 single-page labeled questions. → Calculate one Boolean hit per query and an exact denominator. → Adapt model-safe windows without discarding document characters. → Build a fresh Qdrant collection per size, with one fixed policy and identical query vectors. → Measure and save all per-question rankings, compare Hit Rate@5, and report ties and limitations."
      }
    ],
    "interview": {
      "question": "What is Hit Rate@5?",
      "answer": "The fraction of evaluated questions for which the expected source page appears among the first five retrieved chunks."
    }
  }
};
