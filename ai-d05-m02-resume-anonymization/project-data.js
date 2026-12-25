window.MINI_REPLAY_DATA={
  "revision": "ai-d05-m02-resume-anonymization-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Separate the data models": "#efb675",
    "Recognize and redact identity": "#8aa9ef",
    "Build controlled resume fixtures": "#d2a1e6",
    "Expose a privacy-safe CLI": "#ffab86",
    "Verify the privacy boundary": "#8dbcd0"
  },
  "descriptions": {
    "Package foundations": "Install the versioned upstream reader",
    "Separate the data models": "Private contact and public evidence contracts",
    "Recognize and redact identity": "Two-pass offline rules and explicit review gate",
    "Build controlled resume fixtures": "Fictional contacts in real PDF/DOCX",
    "Expose a privacy-safe CLI": "Safe output and status-only diagnostics",
    "Verify the privacy boundary": "Actual documents, invariance and failure tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Data": "#80bb9c",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Package setup",
    "Data": "Controlled example data",
    "Application": "Local privacy boundary",
    "Testing": "Contract and CLI verification"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Select the package builder",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin the same build backend used by the earlier Python lesson."
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Pin the reader dependency",
          "start": 5,
          "end": 10,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Name our package and depend on the actual prior resume reader."
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Register a command",
          "start": 11,
          "end": 13,
          "highlight": [
            [
              11,
              12
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Expose one local command for a privacy preview."
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Find packages under src",
          "start": 14,
          "end": 16,
          "highlight": [
            [
              14,
              15
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Use the established modular Python source layout."
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Resolve sibling packages",
          "start": 17,
          "end": 21,
          "highlight": [
            [
              17,
              20
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Locate the existing editable packages without copying their code."
        },
        {
          "id": "pyproject.toml#block6",
          "name": "Pin the test dependency",
          "start": 22,
          "end": 23,
          "highlight": [
            [
              22,
              23
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Add the test runner only to the development dependency group."
        }
      ]
    },
    "src/resume_privacy/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/resume_privacy/__init__.py#block1",
          "name": "Record the package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "code",
          "comment": "Mark the small public contract with its initial version identifier."
        }
      ]
    },
    "src/resume_privacy/models.py": {
      "primary": "Separate the data models",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/resume_privacy/models.py#block1",
          "name": "Import dataclass",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Separate the data models",
          "kind": "code",
          "comment": "Choose a standard-library way to group typed fields into records."
        },
        {
          "id": "src/resume_privacy/models.py#block2",
          "name": "Define private contact fields",
          "start": 4,
          "end": 11,
          "highlight": [
            [
              4,
              9
            ]
          ],
          "domain": "Separate the data models",
          "kind": "code",
          "comment": "Separate sensitive contact details from every future evidence object."
        },
        {
          "id": "src/resume_privacy/models.py#block3",
          "name": "Define redacted evidence",
          "start": 12,
          "end": 17,
          "highlight": [
            [
              12,
              15
            ]
          ],
          "domain": "Separate the data models",
          "kind": "code",
          "comment": "Model each sanitized text unit separately from the original raw document."
        },
        {
          "id": "src/resume_privacy/models.py#block4",
          "name": "Bundle the local result",
          "start": 18,
          "end": 22,
          "highlight": [
            [
              18,
              22
            ]
          ],
          "domain": "Separate the data models",
          "kind": "code",
          "comment": "Keep private data and the restricted evidence view together only in memory."
        }
      ]
    },
    "src/resume_privacy/redact.py": {
      "primary": "Recognize and redact identity",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/resume_privacy/redact.py#block1",
          "name": "Import the upstream contract",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              3
            ],
            [
              5,
              6
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Use the earlier Extraction record and our separate local records."
        },
        {
          "id": "src/resume_privacy/redact.py#block2",
          "name": "Recognize labeled contact details",
          "start": 9,
          "end": 12,
          "highlight": [
            [
              9,
              12
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Compile reusable text patterns for common contact fields and links."
        },
        {
          "id": "src/resume_privacy/redact.py#block3",
          "name": "Recognize identity and education",
          "start": 13,
          "end": 17,
          "highlight": [
            [
              13,
              17
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Identify gendered wording and education years without deleting role dates."
        },
        {
          "id": "src/resume_privacy/redact.py#block4",
          "name": "Allow only known source shapes",
          "start": 18,
          "end": 22,
          "highlight": [
            [
              18,
              20
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Restrict evidence lines and source pointers to the supported document format."
        },
        {
          "id": "src/resume_privacy/redact.py#block5",
          "name": "Distinguish phones from dates",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              26
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Filter broad phone patterns by digit count and exclude full role dates."
        },
        {
          "id": "src/resume_privacy/redact.py#block6",
          "name": "Normalize Unicode for matching",
          "start": 29,
          "end": 32,
          "highlight": [
            [
              29,
              30
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Make equivalent compatibility characters consistent before applying local text rules."
        },
        {
          "id": "src/resume_privacy/redact.py#block7",
          "name": "Collect contact fields first",
          "start": 33,
          "end": 38,
          "highlight": [
            [
              33,
              38
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Scan the whole input for labelled contacts before redacting any unit."
        },
        {
          "id": "src/resume_privacy/redact.py#block8",
          "name": "Deduplicate the contact record",
          "start": 39,
          "end": 46,
          "highlight": [
            [
              39,
              44
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Map field labels to their categories and gather inline contacts."
        },
        {
          "id": "src/resume_privacy/redact.py#block9",
          "name": "Mask repeated known values",
          "start": 47,
          "end": 55,
          "highlight": [
            [
              47,
              53
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Use collected names and contact values to redact references in allowed text."
        },
        {
          "id": "src/resume_privacy/redact.py#block10",
          "name": "Mask inline identity patterns",
          "start": 56,
          "end": 62,
          "highlight": [
            [
              56,
              62
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Apply contact and pronoun patterns even if the text contains no label."
        },
        {
          "id": "src/resume_privacy/redact.py#block11",
          "name": "Remove education years selectively",
          "start": 63,
          "end": 67,
          "highlight": [
            [
              63,
              65
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Limit graduation-year removal to education lines instead of deleting every date."
        },
        {
          "id": "src/resume_privacy/redact.py#block12",
          "name": "Begin the two-pass separation",
          "start": 68,
          "end": 74,
          "highlight": [
            [
              68,
              74
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Build a normalized view while preserving the stable upstream source locations."
        },
        {
          "id": "src/resume_privacy/redact.py#block13",
          "name": "Validate locations and skip headers",
          "start": 75,
          "end": 81,
          "highlight": [
            [
              75,
              81
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Validate source pointers before considering text for the public view."
        },
        {
          "id": "src/resume_privacy/redact.py#block14",
          "name": "Reject unsupported lines",
          "start": 82,
          "end": 89,
          "highlight": [
            [
              82,
              89
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Never turn an unknown header or hidden control character into model evidence."
        },
        {
          "id": "src/resume_privacy/redact.py#block15",
          "name": "Create the redacted evidence view",
          "start": 90,
          "end": 98,
          "highlight": [
            [
              90,
              96
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Store only transformed text and require review even when patterns succeed."
        },
        {
          "id": "src/resume_privacy/redact.py#block16",
          "name": "Build a restricted preview",
          "start": 99,
          "end": 102,
          "highlight": [
            [
              99,
              100
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Serialize only the status and redacted evidence, not the whole local record."
        },
        {
          "id": "src/resume_privacy/redact.py#block17",
          "name": "Require local review before export",
          "start": 103,
          "end": 108,
          "highlight": [
            [
              103,
              106
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Expose a separate approval-gated payload for later model integration."
        },
        {
          "id": "src/resume_privacy/redact.py#block18",
          "name": "Check a quote at its locator",
          "start": 109,
          "end": 113,
          "highlight": [
            [
              109,
              113
            ]
          ],
          "domain": "Recognize and redact identity",
          "kind": "code",
          "comment": "Validate a later claim against the exact sanitized evidence text."
        }
      ]
    },
    "src/resume_privacy/demo.py": {
      "primary": "Build controlled resume fixtures",
      "layer": "Data",
      "blocks": [
        {
          "id": "src/resume_privacy/demo.py#block1",
          "name": "Reuse the real fixture writers",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              1
            ],
            [
              3,
              3
            ]
          ],
          "domain": "Build controlled resume fixtures",
          "kind": "code",
          "comment": "Generate contact-bearing documents with the already tested fixture code."
        },
        {
          "id": "src/resume_privacy/demo.py#block2",
          "name": "Author fictional private data",
          "start": 6,
          "end": 13,
          "highlight": [
            [
              6,
              13
            ]
          ],
          "domain": "Build controlled resume fixtures",
          "kind": "code",
          "comment": "Use a fully fictional identity to demonstrate what stays local."
        },
        {
          "id": "src/resume_privacy/demo.py#block3",
          "name": "Add career evidence",
          "start": 14,
          "end": 22,
          "highlight": [
            [
              14,
              20
            ]
          ],
          "domain": "Build controlled resume fixtures",
          "kind": "code",
          "comment": "Add ordinary role dates, skills and repeated identity references to test filtering."
        },
        {
          "id": "src/resume_privacy/demo.py#block4",
          "name": "Generate a real or blocked fixture",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Build controlled resume fixtures",
          "kind": "code",
          "comment": "Create an actual document in the requested format and optionally insert unknown text."
        }
      ]
    },
    "src/resume_privacy/cli.py": {
      "primary": "Expose a privacy-safe CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/resume_privacy/cli.py#block1",
          "name": "Import CLI and privacy utilities",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Prepare argument parsing, temporary files, JSON output and controlled diagnostics."
        },
        {
          "id": "src/resume_privacy/cli.py#block2",
          "name": "Connect the local pipeline",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              11
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Connect the previous extractor to the new privacy boundary."
        },
        {
          "id": "src/resume_privacy/cli.py#block3",
          "name": "Avoid echoing invalid arguments",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              14,
              16
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Replace default parser errors with a fixed message to avoid echoing names."
        },
        {
          "id": "src/resume_privacy/cli.py#block4",
          "name": "Read documents without raw diagnostics",
          "start": 19,
          "end": 25,
          "highlight": [
            [
              19,
              25
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Prevent extractor messages from appearing in the single-process CLI output."
        },
        {
          "id": "src/resume_privacy/cli.py#block5",
          "name": "Return only bounded errors",
          "start": 26,
          "end": 32,
          "highlight": [
            [
              26,
              30
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Convert unexpected extraction errors to fixed status and restore logging afterward."
        },
        {
          "id": "src/resume_privacy/cli.py#block6",
          "name": "Define local CLI subcommands",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Provide preview and synthetic demo commands without adding a model client."
        },
        {
          "id": "src/resume_privacy/cli.py#block7",
          "name": "Choose the source document",
          "start": 41,
          "end": 48,
          "highlight": [
            [
              41,
              48
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Inspect an authorized supplied file or generate a temporary synthetic example."
        },
        {
          "id": "src/resume_privacy/cli.py#block8",
          "name": "Emit safe status and JSON",
          "start": 49,
          "end": 55,
          "highlight": [
            [
              49,
              51
            ],
            [
              54,
              55
            ]
          ],
          "domain": "Expose a privacy-safe CLI",
          "kind": "code",
          "comment": "Print the restricted view and a fixed diagnostic without exporting private records."
        }
      ]
    },
    "tests/test_privacy.py": {
      "primary": "Verify the privacy boundary",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_privacy.py#block1",
          "name": "Import testing and real contracts",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              3
            ],
            [
              5,
              8
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Use pytest together with actual upstream extraction and local separation functions."
        },
        {
          "id": "tests/test_privacy.py#block2",
          "name": "Define the protected fixture strings",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Point to the actual prior corpus and list sensitive fictional values for assertions."
        },
        {
          "id": "tests/test_privacy.py#block3",
          "name": "Construct small typed fixtures",
          "start": 16,
          "end": 20,
          "highlight": [
            [
              16,
              18
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Make in-memory extraction records for focused edge cases without creating new documents."
        },
        {
          "id": "tests/test_privacy.py#block4",
          "name": "Test actual contact-bearing files",
          "start": 21,
          "end": 26,
          "highlight": [
            [
              21,
              26
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Run PDF and DOCX through the real reader and verify the private record."
        },
        {
          "id": "tests/test_privacy.py#block5",
          "name": "Verify the remaining private contact fields",
          "start": 27,
          "end": 29,
          "highlight": [
            [
              27,
              29
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Check contact information is captured separately in the private typed record."
        },
        {
          "id": "tests/test_privacy.py#block6",
          "name": "Assert the downstream shape",
          "start": 30,
          "end": 37,
          "highlight": [
            [
              30,
              35
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Check that an approved payload excludes private strings but retains career evidence."
        },
        {
          "id": "tests/test_privacy.py#block7",
          "name": "Reuse all previous resumes",
          "start": 38,
          "end": 46,
          "highlight": [
            [
              38,
              44
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Run the current privacy layer against every existing synthetic resume file."
        },
        {
          "id": "tests/test_privacy.py#block8",
          "name": "Block previous invalid documents",
          "start": 47,
          "end": 51,
          "highlight": [
            [
              47,
              49
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Exercise the same blank, scanned and corrupt samples as the first lesson."
        },
        {
          "id": "tests/test_privacy.py#block9",
          "name": "Test repeated personal references",
          "start": 52,
          "end": 59,
          "highlight": [
            [
              52,
              57
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Prove that contact values repeated inside bullets are masked in fixture output."
        },
        {
          "id": "tests/test_privacy.py#block10",
          "name": "Distinguish dates in tests",
          "start": 60,
          "end": 67,
          "highlight": [
            [
              60,
              65
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Check full employment dates and remove education years in the same record."
        },
        {
          "id": "tests/test_privacy.py#block11",
          "name": "Compare identity-only variants",
          "start": 68,
          "end": 73,
          "highlight": [
            [
              68,
              71
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Verify a narrow controlled identity change does not alter redacted preview evidence."
        },
        {
          "id": "tests/test_privacy.py#block12",
          "name": "Test the fail-closed policy",
          "start": 74,
          "end": 82,
          "highlight": [
            [
              74,
              80
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Use unsupported headings, malformed labels and hidden controls to verify withholding."
        },
        {
          "id": "tests/test_privacy.py#block13",
          "name": "Test approval and provenance",
          "start": 83,
          "end": 87,
          "highlight": [
            [
              83,
              87
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Test the separate review gate and exact quote validation at a real locator."
        },
        {
          "id": "tests/test_privacy.py#block14",
          "name": "Validate exact evidence quotes",
          "start": 88,
          "end": 93,
          "highlight": [
            [
              88,
              91
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Use the approved test payload to check both authentic and invalid quotes."
        },
        {
          "id": "tests/test_privacy.py#block15",
          "name": "Test private debug representations",
          "start": 94,
          "end": 99,
          "highlight": [
            [
              94,
              97
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Check that ordinary record repr does not accidentally expose known values."
        },
        {
          "id": "tests/test_privacy.py#block16",
          "name": "Test structural locator validation",
          "start": 100,
          "end": 104,
          "highlight": [
            [
              100,
              102
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Reject an identifying string that has been placed into an evidence locator."
        },
        {
          "id": "tests/test_privacy.py#block17",
          "name": "Test invalid-file CLI diagnostics",
          "start": 105,
          "end": 114,
          "highlight": [
            [
              105,
              112
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Run the actual installed command with a corrupt document containing private details."
        },
        {
          "id": "tests/test_privacy.py#block18",
          "name": "Test successful CLI output",
          "start": 115,
          "end": 124,
          "highlight": [
            [
              115,
              122
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Verify the CLI sends only the intended preview and constant status diagnostic."
        },
        {
          "id": "tests/test_privacy.py#block19",
          "name": "Test malformed command arguments",
          "start": 125,
          "end": 128,
          "highlight": [
            [
              125,
              128
            ]
          ],
          "domain": "Verify the privacy boundary",
          "kind": "code",
          "comment": "Verify invalid command arguments cannot be echoed through parser diagnostics."
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Package foundations",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5",
        "pyproject.toml#block6",
        "src/resume_privacy/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Separate the data models",
      "ids": [
        "src/resume_privacy/models.py#block1",
        "src/resume_privacy/models.py#block2",
        "src/resume_privacy/models.py#block3",
        "src/resume_privacy/models.py#block4"
      ]
    },
    {
      "name": "03 · Recognize and redact identity",
      "ids": [
        "src/resume_privacy/redact.py#block1",
        "src/resume_privacy/redact.py#block2",
        "src/resume_privacy/redact.py#block3",
        "src/resume_privacy/redact.py#block4",
        "src/resume_privacy/redact.py#block5",
        "src/resume_privacy/redact.py#block6",
        "src/resume_privacy/redact.py#block7",
        "src/resume_privacy/redact.py#block8",
        "src/resume_privacy/redact.py#block9",
        "src/resume_privacy/redact.py#block10",
        "src/resume_privacy/redact.py#block11",
        "src/resume_privacy/redact.py#block12",
        "src/resume_privacy/redact.py#block13",
        "src/resume_privacy/redact.py#block14",
        "src/resume_privacy/redact.py#block15",
        "src/resume_privacy/redact.py#block16",
        "src/resume_privacy/redact.py#block17",
        "src/resume_privacy/redact.py#block18"
      ]
    },
    {
      "name": "04 · Build controlled resume fixtures",
      "ids": [
        "src/resume_privacy/demo.py#block1",
        "src/resume_privacy/demo.py#block2",
        "src/resume_privacy/demo.py#block3",
        "src/resume_privacy/demo.py#block4"
      ]
    },
    {
      "name": "05 · Expose a privacy-safe CLI",
      "ids": [
        "src/resume_privacy/cli.py#block1",
        "src/resume_privacy/cli.py#block2",
        "src/resume_privacy/cli.py#block3",
        "src/resume_privacy/cli.py#block4",
        "src/resume_privacy/cli.py#block5",
        "src/resume_privacy/cli.py#block6",
        "src/resume_privacy/cli.py#block7",
        "src/resume_privacy/cli.py#block8"
      ]
    },
    {
      "name": "06 · Verify the privacy boundary",
      "ids": [
        "tests/test_privacy.py#block1",
        "tests/test_privacy.py#block2",
        "tests/test_privacy.py#block3",
        "tests/test_privacy.py#block4",
        "tests/test_privacy.py#block5",
        "tests/test_privacy.py#block6",
        "tests/test_privacy.py#block7",
        "tests/test_privacy.py#block8",
        "tests/test_privacy.py#block9",
        "tests/test_privacy.py#block10",
        "tests/test_privacy.py#block11",
        "tests/test_privacy.py#block12",
        "tests/test_privacy.py#block13",
        "tests/test_privacy.py#block14",
        "tests/test_privacy.py#block15",
        "tests/test_privacy.py#block16",
        "tests/test_privacy.py#block17",
        "tests/test_privacy.py#block18",
        "tests/test_privacy.py#block19"
      ]
    }
  ],
  "sections": [
    [
      "Build the privacy layer",
      [
        "Package foundations",
        "Separate the data models",
        "Recognize and redact identity",
        "Build controlled resume fixtures",
        "Expose a privacy-safe CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify the privacy boundary"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate your practice checkout",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: path to your practice Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the project folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d05-m02-resume-anonymization/project",
      "output": "Expected: directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d05-m02-resume-anonymization/project",
      "output": "Expected: inside ai-d05-m02-resume-anonymization/project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Python 3.12.16 (verified locally; patch versions may differ)."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "uv 0.13.15 (tested version; see README)."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Inspect the empty workspace",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected: .  .."
    },
    {
      "id": "step:7",
      "kind": "file",
      "title": "Create pyproject.toml",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:8",
      "kind": "block",
      "title": "Select the package builder",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Pin the reader dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Register a command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Find packages under src",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Resolve sibling packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresume-extract = { path = \"../../ai-d05-m01-resume-dataset-extractor/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin the test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block6",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresume-extract = { path = \"../../ai-d05-m01-resume-dataset-extractor/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "setup",
      "title": "Create the Python package directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/resume_privacy",
      "output": "Expected: source directory created."
    },
    {
      "id": "step:15",
      "kind": "file",
      "title": "Create __init__.py",
      "path": "src/resume_privacy/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/resume_privacy/__init__.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Record the package version",
      "path": "src/resume_privacy/__init__.py",
      "blockId": "src/resume_privacy/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:17",
      "kind": "file",
      "title": "Create models.py",
      "path": "src/resume_privacy/models.py",
      "blockId": null,
      "phase": "02 · Separate the data models",
      "snapshot": "",
      "command": "touch src/resume_privacy/models.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Import dataclass",
      "path": "src/resume_privacy/models.py",
      "blockId": "src/resume_privacy/models.py#block1",
      "phase": "02 · Separate the data models",
      "snapshot": "from dataclasses import dataclass\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define private contact fields",
      "path": "src/resume_privacy/models.py",
      "blockId": "src/resume_privacy/models.py#block2",
      "phase": "02 · Separate the data models",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True, repr=False)\nclass ContactInfo:\n    names: tuple[str, ...] = ()\n    emails: tuple[str, ...] = ()\n    phones: tuple[str, ...] = ()\n    addresses: tuple[str, ...] = ()\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define redacted evidence",
      "path": "src/resume_privacy/models.py",
      "blockId": "src/resume_privacy/models.py#block3",
      "phase": "02 · Separate the data models",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True, repr=False)\nclass ContactInfo:\n    names: tuple[str, ...] = ()\n    emails: tuple[str, ...] = ()\n    phones: tuple[str, ...] = ()\n    addresses: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass RedactedEvidence:\n    locator: str\n    text: str\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Bundle the local result",
      "path": "src/resume_privacy/models.py",
      "blockId": "src/resume_privacy/models.py#block4",
      "phase": "02 · Separate the data models",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True, repr=False)\nclass ContactInfo:\n    names: tuple[str, ...] = ()\n    emails: tuple[str, ...] = ()\n    phones: tuple[str, ...] = ()\n    addresses: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass RedactedEvidence:\n    locator: str\n    text: str\n\n\n@dataclass(frozen=True, repr=False)\nclass Separation:\n    contact: ContactInfo\n    evidence: tuple[RedactedEvidence, ...]\n    status: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "file",
      "title": "Create redact.py",
      "path": "src/resume_privacy/redact.py",
      "blockId": null,
      "phase": "03 · Recognize and redact identity",
      "snapshot": "",
      "command": "touch src/resume_privacy/redact.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Import the upstream contract",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block1",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Recognize labeled contact details",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block2",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Recognize identity and education",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block3",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Allow only known source shapes",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block4",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Distinguish phones from dates",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block5",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Normalize Unicode for matching",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block6",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Collect contact fields first",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block7",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Deduplicate the contact record",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block8",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Mask repeated known values",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block9",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Mask inline identity patterns",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block10",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Remove education years selectively",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block11",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Begin the two-pass separation",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block12",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Validate locations and skip headers",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block13",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Reject unsupported lines",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block14",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Create the redacted evidence view",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block15",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Build a restricted preview",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block16",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\ndef preview(result: Separation) -> dict:\n    return {\"status\": result.status, \"evidence\": [asdict(item) for item in result.evidence]}\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Require local review before export",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block17",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\ndef preview(result: Separation) -> dict:\n    return {\"status\": result.status, \"evidence\": [asdict(item) for item in result.evidence]}\n\n\ndef approved_payload(result: Separation, *, reviewed: bool = False) -> dict:\n    if result.status != \"review_required\" or reviewed is not True:\n        raise ValueError(\"Local privacy review required.\")\n    return {\"evidence\": [asdict(item) for item in result.evidence]}\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Check a quote at its locator",
      "path": "src/resume_privacy/redact.py",
      "blockId": "src/resume_privacy/redact.py#block18",
      "phase": "03 · Recognize and redact identity",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\ndef preview(result: Separation) -> dict:\n    return {\"status\": result.status, \"evidence\": [asdict(item) for item in result.evidence]}\n\n\ndef approved_payload(result: Separation, *, reviewed: bool = False) -> dict:\n    if result.status != \"review_required\" or reviewed is not True:\n        raise ValueError(\"Local privacy review required.\")\n    return {\"evidence\": [asdict(item) for item in result.evidence]}\n\n\ndef quote_exists(payload: dict, locator: str, quote: str) -> bool:\n    return bool(quote.strip()) and any(\n        item[\"locator\"] == locator and quote in item[\"text\"]\n        for item in payload[\"evidence\"]\n    )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "file",
      "title": "Create demo.py",
      "path": "src/resume_privacy/demo.py",
      "blockId": null,
      "phase": "04 · Build controlled resume fixtures",
      "snapshot": "",
      "command": "touch src/resume_privacy/demo.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Reuse the real fixture writers",
      "path": "src/resume_privacy/demo.py",
      "blockId": "src/resume_privacy/demo.py#block1",
      "phase": "04 · Build controlled resume fixtures",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Author fictional private data",
      "path": "src/resume_privacy/demo.py",
      "blockId": "src/resume_privacy/demo.py#block2",
      "phase": "04 · Build controlled resume fixtures",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\nLINES = [\n    \"Name: Avery Example\",\n    \"Email: avery@example.invalid\",\n    \"Phone: +1 (512) 555-0100\",\n    \"Address: 42 Fiction Lane\",\n    \"Pronouns: she/her\",\n    \"Photo: portrait of a woman\",\n    \"Title: Python Developer\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Add career evidence",
      "path": "src/resume_privacy/demo.py",
      "blockId": "src/resume_privacy/demo.py#block3",
      "phase": "04 · Build controlled resume fixtures",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\nLINES = [\n    \"Name: Avery Example\",\n    \"Email: avery@example.invalid\",\n    \"Phone: +1 (512) 555-0100\",\n    \"Address: 42 Fiction Lane\",\n    \"Pronouns: she/her\",\n    \"Photo: portrait of a woman\",\n    \"Title: Python Developer\",\n    \"Company: Demo Studio\",\n    \"Dates: 2022-01 to 2025-06\",\n    \"Skills: Python, SQL\",\n    \"Education: Demo College, 2019\",\n    \"- She built an inventory tool.\",\n    \"- Contact avery@example.invalid for details.\",\n]\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Generate a real or blocked fixture",
      "path": "src/resume_privacy/demo.py",
      "blockId": "src/resume_privacy/demo.py#block4",
      "phase": "04 · Build controlled resume fixtures",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\nLINES = [\n    \"Name: Avery Example\",\n    \"Email: avery@example.invalid\",\n    \"Phone: +1 (512) 555-0100\",\n    \"Address: 42 Fiction Lane\",\n    \"Pronouns: she/her\",\n    \"Photo: portrait of a woman\",\n    \"Title: Python Developer\",\n    \"Company: Demo Studio\",\n    \"Dates: 2022-01 to 2025-06\",\n    \"Skills: Python, SQL\",\n    \"Education: Demo College, 2019\",\n    \"- She built an inventory tool.\",\n    \"- Contact avery@example.invalid for details.\",\n]\n\n\ndef make_demo(path: Path, blocked: bool = False) -> None:\n    lines = LINES + ([\"Unrecognized private heading\"] if blocked else [])\n    if path.suffix == \".pdf\":\n        write_pdf(path, lines)\n    else:\n        write_docx(path, lines)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "file",
      "title": "Create cli.py",
      "path": "src/resume_privacy/cli.py",
      "blockId": null,
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "",
      "command": "touch src/resume_privacy/cli.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Import CLI and privacy utilities",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block1",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Connect the local pipeline",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block2",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Avoid echoing invalid arguments",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block3",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Read documents without raw diagnostics",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block4",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Return only bounded errors",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block5",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Define local CLI subcommands",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block6",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\ndef main() -> int:\n    parser = PrivateParser(description=\"Local resume privacy preview; never sends data.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    file = sub.add_parser(\"preview\")\n    file.add_argument(\"path\", type=Path)\n    demo = sub.add_parser(\"demo\")\n    demo.add_argument(\"format\", choices=[\"pdf\", \"docx\", \"blocked\"])\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Choose the source document",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block7",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\ndef main() -> int:\n    parser = PrivateParser(description=\"Local resume privacy preview; never sends data.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    file = sub.add_parser(\"preview\")\n    file.add_argument(\"path\", type=Path)\n    demo = sub.add_parser(\"demo\")\n    demo.add_argument(\"format\", choices=[\"pdf\", \"docx\", \"blocked\"])\n    args = parser.parse_args()\n    if args.command == \"preview\":\n        output = inspect(args.path)\n    else:\n        with TemporaryDirectory() as folder:\n            suffix = \"pdf\" if args.format == \"pdf\" else \"docx\"\n            path = Path(folder) / f\"fixture.{suffix}\"\n            make_demo(path, blocked=args.format == \"blocked\")\n            output = inspect(path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Emit safe status and JSON",
      "path": "src/resume_privacy/cli.py",
      "blockId": "src/resume_privacy/cli.py#block8",
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\ndef main() -> int:\n    parser = PrivateParser(description=\"Local resume privacy preview; never sends data.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    file = sub.add_parser(\"preview\")\n    file.add_argument(\"path\", type=Path)\n    demo = sub.add_parser(\"demo\")\n    demo.add_argument(\"format\", choices=[\"pdf\", \"docx\", \"blocked\"])\n    args = parser.parse_args()\n    if args.command == \"preview\":\n        output = inspect(args.path)\n    else:\n        with TemporaryDirectory() as folder:\n            suffix = \"pdf\" if args.format == \"pdf\" else \"docx\"\n            path = Path(folder) / f\"fixture.{suffix}\"\n            make_demo(path, blocked=args.format == \"blocked\")\n            output = inspect(path)\n    print(json.dumps(output, indent=2, ensure_ascii=False))\n    logging.warning(\"Local preview status: %s\", output[\"status\"])\n    return 1 if output[\"status\"] == \"blocked\" else 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "setup",
      "title": "Install the pinned package",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed resume-privacy 0.1.0, resume-extract 0.1.0 and locked dependencies."
    },
    {
      "id": "step:56",
      "kind": "setup",
      "title": "Inspect the package configuration",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresume-extract = { path = \"../../ai-d05-m01-resume-dataset-extractor/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:57",
      "kind": "setup",
      "title": "Find the Python source files",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": null,
      "command": "find src -name \"*.py\"",
      "output": "Expected:\nsrc/resume_privacy/__init__.py\nsrc/resume_privacy/models.py\nsrc/resume_privacy/redact.py\nsrc/resume_privacy/demo.py\nsrc/resume_privacy/cli.py"
    },
    {
      "id": "step:58",
      "kind": "setup",
      "title": "Preview a contact-bearing PDF",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": null,
      "command": "uv run --locked resume-privacy demo pdf",
      "output": "{\n  \"status\": \"review_required\",\n  \"evidence\": [\n    {\n      \"locator\": \"page:1\",\n      \"text\": \"Title: Python Developer\\nCompany: Demo Studio\\nDates: 2022-01 to 2025-06\\nSkills: Python, SQL\\nEducation: Demo College, [redacted]\\n- [redacted] built an inventory tool.\\n- Contact [redacted] for details.\"\n    }\n  ]\n}\nWARNING:root:Local preview status: review_required\nExit 0"
    },
    {
      "id": "step:59",
      "kind": "setup",
      "title": "Preview contact-bearing Word paragraphs",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": null,
      "command": "uv run --locked resume-privacy demo docx",
      "output": "{\n  \"status\": \"review_required\",\n  \"evidence\": [\n    {\n      \"locator\": \"paragraph:7\",\n      \"text\": \"Title: Python Developer\"\n    },\n    {\n      \"locator\": \"paragraph:8\",\n      \"text\": \"Company: Demo Studio\"\n    },\n    {\n      \"locator\": \"paragraph:9\",\n      \"text\": \"Dates: 2022-01 to 2025-06\"\n    },\n    {\n      \"locator\": \"paragraph:10\",\n      \"text\": \"Skills: Python, SQL\"\n    },\n    {\n      \"locator\": \"paragraph:11\",\n      \"text\": \"Education: Demo College, [redacted]\"\n    },\n    {\n      \"locator\": \"paragraph:12\",\n      \"text\": \"- [redacted] built an inventory tool.\"\n    },\n    {\n      \"locator\": \"paragraph:13\",\n      \"text\": \"- Contact [redacted] for details.\"\n    }\n  ]\n}\nWARNING:root:Local preview status: review_required\nExit 0"
    },
    {
      "id": "step:60",
      "kind": "setup",
      "title": "Withhold an unsupported document",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose a privacy-safe CLI",
      "snapshot": null,
      "command": "uv run --locked resume-privacy demo blocked",
      "output": "{\n  \"status\": \"blocked\",\n  \"evidence\": []\n}\nWARNING:root:Local preview status: blocked\nExit 1"
    },
    {
      "id": "step:61",
      "kind": "setup",
      "title": "Create a tests directory",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the privacy boundary",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests directory created."
    },
    {
      "id": "step:62",
      "kind": "file",
      "title": "Create test_privacy.py",
      "path": "tests/test_privacy.py",
      "blockId": null,
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "",
      "command": "touch tests/test_privacy.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Import testing and real contracts",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block1",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Define the protected fixture strings",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block2",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Construct small typed fixtures",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block3",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Test actual contact-bearing files",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block4",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Verify the remaining private contact fields",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block5",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Assert the downstream shape",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block6",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Reuse all previous resumes",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block7",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Block previous invalid documents",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block8",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Test repeated personal references",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block9",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Distinguish dates in tests",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block10",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Compare identity-only variants",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block11",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Test the fail-closed policy",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block12",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Test approval and provenance",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block13",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Validate exact evidence quotes",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block14",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Test private debug representations",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block15",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Test structural locator validation",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block16",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Test invalid-file CLI diagnostics",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block17",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\ndef test_cli_no_private_diagnostics(tmp_path):\n    path = tmp_path / \"Avery Example.pdf\"\n    path.write_bytes(b\"Not a PDF; Avery Example, avery@example.invalid\")\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=False)\n    assert process.returncode == 1\n    assert json.loads(process.stdout) == {\"status\": \"blocked\", \"evidence\": []}\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Test successful CLI output",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block18",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\ndef test_cli_no_private_diagnostics(tmp_path):\n    path = tmp_path / \"Avery Example.pdf\"\n    path.write_bytes(b\"Not a PDF; Avery Example, avery@example.invalid\")\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=False)\n    assert process.returncode == 1\n    assert json.loads(process.stdout) == {\"status\": \"blocked\", \"evidence\": []}\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n\n\ndef test_cli_only_allowlisted_output(tmp_path):\n    path = tmp_path / \"Avery Example.docx\"\n    make_demo(path)\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=True)\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n    assert \"Local preview status: review_required\" in process.stderr\n    assert set(json.loads(process.stdout)) == {\"status\", \"evidence\"}\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Test malformed command arguments",
      "path": "tests/test_privacy.py",
      "blockId": "tests/test_privacy.py#block19",
      "phase": "06 · Verify the privacy boundary",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\ndef test_cli_no_private_diagnostics(tmp_path):\n    path = tmp_path / \"Avery Example.pdf\"\n    path.write_bytes(b\"Not a PDF; Avery Example, avery@example.invalid\")\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=False)\n    assert process.returncode == 1\n    assert json.loads(process.stdout) == {\"status\": \"blocked\", \"evidence\": []}\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n\n\ndef test_cli_only_allowlisted_output(tmp_path):\n    path = tmp_path / \"Avery Example.docx\"\n    make_demo(path)\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=True)\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n    assert \"Local preview status: review_required\" in process.stderr\n    assert set(json.loads(process.stdout)) == {\"status\", \"evidence\"}\n\n\ndef test_cli_invalid_argument_never_echoed():\n    process = subprocess.run([\"resume-privacy\", \"Avery Example\"], capture_output=True, text=True)\n    assert process.returncode == 2\n    assert \"Avery\" not in process.stderr\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Run the complete privacy test suite",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the privacy boundary",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": ".........................................                                [100%]\n41 passed in 1.43s"
    },
    {
      "id": "step:83",
      "kind": "result",
      "title": "Your finished local resume privacy boundary",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "08 · Confidence review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "src/resume_privacy/redact.py#block1",
      "to": "pyproject.toml#block2",
      "evidence": "redact.py imports Extraction from the installed resume-extract package."
    },
    {
      "from": "src/resume_privacy/redact.py#block7",
      "to": "src/resume_privacy/models.py#block2",
      "evidence": "collect returns the private ContactInfo model."
    },
    {
      "from": "src/resume_privacy/redact.py#block9",
      "to": "src/resume_privacy/redact.py#block7",
      "evidence": "replace_known receives the contact object collected before redaction."
    },
    {
      "from": "src/resume_privacy/redact.py#block10",
      "to": "src/resume_privacy/redact.py#block9",
      "evidence": "redact_line calls replace_known before masking inline patterns."
    },
    {
      "from": "src/resume_privacy/redact.py#block15",
      "to": "src/resume_privacy/redact.py#block10",
      "evidence": "separate calls redact_line for each allowed line."
    },
    {
      "from": "src/resume_privacy/redact.py#block15",
      "to": "src/resume_privacy/models.py#block3",
      "evidence": "separate builds RedactedEvidence records."
    },
    {
      "from": "src/resume_privacy/redact.py#block15",
      "to": "src/resume_privacy/models.py#block4",
      "evidence": "separate returns the Separation record."
    },
    {
      "from": "src/resume_privacy/redact.py#block16",
      "to": "src/resume_privacy/models.py#block4",
      "evidence": "preview serializes only status and redacted evidence fields."
    },
    {
      "from": "src/resume_privacy/redact.py#block17",
      "to": "src/resume_privacy/models.py#block4",
      "evidence": "approved_payload checks the local Separation status before returning evidence."
    },
    {
      "from": "src/resume_privacy/redact.py#block18",
      "to": "src/resume_privacy/redact.py#block17",
      "evidence": "quote_exists reads the evidence list produced by approved_payload."
    },
    {
      "from": "src/resume_privacy/demo.py#block4",
      "to": "src/resume_privacy/demo.py#block2",
      "evidence": "make_demo consumes the LINES fixture."
    },
    {
      "from": "src/resume_privacy/cli.py#block4",
      "to": "src/resume_privacy/redact.py#block12",
      "evidence": "inspect invokes separate on the actual extracted document."
    },
    {
      "from": "src/resume_privacy/cli.py#block5",
      "to": "src/resume_privacy/redact.py#block16",
      "evidence": "inspect returns preview(result) on successful separation."
    },
    {
      "from": "src/resume_privacy/cli.py#block7",
      "to": "src/resume_privacy/demo.py#block4",
      "evidence": "main calls make_demo for synthetic input."
    },
    {
      "from": "src/resume_privacy/cli.py#block7",
      "to": "src/resume_privacy/cli.py#block4",
      "evidence": "main calls inspect on preview and demo inputs."
    },
    {
      "from": "pyproject.toml#block3",
      "to": "src/resume_privacy/cli.py#block6",
      "evidence": "The console entrypoint targets resume_privacy.cli:main."
    },
    {
      "from": "tests/test_privacy.py#block4",
      "to": "src/resume_privacy/demo.py#block4",
      "evidence": "test_real_documents calls make_demo to create actual fixtures."
    },
    {
      "from": "tests/test_privacy.py#block14",
      "to": "src/resume_privacy/redact.py#block18",
      "evidence": "The assertions exercise quote_exists with true and false locators and text."
    },
    {
      "from": "tests/test_privacy.py#block17",
      "to": "src/resume_privacy/cli.py#block5",
      "evidence": "The installed CLI test checks inspect’s blocked output and diagnostics."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {},
  "legacyIdMap": {}
};
