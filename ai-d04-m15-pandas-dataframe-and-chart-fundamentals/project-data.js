window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m15-pandas-dataframe-and-chart-fundamentals-1",
  "palette": {
    "Package and fixtures": "#65c9a8",
    "Create and normalize frames": "#efb675",
    "Filter sort and aggregate": "#8aa9ef",
    "Join and render chart": "#d2a1e6",
    "Use SQL and CLI": "#76d7d7",
    "Verify actual transformations": "#ef9a9a"
  },
  "descriptions": {
    "Package and fixtures": "Create the pinned package and small fixtures.",
    "Create and normalize frames": "Construct DataFrames and normalize explicit nullable types.",
    "Filter sort and aggregate": "Filter, sort and group without mutating the source.",
    "Join and render chart": "Validate lookup keys and create the labeled chart.",
    "Use SQL and CLI": "Load guarded SQL rows and expose the local CLI.",
    "Verify actual transformations": "Verify exact rows, chart values, errors and unchanged database."
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Contract": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package configuration",
    "Contract": "Known input fixtures",
    "Application": "Actual reusable pandas and chart operations",
    "Testing": "Executable regression tests"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package and fixtures",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the existing build backend",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Pin the existing build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Pin pandas Matplotlib and the prior executor",
          "start": 5,
          "end": 12,
          "highlight": [
            [
              5,
              12
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Pin pandas Matplotlib and the prior executor"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Locate existing SQL pipeline packages",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Locate existing SQL pipeline packages"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve remaining local dependency paths",
          "start": 20,
          "end": 24,
          "highlight": [
            [
              20,
              24
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Resolve remaining local dependency paths"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the explorer command and test framework",
          "start": 26,
          "end": 33,
          "highlight": [
            [
              26,
              33
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Register the explorer command and test framework"
        }
      ]
    },
    "fixtures/sales.csv": {
      "primary": "Package and fixtures",
      "layer": "Contract",
      "blocks": [
        {
          "id": "fixtures/sales.csv#block1",
          "name": "Introduce columns and a missing cell",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Introduce columns and a missing cell"
        }
      ]
    },
    "fixtures/categories.csv": {
      "primary": "Package and fixtures",
      "layer": "Contract",
      "blocks": [
        {
          "id": "fixtures/categories.csv#block1",
          "name": "Introduce a unique key in a lookup table",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Introduce a unique key in a lookup table"
        }
      ]
    },
    "fixtures/empty.csv": {
      "primary": "Package and fixtures",
      "layer": "Contract",
      "blocks": [
        {
          "id": "fixtures/empty.csv#block1",
          "name": "Declare the columns of the empty fixture",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Declare the columns of the empty fixture"
        }
      ]
    },
    "src/frame_explorer/__init__.py": {
      "primary": "Package and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/frame_explorer/__init__.py#block1",
          "name": "Declare the package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package and fixtures",
          "kind": "config",
          "comment": "Declare the package version"
        }
      ]
    },
    "src/frame_explorer/frames.py": {
      "primary": "Create and normalize frames",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/frame_explorer/frames.py#block1",
          "name": "Import pandas and basic validation types",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "import",
          "comment": "Import pandas and basic validation types"
        },
        {
          "id": "src/frame_explorer/frames.py#block2",
          "name": "Check column names and required fields",
          "start": 10,
          "end": 15,
          "highlight": [
            [
              10,
              15
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Check column names and required fields"
        },
        {
          "id": "src/frame_explorer/frames.py#block3",
          "name": "Create an object-typed DataFrame from labeled rows",
          "start": 18,
          "end": 25,
          "highlight": [
            [
              18,
              25
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Create an object-typed DataFrame from labeled rows"
        },
        {
          "id": "src/frame_explorer/frames.py#block4",
          "name": "Read a real CSV with explicit dtypes",
          "start": 28,
          "end": 33,
          "highlight": [
            [
              28,
              33
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Read a real CSV with explicit dtypes"
        },
        {
          "id": "src/frame_explorer/frames.py#block5",
          "name": "Check the actual CSV shape before further processing",
          "start": 34,
          "end": 37,
          "highlight": [
            [
              34,
              37
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Check the actual CSV shape before further processing"
        },
        {
          "id": "src/frame_explorer/frames.py#block6",
          "name": "Read actual string lookup columns",
          "start": 40,
          "end": 45,
          "highlight": [
            [
              40,
              45
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Read actual string lookup columns"
        },
        {
          "id": "src/frame_explorer/frames.py#block7",
          "name": "Require the expected lookup shape",
          "start": 46,
          "end": 48,
          "highlight": [
            [
              46,
              48
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Require the expected lookup shape"
        },
        {
          "id": "src/frame_explorer/frames.py#block8",
          "name": "Validate required measurement columns and size",
          "start": 51,
          "end": 55,
          "highlight": [
            [
              51,
              55
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Validate required measurement columns and size"
        },
        {
          "id": "src/frame_explorer/frames.py#block9",
          "name": "Require actual nonempty category labels",
          "start": 56,
          "end": 58,
          "highlight": [
            [
              56,
              58
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Require actual nonempty category labels"
        },
        {
          "id": "src/frame_explorer/frames.py#block10",
          "name": "Preserve nullable integer quantities and exact totals",
          "start": 59,
          "end": 63,
          "highlight": [
            [
              59,
              63
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Preserve nullable integer quantities and exact totals"
        },
        {
          "id": "src/frame_explorer/frames.py#block11",
          "name": "Convert pandas rows to JSON-compatible records",
          "start": 66,
          "end": 73,
          "highlight": [
            [
              66,
              73
            ]
          ],
          "domain": "Create and normalize frames",
          "kind": "method",
          "comment": "Convert pandas rows to JSON-compatible records"
        }
      ]
    },
    "src/frame_explorer/transforms.py": {
      "primary": "Filter sort and aggregate",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/frame_explorer/transforms.py#block1",
          "name": "Import pandas and validated frame operations",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Filter sort and aggregate",
          "kind": "import",
          "comment": "Import pandas and validated frame operations"
        },
        {
          "id": "src/frame_explorer/transforms.py#block2",
          "name": "Filter known values with a boolean mask",
          "start": 6,
          "end": 11,
          "highlight": [
            [
              6,
              11
            ]
          ],
          "domain": "Filter sort and aggregate",
          "kind": "method",
          "comment": "Filter known values with a boolean mask"
        },
        {
          "id": "src/frame_explorer/transforms.py#block3",
          "name": "Sort qualifying measurements in a stable order",
          "start": 14,
          "end": 17,
          "highlight": [
            [
              14,
              17
            ]
          ],
          "domain": "Filter sort and aggregate",
          "kind": "method",
          "comment": "Sort qualifying measurements in a stable order"
        },
        {
          "id": "src/frame_explorer/transforms.py#block4",
          "name": "Group the original categories without losing missing rows",
          "start": 20,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "Filter sort and aggregate",
          "kind": "method",
          "comment": "Group the original categories without losing missing rows"
        },
        {
          "id": "src/frame_explorer/transforms.py#block5",
          "name": "Combine exact totals and per-group missing counts",
          "start": 26,
          "end": 28,
          "highlight": [
            [
              26,
              28
            ]
          ],
          "domain": "Filter sort and aggregate",
          "kind": "method",
          "comment": "Combine exact totals and per-group missing counts"
        },
        {
          "id": "src/frame_explorer/transforms.py#block6",
          "name": "Validate one metadata record per category",
          "start": 31,
          "end": 36,
          "highlight": [
            [
              31,
              36
            ]
          ],
          "domain": "Filter sort and aggregate",
          "kind": "method",
          "comment": "Validate one metadata record per category"
        },
        {
          "id": "src/frame_explorer/transforms.py#block7",
          "name": "Left join metadata without dropping categories",
          "start": 37,
          "end": 42,
          "highlight": [
            [
              37,
              42
            ]
          ],
          "domain": "Filter sort and aggregate",
          "kind": "method",
          "comment": "Left join metadata without dropping categories"
        }
      ]
    },
    "src/frame_explorer/chart.py": {
      "primary": "Join and render chart",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/frame_explorer/chart.py#block1",
          "name": "Import a headless Matplotlib figure and numeric checks",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Join and render chart",
          "kind": "import",
          "comment": "Import a headless Matplotlib figure and numeric checks"
        },
        {
          "id": "src/frame_explorer/chart.py#block2",
          "name": "Require distinct labeled finite numeric chart values",
          "start": 10,
          "end": 17,
          "highlight": [
            [
              10,
              17
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Require distinct labeled finite numeric chart values"
        },
        {
          "id": "src/frame_explorer/chart.py#block3",
          "name": "Reject missing and nonfinite chart data",
          "start": 18,
          "end": 20,
          "highlight": [
            [
              18,
              20
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Reject missing and nonfinite chart data"
        },
        {
          "id": "src/frame_explorer/chart.py#block4",
          "name": "Construct an actual Matplotlib figure and axes",
          "start": 23,
          "end": 29,
          "highlight": [
            [
              23,
              29
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Construct an actual Matplotlib figure and axes"
        },
        {
          "id": "src/frame_explorer/chart.py#block5",
          "name": "Draw bars directly from the calculated table",
          "start": 30,
          "end": 37,
          "highlight": [
            [
              30,
              37
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Draw bars directly from the calculated table"
        },
        {
          "id": "src/frame_explorer/chart.py#block6",
          "name": "Return the completed reusable figure",
          "start": 38,
          "end": 40,
          "highlight": [
            [
              38,
              40
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Return the completed reusable figure"
        },
        {
          "id": "src/frame_explorer/chart.py#block7",
          "name": "Save the actual chart without overwriting an existing file",
          "start": 43,
          "end": 47,
          "highlight": [
            [
              43,
              47
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Save the actual chart without overwriting an existing file"
        }
      ]
    },
    "src/frame_explorer/report.py": {
      "primary": "Join and render chart",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/frame_explorer/report.py#block1",
          "name": "Connect normalized frames transformations and charts",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Join and render chart",
          "kind": "import",
          "comment": "Connect normalized frames transformations and charts"
        },
        {
          "id": "src/frame_explorer/report.py#block2",
          "name": "Compute independent before filtered and grouped views",
          "start": 8,
          "end": 15,
          "highlight": [
            [
              8,
              15
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Compute independent before filtered and grouped views"
        },
        {
          "id": "src/frame_explorer/report.py#block3",
          "name": "Select only known group totals for plotting",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Select only known group totals for plotting"
        },
        {
          "id": "src/frame_explorer/report.py#block4",
          "name": "Save and describe the exact generated chart",
          "start": 22,
          "end": 26,
          "highlight": [
            [
              22,
              26
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Save and describe the exact generated chart"
        },
        {
          "id": "src/frame_explorer/report.py#block5",
          "name": "Include grouped and joined tables plus omission counts",
          "start": 27,
          "end": 29,
          "highlight": [
            [
              27,
              29
            ]
          ],
          "domain": "Join and render chart",
          "kind": "method",
          "comment": "Include grouped and joined tables plus omission counts"
        }
      ]
    },
    "src/frame_explorer/sql_source.py": {
      "primary": "Use SQL and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/frame_explorer/sql_source.py#block1",
          "name": "Import the actual guarded SQL boundary",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "import",
          "comment": "Import the actual guarded SQL boundary"
        },
        {
          "id": "src/frame_explorer/sql_source.py#block2",
          "name": "Define a narrow fixed authorized SQL fixture query",
          "start": 8,
          "end": 11,
          "highlight": [
            [
              8,
              11
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "config",
          "comment": "Define a narrow fixed authorized SQL fixture query"
        },
        {
          "id": "src/frame_explorer/sql_source.py#block3",
          "name": "Convert only successful bounded SQL results to frames",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "method",
          "comment": "Convert only successful bounded SQL results to frames"
        },
        {
          "id": "src/frame_explorer/sql_source.py#block4",
          "name": "Run the fixed query through the prior read-only executor",
          "start": 22,
          "end": 24,
          "highlight": [
            [
              22,
              24
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "method",
          "comment": "Run the fixed query through the prior read-only executor"
        }
      ]
    },
    "src/frame_explorer/cli.py": {
      "primary": "Use SQL and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/frame_explorer/cli.py#block1",
          "name": "Import the actual source and report functions",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "import",
          "comment": "Import the actual source and report functions"
        },
        {
          "id": "src/frame_explorer/cli.py#block2",
          "name": "Accept one source and explicit lookup metadata",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "method",
          "comment": "Accept one source and explicit lookup metadata"
        },
        {
          "id": "src/frame_explorer/cli.py#block3",
          "name": "Preserve source and measurement units across the report",
          "start": 17,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "method",
          "comment": "Preserve source and measurement units across the report"
        },
        {
          "id": "src/frame_explorer/cli.py#block4",
          "name": "Emit actual JSON or a controlled local error",
          "start": 24,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Use SQL and CLI",
          "kind": "method",
          "comment": "Emit actual JSON or a controlled local error"
        }
      ]
    },
    "tests/test_explorer.py": {
      "primary": "Verify actual transformations",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_explorer.py#block1",
          "name": "Import testing and data libraries",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "import",
          "comment": "Import testing and data libraries"
        },
        {
          "id": "tests/test_explorer.py#block2",
          "name": "Import all reusable explorer boundaries",
          "start": 7,
          "end": 13,
          "highlight": [
            [
              7,
              13
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "import",
          "comment": "Import all reusable explorer boundaries"
        },
        {
          "id": "tests/test_explorer.py#block3",
          "name": "Check exact original rows and nullable data types",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Check exact original rows and nullable data types"
        },
        {
          "id": "tests/test_explorer.py#block4",
          "name": "Check generic row construction preserves large integers",
          "start": 24,
          "end": 27,
          "highlight": [
            [
              24,
              27
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Check generic row construction preserves large integers"
        },
        {
          "id": "tests/test_explorer.py#block5",
          "name": "Reject malformed and duplicate column inputs",
          "start": 30,
          "end": 36,
          "highlight": [
            [
              30,
              36
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Reject malformed and duplicate column inputs"
        },
        {
          "id": "tests/test_explorer.py#block6",
          "name": "Reject invalid quantities and category values",
          "start": 39,
          "end": 45,
          "highlight": [
            [
              39,
              45
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Reject invalid quantities and category values"
        },
        {
          "id": "tests/test_explorer.py#block7",
          "name": "Verify filtering sorting and original frame preservation",
          "start": 48,
          "end": 54,
          "highlight": [
            [
              48,
              54
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Verify filtering sorting and original frame preservation"
        },
        {
          "id": "tests/test_explorer.py#block8",
          "name": "Verify full grouped rows counts and totals",
          "start": 57,
          "end": 63,
          "highlight": [
            [
              57,
              63
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Verify full grouped rows counts and totals"
        },
        {
          "id": "tests/test_explorer.py#block9",
          "name": "Verify left joins preserve totals and unmatched categories",
          "start": 66,
          "end": 72,
          "highlight": [
            [
              66,
              72
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Verify left joins preserve totals and unmatched categories"
        },
        {
          "id": "tests/test_explorer.py#block10",
          "name": "Reject duplicate lookup keys without inflating totals",
          "start": 75,
          "end": 79,
          "highlight": [
            [
              75,
              79
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Reject duplicate lookup keys without inflating totals"
        },
        {
          "id": "tests/test_explorer.py#block11",
          "name": "Check empty CSV produces no rows or chart",
          "start": 82,
          "end": 88,
          "highlight": [
            [
              82,
              88
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Check empty CSV produces no rows or chart"
        },
        {
          "id": "tests/test_explorer.py#block12",
          "name": "Preserve unknown totals and omit only unknown bars",
          "start": 91,
          "end": 97,
          "highlight": [
            [
              91,
              97
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Preserve unknown totals and omit only unknown bars"
        },
        {
          "id": "tests/test_explorer.py#block13",
          "name": "Inspect actual chart objects and decode generated PNG",
          "start": 100,
          "end": 107,
          "highlight": [
            [
              100,
              107
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Inspect actual chart objects and decode generated PNG"
        },
        {
          "id": "tests/test_explorer.py#block14",
          "name": "Verify PNG dimensions and exclusive file creation",
          "start": 108,
          "end": 115,
          "highlight": [
            [
              108,
              115
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Verify PNG dimensions and exclusive file creation"
        },
        {
          "id": "tests/test_explorer.py#block15",
          "name": "Reject unsuitable generic chart data",
          "start": 118,
          "end": 124,
          "highlight": [
            [
              118,
              124
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Reject unsuitable generic chart data"
        },
        {
          "id": "tests/test_explorer.py#block16",
          "name": "Check literal NA text and missing column error",
          "start": 127,
          "end": 132,
          "highlight": [
            [
              127,
              132
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Check literal NA text and missing column error"
        },
        {
          "id": "tests/test_explorer.py#block17",
          "name": "Check actual Chinook query and unchanged fixture bytes",
          "start": 135,
          "end": 141,
          "highlight": [
            [
              135,
              141
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Check actual Chinook query and unchanged fixture bytes"
        },
        {
          "id": "tests/test_explorer.py#block18",
          "name": "Reject unsuccessful or excessive SQL result records",
          "start": 144,
          "end": 151,
          "highlight": [
            [
              144,
              151
            ]
          ],
          "domain": "Verify actual transformations",
          "kind": "method",
          "comment": "Reject unsuccessful or excessive SQL result records"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Package and fixtures",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5",
        "fixtures/sales.csv#block1",
        "fixtures/categories.csv#block1",
        "fixtures/empty.csv#block1",
        "src/frame_explorer/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Create and normalize frames",
      "ids": [
        "src/frame_explorer/frames.py#block1",
        "src/frame_explorer/frames.py#block2",
        "src/frame_explorer/frames.py#block3",
        "src/frame_explorer/frames.py#block4",
        "src/frame_explorer/frames.py#block5",
        "src/frame_explorer/frames.py#block6",
        "src/frame_explorer/frames.py#block7",
        "src/frame_explorer/frames.py#block8",
        "src/frame_explorer/frames.py#block9",
        "src/frame_explorer/frames.py#block10",
        "src/frame_explorer/frames.py#block11"
      ]
    },
    {
      "name": "03 · Filter sort and aggregate",
      "ids": [
        "src/frame_explorer/transforms.py#block1",
        "src/frame_explorer/transforms.py#block2",
        "src/frame_explorer/transforms.py#block3",
        "src/frame_explorer/transforms.py#block4",
        "src/frame_explorer/transforms.py#block5",
        "src/frame_explorer/transforms.py#block6",
        "src/frame_explorer/transforms.py#block7"
      ]
    },
    {
      "name": "04 · Join and render chart",
      "ids": [
        "src/frame_explorer/chart.py#block1",
        "src/frame_explorer/chart.py#block2",
        "src/frame_explorer/chart.py#block3",
        "src/frame_explorer/chart.py#block4",
        "src/frame_explorer/chart.py#block5",
        "src/frame_explorer/chart.py#block6",
        "src/frame_explorer/chart.py#block7",
        "src/frame_explorer/report.py#block1",
        "src/frame_explorer/report.py#block2",
        "src/frame_explorer/report.py#block3",
        "src/frame_explorer/report.py#block4",
        "src/frame_explorer/report.py#block5"
      ]
    },
    {
      "name": "05 · Use SQL and CLI",
      "ids": [
        "src/frame_explorer/sql_source.py#block1",
        "src/frame_explorer/sql_source.py#block2",
        "src/frame_explorer/sql_source.py#block3",
        "src/frame_explorer/sql_source.py#block4",
        "src/frame_explorer/cli.py#block1",
        "src/frame_explorer/cli.py#block2",
        "src/frame_explorer/cli.py#block3",
        "src/frame_explorer/cli.py#block4"
      ]
    },
    {
      "name": "06 · Verify actual transformations",
      "ids": [
        "tests/test_explorer.py#block1",
        "tests/test_explorer.py#block2",
        "tests/test_explorer.py#block3",
        "tests/test_explorer.py#block4",
        "tests/test_explorer.py#block5",
        "tests/test_explorer.py#block6",
        "tests/test_explorer.py#block7",
        "tests/test_explorer.py#block8",
        "tests/test_explorer.py#block9",
        "tests/test_explorer.py#block10",
        "tests/test_explorer.py#block11",
        "tests/test_explorer.py#block12",
        "tests/test_explorer.py#block13",
        "tests/test_explorer.py#block14",
        "tests/test_explorer.py#block15",
        "tests/test_explorer.py#block16",
        "tests/test_explorer.py#block17",
        "tests/test_explorer.py#block18"
      ]
    }
  ],
  "sections": [
    [
      "Foundation",
      [
        "Package and fixtures",
        "Create and normalize frames"
      ]
    ],
    [
      "Build the DataFrame explorer",
      [
        "Filter sort and aggregate",
        "Join and render chart",
        "Use SQL and CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify actual transformations"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the repository",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the DataFrame explorer",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project",
      "output": "Expected: new project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the application",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "cd ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project",
      "output": "Expected: inside the DataFrame explorer."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.x."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the source folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "mkdir -p src/frame_explorer",
      "output": "Expected: src/frame_explorer created.",
      "folder": "src/frame_explorer"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the synthetic fixture directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures created.",
      "folder": "fixtures"
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create the test directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create package configuration",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Pin the existing build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package and fixtures",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Pin pandas Matplotlib and the prior executor",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package and fixtures",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Locate existing SQL pipeline packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package and fixtures",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve remaining local dependency paths",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package and fixtures",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Register the explorer command and test framework",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package and fixtures",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nframe-explorer = \"frame_explorer.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/sales.csv",
      "kind": "file",
      "title": "Create the synthetic sales CSV",
      "path": "fixtures/sales.csv",
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": "",
      "command": "touch fixtures/sales.csv",
      "output": "Expected: empty fixtures/sales.csv created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Introduce columns and a missing cell",
      "path": "fixtures/sales.csv",
      "blockId": "fixtures/sales.csv#block1",
      "phase": "01 · Package and fixtures",
      "snapshot": "category,amount\nBooks,10\nBooks,20\nMusic,5\nMusic,\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/categories.csv",
      "kind": "file",
      "title": "Create the category lookup CSV",
      "path": "fixtures/categories.csv",
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": "",
      "command": "touch fixtures/categories.csv",
      "output": "Expected: empty fixtures/categories.csv created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Introduce a unique key in a lookup table",
      "path": "fixtures/categories.csv",
      "blockId": "fixtures/categories.csv#block1",
      "phase": "01 · Package and fixtures",
      "snapshot": "category,department\nBooks,Print\nMusic,Audio\nBrazil,South America\nCanada,North America\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/empty.csv",
      "kind": "file",
      "title": "Create a header-only CSV fixture",
      "path": "fixtures/empty.csv",
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": "",
      "command": "touch fixtures/empty.csv",
      "output": "Expected: empty fixtures/empty.csv created."
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Declare the columns of the empty fixture",
      "path": "fixtures/empty.csv",
      "blockId": "fixtures/empty.csv#block1",
      "phase": "01 · Package and fixtures",
      "snapshot": "category,amount\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/frame_explorer/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/frame_explorer/__init__.py",
      "blockId": null,
      "phase": "01 · Package and fixtures",
      "snapshot": "",
      "command": "touch src/frame_explorer/__init__.py",
      "output": "Expected: empty src/frame_explorer/__init__.py created."
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Declare the package version",
      "path": "src/frame_explorer/__init__.py",
      "blockId": "src/frame_explorer/__init__.py#block1",
      "phase": "01 · Package and fixtures",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/frame_explorer/frames.py",
      "kind": "file",
      "title": "Create the reusable frame helpers",
      "path": "src/frame_explorer/frames.py",
      "blockId": null,
      "phase": "02 · Create and normalize frames",
      "snapshot": "",
      "command": "touch src/frame_explorer/frames.py",
      "output": "Expected: empty src/frame_explorer/frames.py created."
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Import pandas and basic validation types",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block1",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Check column names and required fields",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block2",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Create an object-typed DataFrame from labeled rows",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block3",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Read a real CSV with explicit dtypes",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block4",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Check the actual CSV shape before further processing",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block5",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Read actual string lookup columns",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block6",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Require the expected lookup shape",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block7",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Validate required measurement columns and size",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block8",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Require actual nonempty category labels",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block9",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n    if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean[\"category\"]):\n        raise ValueError(\"invalid_category\")\n    clean[\"category\"] = clean[\"category\"].astype(\"string\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Preserve nullable integer quantities and exact totals",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block10",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n    if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean[\"category\"]):\n        raise ValueError(\"invalid_category\")\n    clean[\"category\"] = clean[\"category\"].astype(\"string\")\n    present = clean[\"amount\"].dropna()\n    if any(isinstance(v, bool) or not isinstance(v, Integral) or not 0 <= v <= MAX_AMOUNT for v in present):\n        raise ValueError(\"invalid_amount\")\n    clean[\"amount\"] = clean[\"amount\"].astype(\"Int64\")\n    return clean.reset_index(drop=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Convert pandas rows to JSON-compatible records",
      "path": "src/frame_explorer/frames.py",
      "blockId": "src/frame_explorer/frames.py#block11",
      "phase": "02 · Create and normalize frames",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n    if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean[\"category\"]):\n        raise ValueError(\"invalid_category\")\n    clean[\"category\"] = clean[\"category\"].astype(\"string\")\n    present = clean[\"amount\"].dropna()\n    if any(isinstance(v, bool) or not isinstance(v, Integral) or not 0 <= v <= MAX_AMOUNT for v in present):\n        raise ValueError(\"invalid_amount\")\n    clean[\"amount\"] = clean[\"amount\"].astype(\"Int64\")\n    return clean.reset_index(drop=True)\n\n\ndef records(frame: pd.DataFrame) -> list[dict]:\n    plain = frame.astype(object).where(frame.notna(), None)\n    return plain.to_dict(orient=\"records\")\n\n\ndef snapshot(frame: pd.DataFrame) -> dict:\n    return {\"columns\": list(frame.columns), \"dtypes\": {name: str(dtype) for name, dtype in frame.dtypes.items()},\n            \"rows\": records(frame)}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/frame_explorer/transforms.py",
      "kind": "file",
      "title": "Create the DataFrame transformation helpers",
      "path": "src/frame_explorer/transforms.py",
      "blockId": null,
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "",
      "command": "touch src/frame_explorer/transforms.py",
      "output": "Expected: empty src/frame_explorer/transforms.py created."
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Import pandas and validated frame operations",
      "path": "src/frame_explorer/transforms.py",
      "blockId": "src/frame_explorer/transforms.py#block1",
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Filter known values with a boolean mask",
      "path": "src/frame_explorer/transforms.py",
      "blockId": "src/frame_explorer/transforms.py#block2",
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Sort qualifying measurements in a stable order",
      "path": "src/frame_explorer/transforms.py",
      "blockId": "src/frame_explorer/transforms.py#block3",
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Group the original categories without losing missing rows",
      "path": "src/frame_explorer/transforms.py",
      "blockId": "src/frame_explorer/transforms.py#block4",
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Combine exact totals and per-group missing counts",
      "path": "src/frame_explorer/transforms.py",
      "blockId": "src/frame_explorer/transforms.py#block5",
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n    summary = pd.concat([totals, observations, known], axis=1).reset_index()\n    summary[\"missing_rows\"] = summary[\"rows\"] - summary[\"known\"]\n    return summary\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Validate one metadata record per category",
      "path": "src/frame_explorer/transforms.py",
      "blockId": "src/frame_explorer/transforms.py#block6",
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n    summary = pd.concat([totals, observations, known], axis=1).reset_index()\n    summary[\"missing_rows\"] = summary[\"rows\"] - summary[\"known\"]\n    return summary\n\n\ndef join_groups(summary: pd.DataFrame, lookup: pd.DataFrame) -> pd.DataFrame:\n    require_columns(summary, \"category\", \"total\")\n    require_columns(lookup, \"category\", \"department\")\n    right = lookup.loc[:, [\"category\", \"department\"]].copy()\n    if right[\"category\"].duplicated().any():\n        raise ValueError(\"duplicate_lookup_key\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Left join metadata without dropping categories",
      "path": "src/frame_explorer/transforms.py",
      "blockId": "src/frame_explorer/transforms.py#block7",
      "phase": "03 · Filter sort and aggregate",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n    summary = pd.concat([totals, observations, known], axis=1).reset_index()\n    summary[\"missing_rows\"] = summary[\"rows\"] - summary[\"known\"]\n    return summary\n\n\ndef join_groups(summary: pd.DataFrame, lookup: pd.DataFrame) -> pd.DataFrame:\n    require_columns(summary, \"category\", \"total\")\n    require_columns(lookup, \"category\", \"department\")\n    right = lookup.loc[:, [\"category\", \"department\"]].copy()\n    if right[\"category\"].duplicated().any():\n        raise ValueError(\"duplicate_lookup_key\")\n    for name in (\"category\", \"department\"):\n        if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in right[name]):\n            raise ValueError(\"invalid_lookup_value\")\n        right[name] = right[name].astype(\"string\")\n    return summary.merge(right, on=\"category\", how=\"left\", validate=\"one_to_one\",\n                         sort=False, indicator=\"lookup_status\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/frame_explorer/chart.py",
      "kind": "file",
      "title": "Create the reusable chart renderer",
      "path": "src/frame_explorer/chart.py",
      "blockId": null,
      "phase": "04 · Join and render chart",
      "snapshot": "",
      "command": "touch src/frame_explorer/chart.py",
      "output": "Expected: empty src/frame_explorer/chart.py created."
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Import a headless Matplotlib figure and numeric checks",
      "path": "src/frame_explorer/chart.py",
      "blockId": "src/frame_explorer/chart.py#block1",
      "phase": "04 · Join and render chart",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Require distinct labeled finite numeric chart values",
      "path": "src/frame_explorer/chart.py",
      "blockId": "src/frame_explorer/chart.py#block2",
      "phase": "04 · Join and render chart",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Reject missing and nonfinite chart data",
      "path": "src/frame_explorer/chart.py",
      "blockId": "src/frame_explorer/chart.py#block3",
      "phase": "04 · Join and render chart",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Construct an actual Matplotlib figure and axes",
      "path": "src/frame_explorer/chart.py",
      "blockId": "src/frame_explorer/chart.py#block4",
      "phase": "04 · Join and render chart",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Draw bars directly from the calculated table",
      "path": "src/frame_explorer/chart.py",
      "blockId": "src/frame_explorer/chart.py#block5",
      "phase": "04 · Join and render chart",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n    bars = ax.bar(labels, values, color=\"#C96F23\", width=0.55)\n    ax.set_title(title, loc=\"left\", weight=\"bold\")\n    ax.set_xlabel(label_col.replace(\"_\", \" \").capitalize())\n    ax.set_ylabel(f\"{value_col.replace('_', ' ').capitalize()} ({unit})\")\n    ax.bar_label(bars, labels=[str(v) for v in values], padding=4)\n    ax.margins(y=0.18)\n    ax.set_axisbelow(True)\n    ax.grid(axis=\"y\", alpha=0.22)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Return the completed reusable figure",
      "path": "src/frame_explorer/chart.py",
      "blockId": "src/frame_explorer/chart.py#block6",
      "phase": "04 · Join and render chart",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n    bars = ax.bar(labels, values, color=\"#C96F23\", width=0.55)\n    ax.set_title(title, loc=\"left\", weight=\"bold\")\n    ax.set_xlabel(label_col.replace(\"_\", \" \").capitalize())\n    ax.set_ylabel(f\"{value_col.replace('_', ' ').capitalize()} ({unit})\")\n    ax.bar_label(bars, labels=[str(v) for v in values], padding=4)\n    ax.margins(y=0.18)\n    ax.set_axisbelow(True)\n    ax.grid(axis=\"y\", alpha=0.22)\n    if len(labels) > 6:\n        ax.tick_params(axis=\"x\", labelrotation=35)\n    return fig, ax\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Save the actual chart without overwriting an existing file",
      "path": "src/frame_explorer/chart.py",
      "blockId": "src/frame_explorer/chart.py#block7",
      "phase": "04 · Join and render chart",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n    bars = ax.bar(labels, values, color=\"#C96F23\", width=0.55)\n    ax.set_title(title, loc=\"left\", weight=\"bold\")\n    ax.set_xlabel(label_col.replace(\"_\", \" \").capitalize())\n    ax.set_ylabel(f\"{value_col.replace('_', ' ').capitalize()} ({unit})\")\n    ax.bar_label(bars, labels=[str(v) for v in values], padding=4)\n    ax.margins(y=0.18)\n    ax.set_axisbelow(True)\n    ax.grid(axis=\"y\", alpha=0.22)\n    if len(labels) > 6:\n        ax.tick_params(axis=\"x\", labelrotation=35)\n    return fig, ax\n\n\ndef save_png(fig: Figure, path: Path) -> None:\n    if path.suffix.lower() != \".png\":\n        raise ValueError(\"chart_requires_png\")\n    with path.open(\"xb\") as output:\n        fig.savefig(output, format=\"png\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/frame_explorer/report.py",
      "kind": "file",
      "title": "Create the before and after report",
      "path": "src/frame_explorer/report.py",
      "blockId": null,
      "phase": "04 · Join and render chart",
      "snapshot": "",
      "command": "touch src/frame_explorer/report.py",
      "output": "Expected: empty src/frame_explorer/report.py created."
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Connect normalized frames transformations and charts",
      "path": "src/frame_explorer/report.py",
      "blockId": "src/frame_explorer/report.py#block1",
      "phase": "04 · Join and render chart",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Compute independent before filtered and grouped views",
      "path": "src/frame_explorer/report.py",
      "blockId": "src/frame_explorer/report.py#block2",
      "phase": "04 · Join and render chart",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Select only known group totals for plotting",
      "path": "src/frame_explorer/report.py",
      "blockId": "src/frame_explorer/report.py#block3",
      "phase": "04 · Join and render chart",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n    eligible = grouped.dropna(subset=[\"total\"])\n    chart = None\n    omitted = len(grouped) - len(eligible)\n    if chart_path is not None and not eligible.empty:\n        labels, values = chart_data(eligible, \"category\", \"total\")\n        fig, ax = bar_figure(eligible, \"category\", \"total\", unit=unit, title=\"Category totals\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Save and describe the exact generated chart",
      "path": "src/frame_explorer/report.py",
      "blockId": "src/frame_explorer/report.py#block4",
      "phase": "04 · Join and render chart",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n    eligible = grouped.dropna(subset=[\"total\"])\n    chart = None\n    omitted = len(grouped) - len(eligible)\n    if chart_path is not None and not eligible.empty:\n        labels, values = chart_data(eligible, \"category\", \"total\")\n        fig, ax = bar_figure(eligible, \"category\", \"total\", unit=unit, title=\"Category totals\")\n        save_png(fig, chart_path)\n        chart = {\"file\": chart_path.name, \"labels\": labels, \"values\": values, \"unit\": unit}\n    return {\"source\": source, \"unit\": unit, \"before\": snapshot(before),\n            \"missing_amount_rows\": int(before[\"amount\"].isna().sum()),\n            \"filter_minimum\": int(minimum), \"filtered_sorted\": snapshot(filtered),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Include grouped and joined tables plus omission counts",
      "path": "src/frame_explorer/report.py",
      "blockId": "src/frame_explorer/report.py#block5",
      "phase": "04 · Join and render chart",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n    eligible = grouped.dropna(subset=[\"total\"])\n    chart = None\n    omitted = len(grouped) - len(eligible)\n    if chart_path is not None and not eligible.empty:\n        labels, values = chart_data(eligible, \"category\", \"total\")\n        fig, ax = bar_figure(eligible, \"category\", \"total\", unit=unit, title=\"Category totals\")\n        save_png(fig, chart_path)\n        chart = {\"file\": chart_path.name, \"labels\": labels, \"values\": values, \"unit\": unit}\n    return {\"source\": source, \"unit\": unit, \"before\": snapshot(before),\n            \"missing_amount_rows\": int(before[\"amount\"].isna().sum()),\n            \"filter_minimum\": int(minimum), \"filtered_sorted\": snapshot(filtered),\n            \"groups\": snapshot(grouped), \"joined\": snapshot(joined),\n            \"unmatched_groups\": int(joined[\"lookup_status\"].eq(\"left_only\").sum()),\n            \"unknown_total_groups\": omitted, \"chart\": chart}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/frame_explorer/sql_source.py",
      "kind": "file",
      "title": "Create the optional real SQL-row adapter",
      "path": "src/frame_explorer/sql_source.py",
      "blockId": null,
      "phase": "05 · Use SQL and CLI",
      "snapshot": "",
      "command": "touch src/frame_explorer/sql_source.py",
      "output": "Expected: empty src/frame_explorer/sql_source.py created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import the actual guarded SQL boundary",
      "path": "src/frame_explorer/sql_source.py",
      "blockId": "src/frame_explorer/sql_source.py#block1",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Define a narrow fixed authorized SQL fixture query",
      "path": "src/frame_explorer/sql_source.py",
      "blockId": "src/frame_explorer/sql_source.py#block2",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n\n\nDEMO_SQL = (\n    \"SELECT Customer.Country AS category, 1 AS amount FROM Customer \"\n    \"WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId\"\n)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Convert only successful bounded SQL results to frames",
      "path": "src/frame_explorer/sql_source.py",
      "blockId": "src/frame_explorer/sql_source.py#block3",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n\n\nDEMO_SQL = (\n    \"SELECT Customer.Country AS category, 1 AS amount FROM Customer \"\n    \"WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId\"\n)\n\n\ndef frame_from_execution(result: Execution) -> pd.DataFrame:\n    if type(result) is not Execution or result.status != \"ok\" or result.code != \"OK\":\n        raise ValueError(\"sql_result_not_successful\")\n    if result.row_count > 200:\n        raise ValueError(\"sql_result_over_limit\")\n    return frame_from_rows(result.columns, result.rows)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Run the fixed query through the prior read-only executor",
      "path": "src/frame_explorer/sql_source.py",
      "blockId": "src/frame_explorer/sql_source.py#block4",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n\n\nDEMO_SQL = (\n    \"SELECT Customer.Country AS category, 1 AS amount FROM Customer \"\n    \"WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId\"\n)\n\n\ndef frame_from_execution(result: Execution) -> pd.DataFrame:\n    if type(result) is not Execution or result.status != \"ok\" or result.code != \"OK\":\n        raise ValueError(\"sql_result_not_successful\")\n    if result.row_count > 200:\n        raise ValueError(\"sql_result_over_limit\")\n    return frame_from_rows(result.columns, result.rows)\n\n\ndef load_sql(path: Path) -> pd.DataFrame:\n    result = execute_sql(path, DEMO_SQL, (\"Customer\",))\n    return frame_from_execution(result)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/frame_explorer/cli.py",
      "kind": "file",
      "title": "Create the local explorer command",
      "path": "src/frame_explorer/cli.py",
      "blockId": null,
      "phase": "05 · Use SQL and CLI",
      "snapshot": "",
      "command": "touch src/frame_explorer/cli.py",
      "output": "Expected: empty src/frame_explorer/cli.py created."
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Import the actual source and report functions",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block1",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Accept one source and explicit lookup metadata",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block2",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Preserve source and measurement units across the report",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block3",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Emit actual JSON or a controlled local error",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block4",
      "phase": "05 · Use SQL and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_explorer.py",
      "kind": "file",
      "title": "Create the executable regression suite",
      "path": "tests/test_explorer.py",
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": "",
      "command": "touch tests/test_explorer.py",
      "output": "Expected: empty tests/test_explorer.py created."
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Import testing and data libraries",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block1",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Import all reusable explorer boundaries",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block2",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Check exact original rows and nullable data types",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block3",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Check generic row construction preserves large integers",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block4",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Reject malformed and duplicate column inputs",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block5",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Reject invalid quantities and category values",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block6",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Verify filtering sorting and original frame preservation",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block7",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Verify full grouped rows counts and totals",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block8",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Verify left joins preserve totals and unmatched categories",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block9",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Reject duplicate lookup keys without inflating totals",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block10",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Check empty CSV produces no rows or chart",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block11",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Preserve unknown totals and omit only unknown bars",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block12",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Inspect actual chart objects and decode generated PNG",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block13",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Verify PNG dimensions and exclusive file creation",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block14",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Reject unsuitable generic chart data",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block15",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Check literal NA text and missing column error",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block16",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n\n\ndef test_csv_policy(tmp_path):\n    source = tmp_path / \"sales.csv\"\n    source.write_text(\"category,amount\\nNA,0\\n\")\n    assert records(read_sales(source)) == [{\"category\": \"NA\", \"amount\": 0}]\n    with pytest.raises(ValueError, match=\"missing_column\"):\n        read_sales(FIX / \"categories.csv\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Check actual Chinook query and unchanged fixture bytes",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block17",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n\n\ndef test_csv_policy(tmp_path):\n    source = tmp_path / \"sales.csv\"\n    source.write_text(\"category,amount\\nNA,0\\n\")\n    assert records(read_sales(source)) == [{\"category\": \"NA\", \"amount\": 0}]\n    with pytest.raises(ValueError, match=\"missing_column\"):\n        read_sales(FIX / \"categories.csv\")\n\n\ndef test_sql(tmp_path):\n    path = tmp_path / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    frame = load_sql(path)\n    assert dict(zip(aggregate(frame)[\"category\"], aggregate(frame)[\"total\"])) == {\"Brazil\": 5, \"Canada\": 8}\n    assert len(frame) == 13 and path.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Reject unsuccessful or excessive SQL result records",
      "path": "tests/test_explorer.py",
      "blockId": "tests/test_explorer.py#block18",
      "phase": "06 · Verify actual transformations",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n\n\ndef test_csv_policy(tmp_path):\n    source = tmp_path / \"sales.csv\"\n    source.write_text(\"category,amount\\nNA,0\\n\")\n    assert records(read_sales(source)) == [{\"category\": \"NA\", \"amount\": 0}]\n    with pytest.raises(ValueError, match=\"missing_column\"):\n        read_sales(FIX / \"categories.csv\")\n\n\ndef test_sql(tmp_path):\n    path = tmp_path / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    frame = load_sql(path)\n    assert dict(zip(aggregate(frame)[\"category\"], aggregate(frame)[\"total\"])) == {\"Brazil\": 5, \"Canada\": 8}\n    assert len(frame) == 13 and path.read_bytes() == before\n\n\ndef test_bad_sql(tmp_path):\n    with pytest.raises(ValueError, match=\"sql_result_not_successful\"):\n        load_sql(tmp_path / \"absent.db\")\n    assert not (tmp_path / \"absent.db\").exists()\n    with pytest.raises(ValueError, match=\"sql_result_not_successful\"):\n        frame_from_execution(Execution(\"error\", \"DATABASE\", \"failed\", 0))\n    with pytest.raises(ValueError, match=\"sql_result_over_limit\"):\n        frame_from_execution(Execution(\"ok\", \"OK\", \"\", 0, (\"x\",), ((1,),) * 201))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "setup",
      "title": "Inspect the completed application directory",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: fixtures  pyproject.toml  src  tests  uv.lock (after locking)."
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Inspect the actual sales data",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": null,
      "command": "cat fixtures/sales.csv",
      "output": "category,amount\nBooks,10\nBooks,20\nMusic,5\nMusic,"
    },
    {
      "id": "step:88",
      "kind": "setup",
      "title": "Review actual authored files",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": null,
      "command": "find src tests fixtures -type f | sort",
      "output": "Expected authored files:\nfixtures/categories.csv\nfixtures/empty.csv\nfixtures/sales.csv\nsrc/frame_explorer/__init__.py\nsrc/frame_explorer/chart.py\nsrc/frame_explorer/cli.py\nsrc/frame_explorer/frames.py\nsrc/frame_explorer/report.py\nsrc/frame_explorer/sql_source.py\nsrc/frame_explorer/transforms.py\ntests/test_explorer.py"
    },
    {
      "id": "step:89",
      "kind": "setup",
      "title": "Generate the locked dependency graph",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated with pandas 2.3.3, Matplotlib 3.10.8 and actual upstream packages."
    },
    {
      "id": "step:90",
      "kind": "setup",
      "title": "Install the locked application",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed frame-explorer, pandas 2.3.3, Matplotlib 3.10.8 and actual earlier SQL packages."
    },
    {
      "id": "step:91",
      "kind": "command",
      "title": "Run the real CSV report and generate its chart",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block4",
      "phase": "06 · Verify actual transformations",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "command": "uv run --locked frame-explorer --csv fixtures/sales.csv --lookup fixtures/categories.csv --minimum 10 --chart category-totals.png",
      "output": "Verified stdout:\n{\n  \"status\": \"ok\",\n  \"source\": \"fixture_csv\",\n  \"unit\": \"units\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"amount\": 10\n      },\n      {\n        \"category\": \"Books\",\n        \"amount\": 20\n      },\n      {\n        \"category\": \"Music\",\n        \"amount\": 5\n      },\n      {\n        \"category\": \"Music\",\n        \"amount\": null\n      }\n    ]\n  },\n  \"missing_amount_rows\": 1,\n  \"filter_minimum\": 10,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"amount\": 20\n      },\n      {\n        \"category\": \"Books\",\n        \"amount\": 10\n      }\n    ]\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"total\": 30,\n        \"rows\": 2,\n        \"known\": 2,\n        \"missing_rows\": 0\n      },\n      {\n        \"category\": \"Music\",\n        \"total\": 5,\n        \"rows\": 2,\n        \"known\": 1,\n        \"missing_rows\": 1\n      }\n    ]\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"total\": 30,\n        \"rows\": 2,\n        \"known\": 2,\n        \"missing_rows\": 0,\n        \"department\": \"Print\",\n        \"lookup_status\": \"both\"\n      },\n      {\n        \"category\": \"Music\",\n        \"total\": 5,\n        \"rows\": 2,\n        \"known\": 1,\n        \"missing_rows\": 1,\n        \"department\": \"Audio\",\n        \"lookup_status\": \"both\"\n      }\n    ]\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": {\n    \"file\": \"category-totals.png\",\n    \"labels\": [\n      \"Books\",\n      \"Music\"\n    ],\n    \"values\": [\n      30,\n      5\n    ],\n    \"unit\": \"units\"\n  }\n}\nExit 0."
    },
    {
      "id": "step:92",
      "kind": "setup",
      "title": "Initialize the pinned local Chinook fixture",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": null,
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0."
    },
    {
      "id": "step:93",
      "kind": "command",
      "title": "Explore actual guarded SQL result rows",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block4",
      "phase": "06 · Verify actual transformations",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "command": "uv run --locked frame-explorer --db chinook.db --lookup fixtures/categories.csv --chart country-customers.png",
      "output": "Verified stdout:\n{\n  \"status\": \"ok\",\n  \"source\": \"chinook_brazil_canada\",\n  \"unit\": \"customers\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      }\n    ]\n  },\n  \"missing_amount_rows\": 0,\n  \"filter_minimum\": 0,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      }\n    ]\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"total\": 5,\n        \"rows\": 5,\n        \"known\": 5,\n        \"missing_rows\": 0\n      },\n      {\n        \"category\": \"Canada\",\n        \"total\": 8,\n        \"rows\": 8,\n        \"known\": 8,\n        \"missing_rows\": 0\n      }\n    ]\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"total\": 5,\n        \"rows\": 5,\n        \"known\": 5,\n        \"missing_rows\": 0,\n        \"department\": \"South America\",\n        \"lookup_status\": \"both\"\n      },\n      {\n        \"category\": \"Canada\",\n        \"total\": 8,\n        \"rows\": 8,\n        \"known\": 8,\n        \"missing_rows\": 0,\n        \"department\": \"North America\",\n        \"lookup_status\": \"both\"\n      }\n    ]\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": {\n    \"file\": \"country-customers.png\",\n    \"labels\": [\n      \"Brazil\",\n      \"Canada\"\n    ],\n    \"values\": [\n      5,\n      8\n    ],\n    \"unit\": \"customers\"\n  }\n}\nExit 0."
    },
    {
      "id": "step:94",
      "kind": "command",
      "title": "Handle an actual empty source",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block4",
      "phase": "06 · Verify actual transformations",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "command": "uv run --locked frame-explorer --csv fixtures/empty.csv --lookup fixtures/categories.csv --chart empty.png",
      "output": "Verified stdout:\n{\n  \"status\": \"ok\",\n  \"source\": \"fixture_csv\",\n  \"unit\": \"units\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"missing_amount_rows\": 0,\n  \"filter_minimum\": 0,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": []\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": null\n}\nExit 0."
    },
    {
      "id": "step:95",
      "kind": "command",
      "title": "Reject a CSV with a missing required column",
      "path": "src/frame_explorer/cli.py",
      "blockId": "src/frame_explorer/cli.py#block4",
      "phase": "06 · Verify actual transformations",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "command": "uv run --locked frame-explorer --csv fixtures/categories.csv --lookup fixtures/categories.csv",
      "output": "Verified stdout:\n{\n  \"status\": \"error\",\n  \"code\": \"missing_column\"\n}\nExit 1."
    },
    {
      "id": "step:96",
      "kind": "setup",
      "title": "Run the actual regression tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify actual transformations",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 26 passed."
    },
    {
      "id": "step:97",
      "kind": "result",
      "title": "Your finished DataFrame explorer and chart",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "07 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "src/frame_explorer/frames.py#block5",
      "to": "src/frame_explorer/frames.py#block2",
      "evidence": "Validates the actual required columns and shape."
    },
    {
      "from": "src/frame_explorer/transforms.py#block2",
      "to": "src/frame_explorer/frames.py#block10",
      "evidence": "Normalizes before using a mask."
    },
    {
      "from": "src/frame_explorer/transforms.py#block3",
      "to": "src/frame_explorer/frames.py#block10",
      "evidence": "Normalizes the sort input."
    },
    {
      "from": "src/frame_explorer/transforms.py#block4",
      "to": "src/frame_explorer/frames.py#block10",
      "evidence": "Normalizes all original observations before grouping."
    },
    {
      "from": "src/frame_explorer/transforms.py#block5",
      "to": "src/frame_explorer/transforms.py#block4",
      "evidence": "Combines sums, size and known counts."
    },
    {
      "from": "src/frame_explorer/transforms.py#block7",
      "to": "src/frame_explorer/transforms.py#block6",
      "evidence": "Checks lookup keys before a left merge."
    },
    {
      "from": "src/frame_explorer/chart.py#block2",
      "to": "src/frame_explorer/frames.py#block2",
      "evidence": "Requires both requested columns."
    },
    {
      "from": "src/frame_explorer/chart.py#block4",
      "to": "src/frame_explorer/chart.py#block3",
      "evidence": "Uses only checked numeric values."
    },
    {
      "from": "src/frame_explorer/chart.py#block5",
      "to": "src/frame_explorer/chart.py#block4",
      "evidence": "Draws actual validated coordinates and annotations."
    },
    {
      "from": "src/frame_explorer/report.py#block2",
      "to": "src/frame_explorer/transforms.py#block2",
      "evidence": "Derives an independent filtered view."
    },
    {
      "from": "src/frame_explorer/report.py#block2",
      "to": "src/frame_explorer/transforms.py#block5",
      "evidence": "Aggregates full original observations."
    },
    {
      "from": "src/frame_explorer/report.py#block2",
      "to": "src/frame_explorer/transforms.py#block7",
      "evidence": "Adds metadata without multiplying rows."
    },
    {
      "from": "src/frame_explorer/report.py#block3",
      "to": "src/frame_explorer/transforms.py#block5",
      "evidence": "Excludes unknown group totals explicitly."
    },
    {
      "from": "src/frame_explorer/report.py#block4",
      "to": "src/frame_explorer/chart.py#block7",
      "evidence": "Saves actual generated figure."
    },
    {
      "from": "src/frame_explorer/sql_source.py#block4",
      "to": "src/frame_explorer/sql_source.py#block3",
      "evidence": "Adapts the actual bounded execution result."
    },
    {
      "from": "src/frame_explorer/sql_source.py#block3",
      "to": "src/frame_explorer/frames.py#block3",
      "evidence": "Uses generic row construction."
    },
    {
      "from": "src/frame_explorer/cli.py#block3",
      "to": "src/frame_explorer/sql_source.py#block4",
      "evidence": "Chooses the real optional guarded source."
    },
    {
      "from": "src/frame_explorer/cli.py#block3",
      "to": "src/frame_explorer/report.py#block2",
      "evidence": "Runs shared transformation report."
    },
    {
      "from": "tests/test_explorer.py#block8",
      "to": "src/frame_explorer/transforms.py#block5",
      "evidence": "Checks exact independently calculated rows."
    },
    {
      "from": "tests/test_explorer.py#block13",
      "to": "src/frame_explorer/chart.py#block5",
      "evidence": "Checks real bar patches, labels and annotations."
    },
    {
      "from": "tests/test_explorer.py#block14",
      "to": "src/frame_explorer/chart.py#block7",
      "evidence": "Checks actual PNG and overwrite denial."
    },
    {
      "from": "tests/test_explorer.py#block17",
      "to": "src/frame_explorer/sql_source.py#block4",
      "evidence": "Verifies actual guarded query and unchanged fixture."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
