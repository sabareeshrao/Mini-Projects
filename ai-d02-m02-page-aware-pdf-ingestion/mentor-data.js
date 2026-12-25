window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository root",
    "overview": "Begin at the repository root containing the already completed document corpus. This lesson imports its real validator, so the two project directories must remain available together.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the shell working directory."
      }
    ],
    "interview": {
      "question": "Why start from the repository root for this lesson?",
      "answer": "The new package references the earlier benchmark through a relative sibling-project dependency."
    }
  },
  "step:2": {
    "title": "Create the separate ingestion project",
    "overview": "Create a distinct project directory rather than modifying the benchmark. Ingestion consumes those frozen PDFs and reference labels without replacing the corpus selection or validation code.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m02-page-aware-pdf-ingestion/project",
        "explanation": "Creates the independent project folder and missing parents."
      }
    ],
    "interview": {
      "question": "Why keep ingestion separate from corpus labeling?",
      "answer": "It makes ingestion a reusable component and keeps the evaluation dataset frozen."
    }
  },
  "step:3": {
    "title": "Enter the ingestion project",
    "overview": "Move into the new project so the relative dependency path and subsequent file commands resolve correctly. Create only the files that belong to this new lesson.",
    "lines": [
      {
        "code": "cd ai-d02-m02-page-aware-pdf-ingestion/project",
        "explanation": "Changes the working directory to the new project."
      }
    ],
    "interview": {
      "question": "What is the effect of cd on relative dependency paths?",
      "answer": "Relative paths now resolve against the selected package directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Use the same Python version as the frozen benchmark. The previous package contract and our new typed page records should run in one consistent local environment.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Shows the active Python version."
      }
    ],
    "interview": {
      "question": "What Python minor version is shared by the two projects?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Confirm uv is available to resolve the pinned PDF reader and the local benchmark dependency together. This preserves the package workflow already learned in the foundation projects.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Shows the installed uv version."
      }
    ],
    "interview": {
      "question": "Why pin dependencies even when two projects use the same reader?",
      "answer": "It helps prevent changes in PDF extraction behavior from silently breaking evidence preservation."
    }
  },
  "step:6": {
    "title": "Create src/page_ingest folder",
    "overview": "Create the src/page_ingest directory for page extraction and cleanup modules. Keep the new lesson’s test data and source code clearly separated so learners can inspect each role independently.",
    "lines": [
      {
        "code": "mkdir -p src/page_ingest",
        "explanation": "Creates src/page_ingest and any missing parent folders."
      }
    ],
    "interview": {
      "question": "What belongs in the src/page_ingest directory?",
      "answer": "Page extraction and cleanup modules."
    }
  },
  "step:7": {
    "title": "Create fixtures folder",
    "overview": "Create the fixtures directory for the supplied four-page synthetic PDF and manifest. Keep the new lesson’s test data and source code clearly separated so learners can inspect each role independently.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates fixtures and any missing parent folders."
      }
    ],
    "interview": {
      "question": "What belongs in the fixtures directory?",
      "answer": "The supplied four-page synthetic pdf and manifest."
    }
  },
  "step:8": {
    "title": "Create tests folder",
    "overview": "Create the tests directory for independent positive and negative checks. Keep the new lesson’s test data and source code clearly separated so learners can inspect each role independently.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates tests and any missing parent folders."
      }
    ],
    "interview": {
      "question": "What belongs in the tests directory?",
      "answer": "Independent positive and negative checks."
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
    "title": "Reuse the package backend and pin dependencies",
    "overview": "Use the same tested packaging backend and Python constraints as the earlier project. Add the verified PDF reader and the previous benchmark package as runtime dependencies.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts build metadata."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools to the same version."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      },
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Starts this project’s metadata."
      },
      {
        "line": 6,
        "code": "name = \"page-aware-ingestion\"",
        "explanation": "Names the independent ingestion package."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Records the package contract version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Specifies the compatible Python minor release."
      },
      {
        "line": 9,
        "code": "dependencies = [\"pypdf==6.21.4\", \"corpus-benchmark==0.1.0\"]",
        "explanation": "Pins pypdf and the actual benchmark dependency."
      }
    ],
    "interview": {
      "question": "Which previous package does this project consume?",
      "answer": "corpus-benchmark version 0.1.0, from D02-M01."
    }
  },
  "step:11": {
    "title": "Expose the CLI and link the actual sibling project",
    "overview": "Rather than duplicate the earlier PDF verification logic, configure uv to install the original sibling source. Expose this project through its own installed pdf-ingest command and source layout.",
    "lines": [
      {
        "line": 11,
        "code": "[project.scripts]",
        "explanation": "Starts installed command declarations."
      },
      {
        "line": 12,
        "code": "pdf-ingest = \"page_ingest.cli:main\"",
        "explanation": "Maps pdf-ingest to the new CLI entry point."
      },
      {
        "line": 14,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts setuptools package discovery."
      },
      {
        "line": 15,
        "code": "where = [\"src\"]",
        "explanation": "Searches for importable packages under src."
      },
      {
        "line": 17,
        "code": "[tool.uv.sources]",
        "explanation": "Starts uv-specific dependency source configuration."
      },
      {
        "line": 18,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Links the editable sibling benchmark project."
      }
    ],
    "interview": {
      "question": "How does the local dependency preserve the prior contract?",
      "answer": "uv installs corpus-benchmark from the D02-M01 source directory rather than reconstructing its validator."
    }
  },
  "step:12": {
    "title": "Pin the automated test dependency",
    "overview": "The runtime uses the real previous project and PDF reader. Add pytest only to the development dependency group so regression checks use a reproducible test environment.",
    "lines": [
      {
        "line": 20,
        "code": "[dependency-groups]",
        "explanation": "Starts the development dependency groups."
      },
      {
        "line": 21,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest to the tested version."
      }
    ],
    "interview": {
      "question": "Why keep pytest in a development dependency group?",
      "answer": "The test runner is needed for verification, not for normal page extraction."
    }
  },
  "file:src/page_ingest/__init__.py": {
    "title": "Create src/page_ingest/__init__.py",
    "overview": "Create the empty src/page_ingest/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/page_ingest/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/page_ingest/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:14": {
    "title": "Publish the package version constant",
    "overview": "The package metadata is ready. Expose a small version constant for future chunking and retrieval lessons that need to identify the reusable page ingestion contract precisely.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the importable package version."
      }
    ],
    "interview": {
      "question": "Which version identifies this page ingestion interface?",
      "answer": "Version 0.1.0."
    }
  },
  "file:fixtures/corpus.json": {
    "title": "Create fixtures/corpus.json",
    "overview": "Create the empty fixtures/corpus.json file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch fixtures/corpus.json",
        "explanation": "Creates an empty corpus.json file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create fixtures/corpus.json before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:16": {
    "title": "Pin the four-page synthetic handbook",
    "overview": "Use a small deterministic PDF containing two readable pages, a blank page and an embedded image. Verify the actual fixture identity with the earlier loader before testing extraction.",
    "lines": [
      {
        "line": 1,
        "code": "[",
        "explanation": "Starts the fixture document list."
      },
      {
        "line": 2,
        "code": "{",
        "explanation": "Starts one fixture document record."
      },
      {
        "line": 3,
        "code": "\"file\": \"handbook.pdf\",",
        "explanation": "Records the supplied PDF filename."
      },
      {
        "line": 4,
        "code": "\"pages\": 4,",
        "explanation": "Pins the four physical pages."
      },
      {
        "line": 5,
        "code": "\"sha256\": \"28945d6aa945fe4cf8b968de903fc6f9c123db26255b46a564747b339e7beb79\",",
        "explanation": "Records its actual SHA-256 digest."
      },
      {
        "line": 6,
        "code": "\"url\": null",
        "explanation": "Uses null for the locally supplied source URL."
      },
      {
        "line": 7,
        "code": "}",
        "explanation": "Finishes the record."
      },
      {
        "line": 8,
        "code": "]",
        "explanation": "Finishes the manifest list."
      }
    ],
    "interview": {
      "question": "Why use four pages in the test fixture?",
      "answer": "Two text pages demonstrate recurring edges, and the other two separately demonstrate no-text and image-only extraction flags."
    }
  },
  "step:17": {
    "title": "Obtain the supplied handbook fixture",
    "overview": "The synthetic handbook is supplied with the project to avoid teaching PDF binary construction here. Retrieve the exact fixture before running the checksum and page-label tests.",
    "lines": [
      {
        "code": "curl -fL https://raw.githubusercontent.com/sabareeshrao/Mini-Projects/main/ai-d02-m02-page-aware-pdf-ingestion/project/fixtures/handbook.pdf -o fixtures/handbook.pdf",
        "explanation": "Downloads the supplied synthetic PDF into its expected directory."
      }
    ],
    "interview": {
      "question": "What kind of text is contained in the synthetic fixture?",
      "answer": "Invented notebook facts, repeated boundary lines, repeated body content, a blank page and an embedded-image-only page."
    }
  },
  "step:18": {
    "title": "Inspect the fixture manifest",
    "overview": "Read the fixture metadata before building the page contract. The actual PDF count and source identity are inherited from the earlier benchmark loader rather than invented by ingestion.",
    "lines": [
      {
        "code": "cat fixtures/corpus.json",
        "explanation": "Prints the JSON fixture manifest."
      }
    ],
    "interview": {
      "question": "Why does the fixture retain a SHA-256 digest?",
      "answer": "The same identity guard should verify even synthetic test input."
    }
  },
  "file:src/page_ingest/records.py": {
    "title": "Create src/page_ingest/records.py",
    "overview": "Create the empty src/page_ingest/records.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/page_ingest/records.py",
        "explanation": "Creates an empty records.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/page_ingest/records.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:20": {
    "title": "Record an auditable removed edge",
    "overview": "Instead of destroying source text when cleaning, record exactly which edge line was removed. Define a frozen dataclass with the original extracted line number and text.",
    "lines": [
      {
        "line": 1,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the dataclass decorator."
      },
      {
        "line": 4,
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the audit record immutable."
      },
      {
        "line": 5,
        "code": "class RemovedEdge:",
        "explanation": "Defines a removed-edge record."
      },
      {
        "line": 6,
        "code": "edge: str",
        "explanation": "Stores whether the line was a header or footer."
      },
      {
        "line": 7,
        "code": "line: int",
        "explanation": "Stores the one-based extracted line number."
      },
      {
        "line": 8,
        "code": "text: str",
        "explanation": "Stores the exact removed text."
      }
    ],
    "interview": {
      "question": "What information is needed to audit a removed edge line?",
      "answer": "Its header/footer role, original one-based extracted line number and exact text."
    }
  },
  "step:21": {
    "title": "Define stable physical page metadata",
    "overview": "A source citation needs more than extracted text. Represent each physical page as a typed frozen object with the original filename, physical index, label and extraction status.",
    "lines": [
      {
        "line": 11,
        "code": "@dataclass(frozen=True)",
        "explanation": "Marks the page record immutable."
      },
      {
        "line": 12,
        "code": "class PageRecord:",
        "explanation": "Defines the page-level data contract."
      },
      {
        "line": 13,
        "code": "file: str",
        "explanation": "Stores the original verified PDF filename."
      },
      {
        "line": 14,
        "code": "page: int",
        "explanation": "Stores the one-based physical page index."
      },
      {
        "line": 15,
        "code": "page_label: str",
        "explanation": "Stores the PDF label or fallback index text."
      },
      {
        "line": 16,
        "code": "label_source: str",
        "explanation": "Indicates where the displayed label came from."
      },
      {
        "line": 17,
        "code": "status: str",
        "explanation": "Stores the extraction status."
      }
    ],
    "interview": {
      "question": "Which two fields together identify a source page unambiguously?",
      "answer": "The exact source filename and one-based physical page number."
    }
  },
  "step:22": {
    "title": "Keep original text and cleanup evidence separately",
    "overview": "Extend the page record with the exact raw text and a separate cleaned representation. Record removed edge details and extraction errors without altering original provenance or dropping pages.",
    "lines": [
      {
        "line": 18,
        "code": "raw_text: str | None",
        "explanation": "Stores original extracted text or null."
      },
      {
        "line": 19,
        "code": "cleaned_text: str | None",
        "explanation": "Stores cleaned text separately."
      },
      {
        "line": 20,
        "code": "removed_edges: tuple[RemovedEdge, ...] = ()",
        "explanation": "Stores immutable removal audit entries."
      },
      {
        "line": 21,
        "code": "error: str | None = None",
        "explanation": "Stores an optional extraction exception name."
      }
    ],
    "interview": {
      "question": "Why keep raw_text alongside cleaned_text?",
      "answer": "Raw text preserves the exact extraction and enables auditing or reversing the cleanup."
    }
  },
  "file:src/page_ingest/extract.py": {
    "title": "Create src/page_ingest/extract.py",
    "overview": "Create the empty src/page_ingest/extract.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/page_ingest/extract.py",
        "explanation": "Creates an empty extract.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/page_ingest/extract.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:24": {
    "title": "Import the PDF reader and immutable page contract",
    "overview": "We have defined the page structure. Import the actual PDF reader and our page record so extraction can produce typed data without losing useful metadata between processing stages.",
    "lines": [
      {
        "line": 1,
        "code": "from pypdf import PdfReader",
        "explanation": "Imports the pinned pypdf reader."
      },
      {
        "line": 3,
        "code": "from .records import PageRecord",
        "explanation": "Imports the newly defined immutable page record."
      }
    ],
    "interview": {
      "question": "Which module supplies the PageRecord type?",
      "answer": "page_ingest.records."
    }
  },
  "step:25": {
    "title": "Initialize the physical label fallback",
    "overview": "Open the verified document through the earlier reader interface. Start with the physical page count and default labels, which remain available when PDF-specific label metadata is missing.",
    "lines": [
      {
        "line": 6,
        "code": "def extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:",
        "explanation": "Defines the extractor for one named reader."
      },
      {
        "line": 7,
        "code": "count = len(reader.pages)",
        "explanation": "Gets the actual physical PDF page count."
      },
      {
        "line": 8,
        "code": "labels = [str(index) for index in range(1, count + 1)]",
        "explanation": "Generates one-based fallback label strings."
      },
      {
        "line": 9,
        "code": "label_source = \"physical_index\"",
        "explanation": "Records that the initial labels use physical indexes."
      }
    ],
    "interview": {
      "question": "How are fallback page labels generated?",
      "answer": "Convert one-based physical page indexes to strings."
    }
  },
  "step:26": {
    "title": "Use genuine PDF page-label metadata when valid",
    "overview": "Some PDFs contain roman numerals or section-specific page labels in metadata. Use those labels only when the reader returns a matching valid list; retain physical fallback otherwise.",
    "lines": [
      {
        "line": 10,
        "code": "try:",
        "explanation": "Attempts to read optional PDF metadata."
      },
      {
        "line": 11,
        "code": "if \"/PageLabels\" in reader.trailer[\"/Root\"]:",
        "explanation": "Checks for a PageLabels entry in the document catalog."
      },
      {
        "line": 12,
        "code": "supplied = reader.page_labels",
        "explanation": "Obtains labels from pypdf."
      },
      {
        "line": 13,
        "code": "if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):",
        "explanation": "Accepts only matching nonempty string labels."
      },
      {
        "line": 14,
        "code": "labels, label_source = supplied, \"pdf_metadata\"",
        "explanation": "Updates the labels and their source."
      },
      {
        "line": 15,
        "code": "except Exception:",
        "explanation": "Handles broken optional metadata conservatively."
      },
      {
        "line": 16,
        "code": "# Broken label metadata cannot change one-based physical identities.",
        "explanation": "Documents why physical identities must remain stable."
      },
      {
        "line": 17,
        "code": "pass",
        "explanation": "Retains the fallback when metadata fails."
      }
    ],
    "interview": {
      "question": "Can a PDF label replace the stable physical index?",
      "answer": "No. Labels can repeat or differ from physical page positions; they complement the stable identity."
    }
  },
  "step:27": {
    "title": "Extract one text page at a time",
    "overview": "The label mapping is established before extraction. Walk through the physical pages individually, initialize absent text and error fields, and classify a page containing meaningful extracted text.",
    "lines": [
      {
        "line": 18,
        "code": "records = []",
        "explanation": "Creates the output record list."
      },
      {
        "line": 19,
        "code": "for index, page in enumerate(reader.pages):",
        "explanation": "Enumerates actual PDF pages in source order."
      },
      {
        "line": 20,
        "code": "raw = None",
        "explanation": "Initializes raw text as unavailable."
      },
      {
        "line": 21,
        "code": "error = None",
        "explanation": "Initializes no extraction error."
      },
      {
        "line": 22,
        "code": "try:",
        "explanation": "Scopes exception handling to this page."
      },
      {
        "line": 23,
        "code": "raw = page.extract_text()",
        "explanation": "Extracts the exact text returned by pypdf."
      },
      {
        "line": 24,
        "code": "if raw and raw.strip():",
        "explanation": "Checks for nonwhitespace text."
      },
      {
        "line": 25,
        "code": "status = \"text\"",
        "explanation": "Classifies a readable text page."
      }
    ],
    "interview": {
      "question": "Why iterate through pages rather than concatenate a PDF first?",
      "answer": "Each extraction remains tied to its source filename and physical page, preserving citation provenance."
    }
  },
  "step:28": {
    "title": "Distinguish image-only, no-text and unreadable pages",
    "overview": "When extracted text is absent, inspect embedded images to distinguish an image-only page from another no-text page. Record extraction failures explicitly rather than silently dropping affected pages.",
    "lines": [
      {
        "line": 26,
        "code": "elif len(page.images):",
        "explanation": "Checks for embedded images when text is absent."
      },
      {
        "line": 27,
        "code": "status = \"image_only\"",
        "explanation": "Flags image-only content without performing OCR."
      },
      {
        "line": 28,
        "code": "else:",
        "explanation": "Handles absent text with no detected embedded image."
      },
      {
        "line": 29,
        "code": "status = \"no_text\"",
        "explanation": "Flags a no-text page."
      },
      {
        "line": 30,
        "code": "except Exception as exc:",
        "explanation": "Catches errors from this page’s extraction or inspection."
      },
      {
        "line": 31,
        "code": "status, error = \"unreadable\", type(exc).__name__",
        "explanation": "Records the unreadable status and exception type."
      }
    ],
    "interview": {
      "question": "How does image_only differ from unreadable?",
      "answer": "Image-only means an embedded image and no extractable text; unreadable means extraction or image inspection raised an exception."
    }
  },
  "step:29": {
    "title": "Append immutable page records in physical order",
    "overview": "For every physical page, construct the stable record regardless of extraction status. Keep the original raw value and initial identical cleaned value; the next component will handle cleaning.",
    "lines": [
      {
        "line": 32,
        "code": "record = PageRecord(",
        "explanation": "Starts a typed page record."
      },
      {
        "line": 33,
        "code": "file=filename, page=index + 1, page_label=labels[index],",
        "explanation": "Sets the exact filename, one-based page and chosen label."
      },
      {
        "line": 34,
        "code": "label_source=label_source, status=status, raw_text=raw,",
        "explanation": "Stores the label source, extraction status and unmodified raw text."
      },
      {
        "line": 35,
        "code": "cleaned_text=raw, error=error,",
        "explanation": "Initializes cleaned text and exception metadata."
      },
      {
        "line": 36,
        "code": ")",
        "explanation": "Closes the immutable page record."
      },
      {
        "line": 37,
        "code": "records.append(record)",
        "explanation": "Appends it without losing any physical page."
      },
      {
        "line": 38,
        "code": "return records",
        "explanation": "Returns all records in source order."
      }
    ],
    "interview": {
      "question": "Why does an unreadable page still receive a record?",
      "answer": "Omitting it would shift or lose evidence identity and conceal an extraction failure."
    }
  },
  "file:src/page_ingest/cleanup.py": {
    "title": "Create src/page_ingest/cleanup.py",
    "overview": "Create the empty src/page_ingest/cleanup.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/page_ingest/cleanup.py",
        "explanation": "Creates an empty cleanup.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/page_ingest/cleanup.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:31": {
    "title": "Import counting and immutable replacement tools",
    "overview": "Extraction now produces page records without modifying source text. For conservative cleanup, use occurrence counts, immutable replacement, a percentage threshold and the same text normalization from D02-M01.",
    "lines": [
      {
        "line": 1,
        "code": "from collections import Counter",
        "explanation": "Imports category and frequency counting."
      },
      {
        "line": 2,
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable dataclass replacement."
      },
      {
        "line": 3,
        "code": "from math import ceil",
        "explanation": "Imports ceiling rounding for a page threshold."
      },
      {
        "line": 5,
        "code": "from corpus_benchmark.validate import normalize",
        "explanation": "Imports the actual previous package’s normalization helper."
      },
      {
        "line": 7,
        "code": "from .records import PageRecord, RemovedEdge",
        "explanation": "Imports the page and removal audit record types."
      }
    ],
    "interview": {
      "question": "Why reuse normalize from the earlier benchmark package?",
      "answer": "It preserves the consistent comparison semantics of the previously verified evidence anchors."
    }
  },
  "step:32": {
    "title": "Select only first and last nonblank lines",
    "overview": "Avoid cleaning arbitrary repeated text. Preserve line endings, locate nonblank extracted lines, and consider only pages with enough content that two boundary lines can be evaluated separately.",
    "lines": [
      {
        "line": 10,
        "code": "def edge_candidates(raw: str) -> tuple[list[str], int, int] | None:",
        "explanation": "Defines boundary candidate extraction."
      },
      {
        "line": 11,
        "code": "lines = raw.splitlines(keepends=True)",
        "explanation": "Splits raw text while retaining line endings."
      },
      {
        "line": 12,
        "code": "nonblank = [index for index, line in enumerate(lines) if line.strip()]",
        "explanation": "Locates the indexes of nonblank lines."
      },
      {
        "line": 13,
        "code": "if len(nonblank) < 4:",
        "explanation": "Rejects candidate pages with fewer than four nonblank lines."
      },
      {
        "line": 14,
        "code": "return None",
        "explanation": "Returns no eligible edge candidate."
      },
      {
        "line": 15,
        "code": "return lines, nonblank[0], nonblank[-1]",
        "explanation": "Returns original lines and first and last nonblank indexes."
      }
    ],
    "interview": {
      "question": "Why call splitlines with keepends=True?",
      "answer": "It preserves original newline characters, allowing exact reconstruction using the removed-line audit."
    }
  },
  "step:33": {
    "title": "Collect readable pages for one document",
    "overview": "Now process one document’s page records. Exclude blank, image-only and unreadable pages from edge voting, keeping the raw texts and original page sequence intact for the next step.",
    "lines": [
      {
        "line": 18,
        "code": "def clean_document(records: list[PageRecord]) -> list[PageRecord]:",
        "explanation": "Defines cleanup for one document at a time."
      },
      {
        "line": 19,
        "code": "eligible = {}",
        "explanation": "Prepares eligible-page candidate storage."
      },
      {
        "line": 20,
        "code": "headers, footers = Counter(), Counter()",
        "explanation": "Creates separate header and footer counters."
      },
      {
        "line": 21,
        "code": "for index, record in enumerate(records):",
        "explanation": "Iterates the existing page record list."
      },
      {
        "line": 22,
        "code": "if record.status != \"text\" or record.raw_text is None:",
        "explanation": "Checks non-text or unavailable raw records."
      },
      {
        "line": 23,
        "code": "continue",
        "explanation": "Continues without changing those records."
      }
    ],
    "interview": {
      "question": "Which extraction statuses are excluded from edge voting?",
      "answer": "No-text, image-only and unreadable pages."
    }
  },
  "step:34": {
    "title": "Count eligible first and last line candidates",
    "overview": "Readable pages can still contain too little context for safe cleanup. Apply the candidate helper, store only eligible positions, and count normalized headers and footers separately by document.",
    "lines": [
      {
        "line": 24,
        "code": "candidate = edge_candidates(record.raw_text)",
        "explanation": "Extracts conservative boundary candidates."
      },
      {
        "line": 25,
        "code": "if candidate is None:",
        "explanation": "Checks whether the page was too short."
      },
      {
        "line": 26,
        "code": "continue",
        "explanation": "Skips pages without eligible boundaries."
      },
      {
        "line": 27,
        "code": "lines, first, last = candidate",
        "explanation": "Unpacks original lines and edge positions."
      },
      {
        "line": 28,
        "code": "eligible[index] = candidate",
        "explanation": "Stores this page’s candidates for later cleanup."
      },
      {
        "line": 29,
        "code": "headers[normalize(lines[first])] += 1",
        "explanation": "Counts its normalized first nonblank line."
      },
      {
        "line": 30,
        "code": "footers[normalize(lines[last])] += 1",
        "explanation": "Counts its normalized last nonblank line."
      }
    ],
    "interview": {
      "question": "Why keep header and footer counts separate?",
      "answer": "A line repeated at different edges should not automatically qualify as a recurring line at both positions."
    }
  },
  "step:35": {
    "title": "Apply a conservative occurrence threshold",
    "overview": "We now know how often each normalized boundary appears. Require two or more occurrences covering at least sixty percent of eligible pages, then preserve records that cannot be cleaned.",
    "lines": [
      {
        "line": 31,
        "code": "threshold = max(2, ceil(len(eligible) * 0.6))",
        "explanation": "Computes the minimum vote count, never less than two."
      },
      {
        "line": 32,
        "code": "repeated_headers = {text for text, count in headers.items() if count >= threshold}",
        "explanation": "Selects repeated header candidates meeting that threshold."
      },
      {
        "line": 33,
        "code": "repeated_footers = {text for text, count in footers.items() if count >= threshold}",
        "explanation": "Selects repeated footer candidates meeting that threshold."
      },
      {
        "line": 34,
        "code": "output = []",
        "explanation": "Creates a new output list."
      },
      {
        "line": 35,
        "code": "for index, record in enumerate(records):",
        "explanation": "Traverses records in their original order."
      },
      {
        "line": 36,
        "code": "if index not in eligible:",
        "explanation": "Checks whether a page was eligible."
      },
      {
        "line": 37,
        "code": "output.append(record)",
        "explanation": "Preserves the existing immutable record unchanged."
      },
      {
        "line": 38,
        "code": "continue",
        "explanation": "Moves to the next record."
      }
    ],
    "interview": {
      "question": "Why round the sixty-percent threshold upward?",
      "answer": "It prevents a candidate occurring on fewer than sixty percent of eligible pages from qualifying."
    }
  },
  "step:36": {
    "title": "Capture each actually removed boundary line",
    "overview": "For eligible records, inspect only their first and last nonblank locations against the repeated candidate sets. Record exact line contents and original positions before creating cleaned text.",
    "lines": [
      {
        "line": 39,
        "code": "lines, first, last = eligible[index]",
        "explanation": "Unpacks the page’s stored candidate data."
      },
      {
        "line": 40,
        "code": "removed = []",
        "explanation": "Starts a fresh removal audit list."
      },
      {
        "line": 41,
        "code": "if normalize(lines[first]) in repeated_headers:",
        "explanation": "Checks whether the first edge is a repeated header."
      },
      {
        "line": 42,
        "code": "removed.append(RemovedEdge(\"header\", first + 1, lines[first]))",
        "explanation": "Records the exact header line and one-based index."
      },
      {
        "line": 43,
        "code": "if normalize(lines[last]) in repeated_footers:",
        "explanation": "Checks whether the last edge is a repeated footer."
      },
      {
        "line": 44,
        "code": "removed.append(RemovedEdge(\"footer\", last + 1, lines[last]))",
        "explanation": "Records the exact footer line and one-based index."
      }
    ],
    "interview": {
      "question": "Why not globally replace recurring text across the page?",
      "answer": "A phrase identical to a header may also appear in meaningful body content; only matched boundary positions are removable."
    }
  },
  "step:37": {
    "title": "Create cleaned text without changing raw text",
    "overview": "The removal audit identifies exact boundary positions. Construct the cleaned representation from every other original line and return a replacement record that keeps the original raw text and metadata.",
    "lines": [
      {
        "line": 45,
        "code": "removed_indices = {edge.line - 1 for edge in removed}",
        "explanation": "Converts audited line numbers back to zero-based indexes."
      },
      {
        "line": 46,
        "code": "clean = \"\".join(line for number, line in enumerate(lines) if number not in removed_indices)",
        "explanation": "Joins only lines not selected for removal."
      },
      {
        "line": 47,
        "code": "output.append(replace(record, cleaned_text=clean, removed_edges=tuple(removed)))",
        "explanation": "Creates a record with new cleaned text and immutable audit."
      },
      {
        "line": 48,
        "code": "return output",
        "explanation": "Returns all page records in their original order."
      }
    ],
    "interview": {
      "question": "What is the role of dataclasses.replace here?",
      "answer": "It returns a new record with only selected fields changed, leaving the original immutable record intact."
    }
  },
  "file:src/page_ingest/pipeline.py": {
    "title": "Create src/page_ingest/pipeline.py",
    "overview": "Create the empty src/page_ingest/pipeline.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/page_ingest/pipeline.py",
        "explanation": "Creates an empty pipeline.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/page_ingest/pipeline.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:39": {
    "title": "Import the extraction, cleanup and serialization pipeline",
    "overview": "The individual page extractor and conservative document cleaner are ready. Import both, the shared normalization contract and JSON serialization helpers to combine them into one reusable ingestion pipeline.",
    "lines": [
      {
        "line": 1,
        "code": "import json",
        "explanation": "Imports JSON serialization and parsing."
      },
      {
        "line": 2,
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass conversion to dictionaries."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports portable filesystem paths."
      },
      {
        "line": 5,
        "code": "from corpus_benchmark.validate import normalize",
        "explanation": "Imports the existing normalized comparison helper."
      },
      {
        "line": 7,
        "code": "from .cleanup import clean_document",
        "explanation": "Imports document-scoped cleanup."
      },
      {
        "line": 8,
        "code": "from .extract import extract_pages",
        "explanation": "Imports physical page extraction."
      },
      {
        "line": 9,
        "code": "from .records import PageRecord",
        "explanation": "Imports the page record type."
      }
    ],
    "interview": {
      "question": "Which application modules implement the two pipeline stages?",
      "answer": "extract.py reads pages; cleanup.py identifies and removes recurring edge lines."
    }
  },
  "step:40": {
    "title": "Process verified documents independently",
    "overview": "Accept the filename-to-reader dictionary returned by D02-M01. Extract page records for each file and clean that file separately, preventing repeated boundary text in unrelated documents from voting together.",
    "lines": [
      {
        "line": 12,
        "code": "def ingest_corpus(readers: dict) -> list[PageRecord]:",
        "explanation": "Defines the reusable ingestion function."
      },
      {
        "line": 13,
        "code": "records = []",
        "explanation": "Creates the combined record list."
      },
      {
        "line": 14,
        "code": "for filename, reader in readers.items():",
        "explanation": "Iterates verified filenames and readers."
      },
      {
        "line": 15,
        "code": "records.extend(clean_document(extract_pages(filename, reader)))",
        "explanation": "Extracts and cleans this document before extending the corpus."
      },
      {
        "line": 16,
        "code": "return records",
        "explanation": "Returns the full ordered page record list."
      }
    ],
    "interview": {
      "question": "Why clean a single document before extending the corpus list?",
      "answer": "Recurrence is document-specific; mixing unrelated documents could remove valid text that happens to repeat."
    }
  },
  "step:41": {
    "title": "Resolve gold evidence by physical page identity",
    "overview": "The previous benchmark defines supporting file and page anchors. Index ingested records by the same physical identity and read every gold reference from the frozen JSON Lines dataset.",
    "lines": [
      {
        "line": 19,
        "code": "def verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:",
        "explanation": "Defines a check over records and the existing gold dataset."
      },
      {
        "line": 20,
        "code": "index = {(record.file, record.page): record for record in records}",
        "explanation": "Indexes records by original filename and physical page."
      },
      {
        "line": 21,
        "code": "verified = 0",
        "explanation": "Starts the verified evidence reference count."
      },
      {
        "line": 22,
        "code": "for line in qa_path.read_text(encoding=\"utf-8\").splitlines():",
        "explanation": "Reads the UTF-8 gold dataset line by line."
      },
      {
        "line": 23,
        "code": "row = json.loads(line)",
        "explanation": "Parses each frozen question object."
      },
      {
        "line": 24,
        "code": "for evidence in row[\"gold\"]:",
        "explanation": "Iterates that question’s gold evidence records."
      },
      {
        "line": 25,
        "code": "record = index.get((evidence[\"file\"], evidence[\"page\"]))",
        "explanation": "Looks up the original source page identity."
      },
      {
        "line": 26,
        "code": "anchor = normalize(evidence[\"anchor\"])",
        "explanation": "Normalizes the short literal evidence anchor."
      }
    ],
    "interview": {
      "question": "Which key connects the earlier gold dataset to ingested page records?",
      "answer": "The pair (file, page), using the exact source filename and one-based physical page index."
    }
  },
  "step:42": {
    "title": "Fail closed if any gold anchor disappears",
    "overview": "Check that each gold anchor still exists in the preserved original page and its cleaned counterpart. Stop with a useful question ID if cleaning removed necessary benchmark evidence.",
    "lines": [
      {
        "line": 27,
        "code": "if record is None or anchor not in normalize(record.raw_text or \"\"):",
        "explanation": "Checks that an original matching page and anchor exist."
      },
      {
        "line": 28,
        "code": "raise ValueError(f\"Original evidence missing: {row['id']}\")",
        "explanation": "Raises an error identifying missing raw evidence."
      },
      {
        "line": 29,
        "code": "if anchor not in normalize(record.cleaned_text or \"\"):",
        "explanation": "Checks the anchor against cleaned text."
      },
      {
        "line": 30,
        "code": "raise ValueError(f\"Cleanup removed gold evidence: {row['id']}\")",
        "explanation": "Raises an error if cleanup removed known evidence."
      },
      {
        "line": 31,
        "code": "verified += 1",
        "explanation": "Counts each preserved gold reference."
      },
      {
        "line": 32,
        "code": "return verified",
        "explanation": "Returns the successfully checked reference count."
      }
    ],
    "interview": {
      "question": "What is the consequence of cleanup removing a known gold anchor?",
      "answer": "The ingestion refuses to export the full corpus rather than silently introducing a benchmark regression."
    }
  },
  "step:43": {
    "title": "Export page records as non-overwriting JSON Lines",
    "overview": "After verification, serialize the page dataclasses into one UTF-8 JSON object per line. Open the output exclusively so a previous run cannot be accidentally overwritten by new results.",
    "lines": [
      {
        "line": 35,
        "code": "def write_records(records: list[PageRecord], output: Path) -> None:",
        "explanation": "Defines the page record exporter."
      },
      {
        "line": 36,
        "code": "with output.open(\"x\", encoding=\"utf-8\") as handle:",
        "explanation": "Creates the output file exclusively in UTF-8."
      },
      {
        "line": 37,
        "code": "for record in records:",
        "explanation": "Iterates each verified page record."
      },
      {
        "line": 38,
        "code": "handle.write(json.dumps(asdict(record), ensure_ascii=False) + \"\\n\")",
        "explanation": "Converts the dataclass and writes one JSONL line."
      }
    ],
    "interview": {
      "question": "What does open mode x provide?",
      "answer": "Exclusive creation; it raises FileExistsError if the target file already exists."
    }
  },
  "file:src/page_ingest/cli.py": {
    "title": "Create src/page_ingest/cli.py",
    "overview": "Create the empty src/page_ingest/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/page_ingest/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/page_ingest/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:45": {
    "title": "Import command and upstream validation dependencies",
    "overview": "The pipeline functions are reusable by later projects. Provide a local command with standard argument parsing and import the actual corpus and dataset validators that protect our frozen inputs.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports CLI argument parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON for optional record previews."
      },
      {
        "line": 3,
        "code": "import sys",
        "explanation": "Imports standard error and process utilities."
      },
      {
        "line": 4,
        "code": "from collections import Counter",
        "explanation": "Imports extraction status counters."
      },
      {
        "line": 5,
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass preview serialization."
      },
      {
        "line": 6,
        "code": "from pathlib import Path",
        "explanation": "Imports portable filesystem paths."
      },
      {
        "line": 8,
        "code": "from corpus_benchmark.validate import load_corpus, validate_dataset",
        "explanation": "Imports actual previous-project verification functions."
      },
      {
        "line": 9,
        "code": "from pypdf.errors import PdfReadError",
        "explanation": "Imports expected PDF reader errors."
      }
    ],
    "interview": {
      "question": "Which upstream functions does the CLI invoke?",
      "answer": "load_corpus verifies PDF identities and validate_dataset verifies frozen question labels and anchors."
    }
  },
  "step:46": {
    "title": "Connect the CLI to the new pipeline",
    "overview": "The input checks come from the previous package. Import our own ingestion, gold-preservation and output functions so the command orchestrates both the old and newly built components.",
    "lines": [
      {
        "line": 11,
        "code": "from .pipeline import ingest_corpus, verify_gold_preserved, write_records",
        "explanation": "Imports all three ingestion pipeline operations."
      }
    ],
    "interview": {
      "question": "Which functions are the new pipeline’s public operations?",
      "answer": "ingest_corpus, verify_gold_preserved and write_records."
    }
  },
  "step:47": {
    "title": "Define local fixture and full-corpus CLI options",
    "overview": "Create an installed command that can process either the synthetic handbook or the frozen public PDFs. Require a deliberate output path and allow a first-page preview for inspection.",
    "lines": [
      {
        "line": 14,
        "code": "def main() -> int:",
        "explanation": "Defines the command entry point."
      },
      {
        "line": 15,
        "code": "parser = argparse.ArgumentParser(description=\"Extract page records with preserved evidence.\")",
        "explanation": "Creates the parser and task description."
      },
      {
        "line": 16,
        "code": "parser.add_argument(\"--fixture\", type=Path, metavar=\"FOLDER\")",
        "explanation": "Accepts the synthetic fixture folder."
      },
      {
        "line": 17,
        "code": "parser.add_argument(\"--corpus-project\", type=Path)",
        "explanation": "Accepts the sibling corpus project path."
      },
      {
        "line": 18,
        "code": "parser.add_argument(\"--output\", type=Path, required=True)",
        "explanation": "Requires the output file path."
      },
      {
        "line": 19,
        "code": "parser.add_argument(\"--preview\", action=\"store_true\")",
        "explanation": "Adds an optional first-record preview."
      },
      {
        "line": 20,
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied arguments."
      }
    ],
    "interview": {
      "question": "Why require an explicit output filename?",
      "answer": "The learner controls where page data is saved and can keep successive runs separate."
    }
  },
  "step:48": {
    "title": "Require one input mode and verify the fixture",
    "overview": "Select exactly one input mode before doing any work. For the synthetic handbook, use the prior project’s loader to confirm its manifest, file bytes and physical page count.",
    "lines": [
      {
        "line": 21,
        "code": "if (args.fixture is None) == (args.corpus_project is None):",
        "explanation": "Tests whether both or neither mode were selected."
      },
      {
        "line": 22,
        "code": "parser.error(\"Select exactly one of --fixture or --corpus-project.\")",
        "explanation": "Reports mutually exclusive input modes."
      },
      {
        "line": 23,
        "code": "try:",
        "explanation": "Starts controlled processing and error handling."
      },
      {
        "line": 24,
        "code": "if args.fixture is not None:",
        "explanation": "Selects the fixture branch."
      },
      {
        "line": 25,
        "code": "readers = load_corpus(args.fixture / \"corpus.json\", args.fixture, True)",
        "explanation": "Loads the pinned real fixture PDF using the reused validator."
      },
      {
        "line": 26,
        "code": "qa_path = None",
        "explanation": "Disables the gold check only for the independent fixture."
      }
    ],
    "interview": {
      "question": "Can the command process the fixture and full corpus simultaneously?",
      "answer": "No. Exactly one input mode must be specified."
    }
  },
  "step:49": {
    "title": "Reuse the frozen corpus and protect its gold anchors",
    "overview": "For full-corpus mode, verify the exact previous project inputs and benchmark dataset first. Then ingest all physical pages, ensure gold anchors survive cleanup, and only then export records.",
    "lines": [
      {
        "line": 27,
        "code": "else:",
        "explanation": "Selects the real corpus mode."
      },
      {
        "line": 28,
        "code": "root = args.corpus_project",
        "explanation": "Stores the earlier project root."
      },
      {
        "line": 29,
        "code": "readers = load_corpus(root / \"data/corpus.json\", root / \"data/pdfs\", False)",
        "explanation": "Loads the verified PDF map from D02-M01."
      },
      {
        "line": 30,
        "code": "qa_path = root / \"evals/qa.jsonl\"",
        "explanation": "Locates the frozen question labels."
      },
      {
        "line": 31,
        "code": "validate_dataset(qa_path, readers, False)",
        "explanation": "Validates the earlier dataset against the real readers."
      },
      {
        "line": 32,
        "code": "records = ingest_corpus(readers)",
        "explanation": "Runs the new ingestion pipeline."
      },
      {
        "line": 33,
        "code": "gold_count = verify_gold_preserved(records, qa_path) if qa_path else 0",
        "explanation": "Checks gold anchor preservation in full mode."
      },
      {
        "line": 34,
        "code": "write_records(records, args.output)",
        "explanation": "Exports verified records."
      }
    ],
    "interview": {
      "question": "What occurs before exporting full-corpus records?",
      "answer": "The upstream corpus and dataset checks run, then every gold reference must survive in both raw and cleaned pages."
    }
  },
  "step:50": {
    "title": "Report controlled failures and actual extraction statuses",
    "overview": "Any input, validation or reader error should be visible and cause a nonzero exit. On success, count status values from the actual generated records rather than making assumptions.",
    "lines": [
      {
        "line": 35,
        "code": "except (OSError, ValueError, PdfReadError) as exc:",
        "explanation": "Catches expected filesystem, validation or PDF errors."
      },
      {
        "line": 36,
        "code": "print(f\"Error: {exc}\", file=sys.stderr)",
        "explanation": "Reports the error to stderr."
      },
      {
        "line": 37,
        "code": "return 1",
        "explanation": "Returns a nonzero exit code."
      },
      {
        "line": 38,
        "code": "statuses = Counter(record.status for record in records)",
        "explanation": "Counts actual extraction statuses."
      },
      {
        "line": 39,
        "code": "print(f\"Pages: {len(records)} across {len(readers)} PDFs\")",
        "explanation": "Prints actual page and document counts."
      },
      {
        "line": 40,
        "code": "print(f\"Extraction: text={statuses['text']}, no_text={statuses['no_text']}, image_only={statuses['image_only']}, unreadable={statuses['unreadable']}\")",
        "explanation": "Reports the four extraction-status counts."
      }
    ],
    "interview": {
      "question": "Why report statuses for every physical page?",
      "answer": "It exposes missing, image-only or unreadable extraction instead of hiding them behind an overall page total."
    }
  },
  "step:51": {
    "title": "Display cleanup totals and optional before-after metadata",
    "overview": "Show how many boundary lines were removed and how many gold references survived. Display an optional real record containing raw and cleaned text, audit entries and stable page metadata.",
    "lines": [
      {
        "line": 41,
        "code": "print(f\"Removed edge lines: {sum(len(record.removed_edges) for record in records)}\")",
        "explanation": "Prints the number of recorded edge removals."
      },
      {
        "line": 42,
        "code": "if qa_path:",
        "explanation": "Checks whether full mode used a gold dataset."
      },
      {
        "line": 43,
        "code": "print(f\"Gold anchors preserved in raw and cleaned pages: {gold_count}\")",
        "explanation": "Prints the verified gold reference count."
      },
      {
        "line": 44,
        "code": "if args.preview:",
        "explanation": "Checks whether the learner requested a record preview."
      },
      {
        "line": 45,
        "code": "print(json.dumps(asdict(records[0]), ensure_ascii=False, indent=2))",
        "explanation": "Displays the first actual record as formatted JSON."
      },
      {
        "line": 46,
        "code": "print(f\"Output: {args.output}\")",
        "explanation": "Reports the output path."
      },
      {
        "line": 47,
        "code": "return 0",
        "explanation": "Returns success."
      }
    ],
    "interview": {
      "question": "What does --preview display?",
      "answer": "The first actual exported record, including raw text, cleaned text, physical page identity and removal audit."
    }
  },
  "step:52": {
    "title": "Allow direct module execution",
    "overview": "The installed command points to the main function. Add the Python module entry guard so direct module execution can safely use the same implementation and process exit semantics.",
    "lines": [
      {
        "line": 50,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks if this module is the entry point."
      },
      {
        "line": 51,
        "code": "raise SystemExit(main())",
        "explanation": "Exits using the main function’s returned status."
      }
    ],
    "interview": {
      "question": "When does the __main__ guard run?",
      "answer": "When the file is executed as the main module instead of being imported."
    }
  },
  "step:53": {
    "title": "Inspect page ingestion modules",
    "overview": "Review the source tree before resolving dependencies. The files now form a clear chain from typed metadata and extraction through document cleanup, evidence protection and local output.",
    "lines": [
      {
        "code": "find src -type f",
        "explanation": "Lists the authored source files recursively."
      }
    ],
    "interview": {
      "question": "Which module owns header and footer detection?",
      "answer": "page_ingest.cleanup."
    }
  },
  "step:54": {
    "title": "Generate the locked dependency graph",
    "overview": "Resolve the already pinned dependencies, including the sibling benchmark installed from source. The generated lockfile captures that dependency relationship without reimplementing a previous foundation.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and writes the reproducible uv lockfile."
      }
    ],
    "interview": {
      "question": "Where is the corpus-benchmark package resolved from?",
      "answer": "The relative local D02-M01 project directory through the uv sources setting."
    }
  },
  "step:55": {
    "title": "Install both package contracts",
    "overview": "Install the new project and its upstream dependency into one isolated environment using the generated lock. This makes the CLI import the genuine earlier validation functions.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs packages exactly as specified by the lockfile."
      }
    ],
    "interview": {
      "question": "Why verify dependency installation before executing the CLI?",
      "answer": "It confirms both packages and their pinned supporting libraries are actually available."
    }
  },
  "step:56": {
    "title": "Ingest the synthetic handbook and preview a record",
    "overview": "Start with the small supplied PDF to examine the observable behavior. Two readable pages lose only matched boundaries; the blank and image-only pages retain their original physical identities.",
    "lines": [
      {
        "code": "uv run --locked pdf-ingest --fixture fixtures --output fixture-records.jsonl --preview",
        "explanation": "Runs the fixture pipeline and prints its first real before-after record."
      }
    ],
    "interview": {
      "question": "Which fixture output shows the label is not the physical page number?",
      "answer": "Physical page 1 has PDF metadata label i."
    }
  },
  "step:57": {
    "title": "Ingest the previously verified 366-page corpus",
    "overview": "The fixture behavior is correct. Reuse the earlier project’s downloaded originals and labels now, keeping the physical page sequence and verifying every gold anchor after the cleanup pass.",
    "lines": [
      {
        "code": "uv run --locked pdf-ingest --corpus-project ../../ai-d02-m01-document-corpus/project --output records.jsonl",
        "explanation": "Processes the full upstream corpus and checks all gold anchors."
      }
    ],
    "interview": {
      "question": "How many evidence references were preserved in the actual full run?",
      "answer": "All 30 gold evidence references remained present in both raw and cleaned pages."
    }
  },
  "step:58": {
    "title": "Inspect the first exported JSONL record",
    "overview": "The pipeline now exports one object per physical page. Inspect a single line to understand how a downstream chunker can preserve original identities while consuming cleaned text.",
    "lines": [
      {
        "code": "head -n 1 fixture-records.jsonl",
        "explanation": "Prints the first exported JSON Lines record."
      }
    ],
    "interview": {
      "question": "Why use one JSON object per physical page?",
      "answer": "Downstream processing can retain provenance and extraction status independently for each page."
    }
  },
  "file:tests/test_ingestion.py": {
    "title": "Create tests/test_ingestion.py",
    "overview": "Create the empty tests/test_ingestion.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_ingestion.py",
        "explanation": "Creates an empty test_ingestion.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_ingestion.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:60": {
    "title": "Import the test runner and real previous loader",
    "overview": "The actual local CLI outputs are verified. Build regression tests using pytest, local fixture paths and lightweight controlled fake objects for failure cases that real PDFs may not trigger.",
    "lines": [
      {
        "line": 1,
        "code": "import json",
        "explanation": "Imports JSON for testing exports and gold labels."
      },
      {
        "line": 2,
        "code": "from pathlib import Path",
        "explanation": "Imports portable paths."
      },
      {
        "line": 3,
        "code": "from types import SimpleNamespace",
        "explanation": "Imports lightweight objects for controlled test doubles."
      },
      {
        "line": 5,
        "code": "import pytest",
        "explanation": "Imports pytest assertions and fixtures."
      },
      {
        "line": 7,
        "code": "from corpus_benchmark.validate import load_corpus",
        "explanation": "Imports the actual upstream PDF loader."
      }
    ],
    "interview": {
      "question": "Why include actual PDF fixtures and controlled fake pages?",
      "answer": "Real fixtures establish integration behavior, while controlled fakes deterministically exercise rare extraction errors."
    }
  },
  "step:61": {
    "title": "Link the tests to the application modules",
    "overview": "The tests will call the production extraction, cleanup and pipeline functions rather than create separate example implementations. Locate the supplied fixture relative to this test file for portability.",
    "lines": [
      {
        "line": 9,
        "code": "from page_ingest.cleanup import clean_document",
        "explanation": "Imports real document cleanup."
      },
      {
        "line": 10,
        "code": "from page_ingest.extract import extract_pages",
        "explanation": "Imports real page extraction."
      },
      {
        "line": 11,
        "code": "from page_ingest.pipeline import ingest_corpus, verify_gold_preserved, write_records",
        "explanation": "Imports real ingestion, evidence checking and serialization."
      },
      {
        "line": 13,
        "code": "FIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"",
        "explanation": "Resolves the fixture location relative to this test source."
      }
    ],
    "interview": {
      "question": "Why avoid depending on the current shell directory in tests?",
      "answer": "A test should locate its fixture consistently even when run from a separate working directory."
    }
  },
  "step:62": {
    "title": "Create fresh verified readers and page records",
    "overview": "Set up reusable pytest fixtures that load the real handbook through its pinned manifest and ingest it. Every test receives independently prepared readers and records without altering the supplied PDF.",
    "lines": [
      {
        "line": 16,
        "code": "@pytest.fixture",
        "explanation": "Marks reader setup as a fixture."
      },
      {
        "line": 17,
        "code": "def readers():",
        "explanation": "Defines the reader fixture function."
      },
      {
        "line": 18,
        "code": "return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)",
        "explanation": "Verifies and loads the genuine synthetic PDF."
      },
      {
        "line": 21,
        "code": "@pytest.fixture",
        "explanation": "Marks ingested records as another fixture."
      },
      {
        "line": 22,
        "code": "def records(readers):",
        "explanation": "Defines dependent record setup."
      },
      {
        "line": 23,
        "code": "return ingest_corpus(readers)",
        "explanation": "Calls the real ingestion pipeline."
      }
    ],
    "interview": {
      "question": "What does the readers fixture verify before extraction?",
      "answer": "The previous loader checks the fixture’s recorded file fingerprint and physical page count."
    }
  },
  "step:63": {
    "title": "Assert physical page identity and metadata labels",
    "overview": "The first integration test confirms that every physical page appears in order. Check that roman and appendix PDF labels are preserved alongside the source filename and separate numeric index.",
    "lines": [
      {
        "line": 26,
        "code": "def test_physical_identity_and_labels(records):",
        "explanation": "Defines a test for physical identity and display labels."
      },
      {
        "line": 27,
        "code": "assert [(r.file, r.page, r.page_label) for r in records] == [",
        "explanation": "Collects file, physical page and label for each record."
      },
      {
        "line": 28,
        "code": "(\"handbook.pdf\", 1, \"i\"), (\"handbook.pdf\", 2, \"ii\"),",
        "explanation": "Asserts the first two roman-numeral page labels."
      },
      {
        "line": 29,
        "code": "(\"handbook.pdf\", 3, \"App-1\"), (\"handbook.pdf\", 4, \"App-2\"),",
        "explanation": "Asserts the appendix labels for the remaining two pages."
      },
      {
        "line": 30,
        "code": "]",
        "explanation": "Closes the expected sequence."
      },
      {
        "line": 31,
        "code": "assert all(r.label_source == \"pdf_metadata\" for r in records)",
        "explanation": "Verifies all labels originated from PDF metadata."
      }
    ],
    "interview": {
      "question": "Why test both page and page_label together?",
      "answer": "Citation identity must stay stable even when a document uses roman or section-specific display labels."
    }
  },
  "step:64": {
    "title": "Verify exact raw extraction preservation",
    "overview": "The pipeline must never overwrite original extracted text. Compare each page record against a fresh pypdf extraction of the same physical PDF page, requiring exact character equality.",
    "lines": [
      {
        "line": 34,
        "code": "def test_raw_extraction_preserved(readers, records):",
        "explanation": "Defines the exact raw-text regression test."
      },
      {
        "line": 35,
        "code": "for page, record in zip(readers[\"handbook.pdf\"].pages, records, strict=True):",
        "explanation": "Pairs real pages and records with strict equal-length checking."
      },
      {
        "line": 36,
        "code": "assert record.raw_text == page.extract_text()",
        "explanation": "Asserts raw text equals the original PDF extraction."
      }
    ],
    "interview": {
      "question": "What does strict=True on zip protect here?",
      "answer": "It raises if the physical page collection and page record collection differ in length."
    }
  },
  "step:65": {
    "title": "Verify actual recurring header and footer removal",
    "overview": "The synthetic handbook repeats its first and last nonblank lines on both text pages. Assert their recorded audit roles and confirm those boundary texts are absent from cleaned page one.",
    "lines": [
      {
        "line": 39,
        "code": "def test_recurring_header_and_footer_removed(records):",
        "explanation": "Defines the recurring-boundaries test."
      },
      {
        "line": 40,
        "code": "assert [edge.edge for edge in records[0].removed_edges] == [\"header\", \"footer\"]",
        "explanation": "Checks both original edge roles in the audit."
      },
      {
        "line": 41,
        "code": "assert \"DEMO HANDBOOK\" not in records[0].cleaned_text",
        "explanation": "Asserts the header is removed on page one."
      },
      {
        "line": 42,
        "code": "assert \"TRAINING SAMPLE FOOTER\" not in records[0].cleaned_text",
        "explanation": "Asserts the footer is removed on page one."
      }
    ],
    "interview": {
      "question": "What proves that header and footer removal actually occurred?",
      "answer": "The cleaned page no longer contains those boundary lines and the audit identifies both removals."
    }
  },
  "step:66": {
    "title": "Protect meaningful repeated body text",
    "overview": "A naïve string replacement would delete repeated body content or an interior phrase identical to a header. Verify that both readable pages retain their shared sentence and the interior header-like text.",
    "lines": [
      {
        "line": 45,
        "code": "def test_repeated_body_preserved(records):",
        "explanation": "Defines the repeated-body regression test."
      },
      {
        "line": 46,
        "code": "assert all(\"Always retain this body sentence.\" in r.cleaned_text for r in records[:2])",
        "explanation": "Checks the shared body sentence on both text pages."
      },
      {
        "line": 47,
        "code": "assert \"DEMO HANDBOOK\" in records[1].cleaned_text",
        "explanation": "Checks the header-like phrase remains inside page two."
      }
    ],
    "interview": {
      "question": "Why include a body occurrence identical to the header?",
      "answer": "It catches global replacement or text-deduplication bugs that would remove meaningful content."
    }
  },
  "step:67": {
    "title": "Prove removed-edge audits can reconstruct raw text",
    "overview": "Verify the audit contains enough information to reverse the transformation. Reinsert removed lines at their original positions and consume cleaned lines for every other position, reproducing the original exactly.",
    "lines": [
      {
        "line": 50,
        "code": "def test_removed_edge_audit_can_reconstruct_raw(records):",
        "explanation": "Defines the audit reconstruction test."
      },
      {
        "line": 51,
        "code": "for record in records[:2]:",
        "explanation": "Iterates both readable synthetic pages."
      },
      {
        "line": 52,
        "code": "clean = iter(record.cleaned_text.splitlines(keepends=True))",
        "explanation": "Creates an iterator preserving cleaned line endings."
      },
      {
        "line": 53,
        "code": "removed = {edge.line: edge.text for edge in record.removed_edges}",
        "explanation": "Indexes exact removed lines by original position."
      },
      {
        "line": 54,
        "code": "original = [removed[i] if i in removed else next(clean)",
        "explanation": "Chooses each removed line or the next preserved line."
      },
      {
        "line": 55,
        "code": "for i in range(1, len(record.raw_text.splitlines()) + 1)]",
        "explanation": "Reconstructs all original line positions."
      },
      {
        "line": 56,
        "code": "assert \"\".join(original) == record.raw_text",
        "explanation": "Asserts the original string is reconstructed exactly."
      }
    ],
    "interview": {
      "question": "Why preserve original line endings in removal audit entries?",
      "answer": "Exact line endings enable byte-for-character reconstruction of the extracted text, not just equivalent words."
    }
  },
  "step:68": {
    "title": "Verify no-text and image-only pages stay in place",
    "overview": "The fixture contains intentionally blank and embedded-image-only pages. Assert both receive the expected statuses, have no removed edges, and are not incorrectly treated as text-bearing content.",
    "lines": [
      {
        "line": 59,
        "code": "def test_blank_and_image_only_flags(records):",
        "explanation": "Defines a status and blank-page test."
      },
      {
        "line": 60,
        "code": "assert [r.status for r in records] == [\"text\", \"text\", \"no_text\", \"image_only\"]",
        "explanation": "Asserts all four physical page statuses in order."
      },
      {
        "line": 61,
        "code": "assert all(not r.removed_edges for r in records[2:])",
        "explanation": "Confirms no edge removals on non-text pages."
      },
      {
        "line": 62,
        "code": "assert all(not (r.cleaned_text or \"\").strip() for r in records[2:])",
        "explanation": "Confirms non-text pages have no meaningful cleaned text."
      }
    ],
    "interview": {
      "question": "Does image-only classification mean that OCR has been performed?",
      "answer": "No. It flags absent extractable text with embedded image detection; OCR is outside this lesson."
    }
  },
  "step:69": {
    "title": "Provide lightweight controlled page and reader doubles",
    "overview": "Some failure conditions are inconvenient to generate in a real PDF. Define small test doubles with only the extraction, image and reader metadata interfaces needed by those specific tests.",
    "lines": [
      {
        "line": 65,
        "code": "def fake_page(raw):",
        "explanation": "Defines a fake page from supplied raw text."
      },
      {
        "line": 66,
        "code": "return SimpleNamespace(extract_text=lambda: raw, images=[])",
        "explanation": "Returns a page-like object with extraction and images."
      },
      {
        "line": 69,
        "code": "def fake_reader(pages):",
        "explanation": "Defines a fake reader from a page list."
      },
      {
        "line": 70,
        "code": "return SimpleNamespace(pages=pages, trailer={\"/Root\": {}})",
        "explanation": "Returns a reader-like object without PDF label metadata."
      }
    ],
    "interview": {
      "question": "What is a test double in this lesson?",
      "answer": "A controlled lightweight object that exposes the same used interface for deterministic failure and boundary tests."
    }
  },
  "step:70": {
    "title": "Fallback labels preserve absent extraction",
    "overview": "Add a regression check covering a page returning no text and no page-label metadata. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 73,
        "code": "def test_fallback_labels_and_absent_text():",
        "explanation": "Defines the fallback test."
      },
      {
        "line": 74,
        "code": "records = extract_pages(\"fake.pdf\", fake_reader([fake_page(None)]))",
        "explanation": "Extracts one controlled no-text page."
      },
      {
        "line": 75,
        "code": "assert records[0].page_label == \"1\"",
        "explanation": "Checks the first physical label string."
      },
      {
        "line": 76,
        "code": "assert records[0].label_source == \"physical_index\"",
        "explanation": "Checks the explicit fallback source."
      },
      {
        "line": 77,
        "code": "assert records[0].status == \"no_text\"",
        "explanation": "Asserts no-text classification."
      },
      {
        "line": 78,
        "code": "assert records[0].raw_text is None",
        "explanation": "Preserves an absent raw value as null."
      }
    ],
    "interview": {
      "question": "What label source should be used without PDF metadata?",
      "answer": "physical_index, using the one-based numeric page represented as text."
    }
  },
  "step:71": {
    "title": "Unreadable pages remain visible",
    "overview": "Add a regression check covering a controlled extraction exception raised by a single page. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 81,
        "code": "def test_unreadable_page_is_not_silently_dropped():",
        "explanation": "Defines the unreadable-page regression test."
      },
      {
        "line": 82,
        "code": "def broken():",
        "explanation": "Creates a controlled failing extraction function."
      },
      {
        "line": 83,
        "code": "raise ValueError(\"broken stream\")",
        "explanation": "Raises a deterministic ValueError."
      },
      {
        "line": 84,
        "code": "page = SimpleNamespace(extract_text=broken, images=[])",
        "explanation": "Constructs a page exposing that failing function."
      },
      {
        "line": 85,
        "code": "record = extract_pages(\"broken.pdf\", fake_reader([page]))[0]",
        "explanation": "Extracts the single source page record."
      },
      {
        "line": 86,
        "code": "assert record.status == \"unreadable\"",
        "explanation": "Checks its unreadable status."
      },
      {
        "line": 87,
        "code": "assert record.raw_text is None and record.cleaned_text is None",
        "explanation": "Ensures missing raw and cleaned values stay null."
      },
      {
        "line": 88,
        "code": "assert record.error == \"ValueError\"",
        "explanation": "Checks the recorded exception class."
      }
    ],
    "interview": {
      "question": "How should an extraction exception be represented?",
      "answer": "Keep the physical page record, mark unreadable, and record the exception type instead of dropping it."
    }
  },
  "step:72": {
    "title": "Never combine votes across documents",
    "overview": "Add a regression check covering two separate one-page documents sharing identical boundary text. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 91,
        "code": "def test_no_cross_document_header_votes():",
        "explanation": "Defines the cross-document isolation test."
      },
      {
        "line": 92,
        "code": "text = \"HEADER\\nbody one\\nbody two\\nFOOTER\\n\"",
        "explanation": "Creates text including recognizable boundaries."
      },
      {
        "line": 93,
        "code": "readers = {\"one.pdf\": fake_reader([fake_page(text)]),",
        "explanation": "Begins two distinct fake reader entries."
      },
      {
        "line": 94,
        "code": "\"two.pdf\": fake_reader([fake_page(text)])}",
        "explanation": "Adds another independent one-page document."
      },
      {
        "line": 95,
        "code": "records = ingest_corpus(readers)",
        "explanation": "Ingests both documents through the real pipeline."
      },
      {
        "line": 96,
        "code": "assert all(r.cleaned_text == text and not r.removed_edges for r in records)",
        "explanation": "Asserts neither document had its boundaries removed."
      }
    ],
    "interview": {
      "question": "Why should two different documents not share recurrence counts?",
      "answer": "A line repeated across unrelated files is not evidence that it recurs within either document."
    }
  },
  "step:73": {
    "title": "Retain very short page content",
    "overview": "Add a regression check covering a repeated text page with fewer than four nonblank lines. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 99,
        "code": "def test_short_pages_are_not_cleaned():",
        "explanation": "Defines the short-page regression test."
      },
      {
        "line": 100,
        "code": "text = \"Heading\\nOne body line\\n\"",
        "explanation": "Creates a minimal short text page."
      },
      {
        "line": 101,
        "code": "records = extract_pages(\"short.pdf\", fake_reader([fake_page(text), fake_page(text)]))",
        "explanation": "Extracts two repeated short pages."
      },
      {
        "line": 102,
        "code": "assert clean_document(records) == records",
        "explanation": "Asserts cleanup returns the unchanged records."
      }
    ],
    "interview": {
      "question": "Why skip cleaning very short pages?",
      "answer": "Their first and last lines may contain most of the substantive content, so removal is riskier."
    }
  },
  "step:74": {
    "title": "Retain unique numbered edge lines",
    "overview": "Add a regression check covering several pages whose first and last lines differ on every page. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 105,
        "code": "def test_nonrecurring_boundaries_stay():",
        "explanation": "Defines the distinct-boundaries test."
      },
      {
        "line": 106,
        "code": "pages = [fake_page(f\"Title {i}\\nbody\\nmore content\\nPage {i}\\n\") for i in range(3)]",
        "explanation": "Creates pages with distinct titles and footers."
      },
      {
        "line": 107,
        "code": "records = extract_pages(\"numbered.pdf\", fake_reader(pages))",
        "explanation": "Extracts page records for the controlled reader."
      },
      {
        "line": 108,
        "code": "assert clean_document(records) == records",
        "explanation": "Checks that no unique boundary is removed."
      }
    ],
    "interview": {
      "question": "What happens to recurring-looking footers with changing numbers?",
      "answer": "The exact normalized boundary text does not recur, so this conservative method leaves them unchanged."
    }
  },
  "step:75": {
    "title": "Enforce the required recurrence share",
    "overview": "Add a regression check covering a boundary occurring on only two of four eligible pages. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 111,
        "code": "def test_requires_sixty_percent_of_eligible_pages():",
        "explanation": "Defines threshold verification."
      },
      {
        "line": 112,
        "code": "pages = [fake_page(f\"{'Shared' if i < 2 else f'Other {i}'}\\nbody A\\nbody B\\nfooter {i}\\n\")",
        "explanation": "Creates candidates whose shared header appears only twice."
      },
      {
        "line": 113,
        "code": "for i in range(4)]",
        "explanation": "Completes a four-page candidate list."
      },
      {
        "line": 114,
        "code": "records = extract_pages(\"threshold.pdf\", fake_reader(pages))",
        "explanation": "Extracts the document’s page records."
      },
      {
        "line": 115,
        "code": "assert clean_document(records) == records",
        "explanation": "Confirms the insufficiently repeated boundary stays."
      }
    ],
    "interview": {
      "question": "Does two of four text pages meet the sixty-percent criterion?",
      "answer": "No. The threshold rounds up to three pages, so the candidate remains unchanged."
    }
  },
  "step:76": {
    "title": "Create minimal temporary reference labels",
    "overview": "Add a regression check covering a helper producing one temporary benchmark anchor for focused tests. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 118,
        "code": "def write_gold(path, anchor):",
        "explanation": "Defines a fixture label writer."
      },
      {
        "line": 119,
        "code": "label = {\"id\": \"QX\", \"gold\": [{\"file\": \"handbook.pdf\", \"page\": 1, \"anchor\": anchor}]}",
        "explanation": "Constructs one explicit file/page anchor record."
      },
      {
        "line": 120,
        "code": "path.write_text(json.dumps(label) + \"\\n\")",
        "explanation": "Writes the sample label as JSON Lines."
      }
    ],
    "interview": {
      "question": "Why use a temporary gold file instead of changing the real benchmark?",
      "answer": "It isolates positive and negative anchor checks without modifying the frozen D02-M01 evaluation labels."
    }
  },
  "step:77": {
    "title": "Verify body evidence survives cleanup",
    "overview": "Add a regression check covering a known source sentence present in original and cleaned text. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 123,
        "code": "def test_gold_body_survives_cleanup(tmp_path, records):",
        "explanation": "Defines the passing gold-coverage test."
      },
      {
        "line": 124,
        "code": "path = tmp_path / \"qa.jsonl\"",
        "explanation": "Selects an isolated temporary label file."
      },
      {
        "line": 125,
        "code": "write_gold(path, \"Record E1 has twelve pages.\")",
        "explanation": "Writes a real retained body anchor."
      },
      {
        "line": 126,
        "code": "assert verify_gold_preserved(records, path) == 1",
        "explanation": "Checks that exactly one reference is preserved."
      }
    ],
    "interview": {
      "question": "How do we prove a specific fixture gold anchor survives?",
      "answer": "The checker reads the file/page identity and verifies the same normalized anchor in both versions."
    }
  },
  "step:78": {
    "title": "Refuse cleanup that drops required evidence",
    "overview": "Add a regression check covering a gold anchor matching a removed first-page header line. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 129,
        "code": "def test_removed_gold_anchor_fails_closed(tmp_path, records):",
        "explanation": "Defines the removed-gold regression test."
      },
      {
        "line": 130,
        "code": "path = tmp_path / \"qa.jsonl\"",
        "explanation": "Selects a temporary dataset path."
      },
      {
        "line": 131,
        "code": "write_gold(path, \"DEMO HANDBOOK\")",
        "explanation": "Writes an anchor that was cleaned from page one."
      },
      {
        "line": 132,
        "code": "with pytest.raises(ValueError, match=\"Cleanup removed gold evidence\"):",
        "explanation": "Expects a specific removal failure."
      },
      {
        "line": 133,
        "code": "verify_gold_preserved(records, path)",
        "explanation": "Runs the actual preservation guard."
      }
    ],
    "interview": {
      "question": "What should the pipeline do if a removed header is actually gold evidence?",
      "answer": "Fail closed without exporting full-corpus output, requiring review of the cleaning rule."
    }
  },
  "step:79": {
    "title": "Reject an anchor missing from original text",
    "overview": "Add a regression check covering a benchmark anchor absent even from the original extracted page. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 136,
        "code": "def test_original_gold_anchor_must_exist(tmp_path, records):",
        "explanation": "Defines a missing-raw-evidence test."
      },
      {
        "line": 137,
        "code": "path = tmp_path / \"qa.jsonl\"",
        "explanation": "Creates a temporary gold dataset path."
      },
      {
        "line": 138,
        "code": "write_gold(path, \"nonexistent evidence\")",
        "explanation": "Writes a deliberately nonexistent phrase."
      },
      {
        "line": 139,
        "code": "with pytest.raises(ValueError, match=\"Original evidence missing\"):",
        "explanation": "Expects the original-evidence error."
      },
      {
        "line": 140,
        "code": "verify_gold_preserved(records, path)",
        "explanation": "Calls the real preservation check."
      }
    ],
    "interview": {
      "question": "Can cleaned text alone establish the original evidence contract?",
      "answer": "No. The original raw page must also contain the expected anchor."
    }
  },
  "step:80": {
    "title": "Reject a missing original page identity",
    "overview": "Add a regression check covering a gold label whose physical page record was removed from the list. This test exercises the real application or a controlled failure, verifying the intended page-ingestion contract.",
    "lines": [
      {
        "line": 143,
        "code": "def test_missing_page_fails_gold_check(tmp_path, records):",
        "explanation": "Defines the missing-page regression test."
      },
      {
        "line": 144,
        "code": "path = tmp_path / \"qa.jsonl\"",
        "explanation": "Creates a temporary label file."
      },
      {
        "line": 145,
        "code": "write_gold(path, \"Record E1 has twelve pages.\")",
        "explanation": "Writes a known first-page body anchor."
      },
      {
        "line": 146,
        "code": "with pytest.raises(ValueError, match=\"Original evidence missing\"):",
        "explanation": "Expects an original-evidence failure."
      },
      {
        "line": 147,
        "code": "verify_gold_preserved(records[1:], path)",
        "explanation": "Checks records with the first physical page omitted."
      }
    ],
    "interview": {
      "question": "What happens if an ingested page referenced by the benchmark is missing?",
      "answer": "The checker reports missing original evidence rather than redirecting the label to another page."
    }
  },
  "step:81": {
    "title": "Verify JSONL retains provenance and before-after fields",
    "overview": "The earlier pipeline produced immutable records. Write the actual fixture to a temporary JSONL file and verify the preserved raw value, physical label and original audit metadata survive serialization.",
    "lines": [
      {
        "line": 150,
        "code": "def test_write_records_preserves_metadata_and_refuses_overwrite(tmp_path, records):",
        "explanation": "Defines the JSONL export regression test."
      },
      {
        "line": 151,
        "code": "path = tmp_path / \"records.jsonl\"",
        "explanation": "Chooses a temporary output path."
      },
      {
        "line": 152,
        "code": "write_records(records, path)",
        "explanation": "Exports actual fixture records."
      },
      {
        "line": 153,
        "code": "data = [json.loads(line) for line in path.read_text().splitlines()]",
        "explanation": "Parses every written JSONL row."
      },
      {
        "line": 154,
        "code": "assert len(data) == 4",
        "explanation": "Requires all four physical pages."
      },
      {
        "line": 155,
        "code": "assert data[0][\"raw_text\"] == records[0].raw_text",
        "explanation": "Compares exported raw text with the original record."
      },
      {
        "line": 156,
        "code": "assert data[0][\"page_label\"] == \"i\" and data[0][\"page\"] == 1",
        "explanation": "Checks both physical index and displayed PDF label."
      },
      {
        "line": 157,
        "code": "assert data[0][\"removed_edges\"][0][\"edge\"] == \"header\"",
        "explanation": "Checks the saved edge audit metadata."
      }
    ],
    "interview": {
      "question": "Why test exported text instead of only the in-memory dataclass?",
      "answer": "Downstream readers consume the serialized JSONL contract, so provenance must remain accurate after conversion."
    }
  },
  "step:82": {
    "title": "Prevent accidental overwrite of earlier ingestion output",
    "overview": "The output from a previous fixture run already exists. Verify that reusing the same output path causes a controlled file-exists failure rather than erasing the prior exported data.",
    "lines": [
      {
        "line": 158,
        "code": "with pytest.raises(FileExistsError):",
        "explanation": "Expects exclusive file creation to fail."
      },
      {
        "line": 159,
        "code": "write_records(records, path)",
        "explanation": "Tries writing to the existing JSONL path again."
      }
    ],
    "interview": {
      "question": "Which exception indicates an existing exclusive output file?",
      "answer": "FileExistsError."
    }
  },
  "step:83": {
    "title": "Run the complete ingestion regression suite",
    "overview": "The ingestion contract now has tests for real PDF layouts, extraction status, stable provenance, reversible removal and evidence protection. Run every case against the installed packages.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Executes the seventeen automated pytest checks."
      }
    ],
    "interview": {
      "question": "What does the regression suite verify without claiming retrieval performance?",
      "answer": "It verifies page extraction, metadata, cleanup safeguards, evidence preservation and export behavior."
    }
  },
  "step:84": {
    "title": "Inspect all output files",
    "overview": "The fixture and full corpus have separate generated files. Inspect their presence before final review; neither exported dataset needs to overwrite the earlier frozen gold questions.",
    "lines": [
      {
        "code": "ls -lh fixture-records.jsonl records.jsonl",
        "explanation": "Lists the two generated JSON Lines output files."
      }
    ],
    "interview": {
      "question": "Which project file must remain unchanged during ingestion?",
      "answer": "The earlier D02-M01 evals/qa.jsonl gold dataset and its pinned corpus manifest."
    }
  },
  "step:85": {
    "title": "Your finished page-aware ingestion pipeline",
    "overview": "The real fixture demonstrates before and after text with stable metadata. The full run processes 366 actual pages and confirms all 30 upstream gold references remain present after cleanup.",
    "lines": [],
    "interview": {
      "question": "Does anchor preservation prove that every semantically important line is retained?",
      "answer": "No. The exact gold anchors are preserved, but other meaningful boundary text may require manual audit."
    }
  },
  "step:86": {
    "title": "Learning and confidence checklist",
    "overview": "Review the concrete skills you can reproduce independently before moving to chunking. Return to the linked steps for practice, and treat the self-assessment as confidence rather than measured mastery.",
    "lines": [],
    "interview": {
      "question": "What should a later chunker use for stable evidence identity?",
      "answer": "The exact source filename and one-based physical page index, retaining labels and provenance separately."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — preserve provenance before chunking",
    "intro": "A retrieval system cannot provide reliable citations if PDF extraction discards physical page identities or removes meaningful content. Build a page-aware ingestion package that reuses the frozen D02-M01 corpus, preserves exact raw text and labels, removes only recurring document-edge lines, and flags pages with no usable text. The real fixture and full-corpus run demonstrate provenance and evidence protection.",
    "sections": [
      {
        "title": "What changes and what stays fixed?",
        "text": "Raw text and physical page identity never change. Only the separate cleaned representation may omit repeated boundary lines, with an exact audit trail."
      },
      {
        "title": "Prerequisites and limits",
        "text": "Complete D02-M01’s corpus and gold dataset first. Use a checkout of both project directories, Python 3.12, uv, pypdf and Bash/Git Bash. The real upstream validator is installed as a sibling dependency. Download the exact public originals using its documented script. No LLM, vector database, OCR, or paid API is required. The simulator is a static replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the previous corpus loader and pinned environment. → Define immutable physical page and removal audit records. → Extract each physical PDF page with label and status metadata. → Detect recurring same-edge lines per document, preserve raw and body text. → Verify all original gold anchors and export JSONL. → Test real labels, text, image-only/no-text and controlled failure cases."
      },
      {
        "title": "Quick check",
        "text": "Why should a RAG pipeline preserve physical page identity during PDF ingestion?"
      }
    ],
    "interview": {
      "question": "Why should a RAG pipeline preserve physical page identity during PDF ingestion?",
      "answer": "Downstream chunks and answers need stable source locations so citations can resolve to the original physical page."
    }
  }
};
