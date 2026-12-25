window.MINI_REPLAY_DATA = {
  "revision": "ai-d05-m01-resume-dataset-extractor-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Design synthetic fixtures": "#efb675",
    "Generate document files": "#8aa9ef",
    "Preserve evidence": "#d2a1e6",
    "Expose local CLI": "#ffab86",
    "Verify extraction": "#8dbcd0"
  },
  "descriptions": {
    "Package foundations": "Pinned package and entry point",
    "Design synthetic fixtures": "Controlled benchmark before processing",
    "Generate document files": "Real PDF and DOCX fixture generation",
    "Preserve evidence": "Stable text and provenance",
    "Expose local CLI": "Installed local JSON interface",
    "Verify extraction": "Actual test and runtime validation"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Data": "#80bb9c",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Package setup",
    "Data": "Synthetic fixtures and gold references",
    "Application": "Document generator and extractor",
    "Testing": "Local validation"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Choose a build backend",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Choose a build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Name the Python package",
          "start": 4,
          "end": 8,
          "highlight": [
            [
              5,
              8
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Name the Python package"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Pin document libraries",
          "start": 9,
          "end": 12,
          "highlight": [
            [
              9,
              12
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin document libraries"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Pin image, XML and earlier ingestion dependencies",
          "start": 13,
          "end": 16,
          "highlight": [
            [
              13,
              16
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin image, XML and earlier ingestion dependencies"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the console command",
          "start": 17,
          "end": 19,
          "highlight": [
            [
              18,
              19
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Register the console command"
        },
        {
          "id": "pyproject.toml#block6",
          "name": "Configure source discovery",
          "start": 20,
          "end": 22,
          "highlight": [
            [
              21,
              22
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Configure source discovery"
        },
        {
          "id": "pyproject.toml#block7",
          "name": "Reuse the actual Day 02 packages",
          "start": 23,
          "end": 26,
          "highlight": [
            [
              24,
              26
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Reuse the actual Day 02 packages"
        },
        {
          "id": "pyproject.toml#block8",
          "name": "Pin the test runner",
          "start": 27,
          "end": 29,
          "highlight": [
            [
              28,
              29
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin the test runner"
        }
      ]
    },
    "src/resume_extract/__init__.py": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "src/resume_extract/__init__.py#block1",
          "name": "Expose the package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "type",
          "comment": "Expose the package version"
        }
      ]
    },
    "data/profiles.tsv": {
      "primary": "Design synthetic fixtures",
      "layer": "Data",
      "blocks": [
        {
          "id": "data/profiles.tsv#block1",
          "name": "Define synthetic profiles columns",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "config",
          "comment": "Define synthetic profiles columns"
        },
        {
          "id": "data/profiles.tsv#block2",
          "name": "Author synthetic profiles R01–R05",
          "start": 2,
          "end": 6,
          "highlight": [
            [
              2,
              6
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author synthetic profiles R01–R05"
        },
        {
          "id": "data/profiles.tsv#block3",
          "name": "Author synthetic profiles R06–R10",
          "start": 7,
          "end": 11,
          "highlight": [
            [
              7,
              11
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author synthetic profiles R06–R10"
        },
        {
          "id": "data/profiles.tsv#block4",
          "name": "Author synthetic profiles R11–R15",
          "start": 12,
          "end": 16,
          "highlight": [
            [
              12,
              16
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author synthetic profiles R11–R15"
        },
        {
          "id": "data/profiles.tsv#block5",
          "name": "Author synthetic profiles R16–R20",
          "start": 17,
          "end": 21,
          "highlight": [
            [
              17,
              21
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author synthetic profiles R16–R20"
        }
      ]
    },
    "data/jd-data-engineer.txt": {
      "primary": "Design synthetic fixtures",
      "layer": "Data",
      "blocks": [
        {
          "id": "data/jd-data-engineer.txt#block1",
          "name": "Author the Data Engineer JD",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author the Data Engineer JD"
        }
      ]
    },
    "data/jd-backend-developer.txt": {
      "primary": "Design synthetic fixtures",
      "layer": "Data",
      "blocks": [
        {
          "id": "data/jd-backend-developer.txt#block1",
          "name": "Author the Backend Developer JD",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author the Backend Developer JD"
        }
      ]
    },
    "evals/gold.tsv": {
      "primary": "Design synthetic fixtures",
      "layer": "Data",
      "blocks": [
        {
          "id": "evals/gold.tsv#block1",
          "name": "Define gold labels columns",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "config",
          "comment": "Define gold labels columns"
        },
        {
          "id": "evals/gold.tsv#block2",
          "name": "Author gold labels R01–R05",
          "start": 2,
          "end": 6,
          "highlight": [
            [
              2,
              6
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author gold labels R01–R05"
        },
        {
          "id": "evals/gold.tsv#block3",
          "name": "Author gold labels R06–R10",
          "start": 7,
          "end": 11,
          "highlight": [
            [
              7,
              11
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author gold labels R06–R10"
        },
        {
          "id": "evals/gold.tsv#block4",
          "name": "Author gold labels R11–R15",
          "start": 12,
          "end": 16,
          "highlight": [
            [
              12,
              16
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author gold labels R11–R15"
        }
      ]
    },
    "evals/manual-fit.tsv": {
      "primary": "Design synthetic fixtures",
      "layer": "Data",
      "blocks": [
        {
          "id": "evals/manual-fit.tsv#block1",
          "name": "Define document-fit order columns",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "config",
          "comment": "Define document-fit order columns"
        },
        {
          "id": "evals/manual-fit.tsv#block2",
          "name": "Author document-fit order R09–R08",
          "start": 2,
          "end": 6,
          "highlight": [
            [
              2,
              6
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author document-fit order R09–R08"
        },
        {
          "id": "evals/manual-fit.tsv#block3",
          "name": "Author document-fit order R01–R04",
          "start": 7,
          "end": 11,
          "highlight": [
            [
              7,
              11
            ]
          ],
          "domain": "Design synthetic fixtures",
          "kind": "declaration",
          "comment": "Author document-fit order R01–R04"
        }
      ]
    },
    "src/resume_extract/fixtures.py": {
      "primary": "Generate document files",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/resume_extract/fixtures.py#block1",
          "name": "Import fixture writing tools",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Generate document files",
          "kind": "import",
          "comment": "Import fixture writing tools"
        },
        {
          "id": "src/resume_extract/fixtures.py#block2",
          "name": "Read authored profile rows",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Read authored profile rows"
        },
        {
          "id": "src/resume_extract/fixtures.py#block3",
          "name": "Render resume identity and dates",
          "start": 14,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Render resume identity and dates"
        },
        {
          "id": "src/resume_extract/fixtures.py#block4",
          "name": "Render skills and accomplishments",
          "start": 22,
          "end": 24,
          "highlight": [
            [
              22,
              24
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Render skills and accomplishments"
        },
        {
          "id": "src/resume_extract/fixtures.py#block5",
          "name": "Create PDF canvas and page breaks",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              27,
              31
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Create PDF canvas and page breaks"
        },
        {
          "id": "src/resume_extract/fixtures.py#block6",
          "name": "Place and save PDF text",
          "start": 32,
          "end": 38,
          "highlight": [
            [
              32,
              38
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Place and save PDF text"
        },
        {
          "id": "src/resume_extract/fixtures.py#block7",
          "name": "Create Word paragraphs",
          "start": 39,
          "end": 44,
          "highlight": [
            [
              41,
              44
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Create Word paragraphs"
        },
        {
          "id": "src/resume_extract/fixtures.py#block8",
          "name": "Generate a table layout",
          "start": 45,
          "end": 49,
          "highlight": [
            [
              45,
              49
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Generate a table layout"
        },
        {
          "id": "src/resume_extract/fixtures.py#block9",
          "name": "Prepare empty and scanned fixtures",
          "start": 50,
          "end": 56,
          "highlight": [
            [
              52,
              56
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Prepare empty and scanned fixtures"
        },
        {
          "id": "src/resume_extract/fixtures.py#block10",
          "name": "Finish scan and corrupt documents",
          "start": 57,
          "end": 62,
          "highlight": [
            [
              57,
              62
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Finish scan and corrupt documents"
        },
        {
          "id": "src/resume_extract/fixtures.py#block11",
          "name": "Validate the dataset IDs",
          "start": 63,
          "end": 72,
          "highlight": [
            [
              65,
              72
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Validate the dataset IDs"
        },
        {
          "id": "src/resume_extract/fixtures.py#block12",
          "name": "Validate formats and create the output folder",
          "start": 73,
          "end": 78,
          "highlight": [
            [
              73,
              78
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Validate formats and create the output folder"
        },
        {
          "id": "src/resume_extract/fixtures.py#block13",
          "name": "Generate the complete corpus",
          "start": 79,
          "end": 86,
          "highlight": [
            [
              79,
              86
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Generate the complete corpus"
        },
        {
          "id": "src/resume_extract/fixtures.py#block14",
          "name": "Return the synthetic resume count",
          "start": 87,
          "end": 87,
          "highlight": [
            [
              87,
              87
            ]
          ],
          "domain": "Generate document files",
          "kind": "method",
          "comment": "Return the synthetic resume count"
        }
      ]
    },
    "src/resume_extract/extract.py": {
      "primary": "Preserve evidence",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/resume_extract/extract.py#block1",
          "name": "Import text and Word reading tools",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "import",
          "comment": "Import text and Word reading tools"
        },
        {
          "id": "src/resume_extract/extract.py#block2",
          "name": "Import reusable PDF ingestion and document errors",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "import",
          "comment": "Import reusable PDF ingestion and document errors"
        },
        {
          "id": "src/resume_extract/extract.py#block3",
          "name": "Define immutable evidence units",
          "start": 14,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "type",
          "comment": "Define immutable evidence units"
        },
        {
          "id": "src/resume_extract/extract.py#block4",
          "name": "Define the file-level result",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "type",
          "comment": "Define the file-level result"
        },
        {
          "id": "src/resume_extract/extract.py#block5",
          "name": "Normalize without rewriting evidence",
          "start": 30,
          "end": 35,
          "highlight": [
            [
              32,
              35
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Normalize without rewriting evidence"
        },
        {
          "id": "src/resume_extract/extract.py#block6",
          "name": "Open PDF and number its pages",
          "start": 36,
          "end": 44,
          "highlight": [
            [
              38,
              44
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Open PDF and number its pages"
        },
        {
          "id": "src/resume_extract/extract.py#block7",
          "name": "Adapt the upstream page record",
          "start": 45,
          "end": 50,
          "highlight": [
            [
              45,
              50
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Adapt the upstream page record"
        },
        {
          "id": "src/resume_extract/extract.py#block8",
          "name": "Flag sparse text and potential columns",
          "start": 51,
          "end": 57,
          "highlight": [
            [
              51,
              57
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Flag sparse text and potential columns"
        },
        {
          "id": "src/resume_extract/extract.py#block9",
          "name": "Preserve evidence even when layout checks fail",
          "start": 58,
          "end": 61,
          "highlight": [
            [
              58,
              61
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Preserve evidence even when layout checks fail"
        },
        {
          "id": "src/resume_extract/extract.py#block10",
          "name": "Read ordered Word paragraphs",
          "start": 62,
          "end": 70,
          "highlight": [
            [
              64,
              70
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Read ordered Word paragraphs"
        },
        {
          "id": "src/resume_extract/extract.py#block11",
          "name": "Preserve Word table cell evidence",
          "start": 71,
          "end": 78,
          "highlight": [
            [
              71,
              78
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Preserve Word table cell evidence"
        },
        {
          "id": "src/resume_extract/extract.py#block12",
          "name": "Dispatch by format and catch unreadable files",
          "start": 79,
          "end": 88,
          "highlight": [
            [
              81,
              88
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Dispatch by format and catch unreadable files"
        },
        {
          "id": "src/resume_extract/extract.py#block13",
          "name": "Aggregate warnings and decide status",
          "start": 89,
          "end": 93,
          "highlight": [
            [
              89,
              93
            ]
          ],
          "domain": "Preserve evidence",
          "kind": "method",
          "comment": "Aggregate warnings and decide status"
        }
      ]
    },
    "src/resume_extract/cli.py": {
      "primary": "Expose local CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/resume_extract/cli.py#block1",
          "name": "Import CLI and serialization tools",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Expose local CLI",
          "kind": "import",
          "comment": "Import CLI and serialization tools"
        },
        {
          "id": "src/resume_extract/cli.py#block2",
          "name": "Define the generator subcommand",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              11,
              16
            ]
          ],
          "domain": "Expose local CLI",
          "kind": "method",
          "comment": "Define the generator subcommand"
        },
        {
          "id": "src/resume_extract/cli.py#block3",
          "name": "Accept inspection and generate fixtures",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Expose local CLI",
          "kind": "method",
          "comment": "Accept inspection and generate fixtures"
        },
        {
          "id": "src/resume_extract/cli.py#block4",
          "name": "Print extracted evidence and exit codes",
          "start": 25,
          "end": 30,
          "highlight": [
            [
              25,
              30
            ]
          ],
          "domain": "Expose local CLI",
          "kind": "method",
          "comment": "Print extracted evidence and exit codes"
        }
      ]
    },
    "tests/test_extract.py": {
      "primary": "Verify extraction",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_extract.py#block1",
          "name": "Import the automated test interface",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Verify extraction",
          "kind": "import",
          "comment": "Import the automated test interface"
        },
        {
          "id": "tests/test_extract.py#block2",
          "name": "Generate a fresh test corpus",
          "start": 10,
          "end": 16,
          "highlight": [
            [
              12,
              16
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Generate a fresh test corpus"
        },
        {
          "id": "tests/test_extract.py#block3",
          "name": "Test normalization independently",
          "start": 17,
          "end": 20,
          "highlight": [
            [
              19,
              20
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Test normalization independently"
        },
        {
          "id": "tests/test_extract.py#block4",
          "name": "Check dataset diversity and counts",
          "start": 21,
          "end": 29,
          "highlight": [
            [
              23,
              29
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Check dataset diversity and counts"
        },
        {
          "id": "tests/test_extract.py#block5",
          "name": "Extract every generated resume",
          "start": 30,
          "end": 34,
          "highlight": [
            [
              30,
              34
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Extract every generated resume"
        },
        {
          "id": "tests/test_extract.py#block6",
          "name": "Load gold evidence and extracted text",
          "start": 35,
          "end": 40,
          "highlight": [
            [
              35,
              40
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Load gold evidence and extracted text"
        },
        {
          "id": "tests/test_extract.py#block7",
          "name": "Check gold evidence against extracted text",
          "start": 41,
          "end": 43,
          "highlight": [
            [
              41,
              43
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Check gold evidence against extracted text"
        },
        {
          "id": "tests/test_extract.py#block8",
          "name": "Verify reference order and job descriptions",
          "start": 44,
          "end": 53,
          "highlight": [
            [
              46,
              53
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Verify reference order and job descriptions"
        },
        {
          "id": "tests/test_extract.py#block9",
          "name": "Verify normal PDF evidence",
          "start": 54,
          "end": 60,
          "highlight": [
            [
              56,
              60
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Verify normal PDF evidence"
        },
        {
          "id": "tests/test_extract.py#block10",
          "name": "Verify page boundaries",
          "start": 61,
          "end": 67,
          "highlight": [
            [
              63,
              67
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Verify page boundaries"
        },
        {
          "id": "tests/test_extract.py#block11",
          "name": "Verify two-column review flags",
          "start": 68,
          "end": 75,
          "highlight": [
            [
              70,
              75
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Verify two-column review flags"
        },
        {
          "id": "tests/test_extract.py#block12",
          "name": "Verify Word paragraph and bullet behavior",
          "start": 76,
          "end": 84,
          "highlight": [
            [
              78,
              84
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Verify Word paragraph and bullet behavior"
        },
        {
          "id": "tests/test_extract.py#block13",
          "name": "Verify Word table cell references",
          "start": 85,
          "end": 91,
          "highlight": [
            [
              87,
              91
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Verify Word table cell references"
        },
        {
          "id": "tests/test_extract.py#block14",
          "name": "Define invalid and unavailable examples",
          "start": 92,
          "end": 100,
          "highlight": [
            [
              94,
              100
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Define invalid and unavailable examples"
        },
        {
          "id": "tests/test_extract.py#block15",
          "name": "Assert invalid results without guessed text",
          "start": 101,
          "end": 107,
          "highlight": [
            [
              101,
              107
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Assert invalid results without guessed text"
        },
        {
          "id": "tests/test_extract.py#block16",
          "name": "Prevent corpus overwrite",
          "start": 108,
          "end": 112,
          "highlight": [
            [
              110,
              112
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Prevent corpus overwrite"
        },
        {
          "id": "tests/test_extract.py#block17",
          "name": "Reject untrusted filename identifiers",
          "start": 113,
          "end": 122,
          "highlight": [
            [
              115,
              122
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Reject untrusted filename identifiers"
        },
        {
          "id": "tests/test_extract.py#block18",
          "name": "Import and prepare the real upstream contract test",
          "start": 123,
          "end": 127,
          "highlight": [
            [
              125,
              127
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Import and prepare the real upstream contract test"
        },
        {
          "id": "tests/test_extract.py#block19",
          "name": "Verify upstream raw evidence and physical page IDs",
          "start": 128,
          "end": 133,
          "highlight": [
            [
              129,
              133
            ]
          ],
          "domain": "Verify extraction",
          "kind": "method",
          "comment": "Verify upstream raw evidence and physical page IDs"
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
        "pyproject.toml#block7",
        "pyproject.toml#block8",
        "src/resume_extract/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Design synthetic fixtures",
      "ids": [
        "data/profiles.tsv#block1",
        "data/profiles.tsv#block2",
        "data/profiles.tsv#block3",
        "data/profiles.tsv#block4",
        "data/profiles.tsv#block5",
        "data/jd-data-engineer.txt#block1",
        "data/jd-backend-developer.txt#block1",
        "evals/gold.tsv#block1",
        "evals/gold.tsv#block2",
        "evals/gold.tsv#block3",
        "evals/gold.tsv#block4",
        "evals/manual-fit.tsv#block1",
        "evals/manual-fit.tsv#block2",
        "evals/manual-fit.tsv#block3"
      ]
    },
    {
      "name": "03 · Generate document files",
      "ids": [
        "src/resume_extract/fixtures.py#block1",
        "src/resume_extract/fixtures.py#block2",
        "src/resume_extract/fixtures.py#block3",
        "src/resume_extract/fixtures.py#block4",
        "src/resume_extract/fixtures.py#block5",
        "src/resume_extract/fixtures.py#block6",
        "src/resume_extract/fixtures.py#block7",
        "src/resume_extract/fixtures.py#block8",
        "src/resume_extract/fixtures.py#block9",
        "src/resume_extract/fixtures.py#block10",
        "src/resume_extract/fixtures.py#block11",
        "src/resume_extract/fixtures.py#block12",
        "src/resume_extract/fixtures.py#block13",
        "src/resume_extract/fixtures.py#block14"
      ]
    },
    {
      "name": "04 · Preserve evidence",
      "ids": [
        "src/resume_extract/extract.py#block1",
        "src/resume_extract/extract.py#block2",
        "src/resume_extract/extract.py#block3",
        "src/resume_extract/extract.py#block4",
        "src/resume_extract/extract.py#block5",
        "src/resume_extract/extract.py#block6",
        "src/resume_extract/extract.py#block7",
        "src/resume_extract/extract.py#block8",
        "src/resume_extract/extract.py#block9",
        "src/resume_extract/extract.py#block10",
        "src/resume_extract/extract.py#block11",
        "src/resume_extract/extract.py#block12",
        "src/resume_extract/extract.py#block13"
      ]
    },
    {
      "name": "05 · Expose local CLI",
      "ids": [
        "src/resume_extract/cli.py#block1",
        "src/resume_extract/cli.py#block2",
        "src/resume_extract/cli.py#block3",
        "src/resume_extract/cli.py#block4"
      ]
    },
    {
      "name": "06 · Verify extraction",
      "ids": [
        "tests/test_extract.py#block1",
        "tests/test_extract.py#block2",
        "tests/test_extract.py#block3",
        "tests/test_extract.py#block4",
        "tests/test_extract.py#block5",
        "tests/test_extract.py#block6",
        "tests/test_extract.py#block7",
        "tests/test_extract.py#block8",
        "tests/test_extract.py#block9",
        "tests/test_extract.py#block10",
        "tests/test_extract.py#block11",
        "tests/test_extract.py#block12",
        "tests/test_extract.py#block13",
        "tests/test_extract.py#block14",
        "tests/test_extract.py#block15",
        "tests/test_extract.py#block16",
        "tests/test_extract.py#block17",
        "tests/test_extract.py#block18",
        "tests/test_extract.py#block19"
      ]
    }
  ],
  "sections": [
    [
      "Build the extractor",
      [
        "Package foundations",
        "Design synthetic fixtures",
        "Generate document files",
        "Preserve evidence",
        "Expose local CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify extraction"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate your workspace",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your practice directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d05-m01-resume-dataset-extractor/project",
      "output": "Expected: project directory exists."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d05-m01-resume-dataset-extractor/project",
      "output": "Expected: shell is inside the project directory."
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
      "output": "Python 3.12.16"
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
      "output": "uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Open an editor (optional)",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "code .",
      "output": "Expected: editor opens the current folder if VS Code is installed."
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create empty pyproject.toml",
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
      "title": "Choose a build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Name the Python package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Pin document libraries",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Pin image, XML and earlier ingestion dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Register the console command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Configure source discovery",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block6",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Reuse the actual Day 02 packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block7",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Pin the test runner",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block8",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "setup",
      "title": "Create src/resume_extract",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/resume_extract",
      "output": "Expected: directory exists."
    },
    {
      "id": "file:src/resume_extract/__init__.py",
      "kind": "file",
      "title": "Create empty src/resume_extract/__init__.py",
      "path": "src/resume_extract/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/resume_extract/__init__.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Expose the package version",
      "path": "src/resume_extract/__init__.py",
      "blockId": "src/resume_extract/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "setup",
      "title": "Create data",
      "path": null,
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": null,
      "command": "mkdir -p data",
      "output": "Expected: directory exists."
    },
    {
      "id": "file:data/profiles.tsv",
      "kind": "file",
      "title": "Create empty data/profiles.tsv",
      "path": "data/profiles.tsv",
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "",
      "command": "touch data/profiles.tsv",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define synthetic profiles columns",
      "path": "data/profiles.tsv",
      "blockId": "data/profiles.tsv#block1",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Author synthetic profiles R01–R05",
      "path": "data/profiles.tsv",
      "blockId": "data/profiles.tsv#block2",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Author synthetic profiles R06–R10",
      "path": "data/profiles.tsv",
      "blockId": "data/profiles.tsv#block3",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\nR06\tSenior\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\tdocx\ttable\tAutomated local service deployment.\nR07\tJunior\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\tpdf\tsingle\tChecked monthly data quality.\nR08\tMid\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\tdocx\tsingle\tImplemented validation and endpoints.\nR09\tSenior\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\tpdf\tcolumns\tDesigned reliable import pipelines.\nR10\tJunior\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\tdocx\tsingle\tWrote regression tests.\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Author synthetic profiles R11–R15",
      "path": "data/profiles.tsv",
      "blockId": "data/profiles.tsv#block4",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\nR06\tSenior\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\tdocx\ttable\tAutomated local service deployment.\nR07\tJunior\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\tpdf\tsingle\tChecked monthly data quality.\nR08\tMid\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\tdocx\tsingle\tImplemented validation and endpoints.\nR09\tSenior\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\tpdf\tcolumns\tDesigned reliable import pipelines.\nR10\tJunior\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\tdocx\tsingle\tWrote regression tests.\nR11\tMid\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST\tpdf\tsingle\tMaintained REST clients.\nR12\tSenior\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL\tdocx\ttable\tReproduced experiment reports.\nR13\tJunior\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python\tpdf\tsingle\tCreated local diagnostic scripts.\nR14\tMid\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS\tdocx\tsingle\tBuilt accessible web forms.\nR15\tSenior\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash\tpdf\tsingle\tMaintained migration scripts.\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Author synthetic profiles R16–R20",
      "path": "data/profiles.tsv",
      "blockId": "data/profiles.tsv#block5",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\nR06\tSenior\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\tdocx\ttable\tAutomated local service deployment.\nR07\tJunior\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\tpdf\tsingle\tChecked monthly data quality.\nR08\tMid\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\tdocx\tsingle\tImplemented validation and endpoints.\nR09\tSenior\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\tpdf\tcolumns\tDesigned reliable import pipelines.\nR10\tJunior\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\tdocx\tsingle\tWrote regression tests.\nR11\tMid\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST\tpdf\tsingle\tMaintained REST clients.\nR12\tSenior\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL\tdocx\ttable\tReproduced experiment reports.\nR13\tJunior\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python\tpdf\tsingle\tCreated local diagnostic scripts.\nR14\tMid\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS\tdocx\tsingle\tBuilt accessible web forms.\nR15\tSenior\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash\tpdf\tsingle\tMaintained migration scripts.\nR16\tJunior\tResearch Assistant\tExample Lab\t2024-08\t2025-12\tPython;Pandas\tdocx\tsingle\tCleaned synthetic experiment data.\nR17\tMid\tIntegration Engineer\tDemo Connect\t2021-02\t2025-10\tPython;REST;Docker\tpdf\tcolumns\tConnected internal services.\nR18\tSenior\tSRE\tSample Reliability\t2016-03\t2025-07\tDocker;Bash;Kubernetes\tdocx\ttable\tImproved service runbooks.\nR19\tJunior\tSQL Developer\tExample Queries\t2024-03\t2025-08\tSQL;Git\tpdf\tsingle\tReviewed query examples.\nR20\tMid\tML Engineer\tDemo Models\t2020-11\t2025-12\tPython;Pandas;Docker\tdocx\tsingle\tTested local model workflows.\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:data/jd-data-engineer.txt",
      "kind": "file",
      "title": "Create empty data/jd-data-engineer.txt",
      "path": "data/jd-data-engineer.txt",
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "",
      "command": "touch data/jd-data-engineer.txt",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Author the Data Engineer JD",
      "path": "data/jd-data-engineer.txt",
      "blockId": "data/jd-data-engineer.txt#block1",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "SYNTHETIC JOB DESCRIPTION — Data Engineer\nRequired: Python and SQL.\nPreferred: Docker and Pandas.\nResponsibilities: Maintain reliable batch data pipelines and document data quality.\nNo minimum years specified. Practice fixture only; not a real vacancy.\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:data/jd-backend-developer.txt",
      "kind": "file",
      "title": "Create empty data/jd-backend-developer.txt",
      "path": "data/jd-backend-developer.txt",
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "",
      "command": "touch data/jd-backend-developer.txt",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Author the Backend Developer JD",
      "path": "data/jd-backend-developer.txt",
      "blockId": "data/jd-backend-developer.txt#block1",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "SYNTHETIC JOB DESCRIPTION — Backend Developer\nRequired: Python and REST.\nPreferred: SQL and Docker.\nResponsibilities: Implement and document HTTP services and validate inputs.\nNo minimum years specified. Practice fixture only; not a real vacancy.\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "setup",
      "title": "Create evals",
      "path": null,
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": null,
      "command": "mkdir -p evals",
      "output": "Expected: directory exists."
    },
    {
      "id": "file:evals/gold.tsv",
      "kind": "file",
      "title": "Create empty evals/gold.tsv",
      "path": "evals/gold.tsv",
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "",
      "command": "touch evals/gold.tsv",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Define gold labels columns",
      "path": "evals/gold.tsv",
      "blockId": "evals/gold.tsv#block1",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Author gold labels R01–R05",
      "path": "evals/gold.tsv",
      "blockId": "evals/gold.tsv#block2",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\nR01\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\nR02\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\nR03\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\nR04\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\nR05\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Author gold labels R06–R10",
      "path": "evals/gold.tsv",
      "blockId": "evals/gold.tsv#block3",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\nR01\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\nR02\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\nR03\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\nR04\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\nR05\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\nR06\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\nR07\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\nR08\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\nR09\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\nR10\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Author gold labels R11–R15",
      "path": "evals/gold.tsv",
      "blockId": "evals/gold.tsv#block4",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\nR01\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\nR02\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\nR03\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\nR04\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\nR05\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\nR06\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\nR07\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\nR08\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\nR09\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\nR10\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\nR11\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST\nR12\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL\nR13\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python\nR14\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS\nR15\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:evals/manual-fit.tsv",
      "kind": "file",
      "title": "Create empty evals/manual-fit.tsv",
      "path": "evals/manual-fit.tsv",
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "",
      "command": "touch evals/manual-fit.tsv",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Define document-fit order columns",
      "path": "evals/manual-fit.tsv",
      "blockId": "evals/manual-fit.tsv#block1",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "position\tid\trationale\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Author document-fit order R09–R08",
      "path": "evals/manual-fit.tsv",
      "blockId": "evals/manual-fit.tsv#block2",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "position\tid\trationale\n1\tR09\tBoth required and both preferred skills; documented import pipelines.\n2\tR02\tBoth required plus Docker; specifically maintained batch data pipelines.\n3\tR05\tBoth required plus Pandas; reproducible reporting.\n4\tR12\tBoth required plus Pandas; reproducible experiment reporting.\n5\tR08\tBoth required; backend validation rather than batch pipelines.\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Author document-fit order R01–R04",
      "path": "evals/manual-fit.tsv",
      "blockId": "evals/manual-fit.tsv#block3",
      "phase": "02 · Design synthetic fixtures",
      "snapshot": "position\tid\trationale\n1\tR09\tBoth required and both preferred skills; documented import pipelines.\n2\tR02\tBoth required plus Docker; specifically maintained batch data pipelines.\n3\tR05\tBoth required plus Pandas; reproducible reporting.\n4\tR12\tBoth required plus Pandas; reproducible experiment reporting.\n5\tR08\tBoth required; backend validation rather than batch pipelines.\n6\tR01\tBoth required; small inventory query tool.\n7\tR20\tPython plus both preferred skills; SQL not evidenced.\n8\tR15\tSQL plus Docker; Python not evidenced.\n9\tR07\tSQL only among JD skills; monthly data quality.\n10\tR04\tNeither required skill evidenced.\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "setup",
      "title": "Inspect fixture files",
      "path": null,
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": null,
      "command": "ls data evals",
      "output": "Expected: data contains two JD text files and profiles.tsv; evals contains gold.tsv and manual-fit.tsv."
    },
    {
      "id": "step:41",
      "kind": "setup",
      "title": "Read the benchmark requirements",
      "path": null,
      "blockId": null,
      "phase": "02 · Design synthetic fixtures",
      "snapshot": null,
      "command": "cat data/jd-data-engineer.txt",
      "output": "SYNTHETIC JOB DESCRIPTION — Data Engineer\nRequired: Python and SQL.\nPreferred: Docker and Pandas.\nResponsibilities: Maintain reliable batch data pipelines and document data quality.\nNo minimum years specified. Practice fixture only; not a real vacancy."
    },
    {
      "id": "file:src/resume_extract/fixtures.py",
      "kind": "file",
      "title": "Create empty src/resume_extract/fixtures.py",
      "path": "src/resume_extract/fixtures.py",
      "blockId": null,
      "phase": "03 · Generate document files",
      "snapshot": "",
      "command": "touch src/resume_extract/fixtures.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Import fixture writing tools",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block1",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Read authored profile rows",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block2",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Render resume identity and dates",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block3",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Render skills and accomplishments",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block4",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Create PDF canvas and page breaks",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block5",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Place and save PDF text",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block6",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Create Word paragraphs",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block7",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Generate a table layout",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block8",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Prepare empty and scanned fixtures",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block9",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Finish scan and corrupt documents",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block10",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Validate the dataset IDs",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block11",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Validate formats and create the output folder",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block12",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n            raise ValueError(\"invalid or duplicate profile ID\")\n        seen.add(row[\"id\"])\n        layouts = {\"pdf\": {\"single\", \"columns\", \"multipage\"}, \"docx\": {\"single\", \"table\"}}\n        if row[\"layout\"] not in layouts.get(row[\"format\"], set()):\n            raise ValueError(\"invalid format or layout\")\n    folder.mkdir(parents=True, exist_ok=False)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Generate the complete corpus",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block13",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n            raise ValueError(\"invalid or duplicate profile ID\")\n        seen.add(row[\"id\"])\n        layouts = {\"pdf\": {\"single\", \"columns\", \"multipage\"}, \"docx\": {\"single\", \"table\"}}\n        if row[\"layout\"] not in layouts.get(row[\"format\"], set()):\n            raise ValueError(\"invalid format or layout\")\n    folder.mkdir(parents=True, exist_ok=False)\n    for row in rows:\n        path = folder / f\"{row['id']}.{row['format']}\"\n        lines = resume_lines(row)\n        if row[\"format\"] == \"pdf\":\n            write_pdf(path, lines, row[\"layout\"])\n        else:\n            write_docx(path, lines, row[\"layout\"] == \"table\")\n    write_edge_cases(folder)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Return the synthetic resume count",
      "path": "src/resume_extract/fixtures.py",
      "blockId": "src/resume_extract/fixtures.py#block14",
      "phase": "03 · Generate document files",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n            raise ValueError(\"invalid or duplicate profile ID\")\n        seen.add(row[\"id\"])\n        layouts = {\"pdf\": {\"single\", \"columns\", \"multipage\"}, \"docx\": {\"single\", \"table\"}}\n        if row[\"layout\"] not in layouts.get(row[\"format\"], set()):\n            raise ValueError(\"invalid format or layout\")\n    folder.mkdir(parents=True, exist_ok=False)\n    for row in rows:\n        path = folder / f\"{row['id']}.{row['format']}\"\n        lines = resume_lines(row)\n        if row[\"format\"] == \"pdf\":\n            write_pdf(path, lines, row[\"layout\"])\n        else:\n            write_docx(path, lines, row[\"layout\"] == \"table\")\n    write_edge_cases(folder)\n    return len(rows)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/resume_extract/extract.py",
      "kind": "file",
      "title": "Create empty src/resume_extract/extract.py",
      "path": "src/resume_extract/extract.py",
      "blockId": null,
      "phase": "04 · Preserve evidence",
      "snapshot": "",
      "command": "touch src/resume_extract/extract.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import text and Word reading tools",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block1",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Import reusable PDF ingestion and document errors",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block2",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Define immutable evidence units",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block3",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Define the file-level result",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block4",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Normalize without rewriting evidence",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block5",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Open PDF and number its pages",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block6",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Adapt the upstream page record",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block7",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Flag sparse text and potential columns",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block8",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Preserve evidence even when layout checks fail",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block9",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Read ordered Word paragraphs",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block10",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Preserve Word table cell evidence",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block11",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n        elif isinstance(block, Table):\n            for row, cells in enumerate(block.rows, 1):\n                for col, cell in enumerate(cells.cells, 1):\n                    for paragraph, item in enumerate(cell.paragraphs, 1):\n                        locator = f\"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}\"\n                        raw = item.text\n                        units.append(Evidence(locator, raw, normalize(raw), (\"table_order_review\",)))\n    return tuple(units)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Dispatch by format and catch unreadable files",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block12",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n        elif isinstance(block, Table):\n            for row, cells in enumerate(block.rows, 1):\n                for col, cell in enumerate(cells.cells, 1):\n                    for paragraph, item in enumerate(cell.paragraphs, 1):\n                        locator = f\"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}\"\n                        raw = item.text\n                        units.append(Evidence(locator, raw, normalize(raw), (\"table_order_review\",)))\n    return tuple(units)\n\n\ndef extract(path: Path) -> Extraction:\n    path = Path(path)\n    if path.suffix.lower() not in {\".pdf\", \".docx\"}:\n        return Extraction(path.name, \"invalid\", (), (\"unsupported_format\",))\n    try:\n        units = pdf_units(path) if path.suffix.lower() == \".pdf\" else docx_units(path)\n    except (OSError, ValueError, KeyError, TypeError, PdfReadError, PackageNotFoundError, BadZipFile, XMLSyntaxError):\n        return Extraction(path.name, \"invalid\", (), (\"unreadable_or_encrypted\",))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Aggregate warnings and decide status",
      "path": "src/resume_extract/extract.py",
      "blockId": "src/resume_extract/extract.py#block13",
      "phase": "04 · Preserve evidence",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n        elif isinstance(block, Table):\n            for row, cells in enumerate(block.rows, 1):\n                for col, cell in enumerate(cells.cells, 1):\n                    for paragraph, item in enumerate(cell.paragraphs, 1):\n                        locator = f\"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}\"\n                        raw = item.text\n                        units.append(Evidence(locator, raw, normalize(raw), (\"table_order_review\",)))\n    return tuple(units)\n\n\ndef extract(path: Path) -> Extraction:\n    path = Path(path)\n    if path.suffix.lower() not in {\".pdf\", \".docx\"}:\n        return Extraction(path.name, \"invalid\", (), (\"unsupported_format\",))\n    try:\n        units = pdf_units(path) if path.suffix.lower() == \".pdf\" else docx_units(path)\n    except (OSError, ValueError, KeyError, TypeError, PdfReadError, PackageNotFoundError, BadZipFile, XMLSyntaxError):\n        return Extraction(path.name, \"invalid\", (), (\"unreadable_or_encrypted\",))\n    flags = tuple(dict.fromkeys(flag for unit in units for flag in unit.flags))\n    if not any(unit.text for unit in units):\n        return Extraction(path.name, \"invalid\", units, flags or (\"no_text\",))\n    status = \"review\" if flags else \"ok\"\n    return Extraction(path.name, status, units, flags)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/resume_extract/cli.py",
      "kind": "file",
      "title": "Create empty src/resume_extract/cli.py",
      "path": "src/resume_extract/cli.py",
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": "",
      "command": "touch src/resume_extract/cli.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Import CLI and serialization tools",
      "path": "src/resume_extract/cli.py",
      "blockId": "src/resume_extract/cli.py#block1",
      "phase": "05 · Expose local CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Define the generator subcommand",
      "path": "src/resume_extract/cli.py",
      "blockId": "src/resume_extract/cli.py#block2",
      "phase": "05 · Expose local CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract local resume evidence.\")\n    commands = parser.add_subparsers(dest=\"command\", required=True)\n    fixtures = commands.add_parser(\"generate\")\n    fixtures.add_argument(\"profiles\", type=Path)\n    fixtures.add_argument(\"folder\", type=Path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Accept inspection and generate fixtures",
      "path": "src/resume_extract/cli.py",
      "blockId": "src/resume_extract/cli.py#block3",
      "phase": "05 · Expose local CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract local resume evidence.\")\n    commands = parser.add_subparsers(dest=\"command\", required=True)\n    fixtures = commands.add_parser(\"generate\")\n    fixtures.add_argument(\"profiles\", type=Path)\n    fixtures.add_argument(\"folder\", type=Path)\n    inspect = commands.add_parser(\"inspect\")\n    inspect.add_argument(\"file\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.command == \"generate\":\n            count = generate(args.profiles, args.folder)\n            print(f\"Generated {count} synthetic resumes and 5 edge cases.\")\n            return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Print extracted evidence and exit codes",
      "path": "src/resume_extract/cli.py",
      "blockId": "src/resume_extract/cli.py#block4",
      "phase": "05 · Expose local CLI",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract local resume evidence.\")\n    commands = parser.add_subparsers(dest=\"command\", required=True)\n    fixtures = commands.add_parser(\"generate\")\n    fixtures.add_argument(\"profiles\", type=Path)\n    fixtures.add_argument(\"folder\", type=Path)\n    inspect = commands.add_parser(\"inspect\")\n    inspect.add_argument(\"file\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.command == \"generate\":\n            count = generate(args.profiles, args.folder)\n            print(f\"Generated {count} synthetic resumes and 5 edge cases.\")\n            return 0\n        result = extract(args.file)\n        print(json.dumps(asdict(result), ensure_ascii=False, indent=2))\n        return 1 if result.status == \"invalid\" else 0\n    except (OSError, ValueError):\n        print(\"Error: Cannot generate local fixtures.\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "setup",
      "title": "Lock project dependencies",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: uv resolves packages and writes uv.lock."
    },
    {
      "id": "step:77",
      "kind": "setup",
      "title": "Install the locked package",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: the isolated environment and resume-extract command are installed."
    },
    {
      "id": "step:78",
      "kind": "setup",
      "title": "Check the installed version",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv run --locked python -c \"import resume_extract; print(resume_extract.__version__)\"",
      "output": "0.1.0"
    },
    {
      "id": "step:79",
      "kind": "setup",
      "title": "Generate real PDF and DOCX fixtures",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv run --locked resume-extract generate data/profiles.tsv generated/resumes",
      "output": "Generated 20 synthetic resumes and 5 edge cases."
    },
    {
      "id": "step:80",
      "kind": "setup",
      "title": "Inspect the generated file hierarchy",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "find generated/resumes -maxdepth 1 -type f | sort",
      "output": "Expected: 25 files, including R01.pdf through R20.docx and the five edge cases."
    },
    {
      "id": "step:81",
      "kind": "setup",
      "title": "Inspect a single-page PDF",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv run --locked resume-extract inspect generated/resumes/R01.pdf",
      "output": "{\n  \"file\": \"R01.pdf\",\n  \"status\": \"ok\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"SYNTHETIC RESUME R01 | Junior\\nTitle: Python Developer\\nCompany: Example Studio\\nDates: 2024-01 to 2025-06\\nSkills: Python, SQL\\n- Built a local inventory query tool.\\n\",\n      \"text\": \"SYNTHETIC RESUME R01 | Junior\\nTitle: Python Developer\\nCompany: Example Studio\\nDates: 2024-01 to 2025-06\\nSkills: Python, SQL\\n- Built a local inventory query tool.\",\n      \"flags\": []\n    }\n  ],\n  \"flags\": []\n}\nExit 0"
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Inspect a two-column PDF",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv run --locked resume-extract inspect generated/resumes/R05.pdf",
      "output": "{\n  \"file\": \"R05.pdf\",\n  \"status\": \"review\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"SYNTHETIC RESUME R05 | Mid\\nTitle: Analytics Engineer\\nCompany: Demo Metrics\\nDates: 2022-01 to 2025-09\\nSkills: SQL, Python, Pandas\\n- Created reproducible reports.\\n\",\n      \"text\": \"SYNTHETIC RESUME R05 | Mid\\nTitle: Analytics Engineer\\nCompany: Demo Metrics\\nDates: 2022-01 to 2025-09\\nSkills: SQL, Python, Pandas\\n- Created reproducible reports.\",\n      \"flags\": [\n        \"possible_columns_review\"\n      ]\n    }\n  ],\n  \"flags\": [\n    \"possible_columns_review\"\n  ]\n}\nExit 0"
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Inspect Word paragraph evidence",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv run --locked resume-extract inspect generated/resumes/R02.docx",
      "output": "{\n  \"file\": \"R02.docx\",\n  \"status\": \"ok\",\n  \"units\": [\n    {\n      \"locator\": \"paragraph:1\",\n      \"raw\": \"SYNTHETIC RESUME R02 | Mid\",\n      \"text\": \"SYNTHETIC RESUME R02 | Mid\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:2\",\n      \"raw\": \"Title: Data Engineer\",\n      \"text\": \"Title: Data Engineer\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:3\",\n      \"raw\": \"Company: Demo Pipeline Co\",\n      \"text\": \"Company: Demo Pipeline Co\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:4\",\n      \"raw\": \"Dates: 2021-03 to 2025-04\",\n      \"text\": \"Dates: 2021-03 to 2025-04\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:5\",\n      \"raw\": \"Skills: Python, SQL, Docker\",\n      \"text\": \"Skills: Python, SQL, Docker\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:6\",\n      \"raw\": \"• Maintained batch data pipelines.\",\n      \"text\": \"- Maintained batch data pipelines.\",\n      \"flags\": []\n    }\n  ],\n  \"flags\": []\n}\nExit 0"
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Flag an image-only scanned PDF",
      "path": null,
      "blockId": null,
      "phase": "05 · Expose local CLI",
      "snapshot": null,
      "command": "uv run --locked resume-extract inspect generated/resumes/scanned.pdf",
      "output": "{\n  \"file\": \"scanned.pdf\",\n  \"status\": \"invalid\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"\",\n      \"text\": \"\",\n      \"flags\": [\n        \"image_only_or_scanned\"\n      ]\n    }\n  ],\n  \"flags\": [\n    \"image_only_or_scanned\"\n  ]\n}\nExit 1"
    },
    {
      "id": "step:85",
      "kind": "setup",
      "title": "Create tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify extraction",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: directory exists."
    },
    {
      "id": "file:tests/test_extract.py",
      "kind": "file",
      "title": "Create empty tests/test_extract.py",
      "path": "tests/test_extract.py",
      "blockId": null,
      "phase": "06 · Verify extraction",
      "snapshot": "",
      "command": "touch tests/test_extract.py",
      "output": "Expected: empty file created."
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Import the automated test interface",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block1",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Generate a fresh test corpus",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block2",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Test normalization independently",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block3",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Check dataset diversity and counts",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block4",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Extract every generated resume",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block5",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Load gold evidence and extracted text",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block6",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Check gold evidence against extracted text",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block7",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Verify reference order and job descriptions",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block8",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Verify normal PDF evidence",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block9",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Verify page boundaries",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block10",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Verify two-column review flags",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block11",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Verify Word paragraph and bullet behavior",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block12",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Verify Word table cell references",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block13",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Define invalid and unavailable examples",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block14",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "block",
      "title": "Assert invalid results without guessed text",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block15",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:102",
      "kind": "block",
      "title": "Prevent corpus overwrite",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block16",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:103",
      "kind": "block",
      "title": "Reject untrusted filename identifiers",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block17",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n\n\ndef test_reject_unsafe_id(tmp_path):\n    source = tmp_path / \"bad.tsv\"\n    text = (ROOT / \"data/profiles.tsv\").read_text()\n    source.write_text(text.replace(\"R01\", \"../escape\"))\n    output = tmp_path / \"safe\"\n    with pytest.raises(ValueError):\n        generate(source, output)\n    assert not output.exists()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:104",
      "kind": "block",
      "title": "Import and prepare the real upstream contract test",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block18",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n\n\ndef test_reject_unsafe_id(tmp_path):\n    source = tmp_path / \"bad.tsv\"\n    text = (ROOT / \"data/profiles.tsv\").read_text()\n    source.write_text(text.replace(\"R01\", \"../escape\"))\n    output = tmp_path / \"safe\"\n    with pytest.raises(ValueError):\n        generate(source, output)\n    assert not output.exists()\n\n\ndef test_upstream_page_contract(corpus):\n    from page_ingest.extract import extract_pages\n    from pypdf import PdfReader\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:105",
      "kind": "block",
      "title": "Verify upstream raw evidence and physical page IDs",
      "path": "tests/test_extract.py",
      "blockId": "tests/test_extract.py#block19",
      "phase": "06 · Verify extraction",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n\n\ndef test_reject_unsafe_id(tmp_path):\n    source = tmp_path / \"bad.tsv\"\n    text = (ROOT / \"data/profiles.tsv\").read_text()\n    source.write_text(text.replace(\"R01\", \"../escape\"))\n    output = tmp_path / \"safe\"\n    with pytest.raises(ValueError):\n        generate(source, output)\n    assert not output.exists()\n\n\ndef test_upstream_page_contract(corpus):\n    from page_ingest.extract import extract_pages\n    from pypdf import PdfReader\n\n    path = corpus / \"R03.pdf\"\n    upstream = extract_pages(path.name, PdfReader(path, strict=True))\n    result = extract(path)\n    assert [unit.raw for unit in result.units] == [row.raw_text for row in upstream]\n    assert [unit.locator for unit in result.units] == [f\"page:{row.page}\" for row in upstream]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:106",
      "kind": "setup",
      "title": "Run the real automated tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify extraction",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": ".................. [100%]\n18 passed"
    },
    {
      "id": "step:107",
      "kind": "result",
      "title": "Your finished local resume extractor",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:108",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "08 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "src/resume_extract/fixtures.py#block3",
      "to": "src/resume_extract/fixtures.py#block2",
      "evidence": "resume_lines consumes a profile dictionary from read_profiles via generate."
    },
    {
      "from": "src/resume_extract/fixtures.py#block13",
      "to": "src/resume_extract/fixtures.py#block12",
      "evidence": "Generation follows validation of allowed layouts and safe destination."
    },
    {
      "from": "src/resume_extract/fixtures.py#block13",
      "to": "src/resume_extract/fixtures.py#block6",
      "evidence": "generate calls write_pdf for PDF inputs."
    },
    {
      "from": "src/resume_extract/fixtures.py#block13",
      "to": "src/resume_extract/fixtures.py#block8",
      "evidence": "generate calls write_docx, including optional table layout."
    },
    {
      "from": "src/resume_extract/fixtures.py#block13",
      "to": "src/resume_extract/fixtures.py#block10",
      "evidence": "generate calls write_edge_cases after normal documents."
    },
    {
      "from": "src/resume_extract/extract.py#block7",
      "to": "src/resume_extract/extract.py#block5",
      "evidence": "pdf_units calls normalize(raw)."
    },
    {
      "from": "src/resume_extract/extract.py#block6",
      "to": "src/resume_extract/extract.py#block2",
      "evidence": "pdf_units calls the imported extract_pages from Day 02."
    },
    {
      "from": "src/resume_extract/extract.py#block2",
      "to": "pyproject.toml#block7",
      "evidence": "page_ingest resolves to the earlier declared dependency."
    },
    {
      "from": "tests/test_extract.py#block19",
      "to": "src/resume_extract/extract.py#block6",
      "evidence": "integration test compares raw text and one-based page IDs with real upstream records."
    },
    {
      "from": "src/resume_extract/extract.py#block9",
      "to": "src/resume_extract/extract.py#block3",
      "evidence": "pdf_units constructs Evidence per page."
    },
    {
      "from": "src/resume_extract/extract.py#block10",
      "to": "src/resume_extract/extract.py#block5",
      "evidence": "docx_units invokes normalize(raw)."
    },
    {
      "from": "src/resume_extract/extract.py#block11",
      "to": "src/resume_extract/extract.py#block3",
      "evidence": "docx_units constructs Evidence with nested table locators."
    },
    {
      "from": "src/resume_extract/extract.py#block12",
      "to": "src/resume_extract/extract.py#block6",
      "evidence": "extract dispatches PDF inputs to pdf_units."
    },
    {
      "from": "src/resume_extract/extract.py#block12",
      "to": "src/resume_extract/extract.py#block10",
      "evidence": "extract dispatches DOCX inputs to docx_units."
    },
    {
      "from": "src/resume_extract/extract.py#block13",
      "to": "src/resume_extract/extract.py#block4",
      "evidence": "extract returns an Extraction record."
    },
    {
      "from": "src/resume_extract/cli.py#block4",
      "to": "src/resume_extract/extract.py#block12",
      "evidence": "main calls extract on the requested path."
    },
    {
      "from": "src/resume_extract/cli.py#block3",
      "to": "src/resume_extract/fixtures.py#block13",
      "evidence": "main calls generate and prints its count."
    },
    {
      "from": "tests/test_extract.py#block10",
      "to": "src/resume_extract/extract.py#block6",
      "evidence": "test_multipage checks pdf_units page locations via extract."
    },
    {
      "from": "tests/test_extract.py#block13",
      "to": "src/resume_extract/extract.py#block11",
      "evidence": "test_docx_table checks the nested locator and table flag."
    },
    {
      "from": "tests/test_extract.py#block7",
      "to": "src/resume_extract/extract.py#block13",
      "evidence": "test_corpus_and_labels reads the extraction units."
    },
    {
      "from": "tests/test_extract.py#block17",
      "to": "src/resume_extract/fixtures.py#block11",
      "evidence": "test_reject_unsafe_id verifies generator ID rules."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {},
  "legacyIdMap": {}
};
