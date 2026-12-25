window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your practice directory",
    "overview": "We will build an independent benchmark before using any retrieval system. Begin by locating the current shell directory so the new files are created in the right place.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "Why begin a corpus project outside earlier lessons?",
      "answer": "It keeps the new benchmark isolated from previously completed projects."
    }
  },
  "step:2": {
    "title": "Create the benchmark directory",
    "overview": "Keep this benchmark separate from the earlier research lessons. The corpus manifest, reference questions and validation code will belong to a new independently runnable project.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m01-document-corpus",
        "explanation": "Creates the new project directory."
      }
    ],
    "interview": {
      "question": "Why is an isolated project directory useful?",
      "answer": "Its source files, benchmark and dependencies can evolve without overwriting earlier projects."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "The directory is ready, so switch the shell into it. All later relative filenames refer to locations under this new project rather than the previous working directory.",
    "lines": [
      {
        "code": "cd ai-d02-m01-document-corpus",
        "explanation": "Changes the shell working directory."
      }
    ],
    "interview": {
      "question": "What determines the target of a relative file path?",
      "answer": "The shell or process resolves a relative path against its working directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Reuse the Python minor version from the earlier modular project. Our validator uses the standard library for JSON and hashing, plus one pinned PDF-reading dependency.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the active Python interpreter version."
      }
    ],
    "interview": {
      "question": "Why use Python 3.12 consistently?",
      "answer": "It keeps the runtime compatible with the package metadata and the tested environment."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Confirm the environment manager is installed before selecting dependencies. We will reuse its lockfile workflow so the PDF reader and testing tools remain reproducible across machines.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "What problem does a dependency lockfile solve?",
      "answer": "It records resolved dependencies so later installations use the same versions."
    }
  },
  "step:6": {
    "title": "Create src/corpus_benchmark directory",
    "overview": "Prepare the src/corpus_benchmark directory now. Its purpose is importable validator modules, keeping source files, input documents, benchmark labels and test data distinct throughout the build.",
    "lines": [
      {
        "code": "mkdir -p src/corpus_benchmark",
        "explanation": "Creates the src/corpus_benchmark directory and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in src/corpus_benchmark?",
      "answer": "Importable validator modules."
    }
  },
  "step:7": {
    "title": "Create data directory",
    "overview": "Prepare the data directory now. Its purpose is source credits and corpus metadata, keeping source files, input documents, benchmark labels and test data distinct throughout the build.",
    "lines": [
      {
        "code": "mkdir -p data",
        "explanation": "Creates the data directory and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in data?",
      "answer": "Source credits and corpus metadata."
    }
  },
  "step:8": {
    "title": "Create evals directory",
    "overview": "Prepare the evals directory now. Its purpose is the frozen benchmark labels, keeping source files, input documents, benchmark labels and test data distinct throughout the build.",
    "lines": [
      {
        "code": "mkdir -p evals",
        "explanation": "Creates the evals directory and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in evals?",
      "answer": "The frozen benchmark labels."
    }
  },
  "step:9": {
    "title": "Create fixtures directory",
    "overview": "Prepare the fixtures directory now. Its purpose is the small synthetic PDF and labels, keeping source files, input documents, benchmark labels and test data distinct throughout the build.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates the fixtures directory and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in fixtures?",
      "answer": "The small synthetic pdf and labels."
    }
  },
  "step:10": {
    "title": "Create tests directory",
    "overview": "Prepare the tests directory now. Its purpose is negative and positive contract checks, keeping source files, input documents, benchmark labels and test data distinct throughout the build.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the tests directory and missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in tests?",
      "answer": "Negative and positive contract checks."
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
    "title": "Pin the package build backend",
    "overview": "Reuse the build settings from the modular Python foundation. The new project introduces a benchmark, not a new packaging workflow, so keep the established setuptools backend.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts the build metadata section."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools to the tested release."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools build implementation."
      }
    ],
    "interview": {
      "question": "Which package build backend is pinned here?",
      "answer": "setuptools version 80.9.0."
    }
  },
  "step:13": {
    "title": "Declare the corpus validator runtime",
    "overview": "Identify the independent package and declare its supported Python version. Pin pypdf because inconsistent PDF text extraction between versions can make previously stable evidence anchors fail.",
    "lines": [
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Starts the package metadata."
      },
      {
        "line": 6,
        "code": "name = \"corpus-benchmark\"",
        "explanation": "Names the new package."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Records the public contract version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts the supported Python minor version."
      },
      {
        "line": 9,
        "code": "dependencies = [\"pypdf==6.21.4\"]",
        "explanation": "Pins the PDF reading dependency."
      }
    ],
    "interview": {
      "question": "Why pin the PDF reader version?",
      "answer": "Different versions can extract and normalize PDF text differently, changing anchor validation."
    }
  },
  "step:14": {
    "title": "Configure the installed CLI and tests",
    "overview": "Reuse the installed command and src layout from the previous Python foundations. Pin pytest for deterministic contract checks while keeping the runtime dependency list restricted to pypdf.",
    "lines": [
      {
        "line": 11,
        "code": "[project.scripts]",
        "explanation": "Starts the console entry point section."
      },
      {
        "line": 12,
        "code": "corpus-benchmark = \"corpus_benchmark.cli:main\"",
        "explanation": "Maps corpus-benchmark to the main function."
      },
      {
        "line": 14,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts setuptools package discovery settings."
      },
      {
        "line": 15,
        "code": "where = [\"src\"]",
        "explanation": "Finds packages under the src directory."
      },
      {
        "line": 17,
        "code": "[dependency-groups]",
        "explanation": "Starts dependency groups for development."
      },
      {
        "line": 18,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for local contract tests."
      }
    ],
    "interview": {
      "question": "How does the console entry point find the CLI?",
      "answer": "It resolves the named main function from the corpus_benchmark.cli module."
    }
  },
  "file:src/corpus_benchmark/__init__.py": {
    "title": "Create src/corpus_benchmark/__init__.py",
    "overview": "Create the empty src/corpus_benchmark/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/corpus_benchmark/__init__.py",
        "explanation": "Creates an empty __init__.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/corpus_benchmark/__init__.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:16": {
    "title": "Expose the benchmark package version",
    "overview": "The project metadata is now present. Give the importable package a small version constant so future projects can identify the same benchmark validation interface when reusing it.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes the package version as a string."
      }
    ],
    "interview": {
      "question": "What does the version constant describe?",
      "answer": "The public package contract version, initially 0.1.0."
    }
  },
  "file:data/SOURCES.md": {
    "title": "Create data/SOURCES.md",
    "overview": "Create the empty data/SOURCES.md file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch data/SOURCES.md",
        "explanation": "Creates an empty SOURCES.md file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create data/SOURCES.md before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:18": {
    "title": "Establish source and page conventions",
    "overview": "Before writing any labels, define the corpus scope and citation convention. Physical page numbers begin at one, even when a PDF has roman-numbered front matter or a cover.",
    "lines": [
      {
        "line": 1,
        "code": "# Frozen corpus — NIST information-security risk management",
        "explanation": "Names the frozen document collection."
      },
      {
        "line": 2,
        "code": "All three PDFs are publicly available NIST publications.",
        "explanation": "Credits the public NIST publication family."
      },
      {
        "line": 3,
        "code": "Use the exact editions below; the physical PDF page number is one-based.",
        "explanation": "Defines one-based physical PDF page references."
      }
    ],
    "interview": {
      "question": "Why use physical PDF page numbers instead of printed labels?",
      "answer": "They map consistently to the PDF reader index plus one, including front matter."
    }
  },
  "step:19": {
    "title": "Credit the first two source PDFs",
    "overview": "Choose two complementary documents covering risk assessment and the Risk Management Framework. Record their exact filenames, publication dates, page counts and source URLs before annotating any questions.",
    "lines": [
      {
        "line": 4,
        "code": "- nist-800-30r1.pdf — Guide for Conducting Risk Assessments (September 2012), 95 pages.",
        "explanation": "Records the risk assessment PDF and its physical page count."
      },
      {
        "line": 5,
        "code": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf",
        "explanation": "Credits the official download URL for SP 800-30."
      },
      {
        "line": 6,
        "code": "- nist-800-37r2.pdf — Risk Management Framework for Information Systems and Organizations (December 2018), 183 pages.",
        "explanation": "Records the RMF PDF and its physical page count."
      },
      {
        "line": 7,
        "code": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf",
        "explanation": "Credits the exact revision of the RMF PDF."
      }
    ],
    "interview": {
      "question": "How many pages do the first two documents contain?",
      "answer": "95 plus 183, or 278 physical PDF pages."
    }
  },
  "step:20": {
    "title": "Complete the public corpus selection",
    "overview": "The first two documents do not yet reach the required page total. Add the organization-wide security risk publication, record the combined count, and make the historical benchmark scope explicit.",
    "lines": [
      {
        "line": 8,
        "code": "- nist-800-39.pdf — Managing Information Security Risk (March 2011), 88 pages.",
        "explanation": "Records the third publication and its 88 pages."
      },
      {
        "line": 9,
        "code": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf",
        "explanation": "Credits the third official source URL."
      },
      {
        "line": 10,
        "code": "Total: 366 PDF pages. The manifest pins the downloaded PDF bytes with SHA-256.",
        "explanation": "Records the 366-page total and checksum policy."
      },
      {
        "line": 11,
        "code": "The corpus is a historical benchmark, not advice on current compliance requirements.",
        "explanation": "Clarifies the historical evaluation scope."
      }
    ],
    "interview": {
      "question": "Does choosing historical publications and a benchmark imply current compliance advice?",
      "answer": "No. The frozen corpus provides stable source material for retrieval evaluation."
    }
  },
  "file:data/download.sh": {
    "title": "Create data/download.sh",
    "overview": "Create the empty data/download.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch data/download.sh",
        "explanation": "Creates an empty download.sh file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create data/download.sh before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:22": {
    "title": "Set up safe public PDF downloads",
    "overview": "The source credits identify the exact public URLs. Use a Bash script to fetch the originals into an isolated PDF directory and stop immediately if a command fails.",
    "lines": [
      {
        "line": 1,
        "code": "#!/usr/bin/env bash",
        "explanation": "Selects Bash as the script interpreter."
      },
      {
        "line": 2,
        "code": "set -euo pipefail",
        "explanation": "Enables strict shell error handling."
      },
      {
        "line": 3,
        "code": "mkdir -p data/pdfs",
        "explanation": "Creates a folder for the downloaded originals."
      }
    ],
    "interview": {
      "question": "What does set -euo pipefail accomplish here?",
      "answer": "It stops on command failures and undefined variables, including failures within pipelines."
    }
  },
  "step:23": {
    "title": "Download the three selected documents",
    "overview": "With the directory ready, download exactly the credited editions using curl. Each output name matches the stable manifest filename so later questions reference files consistently across machines.",
    "lines": [
      {
        "line": 4,
        "code": "curl -fL 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf' -o data/pdfs/nist-800-30r1.pdf",
        "explanation": "Downloads the risk assessment publication to its pinned filename."
      },
      {
        "line": 5,
        "code": "curl -fL 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf' -o data/pdfs/nist-800-37r2.pdf",
        "explanation": "Downloads the RMF publication to its pinned filename."
      },
      {
        "line": 6,
        "code": "curl -fL 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf' -o data/pdfs/nist-800-39.pdf",
        "explanation": "Downloads the organization-wide risk publication to its pinned filename."
      }
    ],
    "interview": {
      "question": "What do curl -f and -L do together?",
      "answer": "Fail on HTTP errors and follow redirects, respectively."
    }
  },
  "step:24": {
    "title": "Fetch the frozen corpus",
    "overview": "Run the script to obtain the actual public documents before creating evidence labels. The website is not embedded in the simulator; the script runs in a local terminal.",
    "lines": [
      {
        "code": "bash data/download.sh",
        "explanation": "Runs the Bash download script."
      }
    ],
    "interview": {
      "question": "Where are the downloaded originals stored?",
      "answer": "Under data/pdfs using the exact manifest filenames."
    }
  },
  "step:25": {
    "title": "Inspect the downloaded PDFs",
    "overview": "Check that all the named PDFs exist before computing their expected metadata. The listed file sizes help identify incomplete downloads, but byte hashes provide a stronger comparison.",
    "lines": [
      {
        "code": "ls -lh data/pdfs",
        "explanation": "Lists the downloaded files and their sizes."
      }
    ],
    "interview": {
      "question": "Can file size alone establish an unchanged PDF?",
      "answer": "No. A cryptographic hash distinguishes exact byte content much more reliably."
    }
  },
  "step:26": {
    "title": "Fingerprint all three raw files",
    "overview": "We need to freeze the exact document bytes, not merely trust filenames. Compute SHA-256 fingerprints now; later the validator will compare each downloaded document with these recorded digests.",
    "lines": [
      {
        "code": "sha256sum data/pdfs/*.pdf",
        "explanation": "Prints a SHA-256 digest for each PDF."
      }
    ],
    "interview": {
      "question": "What makes a SHA-256 digest useful for benchmark reproducibility?",
      "answer": "It detects changed PDF bytes even when the filename and page count stay unchanged."
    }
  },
  "file:data/corpus.json": {
    "title": "Create data/corpus.json",
    "overview": "Create the empty data/corpus.json file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch data/corpus.json",
        "explanation": "Creates an empty corpus.json file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create data/corpus.json before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:28": {
    "title": "Pin the SP 800-30 manifest entry",
    "overview": "Create the manifest entry for SP 800-30 with its actual physical page count and byte fingerprint. This ties future question references to a specific edition instead of an interchangeable document.",
    "lines": [
      {
        "line": 1,
        "code": "[",
        "explanation": "Opens the JSON manifest array."
      },
      {
        "line": 2,
        "code": "{",
        "explanation": "Starts a source record."
      },
      {
        "line": 3,
        "code": "\"file\": \"nist-800-30r1.pdf\",",
        "explanation": "Names the SP 800-30 local PDF."
      },
      {
        "line": 4,
        "code": "\"pages\": 95,",
        "explanation": "Records its 95 physical pages."
      },
      {
        "line": 5,
        "code": "\"sha256\": \"f214087f0bdb35932a28c16eb93932a33c67a6edfb5e6f1638866bd201c98e04\",",
        "explanation": "Pins the exact SHA-256 fingerprint."
      },
      {
        "line": 6,
        "code": "\"url\": \"https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\"",
        "explanation": "Records the official HTTPS source URL."
      },
      {
        "line": 7,
        "code": "},",
        "explanation": "Ends this source record."
      }
    ],
    "interview": {
      "question": "What page count is pinned for SP 800-30?",
      "answer": "95 physical PDF pages."
    }
  },
  "step:29": {
    "title": "Pin the SP 800-37 manifest entry",
    "overview": "Create the manifest entry for SP 800-37 with its actual physical page count and byte fingerprint. This ties future question references to a specific edition instead of an interchangeable document.",
    "lines": [
      {
        "line": 8,
        "code": "{",
        "explanation": "Starts a source record."
      },
      {
        "line": 9,
        "code": "\"file\": \"nist-800-37r2.pdf\",",
        "explanation": "Names the SP 800-37 local PDF."
      },
      {
        "line": 10,
        "code": "\"pages\": 183,",
        "explanation": "Records its 183 physical pages."
      },
      {
        "line": 11,
        "code": "\"sha256\": \"4f75e1136bb905a654f1bcd9eefefb4108f47597276ee5eec0688f6d96f6a01d\",",
        "explanation": "Pins the exact SHA-256 fingerprint."
      },
      {
        "line": 12,
        "code": "\"url\": \"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\"",
        "explanation": "Records the official HTTPS source URL."
      },
      {
        "line": 13,
        "code": "},",
        "explanation": "Ends this source record."
      }
    ],
    "interview": {
      "question": "What page count is pinned for SP 800-37?",
      "answer": "183 physical PDF pages."
    }
  },
  "step:30": {
    "title": "Pin the SP 800-39 manifest entry",
    "overview": "Create the manifest entry for SP 800-39 with its actual physical page count and byte fingerprint. This ties future question references to a specific edition instead of an interchangeable document.",
    "lines": [
      {
        "line": 14,
        "code": "{",
        "explanation": "Starts a source record."
      },
      {
        "line": 15,
        "code": "\"file\": \"nist-800-39.pdf\",",
        "explanation": "Names the SP 800-39 local PDF."
      },
      {
        "line": 16,
        "code": "\"pages\": 88,",
        "explanation": "Records its 88 physical pages."
      },
      {
        "line": 17,
        "code": "\"sha256\": \"cf680760d171fc590396c1d98eef184af96efa971ef9880830cd2912ea1a54a8\",",
        "explanation": "Pins the exact SHA-256 fingerprint."
      },
      {
        "line": 18,
        "code": "\"url\": \"https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf\"",
        "explanation": "Records the official HTTPS source URL."
      },
      {
        "line": 19,
        "code": "}",
        "explanation": "Ends this source record."
      },
      {
        "line": 20,
        "code": "]",
        "explanation": "Closes the list of all sources."
      }
    ],
    "interview": {
      "question": "What page count is pinned for SP 800-39?",
      "answer": "88 physical PDF pages."
    }
  },
  "step:31": {
    "title": "Inspect the source manifest",
    "overview": "The manifest now contains all source identities and verified hashes. Inspect the JSON structure before writing questions so every gold reference uses one of these exact filenames.",
    "lines": [
      {
        "code": "cat data/corpus.json",
        "explanation": "Prints the frozen manifest record list."
      }
    ],
    "interview": {
      "question": "Which four fields identify each manifest source?",
      "answer": "File, pages, sha256, and url."
    }
  },
  "file:evals/qa.jsonl": {
    "title": "Create evals/qa.jsonl",
    "overview": "Create the empty evals/qa.jsonl file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch evals/qa.jsonl",
        "explanation": "Creates an empty qa.jsonl file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create evals/qa.jsonl before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:33": {
    "title": "Label the first single-page question",
    "overview": "Start with one directly answerable question about the assessment process. Write its reference answer and the single physical PDF page containing the support as one JSONL object.",
    "lines": [
      {
        "line": 1,
        "code": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}",
        "explanation": "Q01: one cited page (32); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "How does a single-passage label identify a correct retrieval?",
      "answer": "It points to exactly one supporting PDF page with a reference answer and an anchor."
    }
  },
  "step:34": {
    "title": "Label preparation, factors and likelihood",
    "overview": "Add questions covering preparation, risk factors and likelihood. Keep their stable IDs unique and ground each answer in the one source page identified by a matching literal anchor.",
    "lines": [
      {
        "line": 2,
        "code": "{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}",
        "explanation": "Q02: one cited page (33); stores the manually authored reference answer."
      },
      {
        "line": 3,
        "code": "{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}",
        "explanation": "Q03: one cited page (17); stores the manually authored reference answer."
      },
      {
        "line": 4,
        "code": "{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}",
        "explanation": "Q04: one cited page (20); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "What separates a reference answer from its gold page?",
      "answer": "The answer states what to return; the gold page identifies where support must be retrieved."
    }
  },
  "step:35": {
    "title": "Label assessment methods and decisions",
    "overview": "Expand the reference set to assessment approaches and management decisions. These questions exercise different concepts from the same publication, each with its own specific source page and answer.",
    "lines": [
      {
        "line": 5,
        "code": "{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}",
        "explanation": "Q05: one cited page (22); stores the manually authored reference answer."
      },
      {
        "line": 6,
        "code": "{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}",
        "explanation": "Q06: one cited page (23); stores the manually authored reference answer."
      },
      {
        "line": 7,
        "code": "{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}",
        "explanation": "Q07: one cited page (24); stores the manually authored reference answer."
      },
      {
        "line": 8,
        "code": "{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}",
        "explanation": "Q08: one cited page (11); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "Why include different risk assessment concepts?",
      "answer": "A benchmark should test a range of relevant concepts rather than one repeatedly phrased fact."
    }
  },
  "step:36": {
    "title": "Label privacy and audience questions",
    "overview": "Use the RMF document for questions about coordination, privacy and its audience. These reference answers represent document content, and the file and physical page identify their support.",
    "lines": [
      {
        "line": 9,
        "code": "{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}",
        "explanation": "Q09: one cited page (17); stores the manually authored reference answer."
      },
      {
        "line": 10,
        "code": "{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}",
        "explanation": "Q10: one cited page (20); stores the manually authored reference answer."
      },
      {
        "line": 11,
        "code": "{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}",
        "explanation": "Q11: one cited page (23); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "Why use the RMF publication for its audience and privacy topics?",
      "answer": "Its pages explicitly describe those topics, providing direct document evidence."
    }
  },
  "step:37": {
    "title": "Label RMF levels, controls and roles",
    "overview": "Label questions about reporting flows, control designations and assignment of roles. The file identifiers and one-based physical pages make every supporting location independently available for checking later.",
    "lines": [
      {
        "line": 12,
        "code": "{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}",
        "explanation": "Q12: one cited page (25); stores the manually authored reference answer."
      },
      {
        "line": 13,
        "code": "{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}",
        "explanation": "Q13: one cited page (27); stores the manually authored reference answer."
      },
      {
        "line": 14,
        "code": "{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}",
        "explanation": "Q14: one cited page (30); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "Why record a physical page rather than only a chapter title?",
      "answer": "It makes the retrieved evidence location unambiguous and machine-checkable."
    }
  },
  "step:38": {
    "title": "Label organization-wide risk concepts",
    "overview": "Turn to the organization-wide risk publication for purpose, risk management components and risk assessment outcomes. Each question should use the specific page containing its answer, not merely the document title.",
    "lines": [
      {
        "line": 15,
        "code": "{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}",
        "explanation": "Q15: one cited page (12); stores the manually authored reference answer."
      },
      {
        "line": 16,
        "code": "{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}",
        "explanation": "Q16: one cited page (15); stores the manually authored reference answer."
      },
      {
        "line": 17,
        "code": "{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}",
        "explanation": "Q17: one cited page (16); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "What is an anchor phrase?",
      "answer": "A short literal phrase located on the cited PDF page to check that the reference resolves."
    }
  },
  "step:39": {
    "title": "Label tiers, processes and architecture",
    "overview": "Finish the twentieth single-page label with questions about organizational tiers, business processes and technology architecture. Every single-passage item has exactly one independently located supporting page.",
    "lines": [
      {
        "line": 18,
        "code": "{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}",
        "explanation": "Q18: one cited page (18); stores the manually authored reference answer."
      },
      {
        "line": 19,
        "code": "{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}",
        "explanation": "Q19: one cited page (26); stores the manually authored reference answer."
      },
      {
        "line": 20,
        "code": "{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}",
        "explanation": "Q20: one cited page (30); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "How many single-passage reference rows are required?",
      "answer": "Exactly 20, each with one supporting page."
    }
  },
  "step:40": {
    "title": "Require two supporting pages",
    "overview": "Introduce questions needing two distinct facts from different document pages. Store both references in the gold list so the retrieval benchmark can distinguish complete evidence from partial evidence.",
    "lines": [
      {
        "line": 21,
        "code": "{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}",
        "explanation": "Q21: two distinct cited pages (33, 18); stores the manually authored reference answer."
      },
      {
        "line": 22,
        "code": "{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}",
        "explanation": "Q22: two distinct cited pages (23, 30); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "What distinguishes a multi-passage question from a single-passage question?",
      "answer": "A complete answer needs information from at least two distinct supporting pages."
    }
  },
  "step:41": {
    "title": "Finish cross-document gold references",
    "overview": "Finish the multi-passage set with questions connecting risk aggregation, process design, controls and information properties. Every labeled pair requires both supporting physical pages for the complete reference answer.",
    "lines": [
      {
        "line": 23,
        "code": "{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"Which common organizational risk management approach connects lower-level risks into a broader view, and how does RMF reporting flow between levels?\", \"reference_answer\": \"Risk aggregation connects risks into a broader view; communication and reporting flow in both directions.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}",
        "explanation": "Q23: two distinct cited pages (22, 25); stores the manually authored reference answer."
      },
      {
        "line": 24,
        "code": "{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"In SP 800-39, what does a risk-aware mission process explicitly consider, and which control categories does SP 800-37 provide for systems?\", \"reference_answer\": \"It considers the likely risk of implementing the process; controls can be system-specific, hybrid, or common.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}",
        "explanation": "Q24: two distinct cited pages (26, 27); stores the manually authored reference answer."
      },
      {
        "line": 25,
        "code": "{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"In SP 800-30, what are three analysis orientations, and what information properties does the RMF introduction protect?\", \"reference_answer\": \"Threat-oriented, asset/impact-oriented and vulnerability-oriented; confidentiality, integrity and availability of information, together with individual privacy.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"asset/impact-oriented\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}",
        "explanation": "Q25: two distinct cited pages (24, 20); stores the manually authored reference answer."
      }
    ],
    "interview": {
      "question": "Why must multi-passage evidence retain both references?",
      "answer": "Retrieving only one page leaves part of the reference answer unsupported."
    }
  },
  "step:42": {
    "title": "Label absent organization-specific facts",
    "overview": "The next questions request organization-specific information that these public publications cannot supply. Use fictional entities and explicitly set the reference answer to null instead of guessing an answer.",
    "lines": [
      {
        "line": 26,
        "code": "{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"What dollar amount did the fictional Oak Valley Agency assign to its 2026 risk-management budget?\", \"reference_answer\": null, \"gold\": []}",
        "explanation": "Q26: absent fictional organization fact; null answer and no gold references."
      },
      {
        "line": 27,
        "code": "{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"Which employee signed the fictional North Maple Laboratory's latest system authorization decision?\", \"reference_answer\": null, \"gold\": []}",
        "explanation": "Q27: absent fictional organization fact; null answer and no gold references."
      },
      {
        "line": 28,
        "code": "{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What is the measured probability of a service outage next month for the fictional Cedar Orbit application?\", \"reference_answer\": null, \"gold\": []}",
        "explanation": "Q28: absent fictional organization fact; null answer and no gold references."
      }
    ],
    "interview": {
      "question": "Why is reference_answer null for an unanswerable question?",
      "answer": "The corpus cannot support the requested fact; null represents that absence rather than an invented answer."
    }
  },
  "step:43": {
    "title": "Finish the unanswerable labels",
    "overview": "Complete the final two unanswerable questions about actual control implementation and an organization-specific risk threshold. Keep the gold lists empty, preserving intentional refusal cases for later evaluation.",
    "lines": [
      {
        "line": 29,
        "code": "{\"id\": \"Q29\", \"kind\": \"unanswerable\", \"question\": \"How many privacy controls did the fictional Pine Harbor Office implement last quarter?\", \"reference_answer\": null, \"gold\": []}",
        "explanation": "Q29: absent fictional organization fact; null answer and no gold references."
      },
      {
        "line": 30,
        "code": "{\"id\": \"Q30\", \"kind\": \"unanswerable\", \"question\": \"What exact risk tolerance threshold did the fictional River Lantern organization approve yesterday?\", \"reference_answer\": null, \"gold\": []}",
        "explanation": "Q30: absent fictional organization fact; null answer and no gold references."
      }
    ],
    "interview": {
      "question": "What gold evidence belongs to an unanswerable row?",
      "answer": "An empty list, because no supporting page may be invented."
    }
  },
  "step:44": {
    "title": "Count the frozen reference records",
    "overview": "All reference questions have been authored before indexing or tuning. Count the JSON Lines records as a quick check; the validator will enforce the three category counts later.",
    "lines": [
      {
        "code": "wc -l evals/qa.jsonl",
        "explanation": "Counts newline-separated reference records."
      }
    ],
    "interview": {
      "question": "Why freeze the reference questions before tuning retrieval?",
      "answer": "It reduces the risk of creating benchmark questions that favor a chosen retrieval configuration."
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
  "step:46": {
    "title": "Pin a tiny synthetic PDF fixture",
    "overview": "Before testing the large corpus, use a supplied two-page PDF containing simple fictional notebook facts. Its manifest uses the same file, count and hash contract without a source URL.",
    "lines": [
      {
        "line": 1,
        "code": "[",
        "explanation": "Opens the fixture manifest list."
      },
      {
        "line": 2,
        "code": "{",
        "explanation": "Starts the tiny PDF record."
      },
      {
        "line": 3,
        "code": "\"file\": \"tiny.pdf\",",
        "explanation": "Names the supplied synthetic PDF."
      },
      {
        "line": 4,
        "code": "\"pages\": 2,",
        "explanation": "Records two physical PDF pages."
      },
      {
        "line": 5,
        "code": "\"sha256\": \"ab9f84dc962ffce48f4e1a25e30f2e5fddac1cd99aea7d2163673c7e108fb6a1\",",
        "explanation": "Pins the exact bytes of the fixture."
      },
      {
        "line": 6,
        "code": "\"url\": null",
        "explanation": "Uses null because it is locally supplied."
      },
      {
        "line": 7,
        "code": "}",
        "explanation": "Ends the fixture record."
      },
      {
        "line": 8,
        "code": "]",
        "explanation": "Closes the manifest list."
      }
    ],
    "interview": {
      "question": "Does the synthetic fixture count toward the 300-page requirement?",
      "answer": "No. It independently exercises the validator without downloading any public documents."
    }
  },
  "step:47": {
    "title": "Obtain the supplied synthetic PDF",
    "overview": "The small binary PDF is supplied alongside the source rather than manually composing PDF binary syntax in the editor. Copy it from the repository using this download command.",
    "lines": [
      {
        "code": "curl -fL https://raw.githubusercontent.com/sabareeshrao/Mini-Projects/main/ai-d02-m01-document-corpus/project/fixtures/tiny.pdf -o fixtures/tiny.pdf",
        "explanation": "Downloads the supplied two-page synthetic fixture into its expected folder."
      }
    ],
    "interview": {
      "question": "Why keep fixture text intentionally simple?",
      "answer": "It isolates page checks and label behavior from complex document layouts."
    }
  },
  "file:fixtures/qa.jsonl": {
    "title": "Create fixtures/qa.jsonl",
    "overview": "Create the empty fixtures/qa.jsonl file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch fixtures/qa.jsonl",
        "explanation": "Creates an empty qa.jsonl file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create fixtures/qa.jsonl before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:49": {
    "title": "Author all three fixture label types",
    "overview": "The tiny PDF is ready. Add a single-page question, a two-page question and an intentionally absent fact, letting us test the entire contract locally with minimal data.",
    "lines": [
      {
        "line": 1,
        "code": "{\"id\": \"F01\", \"kind\": \"single\", \"question\": \"How many pages does the blue notebook have?\", \"reference_answer\": \"12 pages.\", \"gold\": [{\"file\": \"tiny.pdf\", \"page\": 1, \"anchor\": \"has 12 pages\"}]}",
        "explanation": "Labels the blue notebook fact on physical page one."
      },
      {
        "line": 2,
        "code": "{\"id\": \"F02\", \"kind\": \"multi\", \"question\": \"How many pages does the blue notebook have, and what does the green notebook cost?\", \"reference_answer\": \"12 pages and five dollars.\", \"gold\": [{\"file\": \"tiny.pdf\", \"page\": 1, \"anchor\": \"has 12 pages\"}, {\"file\": \"tiny.pdf\", \"page\": 2, \"anchor\": \"costs five dollars\"}]}",
        "explanation": "Requires both pages to answer two distinct notebook facts."
      },
      {
        "line": 3,
        "code": "{\"id\": \"F03\", \"kind\": \"unanswerable\", \"question\": \"What is the red notebook made of?\", \"reference_answer\": null, \"gold\": []}",
        "explanation": "Labels an absent red notebook fact with null and empty gold."
      }
    ],
    "interview": {
      "question": "Why exercise all three categories in a tiny fixture?",
      "answer": "It checks the same evidence and refusal rules without depending on the public corpus download."
    }
  },
  "file:src/corpus_benchmark/validate.py": {
    "title": "Create src/corpus_benchmark/validate.py",
    "overview": "Create the empty src/corpus_benchmark/validate.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/corpus_benchmark/validate.py",
        "explanation": "Creates an empty validate.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/corpus_benchmark/validate.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:51": {
    "title": "Import the local validation tools",
    "overview": "Now that the data exists, build a validator using standard-library JSON, hashing, paths and counters. The pinned PDF reader exposes the actual page count and page text.",
    "lines": [
      {
        "line": 1,
        "code": "import hashlib",
        "explanation": "Imports SHA-256 hashing functions."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports JSON parsing functions."
      },
      {
        "line": 3,
        "code": "from collections import Counter",
        "explanation": "Imports the Counter type for category tallies."
      },
      {
        "line": 4,
        "code": "from pathlib import Path",
        "explanation": "Imports portable filesystem paths."
      },
      {
        "line": 6,
        "code": "from pypdf import PdfReader",
        "explanation": "Imports the PDF reader for physical page access."
      }
    ],
    "interview": {
      "question": "Which library verifies text on actual PDF pages?",
      "answer": "pypdf exposes page objects and their text."
    }
  },
  "step:52": {
    "title": "Define expected counts and normalized text",
    "overview": "Record the exact benchmark distribution separately from the synthetic fixture distribution. A small normalization helper makes evidence matching insensitive to letter case and incidental whitespace in extraction.",
    "lines": [
      {
        "line": 8,
        "code": "FULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}",
        "explanation": "Sets the required full benchmark label counts."
      },
      {
        "line": 9,
        "code": "FIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}",
        "explanation": "Sets independent fixture label counts."
      },
      {
        "line": 12,
        "code": "def normalize(text: str) -> str:",
        "explanation": "Defines a reusable string normalization function."
      },
      {
        "line": 13,
        "code": "return \" \".join(text.casefold().split())",
        "explanation": "Case-folds and collapses whitespace for comparison."
      }
    ],
    "interview": {
      "question": "Why normalize whitespace for anchor matching?",
      "answer": "PDF extraction can insert line breaks or repeated spaces even when the phrase is visibly present."
    }
  },
  "step:53": {
    "title": "Load and bound document records",
    "overview": "The manifest controls which PDFs are eligible evidence. Parse its JSON first, require an appropriate document count for the selected mode, and prepare a map and page accumulator.",
    "lines": [
      {
        "line": 16,
        "code": "def load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:",
        "explanation": "Defines the manifest loader with explicit fixture mode."
      },
      {
        "line": 17,
        "code": "docs = json.loads(manifest.read_text(encoding=\"utf-8\"))",
        "explanation": "Reads UTF-8 JSON from the manifest."
      },
      {
        "line": 18,
        "code": "minimum = 1 if fixture else 3",
        "explanation": "Chooses a lower document minimum for a fixture."
      },
      {
        "line": 19,
        "code": "if not isinstance(docs, list) or not minimum <= len(docs) <= 5:",
        "explanation": "Rejects a non-list or the wrong document count."
      },
      {
        "line": 20,
        "code": "raise ValueError(\"Unexpected number of PDF documents.\")",
        "explanation": "Raises a clear domain-specific validation error."
      },
      {
        "line": 21,
        "code": "readers = {}",
        "explanation": "Prepares the filename-to-reader map."
      },
      {
        "line": 22,
        "code": "pages = 0",
        "explanation": "Starts a total page counter."
      }
    ],
    "interview": {
      "question": "How many PDFs may the full corpus validator accept?",
      "answer": "Three to five, with at least 300 combined physical pages."
    }
  },
  "step:54": {
    "title": "Validate each document identity",
    "overview": "Process each manifest record only if it has the expected shape. Accept a simple unique PDF filename, not a relative traversal path or duplicate that would overwrite another reader.",
    "lines": [
      {
        "line": 23,
        "code": "for doc in docs:",
        "explanation": "Iterates every manifest record."
      },
      {
        "line": 24,
        "code": "if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:",
        "explanation": "Requires the exact four manifest fields."
      },
      {
        "line": 25,
        "code": "raise ValueError(\"Invalid document manifest record.\")",
        "explanation": "Rejects an unexpected record shape."
      },
      {
        "line": 26,
        "code": "name = doc[\"file\"]",
        "explanation": "Extracts the stable local filename."
      },
      {
        "line": 27,
        "code": "if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:",
        "explanation": "Rejects nonstrings, path traversal, non-PDF names and duplicates."
      },
      {
        "line": 28,
        "code": "raise ValueError(\"Invalid or duplicate PDF filename.\")",
        "explanation": "Raises a clear filename validation error."
      }
    ],
    "interview": {
      "question": "Why reject duplicate or nested filenames?",
      "answer": "They can create ambiguous evidence references or resolve outside the intended corpus folder."
    }
  },
  "step:55": {
    "title": "Check expected metadata and fingerprint",
    "overview": "A stable filename is not enough to establish document identity. Verify the expected page count type and HTTPS source credit, then compare the downloaded bytes against their pinned digest.",
    "lines": [
      {
        "line": 29,
        "code": "if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:",
        "explanation": "Requires a positive integer page count, excluding bool."
      },
      {
        "line": 30,
        "code": "raise ValueError(f\"Invalid expected page count: {name}\")",
        "explanation": "Reports invalid expected metadata."
      },
      {
        "line": 31,
        "code": "if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):",
        "explanation": "Requires an HTTPS credit in full mode."
      },
      {
        "line": 32,
        "code": "raise ValueError(f\"Missing HTTPS source URL: {name}\")",
        "explanation": "Reports the missing or invalid source URL."
      },
      {
        "line": 33,
        "code": "path = folder / name",
        "explanation": "Resolves the PDF under the corpus directory."
      },
      {
        "line": 34,
        "code": "if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:",
        "explanation": "Hashes the actual file bytes and compares the pinned digest."
      },
      {
        "line": 35,
        "code": "raise ValueError(f\"PDF checksum mismatch: {name}\")",
        "explanation": "Rejects files whose content changed."
      }
    ],
    "interview": {
      "question": "What happens if a source PDF changes at its URL?",
      "answer": "Its SHA-256 check fails, so it cannot silently replace the frozen benchmark document."
    }
  },
  "step:56": {
    "title": "Verify real PDF counts before accepting readers",
    "overview": "The byte identity is confirmed. Open the PDF, compare its physical page count with the manifest, and enforce the full minimum corpus size before returning the reader map.",
    "lines": [
      {
        "line": 36,
        "code": "reader = PdfReader(path)",
        "explanation": "Opens the PDF with the pinned reader."
      },
      {
        "line": 37,
        "code": "if len(reader.pages) != doc[\"pages\"]:",
        "explanation": "Compares real physical page count with the expected count."
      },
      {
        "line": 38,
        "code": "raise ValueError(f\"PDF page count mismatch: {name}\")",
        "explanation": "Rejects a page-count mismatch."
      },
      {
        "line": 39,
        "code": "readers[name] = reader",
        "explanation": "Indexes the reader by stable filename."
      },
      {
        "line": 40,
        "code": "pages += len(reader.pages)",
        "explanation": "Adds its actual page count to the total."
      },
      {
        "line": 41,
        "code": "if not fixture and pages < 300:",
        "explanation": "Checks the full-corpus minimum."
      },
      {
        "line": 42,
        "code": "raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")",
        "explanation": "Rejects a corpus smaller than 300 pages."
      },
      {
        "line": 43,
        "code": "return readers",
        "explanation": "Returns verified readers."
      }
    ],
    "interview": {
      "question": "What is the full corpus page-count threshold?",
      "answer": "At least 300 physical pages across the selected PDF documents."
    }
  },
  "step:57": {
    "title": "Require the correct evidence cardinality",
    "overview": "The source readers are now trusted for identity and counts. Begin evidence validation by checking that gold references are a list and meet the selected question category requirements.",
    "lines": [
      {
        "line": 46,
        "code": "def check_evidence(gold: list, readers: dict, kind: str) -> None:",
        "explanation": "Defines validation for one answerable row."
      },
      {
        "line": 47,
        "code": "if not isinstance(gold, list):",
        "explanation": "Requires gold to be a list."
      },
      {
        "line": 48,
        "code": "raise ValueError(\"Gold evidence must be a list.\")",
        "explanation": "Rejects other values."
      },
      {
        "line": 49,
        "code": "minimum = 2 if kind == \"multi\" else 1",
        "explanation": "Sets a minimum for multi or single questions."
      },
      {
        "line": 50,
        "code": "if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:",
        "explanation": "Enforces exactly one for single and at least two for multi."
      },
      {
        "line": 51,
        "code": "raise ValueError(\"Wrong number of supporting pages.\")",
        "explanation": "Raises a cardinality error."
      },
      {
        "line": 52,
        "code": "seen = set()",
        "explanation": "Tracks unique reference pairs."
      }
    ],
    "interview": {
      "question": "How many distinct gold pages are required for the multi category?",
      "answer": "At least two distinct file and page pairs."
    }
  },
  "step:58": {
    "title": "Validate evidence file and page bounds",
    "overview": "A gold record must reference an actual verified source. Check its fields, look up the filename in the reader map, and reject pages outside the one-based physical PDF range.",
    "lines": [
      {
        "line": 53,
        "code": "for item in gold:",
        "explanation": "Loops over evidence objects."
      },
      {
        "line": 54,
        "code": "if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:",
        "explanation": "Requires the exact evidence schema."
      },
      {
        "line": 55,
        "code": "raise ValueError(\"Invalid evidence record.\")",
        "explanation": "Raises an error for malformed evidence."
      },
      {
        "line": 56,
        "code": "name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]",
        "explanation": "Unpacks the file, page and anchor."
      },
      {
        "line": 57,
        "code": "if not isinstance(name, str) or name not in readers:",
        "explanation": "Requires a known verified PDF filename."
      },
      {
        "line": 58,
        "code": "raise ValueError(\"Unknown evidence file.\")",
        "explanation": "Reports an unknown document."
      },
      {
        "line": 59,
        "code": "if type(page) is not int or not 1 <= page <= len(readers[name].pages):",
        "explanation": "Requires an integer between one and the actual page count."
      },
      {
        "line": 60,
        "code": "raise ValueError(\"Evidence page out of bounds.\")",
        "explanation": "Rejects invalid physical pages."
      }
    ],
    "interview": {
      "question": "Why reject True as a page number?",
      "answer": "Python bool is a subtype of int, but a boolean is not a valid physical page index."
    }
  },
  "step:59": {
    "title": "Check distinct pages and actual anchor text",
    "overview": "The file and page reference are valid. Prevent duplicate evidence pages, then extract text from the real physical page and check the normalized literal anchor against that content.",
    "lines": [
      {
        "line": 61,
        "code": "if (name, page) in seen:",
        "explanation": "Checks whether the same file/page pair already appeared."
      },
      {
        "line": 62,
        "code": "raise ValueError(\"Duplicate evidence page.\")",
        "explanation": "Rejects a repeated evidence location."
      },
      {
        "line": 63,
        "code": "seen.add((name, page))",
        "explanation": "Records the unique location."
      },
      {
        "line": 64,
        "code": "if not isinstance(anchor, str) or not anchor.strip():",
        "explanation": "Requires a nonempty string anchor."
      },
      {
        "line": 65,
        "code": "raise ValueError(\"Evidence anchor must be nonempty.\")",
        "explanation": "Rejects a missing anchor."
      },
      {
        "line": 66,
        "code": "text = readers[name].pages[page - 1].extract_text() or \"\"",
        "explanation": "Reads actual text from the zero-based PDF page index."
      },
      {
        "line": 67,
        "code": "if normalize(anchor) not in normalize(text):",
        "explanation": "Checks normalized anchor membership in extracted text."
      },
      {
        "line": 68,
        "code": "raise ValueError(f\"Anchor not found: {name} page {page}.\")",
        "explanation": "Reports the exact missing file and page."
      }
    ],
    "interview": {
      "question": "Why subtract one from a gold page number?",
      "answer": "The gold data is one-based but Python page collections use zero-based indexing."
    }
  },
  "step:60": {
    "title": "Parse each JSON Lines question",
    "overview": "We can now validate individual evidence pages. Build the dataset-level loop to parse each JSON Lines record separately, preserving its row number for useful feedback when validation fails.",
    "lines": [
      {
        "line": 71,
        "code": "def validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:",
        "explanation": "Defines the dataset validator."
      },
      {
        "line": 72,
        "code": "counts = Counter()",
        "explanation": "Initializes category counts."
      },
      {
        "line": 73,
        "code": "ids, questions = set(), set()",
        "explanation": "Tracks already-used IDs and normalized questions."
      },
      {
        "line": 74,
        "code": "for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):",
        "explanation": "Iterates physical JSONL lines starting at one."
      },
      {
        "line": 75,
        "code": "try:",
        "explanation": "Starts row-specific error handling."
      },
      {
        "line": 76,
        "code": "row = json.loads(line)",
        "explanation": "Parses the current JSON object."
      },
      {
        "line": 77,
        "code": "if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:",
        "explanation": "Requires exactly the question contract fields."
      },
      {
        "line": 78,
        "code": "raise ValueError(\"Invalid Q&A schema.\")",
        "explanation": "Rejects an unexpected schema."
      }
    ],
    "interview": {
      "question": "How does JSONL differ from one JSON array?",
      "answer": "Each line is a separate complete JSON object, allowing row-wise parsing and validation."
    }
  },
  "step:61": {
    "title": "Enforce stable unique question identities",
    "overview": "Once the row shape is known, validate the unique ID and question text. Normalize question text only for duplicate detection while preserving the authored reference rows unchanged.",
    "lines": [
      {
        "line": 79,
        "code": "identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]",
        "explanation": "Unpacks the stable ID, category and question."
      },
      {
        "line": 80,
        "code": "if not isinstance(identity, str) or not identity.strip() or identity in ids:",
        "explanation": "Requires a nonempty unique ID string."
      },
      {
        "line": 81,
        "code": "raise ValueError(\"Invalid or duplicate question ID.\")",
        "explanation": "Reports invalid or duplicate IDs."
      },
      {
        "line": 82,
        "code": "if not isinstance(question, str) or not question.strip() or normalize(question) in questions:",
        "explanation": "Requires unique nonempty normalized question text."
      },
      {
        "line": 83,
        "code": "raise ValueError(\"Invalid or duplicate question.\")",
        "explanation": "Reports invalid or duplicate questions."
      },
      {
        "line": 84,
        "code": "if not isinstance(kind, str) or kind not in FULL_COUNTS:",
        "explanation": "Checks the category against the recognized kinds."
      },
      {
        "line": 85,
        "code": "raise ValueError(\"Unknown question kind.\")",
        "explanation": "Rejects unknown categories."
      },
      {
        "line": 86,
        "code": "ids.add(identity)",
        "explanation": "Records the accepted question ID."
      }
    ],
    "interview": {
      "question": "Why reject repeated question IDs and text?",
      "answer": "Repeated records can inflate counts and make evaluation results misleading or ambiguous."
    }
  },
  "step:62": {
    "title": "Keep unanswerable evidence empty",
    "overview": "After recording the unique question identity, apply the special unanswerable rule. A question that lacks corpus evidence must intentionally carry a null reference answer and no gold page.",
    "lines": [
      {
        "line": 87,
        "code": "questions.add(normalize(question))",
        "explanation": "Records the normalized question for duplicate detection."
      },
      {
        "line": 88,
        "code": "if kind == \"unanswerable\":",
        "explanation": "Checks whether this row is unanswerable."
      },
      {
        "line": 89,
        "code": "if row[\"reference_answer\"] is not None or row[\"gold\"] != []:",
        "explanation": "Requires null and an empty evidence list."
      },
      {
        "line": 90,
        "code": "raise ValueError(\"Unanswerable rows must have null answer and empty gold.\")",
        "explanation": "Rejects invented evidence or answers."
      }
    ],
    "interview": {
      "question": "What is the required value of reference_answer for an unanswerable row?",
      "answer": "JSON null, translated to Python None."
    }
  },
  "step:63": {
    "title": "Validate answers and supporting pages",
    "overview": "The other categories represent answerable questions. Require a meaningful reference answer and pass the gold references to the earlier evidence checker instead of treating any citation as valid.",
    "lines": [
      {
        "line": 91,
        "code": "else:",
        "explanation": "Handles the answerable categories."
      },
      {
        "line": 92,
        "code": "answer = row[\"reference_answer\"]",
        "explanation": "Extracts the reference answer."
      },
      {
        "line": 93,
        "code": "if not isinstance(answer, str) or not answer.strip():",
        "explanation": "Requires a nonempty answer string."
      },
      {
        "line": 94,
        "code": "raise ValueError(\"Answerable rows need a reference answer.\")",
        "explanation": "Rejects missing reference text."
      },
      {
        "line": 95,
        "code": "check_evidence(row[\"gold\"], readers, kind)",
        "explanation": "Validates the real supporting pages."
      }
    ],
    "interview": {
      "question": "Why require both a reference answer and verified evidence?",
      "answer": "The answer describes the expected response, and verified evidence identifies the pages that support it."
    }
  },
  "step:64": {
    "title": "Enforce the frozen label distribution",
    "overview": "After validating each complete row, tally its category and preserve row-specific errors. Compare the final counts with the appropriate exact expected distribution before accepting the entire benchmark.",
    "lines": [
      {
        "line": 96,
        "code": "counts[kind] += 1",
        "explanation": "Counts the validated row by category."
      },
      {
        "line": 97,
        "code": "except (ValueError, TypeError, KeyError) as exc:",
        "explanation": "Catches input and validation errors."
      },
      {
        "line": 98,
        "code": "raise ValueError(f\"Row {number}: {exc}\") from exc",
        "explanation": "Adds the source JSONL row number to the error."
      },
      {
        "line": 99,
        "code": "expected = FIXTURE_COUNTS if fixture else FULL_COUNTS",
        "explanation": "Selects the exact distribution for the mode."
      },
      {
        "line": 100,
        "code": "if counts != Counter(expected):",
        "explanation": "Compares the category tallies."
      },
      {
        "line": 101,
        "code": "raise ValueError(f\"Expected question counts {expected}; got {dict(counts)}.\")",
        "explanation": "Reports expected and actual counts when mismatched."
      },
      {
        "line": 102,
        "code": "return counts",
        "explanation": "Returns the verified counts."
      }
    ],
    "interview": {
      "question": "Why check exact category counts instead of only 30 records?",
      "answer": "The benchmark must contain 20 single, 5 multi and 5 unanswerable questions, not just any 30."
    }
  },
  "file:src/corpus_benchmark/cli.py": {
    "title": "Create src/corpus_benchmark/cli.py",
    "overview": "Create the empty src/corpus_benchmark/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch src/corpus_benchmark/cli.py",
        "explanation": "Creates an empty cli.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create src/corpus_benchmark/cli.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:66": {
    "title": "Import the CLI and benchmark contract",
    "overview": "The core validation functions are implemented, so expose them through an installed command. Import argument parsing tools, controlled error handling and the two functions from our validation module.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports the command-line argument parser."
      },
      {
        "line": 2,
        "code": "import sys",
        "explanation": "Imports standard error access."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports portable filesystem paths."
      },
      {
        "line": 5,
        "code": "from pypdf.errors import PdfReadError",
        "explanation": "Imports PDF parsing errors for controlled failure."
      },
      {
        "line": 7,
        "code": "from .validate import load_corpus, validate_dataset",
        "explanation": "Imports both public validation functions."
      }
    ],
    "interview": {
      "question": "Which two application functions does the CLI reuse?",
      "answer": "load_corpus to verify PDF documents and validate_dataset to verify reference questions."
    }
  },
  "step:67": {
    "title": "Parse root and fixture options",
    "overview": "Create the command-line interface so a learner can validate either the full corpus or the tiny local fixture using the same executable, with a configurable project root.",
    "lines": [
      {
        "line": 10,
        "code": "def main() -> int:",
        "explanation": "Defines the CLI entry point returning an exit code."
      },
      {
        "line": 11,
        "code": "parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")",
        "explanation": "Creates a parser with a help description."
      },
      {
        "line": 12,
        "code": "parser.add_argument(\"--root\", type=Path, default=Path(\".\"))",
        "explanation": "Accepts a project root, defaulting to the current directory."
      },
      {
        "line": 13,
        "code": "parser.add_argument(\"--fixture\", action=\"store_true\")",
        "explanation": "Adds the explicit synthetic fixture switch."
      },
      {
        "line": 14,
        "code": "args = parser.parse_args()",
        "explanation": "Parses process arguments."
      },
      {
        "line": 15,
        "code": "root = args.root",
        "explanation": "Stores the selected root path."
      }
    ],
    "interview": {
      "question": "What does --fixture change?",
      "answer": "It chooses the small independent test data instead of the real 366-page benchmark."
    }
  },
  "step:68": {
    "title": "Choose fixture or full dataset paths",
    "overview": "Select the exact files and folders for the requested validation mode. The synthetic fixture and real benchmark remain independent so a small test cannot masquerade as full-corpus validation.",
    "lines": [
      {
        "line": 16,
        "code": "if args.fixture:",
        "explanation": "Checks the requested fixture mode."
      },
      {
        "line": 17,
        "code": "manifest, folder, dataset = root / \"fixtures/corpus.json\", root / \"fixtures\", root / \"fixtures/qa.jsonl\"",
        "explanation": "Selects the tiny manifest, PDF folder and labels."
      },
      {
        "line": 18,
        "code": "else:",
        "explanation": "Uses full-corpus mode otherwise."
      },
      {
        "line": 19,
        "code": "manifest, folder, dataset = root / \"data/corpus.json\", root / \"data/pdfs\", root / \"evals/qa.jsonl\"",
        "explanation": "Selects real corpus manifest, download folder and dataset."
      }
    ],
    "interview": {
      "question": "Which paths identify the full validation mode?",
      "answer": "data/corpus.json, data/pdfs, and evals/qa.jsonl."
    }
  },
  "step:69": {
    "title": "Report controlled validation failures",
    "overview": "The CLI now knows what to validate. Call the verified loader and dataset checks, catching expected local and parsing errors and returning a clear message plus failure code.",
    "lines": [
      {
        "line": 20,
        "code": "try:",
        "explanation": "Starts controlled error handling."
      },
      {
        "line": 21,
        "code": "readers = load_corpus(manifest, folder, args.fixture)",
        "explanation": "Loads and verifies actual PDF readers."
      },
      {
        "line": 22,
        "code": "counts = validate_dataset(dataset, readers, args.fixture)",
        "explanation": "Validates all rows against those readers."
      },
      {
        "line": 23,
        "code": "except (OSError, ValueError, PdfReadError) as exc:",
        "explanation": "Catches filesystem, validation and PDF read errors."
      },
      {
        "line": 24,
        "code": "print(f\"Error: {exc}\", file=sys.stderr)",
        "explanation": "Prints the explanation to standard error."
      },
      {
        "line": 25,
        "code": "return 1",
        "explanation": "Returns a nonzero failure code."
      }
    ],
    "interview": {
      "question": "Why exit with status one on validation errors?",
      "answer": "Shell scripts and CI can detect failure without interpreting human-readable terminal text."
    }
  },
  "step:70": {
    "title": "Report verified counts and success",
    "overview": "Only validated inputs reach this success path. Report the selected mode, actual document and page counts, question distribution and clear validation scope before returning a successful process code.",
    "lines": [
      {
        "line": 26,
        "code": "mode = \"FIXTURE\" if args.fixture else \"FULL CORPUS\"",
        "explanation": "Labels the chosen run mode."
      },
      {
        "line": 27,
        "code": "print(f\"{mode}: {len(readers)} PDFs, {sum(len(r.pages) for r in readers.values())} pages\")",
        "explanation": "Reports the real PDF and page count."
      },
      {
        "line": 28,
        "code": "print(f\"Questions: {counts.total()} (single={counts['single']}, multi={counts['multi']}, unanswerable={counts['unanswerable']})\")",
        "explanation": "Reports the three validated question counts."
      },
      {
        "line": 29,
        "code": "print(\"PASS: schema, counts, PDF checksums, page bounds and anchors\")",
        "explanation": "States exactly what checks succeeded."
      },
      {
        "line": 30,
        "code": "return 0",
        "explanation": "Returns a successful zero exit code."
      },
      {
        "line": 33,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Allows the module to be launched directly."
      },
      {
        "line": 34,
        "code": "raise SystemExit(main())",
        "explanation": "Exits with the main function result."
      }
    ],
    "interview": {
      "question": "Does a successful validator prove every answer is semantically correct?",
      "answer": "No. It verifies exact schema, counts, PDF identity, page bounds and text anchors; semantic support still needs review."
    }
  },
  "step:71": {
    "title": "Inspect the project source tree",
    "overview": "Before installing the package, inspect the authored Python file tree. The reader, dataset and CLI responsibilities are now separated from source PDFs, labels and user-facing documentation.",
    "lines": [
      {
        "code": "find src -type f",
        "explanation": "Lists files recursively under the source directory."
      }
    ],
    "interview": {
      "question": "Which Python module holds the reusable validation functions?",
      "answer": "src/corpus_benchmark/validate.py."
    }
  },
  "step:72": {
    "title": "Generate the dependency lock",
    "overview": "The pinned package metadata is in place and code is ready. Resolve dependencies into a generated lockfile, which records exact versions without requiring manually editing the lock information.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and writes the dependency lockfile."
      }
    ],
    "interview": {
      "question": "Should a generated uv.lock normally be edited by hand?",
      "answer": "No. Regenerate it through uv when dependency declarations intentionally change."
    }
  },
  "step:73": {
    "title": "Install the locked project",
    "overview": "Install the package and its pinned dependencies into an isolated environment. Using the lock ensures the same PDF extraction and validation contract can be reproduced by another learner.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the local package and locked dependencies."
      }
    ],
    "interview": {
      "question": "What does --locked protect during synchronization?",
      "answer": "It requires the lockfile to match the project instead of silently updating it."
    }
  },
  "step:74": {
    "title": "Validate the synthetic two-page fixture",
    "overview": "The smallest end-to-end demonstration has three labels and a real two-page PDF. Run it first to verify the parser and evidence rules independently from external document downloads.",
    "lines": [
      {
        "code": "uv run --locked corpus-benchmark --fixture",
        "explanation": "Runs validation only against the synthetic fixture."
      }
    ],
    "interview": {
      "question": "How does fixture success differ from full benchmark verification?",
      "answer": "The fixture checks the validation path using tiny data, not the full corpus size or question distribution."
    }
  },
  "step:75": {
    "title": "Validate the full 366-page document corpus",
    "overview": "The local fixture succeeds and the full documents are downloaded. Validate the frozen public corpus and all 30 labeled questions against actual file checksums, page bounds and anchors.",
    "lines": [
      {
        "code": "uv run --locked corpus-benchmark",
        "explanation": "Checks all three real PDFs and 30 gold labels."
      }
    ],
    "interview": {
      "question": "What does the full CLI output confirm about the labels?",
      "answer": "It confirms the distribution and that every recorded supporting anchor exists on its cited PDF page."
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
  "step:77": {
    "title": "Import pytest and locate fixture data",
    "overview": "The CLI has verified real documents and labels. Add automated tests around the same reusable functions, locating the tiny fixture relative to the test source instead of depending on shell location.",
    "lines": [
      {
        "line": 1,
        "code": "import json",
        "explanation": "Imports JSON for creating mutated test rows."
      },
      {
        "line": 2,
        "code": "from pathlib import Path",
        "explanation": "Imports portable filesystem paths."
      },
      {
        "line": 4,
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "line": 6,
        "code": "from corpus_benchmark.validate import load_corpus, validate_dataset",
        "explanation": "Imports reusable validation functions."
      },
      {
        "line": 8,
        "code": "FIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"",
        "explanation": "Finds the fixture directory relative to the test module."
      }
    ],
    "interview": {
      "question": "Why resolve fixture paths relative to the test file?",
      "answer": "Tests can run from a different working directory without losing their fixture location."
    }
  },
  "step:78": {
    "title": "Create isolated reader and row fixtures",
    "overview": "Set up pytest fixtures that load the verified tiny PDF and parse fresh reference rows for each test. Independent fixture values prevent one mutation from affecting another test.",
    "lines": [
      {
        "line": 11,
        "code": "@pytest.fixture",
        "explanation": "Marks the reader setup as a pytest fixture."
      },
      {
        "line": 12,
        "code": "def readers():",
        "explanation": "Defines the reader fixture function."
      },
      {
        "line": 13,
        "code": "return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)",
        "explanation": "Loads the verified synthetic PDF map."
      },
      {
        "line": 16,
        "code": "@pytest.fixture",
        "explanation": "Marks the question rows as a pytest fixture."
      },
      {
        "line": 17,
        "code": "def rows():",
        "explanation": "Defines the rows fixture function."
      },
      {
        "line": 18,
        "code": "return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]",
        "explanation": "Reads and parses each synthetic JSONL record."
      }
    ],
    "interview": {
      "question": "What does a pytest fixture supply?",
      "answer": "Reusable setup data or resources that tests receive through their function arguments."
    }
  },
  "step:79": {
    "title": "Write mutated rows to temporary test files",
    "overview": "Negative tests need to modify labels without changing the frozen original dataset. Use pytest temporary directories to save modified records, then pass the temporary JSONL to our real validator.",
    "lines": [
      {
        "line": 21,
        "code": "def check_rows(tmp_path, rows, readers):",
        "explanation": "Defines a test helper receiving rows and readers."
      },
      {
        "line": 22,
        "code": "dataset = tmp_path / \"qa.jsonl\"",
        "explanation": "Chooses a temporary JSONL file."
      },
      {
        "line": 23,
        "code": "dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))",
        "explanation": "Writes each supplied row as one JSON line."
      },
      {
        "line": 24,
        "code": "return validate_dataset(dataset, readers, True)",
        "explanation": "Runs the actual dataset validator in fixture mode."
      }
    ],
    "interview": {
      "question": "Why write test mutations in tmp_path?",
      "answer": "It keeps the frozen reference set untouched and isolates each test."
    }
  },
  "step:80": {
    "title": "Test valid fixture counts and PDF access",
    "overview": "The reusable setup is ready. First verify that the valid fixture has one of each category and the PDF reader exposes exactly two physical pages rather than mock metadata.",
    "lines": [
      {
        "line": 27,
        "code": "def test_fixture_success(readers):",
        "explanation": "Defines the positive fixture test."
      },
      {
        "line": 28,
        "code": "counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)",
        "explanation": "Validates the original synthetic labels."
      },
      {
        "line": 29,
        "code": "assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}",
        "explanation": "Checks the exact one-one-one distribution."
      },
      {
        "line": 32,
        "code": "def test_pdf_page_count(readers):",
        "explanation": "Defines a real PDF count test."
      },
      {
        "line": 33,
        "code": "assert len(readers[\"tiny.pdf\"].pages) == 2",
        "explanation": "Checks that the reader exposes two pages."
      }
    ],
    "interview": {
      "question": "Why begin with a positive fixture test?",
      "answer": "It confirms the validator accepts correctly authored data before targeted negative cases are introduced."
    }
  },
  "step:81": {
    "title": "Parameterize invalid evidence scenarios",
    "overview": "Instead of duplicating nearly identical tests, supply multiple invalid field and value combinations to one function. Include lower and upper page bounds, boolean pages, unknown files and missing anchors.",
    "lines": [
      {
        "line": 36,
        "code": "@pytest.mark.parametrize(\"field,value,error\", [",
        "explanation": "Declares the named input parameters."
      },
      {
        "line": 37,
        "code": "(\"page\", 0, \"out of bounds\"),",
        "explanation": "Tests physical page zero."
      },
      {
        "line": 38,
        "code": "(\"page\", 3, \"out of bounds\"),",
        "explanation": "Tests a page beyond the fixture."
      },
      {
        "line": 39,
        "code": "(\"page\", True, \"out of bounds\"),",
        "explanation": "Tests a boolean masquerading as an integer."
      },
      {
        "line": 40,
        "code": "(\"file\", \"unknown.pdf\", \"Unknown evidence file\"),",
        "explanation": "Tests a nonexistent document filename."
      },
      {
        "line": 41,
        "code": "(\"anchor\", \"nonexistent text\", \"Anchor not found\"),",
        "explanation": "Tests an absent text anchor."
      },
      {
        "line": 42,
        "code": "])",
        "explanation": "Closes the scenario list."
      }
    ],
    "interview": {
      "question": "What is pytest parametrization used for?",
      "answer": "It runs the same test logic once for each supplied scenario."
    }
  },
  "step:82": {
    "title": "Reject each invalid evidence case",
    "overview": "The parameter list describes five independent invalid inputs. Mutate the first fixture label, then assert that the validator rejects it with the expected specific error instead of silently accepting it.",
    "lines": [
      {
        "line": 43,
        "code": "def test_bad_evidence(tmp_path, readers, rows, field, value, error):",
        "explanation": "Defines the parametrized failure test."
      },
      {
        "line": 44,
        "code": "rows[0][\"gold\"][0][field] = value",
        "explanation": "Replaces one evidence field with invalid input."
      },
      {
        "line": 45,
        "code": "with pytest.raises(ValueError, match=error):",
        "explanation": "Expects the designated ValueError and message."
      },
      {
        "line": 46,
        "code": "check_rows(tmp_path, rows, readers)",
        "explanation": "Runs the actual validator on the modified dataset."
      }
    ],
    "interview": {
      "question": "What does pytest.raises verify?",
      "answer": "The operation raises the named exception and, here, matches the expected error text."
    }
  },
  "step:83": {
    "title": "Reject incomplete multi-page labels",
    "overview": "Add a targeted regression test for a multi-passage question missing its second supporting page. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 49,
        "code": "def test_multi_requires_two_pages(tmp_path, readers, rows):",
        "explanation": "Defines the multi-evidence test."
      },
      {
        "line": 50,
        "code": "rows[1][\"gold\"].pop()",
        "explanation": "Removes the second gold reference."
      },
      {
        "line": 51,
        "code": "with pytest.raises(ValueError, match=\"supporting pages\"):",
        "explanation": "Expects too few supporting pages to fail."
      },
      {
        "line": 52,
        "code": "check_rows(tmp_path, rows, readers)",
        "explanation": "Validates the modified records."
      }
    ],
    "interview": {
      "question": "Why is a partially supported multi-page label invalid?",
      "answer": "It fails the requirement that all needed pages be explicitly recorded."
    }
  },
  "step:84": {
    "title": "Reject duplicate supporting pages",
    "overview": "Add a targeted regression test for a multi-passage row that repeats the same file and page. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 55,
        "code": "def test_duplicate_page(tmp_path, readers, rows):",
        "explanation": "Defines the duplicate-evidence test."
      },
      {
        "line": 56,
        "code": "rows[1][\"gold\"][1] = rows[1][\"gold\"][0]",
        "explanation": "Duplicates the first reference instead of using a distinct page."
      },
      {
        "line": 57,
        "code": "with pytest.raises(ValueError, match=\"Duplicate evidence page\"):",
        "explanation": "Expects a duplicate page error."
      },
      {
        "line": 58,
        "code": "check_rows(tmp_path, rows, readers)",
        "explanation": "Validates the modified records."
      }
    ],
    "interview": {
      "question": "Why cannot two identical page references satisfy the multi rule?",
      "answer": "They name only one distinct evidence location."
    }
  },
  "step:85": {
    "title": "Reject invented evidence for absent facts",
    "overview": "Add a targeted regression test for an unanswerable row that incorrectly receives a gold reference. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 61,
        "code": "def test_unanswerable_has_no_evidence(tmp_path, readers, rows):",
        "explanation": "Defines the unsupported-evidence test."
      },
      {
        "line": 62,
        "code": "rows[2][\"gold\"] = rows[0][\"gold\"]",
        "explanation": "Copies a real reference into the unanswerable row."
      },
      {
        "line": 63,
        "code": "with pytest.raises(ValueError, match=\"empty gold\"):",
        "explanation": "Expects rejection of nonempty gold."
      },
      {
        "line": 64,
        "code": "check_rows(tmp_path, rows, readers)",
        "explanation": "Validates the modified records."
      }
    ],
    "interview": {
      "question": "Why must an unanswerable question have no gold references?",
      "answer": "A cited page would falsely represent unsupported evidence as a valid source."
    }
  },
  "step:86": {
    "title": "Reject invented answers for absent facts",
    "overview": "Add a targeted regression test for an unanswerable row containing a fabricated reference answer. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 67,
        "code": "def test_unanswerable_has_null_answer(tmp_path, readers, rows):",
        "explanation": "Defines the invented-answer test."
      },
      {
        "line": 68,
        "code": "rows[2][\"reference_answer\"] = \"Invented\"",
        "explanation": "Adds an unsupported answer string."
      },
      {
        "line": 69,
        "code": "with pytest.raises(ValueError, match=\"null answer\"):",
        "explanation": "Expects rejection of the non-null answer."
      },
      {
        "line": 70,
        "code": "check_rows(tmp_path, rows, readers)",
        "explanation": "Validates the modified records."
      }
    ],
    "interview": {
      "question": "Can an unanswerable row carry a plausible sample answer?",
      "answer": "No. Its expected answer is null because the corpus cannot support the requested fact."
    }
  },
  "step:87": {
    "title": "Reject duplicate benchmark IDs",
    "overview": "Add a targeted regression test for a repeated stable question identifier across different labels. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 73,
        "code": "def test_duplicate_id(tmp_path, readers, rows):",
        "explanation": "Defines the duplicate-ID test."
      },
      {
        "line": 74,
        "code": "rows[1][\"id\"] = rows[0][\"id\"]",
        "explanation": "Copies the first question ID into the second row."
      },
      {
        "line": 75,
        "code": "with pytest.raises(ValueError, match=\"duplicate question ID\"):",
        "explanation": "Expects a duplicate-ID error."
      },
      {
        "line": 76,
        "code": "check_rows(tmp_path, rows, readers)",
        "explanation": "Validates the modified records."
      }
    ],
    "interview": {
      "question": "Why protect identifiers even when question text differs?",
      "answer": "Evaluation results use each ID as a stable mapping to exactly one benchmark record."
    }
  },
  "step:88": {
    "title": "Reject the wrong label distribution",
    "overview": "Add a targeted regression test for a dataset with one required label removed. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 79,
        "code": "def test_bad_distribution(tmp_path, readers, rows):",
        "explanation": "Defines the category-count test."
      },
      {
        "line": 80,
        "code": "with pytest.raises(ValueError, match=\"Expected question counts\"):",
        "explanation": "Expects incorrect category counts to fail."
      },
      {
        "line": 81,
        "code": "check_rows(tmp_path, rows[:-1], readers)",
        "explanation": "Runs validation with the final row omitted."
      }
    ],
    "interview": {
      "question": "What does removing a valid row reveal?",
      "answer": "Per-row validity is insufficient; the complete dataset must also match the required counts."
    }
  },
  "step:89": {
    "title": "Report malformed JSON with its row number",
    "overview": "Add a targeted regression test for a syntactically invalid JSON Lines input. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 84,
        "code": "def test_bad_json(tmp_path, readers):",
        "explanation": "Defines the malformed-input test."
      },
      {
        "line": 85,
        "code": "path = tmp_path / \"broken.jsonl\"",
        "explanation": "Creates the temporary invalid dataset path."
      },
      {
        "line": 86,
        "code": "path.write_text(\"{\\n\")",
        "explanation": "Writes a deliberately incomplete JSON object."
      },
      {
        "line": 87,
        "code": "with pytest.raises(ValueError, match=\"Row 1\"):",
        "explanation": "Expects an error identifying row one."
      },
      {
        "line": 88,
        "code": "validate_dataset(path, readers, True)",
        "explanation": "Runs the dataset validator."
      }
    ],
    "interview": {
      "question": "Why include the row number in a malformed JSONL error?",
      "answer": "It directs the learner to the exact record that failed to parse."
    }
  },
  "step:90": {
    "title": "Reject changed PDF bytes",
    "overview": "Add a targeted regression test for a manifest containing a digest that cannot match the supplied PDF. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 91,
        "code": "def test_checksum_guard(tmp_path):",
        "explanation": "Defines the fingerprint-validation test."
      },
      {
        "line": 92,
        "code": "manifest = json.loads((FIXTURES / \"corpus.json\").read_text())",
        "explanation": "Loads the fixture source manifest."
      },
      {
        "line": 93,
        "code": "manifest[0][\"sha256\"] = \"0\" * 64",
        "explanation": "Replaces its recorded digest with a deliberately wrong one."
      },
      {
        "line": 94,
        "code": "path = tmp_path / \"corpus.json\"",
        "explanation": "Chooses a temporary manifest file."
      },
      {
        "line": 95,
        "code": "path.write_text(json.dumps(manifest))",
        "explanation": "Writes the modified manifest."
      },
      {
        "line": 96,
        "code": "with pytest.raises(ValueError, match=\"checksum mismatch\"):",
        "explanation": "Expects the checksum check to reject it."
      },
      {
        "line": 97,
        "code": "load_corpus(path, FIXTURES, True)",
        "explanation": "Calls the real corpus loader."
      }
    ],
    "interview": {
      "question": "What is the checksum failure protecting against?",
      "answer": "A document with different bytes from the pinned benchmark source."
    }
  },
  "step:91": {
    "title": "Reject incorrect manifest page counts",
    "overview": "Add a targeted regression test for a manifest declaring three pages for the real two-page fixture. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 100,
        "code": "def test_manifest_page_guard(tmp_path):",
        "explanation": "Defines the page-count mismatch test."
      },
      {
        "line": 101,
        "code": "manifest = json.loads((FIXTURES / \"corpus.json\").read_text())",
        "explanation": "Loads the original fixture manifest."
      },
      {
        "line": 102,
        "code": "manifest[0][\"pages\"] = 3",
        "explanation": "Changes the expected count to three."
      },
      {
        "line": 103,
        "code": "path = tmp_path / \"corpus.json\"",
        "explanation": "Chooses a temporary manifest path."
      },
      {
        "line": 104,
        "code": "path.write_text(json.dumps(manifest))",
        "explanation": "Saves the deliberately wrong metadata."
      },
      {
        "line": 105,
        "code": "with pytest.raises(ValueError, match=\"page count mismatch\"):",
        "explanation": "Expects a count-mismatch failure."
      },
      {
        "line": 106,
        "code": "load_corpus(path, FIXTURES, True)",
        "explanation": "Invokes the actual corpus loader."
      }
    ],
    "interview": {
      "question": "Why check actual PDF count even after validating its hash?",
      "answer": "The manifest page-count metadata itself might be wrong despite the file identity being correct."
    }
  },
  "step:92": {
    "title": "Prevent fixture misuse as the full corpus",
    "overview": "Add a targeted regression test for an attempt to validate the tiny one-document fixture in full mode. Run the real validator against this input and assert that the intended guard reports a failure.",
    "lines": [
      {
        "line": 109,
        "code": "def test_full_mode_rejects_fixture():",
        "explanation": "Defines the full-mode isolation test."
      },
      {
        "line": 110,
        "code": "with pytest.raises(ValueError, match=\"number of PDF\"):",
        "explanation": "Expects rejection for an insufficient document count."
      },
      {
        "line": 111,
        "code": "load_corpus(FIXTURES / \"corpus.json\", FIXTURES, False)",
        "explanation": "Tries the one-document fixture with full mode enabled."
      }
    ],
    "interview": {
      "question": "Can the small test satisfy the full-corpus acceptance criteria?",
      "answer": "No. Full mode requires 3–5 public documents totaling at least 300 physical pages."
    }
  },
  "step:93": {
    "title": "Run the automated validation tests",
    "overview": "The suite now protects both the successful fixture and deliberate mistakes in schema, labels, evidence and source metadata. Run all seventeen cases before considering the benchmark ready for later retrieval work.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the seventeen automated pytest cases."
      }
    ],
    "interview": {
      "question": "Which results are verified separately from the static simulator?",
      "answer": "All seventeen real pytest cases and both real CLI validation commands."
    }
  },
  "step:94": {
    "title": "Inspect the final source and dataset paths",
    "overview": "Finish by inspecting the saved project artifacts. The benchmark labels and original document fingerprints are now fixed; later retrieval lessons may use them without altering this reference dataset.",
    "lines": [
      {
        "code": "find data evals fixtures src tests -maxdepth 2 -type f",
        "explanation": "Lists the authored project artifacts and downloaded inputs."
      }
    ],
    "interview": {
      "question": "Which artifact must stay frozen before later retrieval tuning?",
      "answer": "The exact corpus manifest and labeled evals/qa.jsonl reference dataset."
    }
  },
  "step:95": {
    "title": "Your finished document benchmark",
    "overview": "The benchmark is ready for later retrieval evaluation. The following two local outputs show a small real synthetic fixture and the independently verified full corpus, rather than generated AI results.",
    "lines": [],
    "interview": {
      "question": "Does passing the dataset validator mean retrieval performance is measured?",
      "answer": "No. This project prepares verified reference data; retrieval and evaluation happen in later projects."
    }
  },
  "step:96": {
    "title": "Learning and confidence checklist",
    "overview": "Review the specific benchmark preparation skills you can independently reproduce. Return to the linked lessons when needed; confidence checks are learner-controlled self-assessment, not a measured proficiency score.",
    "lines": [],
    "interview": {
      "question": "Why should the corpus and gold labels remain frozen during later retrieval evaluation?",
      "answer": "They provide a consistent independent benchmark to compare retrieval configurations fairly."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — freeze your RAG benchmark before retrieval",
    "intro": "Before building a RAG search system, create a frozen benchmark that says which documents are in scope, what questions should be answerable, and exactly where their support lives. Validate three public NIST PDFs totaling 366 physical pages and 30 manually labeled questions using a small Python CLI. A real two-page synthetic fixture provides fast local tests.",
    "sections": [
      {
        "title": "Why a benchmark first?",
        "text": "Freeze the corpus, questions, answers and gold file/page evidence now. Later retrieval settings should not define their own evaluation targets."
      },
      {
        "title": "Prerequisites and boundaries",
        "text": "Use Python 3.12, uv, Bash/Git Bash and curl. D01-M18 is a pending knowledge prerequisite intentionally deferred at the learner’s request; this project is independent and does not claim integration. Reuse D01-M21’s locked package workflow and typed JSON foundations. No API key, model, cloud service or retrieval tuning. The browser is a static replay; Python and downloads run locally."
      },
      {
        "title": "Learning roadmap",
        "text": "Choose and fingerprint the public document corpus. → Write frozen single-, multi-page and unanswerable labels. → Create a small synthetic PDF fixture. → Validate the actual corpus and page evidence with Python. → Run positive and negative tests before any retrieval tuning."
      },
      {
        "title": "Quick check",
        "text": "Why build a gold-standard dataset before configuring a retriever?"
      }
    ],
    "interview": {
      "question": "Why build a gold-standard dataset before configuring a retriever?",
      "answer": "It establishes independent reference questions and evidence locations, so retrieval quality can later be measured against a stable benchmark."
    }
  }
};
