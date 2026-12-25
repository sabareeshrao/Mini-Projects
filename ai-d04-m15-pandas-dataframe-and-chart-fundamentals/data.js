globalThis.MINI_PROJECT = {
  "title": "Pandas DataFrame and Chart Fundamentals",
  "projectId": "ai-d04-m15-pandas-dataframe-and-chart-fundamentals",
  "stack": "Python 3.12 · pandas 2.3.3 · Matplotlib 3.10.8 · SQLite · uv · pytest",
  "files": [
    "pyproject.toml",
    "fixtures/sales.csv",
    "fixtures/categories.csv",
    "fixtures/empty.csv",
    "src/frame_explorer/__init__.py",
    "src/frame_explorer/frames.py",
    "src/frame_explorer/transforms.py",
    "src/frame_explorer/chart.py",
    "src/frame_explorer/report.py",
    "src/frame_explorer/sql_source.py",
    "src/frame_explorer/cli.py",
    "tests/test_explorer.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — transform rows into trustworthy charts",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build a reusable fixture-driven table explorer and actual chart renderer.",
    "mentor": [
      "Build a reusable pandas DataFrame explorer before the agent's chart presenter. Load synthetic CSV rows or actual guarded SQL rows, verify data types, preserve the original rows, filter and sort a separate view, aggregate known amounts, join descriptive labels and render a real labeled Matplotlib chart from the calculated totals.",
      "Use Python 3.12, uv 0.13.15, Bash/Git Bash and the committed fixtures. Optional SQL demonstration uses the existing Chinook and D04-M08 executor packages. All inputs are local fixtures; no LLM or user data. The browser replays actual verified command results and a generated PNG; execute the Python project locally."
    ],
    "check": "Why distinguish a missing amount from a measured zero?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Pandas DataFrame and Chart Fundamentals",
      "description": "Build a reusable pandas DataFrame explorer before the agent's chart presenter. Load synthetic CSV rows or actual guarded SQL rows, verify data types, preserve the original rows, filter and sort a separate view, aggregate known amounts, join descriptive labels and render a real labeled Matplotlib chart from the calculated totals.",
      "flow": [
        {
          "label": "Load actual rows",
          "detail": "CSV or guarded SQL → typed DataFrame"
        },
        {
          "label": "Transform",
          "detail": "Filter and sort a separate view · group all observations"
        },
        {
          "label": "Join and audit",
          "detail": "Unique lookup keys · known and missing counts"
        },
        {
          "label": "Plot and verify",
          "detail": "Matplotlib bars from calculated totals · explicit units"
        }
      ],
      "examples": [
        {
          "request": "Books 10, Books 20, Music 5, Music null",
          "status": "OK",
          "body": "Books = 30 units; Music = 5 units; missing amounts = 1."
        },
        {
          "request": "Actual guarded Chinook query",
          "status": "OK",
          "body": "Brazil = 5 customers; Canada = 8 customers."
        },
        {
          "request": "Header only or missing column",
          "status": "EMPTY / ERROR",
          "body": "No observations: no chart. Missing column: controlled error."
        }
      ],
      "prerequisites": "Use Python 3.12, uv 0.13.15, Bash/Git Bash and the committed fixtures. Optional SQL demonstration uses the existing Chinook and D04-M08 executor packages. All inputs are local fixtures; no LLM or user data. The browser replays actual verified command results and a generated PNG; execute the Python project locally.",
      "roadmap": [
        "Create the pinned package and small fixtures.",
        "Construct DataFrames and normalize explicit nullable types.",
        "Filter, sort and group without mutating the source.",
        "Validate lookup keys and create the labeled chart.",
        "Load guarded SQL rows and expose the local CLI.",
        "Verify exact rows, chart values, errors and unchanged database."
      ],
      "concepts": [
        {
          "name": "DataFrame",
          "description": "A labeled table with typed columns."
        },
        {
          "name": "Nullable Int64",
          "description": "An integer column that can hold missing observations."
        },
        {
          "name": "Boolean mask",
          "description": "Select rows without changing the source."
        },
        {
          "name": "GroupBy",
          "description": "Calculate known totals and count observations separately."
        },
        {
          "name": "Left join",
          "description": "Attach unique descriptive keys while retaining unmatched groups."
        },
        {
          "name": "Matplotlib Axes",
          "description": "One plotting area with bars and labels derived from actual table values."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI Day 04",
          "Prerequisite for the result presenter."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed reusable table functions."
        ],
        [
          "Tabular data",
          "pandas 2.3.3",
          "DataFrame, nullable dtypes, transformations."
        ],
        [
          "Charts",
          "Matplotlib 3.10.8",
          "Actual headless PNG."
        ],
        [
          "Database",
          "Optional Chinook v1.4.5 · SQLite",
          "Actual D04-M08 read-only executor."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Reproducible locked installation."
        ],
        [
          "Interface",
          "CLI · JSON / Python API",
          "No model needed."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "26 automated checks."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "Start inside the existing repository so the new DataFrame explorer can install the earlier SQL executor. All other mini projects remain in their own directories."
      ],
      "check": "Why start inside the repository checkout?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the DataFrame explorer",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the DataFrame explorer",
      "mentor": [
        "Create a separate learning application for tabular transformations and charts. Later presentation agents can reuse its helpers rather than implement common pandas operations again."
      ],
      "check": "What will this prerequisite teach?",
      "links": [],
      "command": "mkdir -p ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project",
      "output": "Expected: new project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the application",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the application",
      "mentor": [
        "Enter the project before creating the source folders and dependency metadata. The terminal commands later install the libraries and run the actual fixture examples."
      ],
      "check": "Where will the virtual environment live?",
      "links": [],
      "command": "cd ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project",
      "output": "Expected: inside the DataFrame explorer.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Python",
      "mentor": [
        "Confirm the Python release used by earlier SQL projects. The explorer uses the same release so its optional data source can connect through the existing executor."
      ],
      "check": "Which Python release is required here?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x.",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check uv",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check uv",
      "mentor": [
        "Confirm the package manager before declaring pinned pandas and Matplotlib dependencies. The generated dependency lockfile will allow the tested environment to be recreated later."
      ],
      "check": "What file pins the full resolved dependency graph?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the source folder",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the source folder",
      "mentor": [
        "Create the source directory for frame creation, transformations, chart rendering and shell integration. Separating the reusable operations from the command makes later agent integration straightforward."
      ],
      "check": "Why separate transformations from the CLI?",
      "links": [],
      "command": "mkdir -p src/frame_explorer",
      "output": "Expected: src/frame_explorer created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the synthetic fixture directory",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the synthetic fixture directory",
      "mentor": [
        "Create a directory for small known input tables. Use fictional categories and quantities so the results can be calculated by hand without involving user data."
      ],
      "check": "What makes fixture data useful for learning?",
      "links": [],
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create the test directory",
      "phase": "Package and fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test directory",
      "mentor": [
        "Create a test folder before writing application code. Each transformation will have independently checked rows and data types, including missing values and actual chart labels."
      ],
      "check": "Will the tests inspect real Matplotlib bars?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create package configuration",
      "phase": "Package and fixtures",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package configuration",
      "mentor": [
        "Create an empty package configuration before declaring dependencies. The DataFrame application will use the same Python source layout and build tooling as earlier projects."
      ],
      "check": "What describes the installed Python package?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 10,
      "title": "Pin the existing build backend",
      "phase": "Package and fixtures",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the existing build backend",
      "mentor": [
        "Use the same setuptools backend as earlier Python projects. Pin its version to make the new explorer install consistently from its actual authored source."
      ],
      "check": "Which backend builds the package?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Pin pandas Matplotlib and the prior executor",
      "phase": "Package and fixtures",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n",
      "highlight": [
        [
          5,
          12
        ]
      ],
      "goal": "Pin pandas Matplotlib and the prior executor",
      "mentor": [
        "Declare the package and its Python version, then pin pandas for tabular work and Matplotlib for plotting. Reuse the real Sql Executor and Chinook packages."
      ],
      "check": "Which two new libraries are used?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Locate existing SQL pipeline packages",
      "phase": "Package and fixtures",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Locate existing SQL pipeline packages",
      "mentor": [
        "Connect the optional real SQL source to its existing local executor and dependencies. This step does not introduce a new database driver or bypass validation."
      ],
      "check": "Why depend on the earlier SQL executor?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Resolve remaining local dependency paths",
      "phase": "Package and fixtures",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "highlight": [
        [
          20,
          24
        ]
      ],
      "goal": "Resolve remaining local dependency paths",
      "mentor": [
        "Complete the relative paths for transitive dependencies from the earlier SQL project. The package installer can now build the actual prior source without copying it."
      ],
      "check": "Which earlier package initializes Chinook?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Register the explorer command and test framework",
      "phase": "Package and fixtures",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"frame-explorer\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pandas==2.3.3\", \"matplotlib==3.10.8\",\n    \"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nframe-explorer = \"frame_explorer.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          26,
          33
        ]
      ],
      "goal": "Register the explorer command and test framework",
      "mentor": [
        "Expose the installed command and configure source discovery before writing the implementation. Pin pytest for checking actual calculated rows, integer types and generated chart data."
      ],
      "check": "What installed command runs the explorer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create the synthetic sales CSV",
      "phase": "Package and fixtures",
      "path": "fixtures/sales.csv",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the synthetic sales CSV",
      "mentor": [
        "Create the first empty CSV file before adding the header and four sales records. A CSV stores each row on one line separated by commas."
      ],
      "check": "What does CSV stand for?",
      "links": [],
      "command": "touch fixtures/sales.csv",
      "output": "Expected: empty fixtures/sales.csv created.",
      "focus": null,
      "eventId": "file:fixtures/sales.csv"
    },
    {
      "id": 16,
      "title": "Introduce columns and a missing cell",
      "phase": "Package and fixtures",
      "path": "fixtures/sales.csv",
      "snapshot": "category,amount\nBooks,10\nBooks,20\nMusic,5\nMusic,\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Introduce columns and a missing cell",
      "mentor": [
        "Write two categories with integer quantities and one deliberately missing amount. These four records have a known total that lets us verify later group calculations."
      ],
      "check": "What does the final empty amount cell represent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create the category lookup CSV",
      "phase": "Package and fixtures",
      "path": "fixtures/categories.csv",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the category lookup CSV",
      "mentor": [
        "Create a second empty CSV to teach joining tables. It will relate category names to department or region labels without changing any of the measured quantities."
      ],
      "check": "What is a lookup table?",
      "links": [],
      "command": "touch fixtures/categories.csv",
      "output": "Expected: empty fixtures/categories.csv created.",
      "focus": null,
      "eventId": "file:fixtures/categories.csv"
    },
    {
      "id": 18,
      "title": "Introduce a unique key in a lookup table",
      "phase": "Package and fixtures",
      "path": "fixtures/categories.csv",
      "snapshot": "category,department\nBooks,Print\nMusic,Audio\nBrazil,South America\nCanada,North America\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Introduce a unique key in a lookup table",
      "mentor": [
        "Write category metadata using one row per key, including two country labels for the optional SQL example. These records add descriptions without changing the aggregate values."
      ],
      "check": "Which shared column connects both tables?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Create a header-only CSV fixture",
      "phase": "Package and fixtures",
      "path": "fixtures/empty.csv",
      "snapshot": "",
      "highlight": [],
      "goal": "Create a header-only CSV fixture",
      "mentor": [
        "Create an empty fixture file to distinguish an empty table from a table with missing amounts. Add its schema header in the next code step."
      ],
      "check": "Why distinguish empty rows from missing cells?",
      "links": [],
      "command": "touch fixtures/empty.csv",
      "output": "Expected: empty fixtures/empty.csv created.",
      "focus": null,
      "eventId": "file:fixtures/empty.csv"
    },
    {
      "id": 20,
      "title": "Declare the columns of the empty fixture",
      "phase": "Package and fixtures",
      "path": "fixtures/empty.csv",
      "snapshot": "category,amount\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Declare the columns of the empty fixture",
      "mentor": [
        "Write only the required CSV header and no observations. The loader should retain the typed schema and produce no summary groups or generated chart."
      ],
      "check": "How many observations are in this fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Create the package initializer",
      "phase": "Package and fixtures",
      "path": "src/frame_explorer/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Create the empty Python package initializer so the upcoming modules can be installed and imported. The explorer remains a small independent reusable application."
      ],
      "check": "What identifies the source directory as a package?",
      "links": [],
      "command": "touch src/frame_explorer/__init__.py",
      "output": "Expected: empty src/frame_explorer/__init__.py created.",
      "focus": null,
      "eventId": "file:src/frame_explorer/__init__.py"
    },
    {
      "id": 22,
      "title": "Declare the package version",
      "phase": "Package and fixtures",
      "path": "src/frame_explorer/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Declare the package version",
      "mentor": [
        "Give the package its first version matching the declared distribution metadata. The future agent presenter can explicitly depend on this reusable DataFrame fundamentals implementation."
      ],
      "check": "What is the package version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Create the reusable frame helpers",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the reusable frame helpers",
      "mentor": [
        "Create the module that converts tabular rows into pandas DataFrames. The first operations will validate column labels and row shapes before applying explicit data types."
      ],
      "check": "What is a DataFrame?",
      "links": [],
      "command": "touch src/frame_explorer/frames.py",
      "output": "Expected: empty src/frame_explorer/frames.py created.",
      "focus": null,
      "eventId": "file:src/frame_explorer/frames.py"
    },
    {
      "id": 24,
      "title": "Import pandas and basic validation types",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import pandas and basic validation types",
      "mentor": [
        "Import pandas with its familiar short alias and Python's path and integer utilities. These tools will keep local CSV and numeric row validation explicit."
      ],
      "check": "Why import pandas as pd?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Check column names and required fields",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n",
      "highlight": [
        [
          10,
          15
        ]
      ],
      "goal": "Check column names and required fields",
      "mentor": [
        "Check that a frame has distinct nonempty string column names before selecting the required fields. Fail early if a necessary field is absent or ambiguous."
      ],
      "check": "Why reject duplicate column names?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Create an object-typed DataFrame from labeled rows",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Create an object-typed DataFrame from labeled rows",
      "mentor": [
        "Construct a DataFrame directly from records and column names. Check row lengths first and use object dtype to preserve exact integer values alongside nulls before explicit conversion."
      ],
      "check": "Why preserve object dtype before normalization?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Read a real CSV with explicit dtypes",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n",
      "highlight": [
        [
          28,
          33
        ]
      ],
      "goal": "Read a real CSV with explicit dtypes",
      "mentor": [
        "Use pandas read_csv to load the synthetic quantities and choose nullable integer and string types. Only blank amounts become missing; category text remains literal."
      ],
      "check": "Why use capital I Int64 instead of int64?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Check the actual CSV shape before further processing",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n",
      "highlight": [
        [
          34,
          37
        ]
      ],
      "goal": "Check the actual CSV shape before further processing",
      "mentor": [
        "Require the intended columns and normal row index after parsing. A malformed or unexpected fixture must not proceed silently into numeric transformations or summary calculation."
      ],
      "check": "What column names are required in the sales CSV?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Read actual string lookup columns",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n",
      "highlight": [
        [
          40,
          45
        ]
      ],
      "goal": "Read actual string lookup columns",
      "mentor": [
        "Read the category lookup with explicit string dtype rather than guessing numeric keys. Verify both expected fields and reject malformed shape before joining it to totals."
      ],
      "check": "Which column describes the category in the lookup?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Require the expected lookup shape",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n",
      "highlight": [
        [
          46,
          48
        ]
      ],
      "goal": "Require the expected lookup shape",
      "mentor": [
        "Check the two expected lookup columns and ordinary row index. Return the frame without attaching it to sales yet; joining will be a separate transformation."
      ],
      "check": "Does reading the lookup perform a join?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Validate required measurement columns and size",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n",
      "highlight": [
        [
          51,
          55
        ]
      ],
      "goal": "Validate required measurement columns and size",
      "mentor": [
        "Begin normalization by checking the expected fields and bounding the small local teaching dataset. Work on a copy containing just the two required sales columns."
      ],
      "check": "Why use copy before transforming the frame?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Require actual nonempty category labels",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n    if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean[\"category\"]):\n        raise ValueError(\"invalid_category\")\n    clean[\"category\"] = clean[\"category\"].astype(\"string\")\n",
      "highlight": [
        [
          56,
          58
        ]
      ],
      "goal": "Require actual nonempty category labels",
      "mentor": [
        "Verify that each category is a meaningful string and has no surrounding whitespace. Assign the pandas string dtype explicitly so the group keys remain consistent."
      ],
      "check": "Why avoid silently filling a missing category?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Preserve nullable integer quantities and exact totals",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n    if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean[\"category\"]):\n        raise ValueError(\"invalid_category\")\n    clean[\"category\"] = clean[\"category\"].astype(\"string\")\n    present = clean[\"amount\"].dropna()\n    if any(isinstance(v, bool) or not isinstance(v, Integral) or not 0 <= v <= MAX_AMOUNT for v in present):\n        raise ValueError(\"invalid_amount\")\n    clean[\"amount\"] = clean[\"amount\"].astype(\"Int64\")\n    return clean.reset_index(drop=True)\n",
      "highlight": [
        [
          59,
          63
        ]
      ],
      "goal": "Preserve nullable integer quantities and exact totals",
      "mentor": [
        "Check present measurements are bounded nonnegative integers rather than booleans or floating values. Convert to nullable Int64 only after inspection so missing cells stay missing."
      ],
      "check": "Which values are excluded from integer observations?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Convert pandas rows to JSON-compatible records",
      "phase": "Create and normalize frames",
      "path": "src/frame_explorer/frames.py",
      "snapshot": "from numbers import Integral\nfrom pathlib import Path\nimport pandas as pd\n\n\nMAX_ROWS = 10_000\nMAX_AMOUNT = 1_000_000_000\n\n\ndef require_columns(frame: pd.DataFrame, *names: str) -> None:\n    columns = frame.columns\n    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):\n        raise ValueError(\"invalid_column_labels\")\n    if not set(names) <= set(columns):\n        raise ValueError(\"missing_column\")\n\n\ndef frame_from_rows(columns, rows) -> pd.DataFrame:\n    labels = list(columns)\n    rows = list(rows)\n    if any(len(row) != len(labels) for row in rows):\n        raise ValueError(\"row_width_mismatch\")\n    frame = pd.DataFrame(rows, columns=labels, dtype=object)\n    require_columns(frame)\n    return frame\n\n\ndef read_sales(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},\n                            keep_default_na=False, na_values={\"amount\": [\"\"]})\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_sales_csv\") from None\n    require_columns(frame, \"category\", \"amount\")\n    if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_sales_shape\")\n    return normalize(frame)\n\n\ndef read_lookup(path: Path) -> pd.DataFrame:\n    try:\n        frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)\n    except (OSError, ValueError, TypeError):\n        raise ValueError(\"invalid_lookup_csv\") from None\n    require_columns(frame, \"category\", \"department\")\n    if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):\n        raise ValueError(\"invalid_lookup_shape\")\n    return frame\n\n\ndef normalize(frame: pd.DataFrame) -> pd.DataFrame:\n    require_columns(frame, \"category\", \"amount\")\n    if len(frame) > MAX_ROWS:\n        raise ValueError(\"too_many_rows\")\n    clean = frame.loc[:, [\"category\", \"amount\"]].copy()\n    if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean[\"category\"]):\n        raise ValueError(\"invalid_category\")\n    clean[\"category\"] = clean[\"category\"].astype(\"string\")\n    present = clean[\"amount\"].dropna()\n    if any(isinstance(v, bool) or not isinstance(v, Integral) or not 0 <= v <= MAX_AMOUNT for v in present):\n        raise ValueError(\"invalid_amount\")\n    clean[\"amount\"] = clean[\"amount\"].astype(\"Int64\")\n    return clean.reset_index(drop=True)\n\n\ndef records(frame: pd.DataFrame) -> list[dict]:\n    plain = frame.astype(object).where(frame.notna(), None)\n    return plain.to_dict(orient=\"records\")\n\n\ndef snapshot(frame: pd.DataFrame) -> dict:\n    return {\"columns\": list(frame.columns), \"dtypes\": {name: str(dtype) for name, dtype in frame.dtypes.items()},\n            \"rows\": records(frame)}\n",
      "highlight": [
        [
          66,
          73
        ]
      ],
      "goal": "Convert pandas rows to JSON-compatible records",
      "mentor": [
        "Build a small reusable JSON formatting helper after normalization. Replace missing pandas cells with explicit Python None values so output contains JSON null instead of NaN."
      ],
      "check": "How does pandas missing data appear in the JSON report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Create the DataFrame transformation helpers",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the DataFrame transformation helpers",
      "mentor": [
        "Create a module for filtering, stable sorting, grouped totals and lookup joins. Each operation returns a new table rather than modifying the frame supplied by the caller."
      ],
      "check": "What is a nonmutating transformation?",
      "links": [],
      "command": "touch src/frame_explorer/transforms.py",
      "output": "Expected: empty src/frame_explorer/transforms.py created.",
      "focus": null,
      "eventId": "file:src/frame_explorer/transforms.py"
    },
    {
      "id": 36,
      "title": "Import pandas and validated frame operations",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Import pandas and validated frame operations",
      "mentor": [
        "Reuse the normalization and column checks from the previous module. The transformations will use pandas methods directly and separate their input validation from arithmetic operations."
      ],
      "check": "Which helper preserves the original measurement frame?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Filter known values with a boolean mask",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n",
      "highlight": [
        [
          6,
          11
        ]
      ],
      "goal": "Filter known values with a boolean mask",
      "mentor": [
        "Select only rows whose amounts are present and at least the requested minimum. Use a boolean mask with loc and return a copy rather than modifying the source."
      ],
      "check": "What is a boolean mask?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Sort qualifying measurements in a stable order",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n",
      "highlight": [
        [
          14,
          17
        ]
      ],
      "goal": "Sort qualifying measurements in a stable order",
      "mentor": [
        "Sort the filtered table by amount descending and category ascending for ties. Reset row numbering after sorting so the visible rows remain easy to compare."
      ],
      "check": "What happens when two amounts are equal?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Group the original categories without losing missing rows",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Group the original categories without losing missing rows",
      "mentor": [
        "Group the normalized source by category and compute total amounts from valid observations. Using min_count one preserves a wholly missing group as unknown instead of inventing zero."
      ],
      "check": "What does sum(min_count=1) prevent?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Combine exact totals and per-group missing counts",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n    summary = pd.concat([totals, observations, known], axis=1).reset_index()\n    summary[\"missing_rows\"] = summary[\"rows\"] - summary[\"known\"]\n    return summary\n",
      "highlight": [
        [
          26,
          28
        ]
      ],
      "goal": "Combine exact totals and per-group missing counts",
      "mentor": [
        "Combine the calculated totals and counts on their shared category index. The difference between all observations and known amounts exposes the missing count for every group."
      ],
      "check": "How is missing_rows calculated for each category?",
      "links": [
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Validate one metadata record per category",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n    summary = pd.concat([totals, observations, known], axis=1).reset_index()\n    summary[\"missing_rows\"] = summary[\"rows\"] - summary[\"known\"]\n    return summary\n\n\ndef join_groups(summary: pd.DataFrame, lookup: pd.DataFrame) -> pd.DataFrame:\n    require_columns(summary, \"category\", \"total\")\n    require_columns(lookup, \"category\", \"department\")\n    right = lookup.loc[:, [\"category\", \"department\"]].copy()\n    if right[\"category\"].duplicated().any():\n        raise ValueError(\"duplicate_lookup_key\")\n",
      "highlight": [
        [
          31,
          36
        ]
      ],
      "goal": "Validate one metadata record per category",
      "mentor": [
        "Prepare the lookup for a left join by checking required fields and copying its two columns. Reject missing metadata or duplicate keys to prevent duplicated totals."
      ],
      "check": "Why reject duplicate lookup keys before merging?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Left join metadata without dropping categories",
      "phase": "Filter sort and aggregate",
      "path": "src/frame_explorer/transforms.py",
      "snapshot": "from numbers import Integral\nimport pandas as pd\nfrom .frames import normalize, require_columns\n\n\ndef filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:\n    clean = normalize(frame)\n    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:\n        raise ValueError(\"invalid_minimum\")\n    mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)\n    return clean.loc[mask].copy()\n\n\ndef sort_known(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],\n                             kind=\"stable\", na_position=\"last\").reset_index(drop=True)\n\n\ndef aggregate(frame: pd.DataFrame) -> pd.DataFrame:\n    clean = normalize(frame)\n    grouped = clean.groupby(\"category\", sort=True)[\"amount\"]\n    totals = grouped.sum(min_count=1).rename(\"total\")\n    observations = grouped.size().rename(\"rows\")\n    known = grouped.count().rename(\"known\")\n    summary = pd.concat([totals, observations, known], axis=1).reset_index()\n    summary[\"missing_rows\"] = summary[\"rows\"] - summary[\"known\"]\n    return summary\n\n\ndef join_groups(summary: pd.DataFrame, lookup: pd.DataFrame) -> pd.DataFrame:\n    require_columns(summary, \"category\", \"total\")\n    require_columns(lookup, \"category\", \"department\")\n    right = lookup.loc[:, [\"category\", \"department\"]].copy()\n    if right[\"category\"].duplicated().any():\n        raise ValueError(\"duplicate_lookup_key\")\n    for name in (\"category\", \"department\"):\n        if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in right[name]):\n            raise ValueError(\"invalid_lookup_value\")\n        right[name] = right[name].astype(\"string\")\n    return summary.merge(right, on=\"category\", how=\"left\", validate=\"one_to_one\",\n                         sort=False, indicator=\"lookup_status\")\n",
      "highlight": [
        [
          37,
          42
        ]
      ],
      "goal": "Left join metadata without dropping categories",
      "mentor": [
        "Validate labels and perform a left join on the shared category key with one to one cardinality. Keep unmatched categories and their totals while marking metadata missing."
      ],
      "check": "What does a left join preserve here?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Create the reusable chart renderer",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the reusable chart renderer",
      "mentor": [
        "Create an independent Matplotlib renderer after the tables are calculated. It will accept explicit label and value columns and ensure that each plotted bar represents a real aggregate."
      ],
      "check": "What should determine the height of a chart bar?",
      "links": [],
      "command": "touch src/frame_explorer/chart.py",
      "output": "Expected: empty src/frame_explorer/chart.py created.",
      "focus": null,
      "eventId": "file:src/frame_explorer/chart.py"
    },
    {
      "id": 44,
      "title": "Import a headless Matplotlib figure and numeric checks",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import a headless Matplotlib figure and numeric checks",
      "mentor": [
        "Import figure and canvas classes directly rather than requiring a desktop window. Use the existing column validator and numeric types to check chart data before drawing."
      ],
      "check": "Why use a headless canvas?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Require distinct labeled finite numeric chart values",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n",
      "highlight": [
        [
          10,
          17
        ]
      ],
      "goal": "Require distinct labeled finite numeric chart values",
      "mentor": [
        "Read the actual category labels and numeric values from the calculated DataFrame. Refuse empty or oversized collections and duplicate labels rather than plotting misleading repeated bars."
      ],
      "check": "Why reject duplicate chart labels?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Reject missing and nonfinite chart data",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n",
      "highlight": [
        [
          18,
          20
        ]
      ],
      "goal": "Reject missing and nonfinite chart data",
      "mentor": [
        "Verify every plotted value is a finite real number and convert numeric scalars to ordinary Python values. The summary will exclude unknown totals explicitly before calling this helper."
      ],
      "check": "Should an unknown group total be plotted at zero?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Construct an actual Matplotlib figure and axes",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n",
      "highlight": [
        [
          23,
          29
        ]
      ],
      "goal": "Construct an actual Matplotlib figure and axes",
      "mentor": [
        "Create the plotting canvas after extracting checked table values. Require meaningful title and unit labels so later applications cannot render a chart with an ambiguous measurement."
      ],
      "check": "What is a Matplotlib Figure versus an Axes?",
      "links": [
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Draw bars directly from the calculated table",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n    bars = ax.bar(labels, values, color=\"#C96F23\", width=0.55)\n    ax.set_title(title, loc=\"left\", weight=\"bold\")\n    ax.set_xlabel(label_col.replace(\"_\", \" \").capitalize())\n    ax.set_ylabel(f\"{value_col.replace('_', ' ').capitalize()} ({unit})\")\n    ax.bar_label(bars, labels=[str(v) for v in values], padding=4)\n    ax.margins(y=0.18)\n    ax.set_axisbelow(True)\n    ax.grid(axis=\"y\", alpha=0.22)\n",
      "highlight": [
        [
          30,
          37
        ]
      ],
      "goal": "Draw bars directly from the calculated table",
      "mentor": [
        "Use the actual labels and numeric values as Matplotlib bar inputs. Add title, labeled axes and exact bar annotations so the viewer can verify the source calculation."
      ],
      "check": "What determines each bar annotation?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Return the completed reusable figure",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n    bars = ax.bar(labels, values, color=\"#C96F23\", width=0.55)\n    ax.set_title(title, loc=\"left\", weight=\"bold\")\n    ax.set_xlabel(label_col.replace(\"_\", \" \").capitalize())\n    ax.set_ylabel(f\"{value_col.replace('_', ' ').capitalize()} ({unit})\")\n    ax.bar_label(bars, labels=[str(v) for v in values], padding=4)\n    ax.margins(y=0.18)\n    ax.set_axisbelow(True)\n    ax.grid(axis=\"y\", alpha=0.22)\n    if len(labels) > 6:\n        ax.tick_params(axis=\"x\", labelrotation=35)\n    return fig, ax\n",
      "highlight": [
        [
          38,
          40
        ]
      ],
      "goal": "Return the completed reusable figure",
      "mentor": [
        "Keep category labels readable when the input has multiple groups. Return the real figure and axes so callers and tests can inspect the plotted values."
      ],
      "check": "Why return Axes with the Figure?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Save the actual chart without overwriting an existing file",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/chart.py",
      "snapshot": "from math import isfinite\nfrom numbers import Real, Integral\nfrom pathlib import Path\nfrom matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\nimport pandas as pd\nfrom .frames import require_columns\n\n\ndef chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:\n    require_columns(frame, label_col, value_col)\n    labels = frame[label_col].tolist()\n    values = frame[value_col].tolist()\n    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):\n        raise ValueError(\"invalid_chart_labels\")\n    if len(set(labels)) != len(labels):\n        raise ValueError(\"duplicate_chart_label\")\n    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):\n        raise ValueError(\"invalid_chart_value\")\n    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]\n\n\ndef bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):\n    labels, values = chart_data(frame, label_col, value_col)\n    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():\n        raise ValueError(\"chart_title_and_unit_required\")\n    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")\n    FigureCanvasAgg(fig)\n    ax = fig.subplots()\n    bars = ax.bar(labels, values, color=\"#C96F23\", width=0.55)\n    ax.set_title(title, loc=\"left\", weight=\"bold\")\n    ax.set_xlabel(label_col.replace(\"_\", \" \").capitalize())\n    ax.set_ylabel(f\"{value_col.replace('_', ' ').capitalize()} ({unit})\")\n    ax.bar_label(bars, labels=[str(v) for v in values], padding=4)\n    ax.margins(y=0.18)\n    ax.set_axisbelow(True)\n    ax.grid(axis=\"y\", alpha=0.22)\n    if len(labels) > 6:\n        ax.tick_params(axis=\"x\", labelrotation=35)\n    return fig, ax\n\n\ndef save_png(fig: Figure, path: Path) -> None:\n    if path.suffix.lower() != \".png\":\n        raise ValueError(\"chart_requires_png\")\n    with path.open(\"xb\") as output:\n        fig.savefig(output, format=\"png\")\n",
      "highlight": [
        [
          43,
          47
        ]
      ],
      "goal": "Save the actual chart without overwriting an existing file",
      "mentor": [
        "Write the chart as a PNG in an explicitly requested new local path. Open in exclusive creation mode so a previous artifact cannot silently be overwritten."
      ],
      "check": "What does opening with xb prevent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Create the before and after report",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/report.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the before and after report",
      "mentor": [
        "Create the orchestration module for one complete fixture analysis. It will show the original typed rows, filtered and sorted rows, grouped totals and joined metadata."
      ],
      "check": "Which table supplies the final aggregate?",
      "links": [],
      "command": "touch src/frame_explorer/report.py",
      "output": "Expected: empty src/frame_explorer/report.py created.",
      "focus": null,
      "eventId": "file:src/frame_explorer/report.py"
    },
    {
      "id": 52,
      "title": "Connect normalized frames transformations and charts",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/report.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Connect normalized frames transformations and charts",
      "mentor": [
        "Import the actual calculation and formatting helpers. The report will use these independent functions instead of repeating pandas expressions or chart arithmetic in the CLI."
      ],
      "check": "Which helper controls JSON missing values?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Compute independent before filtered and grouped views",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/report.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n",
      "highlight": [
        [
          8,
          15
        ]
      ],
      "goal": "Compute independent before filtered and grouped views",
      "mentor": [
        "Normalize the source into a copy, then calculate the filter demonstration and grouped totals separately. The threshold is only for the filtered view, not the summary."
      ],
      "check": "Does the demonstration threshold change the totals?",
      "links": [
        37,
        40,
        42
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Select only known group totals for plotting",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/report.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n    eligible = grouped.dropna(subset=[\"total\"])\n    chart = None\n    omitted = len(grouped) - len(eligible)\n    if chart_path is not None and not eligible.empty:\n        labels, values = chart_data(eligible, \"category\", \"total\")\n        fig, ax = bar_figure(eligible, \"category\", \"total\", unit=unit, title=\"Category totals\")\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Select only known group totals for plotting",
      "mentor": [
        "Identify missing group totals before drawing and retain them in the report. Chart eligible groups alone are copied so an unknown value is never presented as zero."
      ],
      "check": "Can an all-missing group remain in the summary?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Save and describe the exact generated chart",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/report.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n    eligible = grouped.dropna(subset=[\"total\"])\n    chart = None\n    omitted = len(grouped) - len(eligible)\n    if chart_path is not None and not eligible.empty:\n        labels, values = chart_data(eligible, \"category\", \"total\")\n        fig, ax = bar_figure(eligible, \"category\", \"total\", unit=unit, title=\"Category totals\")\n        save_png(fig, chart_path)\n        chart = {\"file\": chart_path.name, \"labels\": labels, \"values\": values, \"unit\": unit}\n    return {\"source\": source, \"unit\": unit, \"before\": snapshot(before),\n            \"missing_amount_rows\": int(before[\"amount\"].isna().sum()),\n            \"filter_minimum\": int(minimum), \"filtered_sorted\": snapshot(filtered),\n",
      "highlight": [
        [
          22,
          26
        ]
      ],
      "goal": "Save and describe the exact generated chart",
      "mentor": [
        "Save the actual figure using the checked path and report its labels and values from the calculated aggregate. No chart artifact is made for empty eligible input."
      ],
      "check": "What does chart file null mean in the report?",
      "links": [
        50
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Include grouped and joined tables plus omission counts",
      "phase": "Join and render chart",
      "path": "src/frame_explorer/report.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom .frames import normalize, records, snapshot\nfrom .transforms import filter_known, sort_known, aggregate, join_groups\nfrom .chart import bar_figure, chart_data, save_png\n\n\ndef analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,\n            minimum: int = 0, chart_path: Path | None = None) -> dict:\n    if not isinstance(unit, str) or not unit.strip():\n        raise ValueError(\"unit_required\")\n    before = normalize(frame)\n    filtered = sort_known(filter_known(before, minimum))\n    grouped = aggregate(before)\n    joined = join_groups(grouped, lookup)\n    eligible = grouped.dropna(subset=[\"total\"])\n    chart = None\n    omitted = len(grouped) - len(eligible)\n    if chart_path is not None and not eligible.empty:\n        labels, values = chart_data(eligible, \"category\", \"total\")\n        fig, ax = bar_figure(eligible, \"category\", \"total\", unit=unit, title=\"Category totals\")\n        save_png(fig, chart_path)\n        chart = {\"file\": chart_path.name, \"labels\": labels, \"values\": values, \"unit\": unit}\n    return {\"source\": source, \"unit\": unit, \"before\": snapshot(before),\n            \"missing_amount_rows\": int(before[\"amount\"].isna().sum()),\n            \"filter_minimum\": int(minimum), \"filtered_sorted\": snapshot(filtered),\n            \"groups\": snapshot(grouped), \"joined\": snapshot(joined),\n            \"unmatched_groups\": int(joined[\"lookup_status\"].eq(\"left_only\").sum()),\n            \"unknown_total_groups\": omitted, \"chart\": chart}\n",
      "highlight": [
        [
          27,
          29
        ]
      ],
      "goal": "Include grouped and joined tables plus omission counts",
      "mentor": [
        "Finish the report with actual grouped and joined records, missing lookup count and chart omissions. These explicit counts allow learners to audit data loss and join behavior."
      ],
      "check": "How can a caller detect missing lookup metadata?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Create the optional real SQL-row adapter",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/sql_source.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the optional real SQL-row adapter",
      "mentor": [
        "Create an optional source module that accepts the actual earlier guarded execution result. The core pandas helpers remain independent of SQL, and the adapter never runs raw unvalidated text."
      ],
      "check": "Which previous project enforces SQL permissions?",
      "links": [],
      "command": "touch src/frame_explorer/sql_source.py",
      "output": "Expected: empty src/frame_explorer/sql_source.py created.",
      "focus": null,
      "eventId": "file:src/frame_explorer/sql_source.py"
    },
    {
      "id": 58,
      "title": "Import the actual guarded SQL boundary",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/sql_source.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import the actual guarded SQL boundary",
      "mentor": [
        "Use the prior execution record and execute_sql function instead of directly connecting pandas to a database. The demonstration query will read two known country groups."
      ],
      "check": "Does pandas itself provide the earlier SQL authorization?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Define a narrow fixed authorized SQL fixture query",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/sql_source.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n\n\nDEMO_SQL = (\n    \"SELECT Customer.Country AS category, 1 AS amount FROM Customer \"\n    \"WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId\"\n)\n",
      "highlight": [
        [
          8,
          11
        ]
      ],
      "goal": "Define a narrow fixed authorized SQL fixture query",
      "mentor": [
        "Use each registered customer in two explicitly named countries as one observation. The selected table and unit are fixed for this tutorial example, not model generated."
      ],
      "check": "What does each SQL amount of 1 represent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Convert only successful bounded SQL results to frames",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/sql_source.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n\n\nDEMO_SQL = (\n    \"SELECT Customer.Country AS category, 1 AS amount FROM Customer \"\n    \"WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId\"\n)\n\n\ndef frame_from_execution(result: Execution) -> pd.DataFrame:\n    if type(result) is not Execution or result.status != \"ok\" or result.code != \"OK\":\n        raise ValueError(\"sql_result_not_successful\")\n    if result.row_count > 200:\n        raise ValueError(\"sql_result_over_limit\")\n    return frame_from_rows(result.columns, result.rows)\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Convert only successful bounded SQL results to frames",
      "mentor": [
        "Check the actual executor record contains a successful result and respects its row ceiling. Use the generic row adapter to preserve the provided column labels and values."
      ],
      "check": "Can failed SQL execution become an apparently empty DataFrame?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Run the fixed query through the prior read-only executor",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/sql_source.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nfrom sql_executor.contract import Execution\nfrom sql_executor.executor import execute_sql\nfrom .frames import frame_from_rows\n\n\nDEMO_SQL = (\n    \"SELECT Customer.Country AS category, 1 AS amount FROM Customer \"\n    \"WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId\"\n)\n\n\ndef frame_from_execution(result: Execution) -> pd.DataFrame:\n    if type(result) is not Execution or result.status != \"ok\" or result.code != \"OK\":\n        raise ValueError(\"sql_result_not_successful\")\n    if result.row_count > 200:\n        raise ValueError(\"sql_result_over_limit\")\n    return frame_from_rows(result.columns, result.rows)\n\n\ndef load_sql(path: Path) -> pd.DataFrame:\n    result = execute_sql(path, DEMO_SQL, (\"Customer\",))\n    return frame_from_execution(result)\n",
      "highlight": [
        [
          22,
          24
        ]
      ],
      "goal": "Run the fixed query through the prior read-only executor",
      "mentor": [
        "Invoke the actual guarded SQL executor with a narrowly trusted Customer selection. Convert only its successful structured result and let the same pandas report process those rows."
      ],
      "check": "Which tables can this SQL fixture request read?",
      "links": [
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Create the local explorer command",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the local explorer command",
      "mentor": [
        "Create the shell interface after implementing both source adapters and the chart renderer. A learner can choose synthetic CSV or trusted SQL rows and request a chart."
      ],
      "check": "Does this lesson need any live language model?",
      "links": [],
      "command": "touch src/frame_explorer/cli.py",
      "output": "Expected: empty src/frame_explorer/cli.py created.",
      "focus": null,
      "eventId": "file:src/frame_explorer/cli.py"
    },
    {
      "id": 63,
      "title": "Import the actual source and report functions",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the actual source and report functions",
      "mentor": [
        "Connect argument parsing and JSON formatting to the reusable frame helpers. The console command will choose one source and delegate every calculation to the report function."
      ],
      "check": "Which function computes the complete report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Accept one source and explicit lookup metadata",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Accept one source and explicit lookup metadata",
      "mentor": [
        "Require either a local sales CSV or the trusted Chinook database path, not both. Accept metadata, a known-value filter threshold and an optional new chart path."
      ],
      "check": "Why make CSV and database mutually exclusive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Preserve source and measurement units across the report",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n",
      "highlight": [
        [
          17,
          23
        ]
      ],
      "goal": "Preserve source and measurement units across the report",
      "mentor": [
        "Choose the actual source from the explicit arguments and label its units consistently. Pass the metadata, threshold and requested chart path to the reusable analysis function."
      ],
      "check": "What units does the optional SQL example use?",
      "links": [
        61,
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Emit actual JSON or a controlled local error",
      "phase": "Use SQL and CLI",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Emit actual JSON or a controlled local error",
      "mentor": [
        "Print the complete report with JSON null for missing values and forbid nonfinite JSON numbers. If input or output creation fails, return a clear controlled error."
      ],
      "check": "Which exit status indicates a completed report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Create the executable regression suite",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the executable regression suite",
      "mentor": [
        "Create an empty test module for independent expectations. Exercise real pandas operations, the actual Matplotlib objects and the previous guarded SQLite executor instead of replacing those libraries."
      ],
      "check": "What should test assertions compare against?",
      "links": [],
      "command": "touch tests/test_explorer.py",
      "output": "Expected: empty tests/test_explorer.py created.",
      "focus": null,
      "eventId": "file:tests/test_explorer.py"
    },
    {
      "id": 68,
      "title": "Import testing and data libraries",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import testing and data libraries",
      "mentor": [
        "Import actual pandas and pytest as well as standard path helpers. The tests will use fixture paths relative to their source rather than the current directory."
      ],
      "check": "Why use Path relative to the test file?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Import all reusable explorer boundaries",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n",
      "highlight": [
        [
          7,
          13
        ]
      ],
      "goal": "Import all reusable explorer boundaries",
      "mentor": [
        "Import the actual functions under test and fix the checked fixture directory. Tests call production functions for all calculations, not independently mocked copies of those functions."
      ],
      "check": "Which unit will tests pass to the synthetic report?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Check exact original rows and nullable data types",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Check exact original rows and nullable data types",
      "mentor": [
        "Read the actual four-row CSV and assert its exact values and column types. The missing value remains a pandas nullable integer entry and serializes to null."
      ],
      "check": "What dtype preserves integer values alongside missing entries?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Check generic row construction preserves large integers",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n",
      "highlight": [
        [
          24,
          27
        ]
      ],
      "goal": "Check generic row construction preserves large integers",
      "mentor": [
        "Supply a generator containing a large exact integer and a missing cell. The generic constructor must not consume the iterator twice or coerce the integer to a float."
      ],
      "check": "Why does object dtype matter during row conversion?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Reject malformed and duplicate column inputs",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n",
      "highlight": [
        [
          30,
          36
        ]
      ],
      "goal": "Reject malformed and duplicate column inputs",
      "mentor": [
        "Check missing required columns, invalid row widths and duplicate column labels. These failures must be visible rather than allowing pandas to silently align ambiguous source data."
      ],
      "check": "What should happen if a required column is absent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Reject invalid quantities and category values",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n",
      "highlight": [
        [
          39,
          45
        ]
      ],
      "goal": "Reject invalid quantities and category values",
      "mentor": [
        "Parameterize malformed values including booleans, negative and fractional amounts, excessive integers and empty category labels. The fixture policy is strict and never invents repaired values."
      ],
      "check": "Are zero quantities valid under the fixture policy?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Verify filtering sorting and original frame preservation",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n",
      "highlight": [
        [
          48,
          54
        ]
      ],
      "goal": "Verify filtering sorting and original frame preservation",
      "mentor": [
        "Compute the independent threshold view and then compare the original input against a deep copy. The before table must remain identical after filtering, sorting and grouping."
      ],
      "check": "Should filtering at ten remove Music from the summary?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Verify full grouped rows counts and totals",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n",
      "highlight": [
        [
          57,
          63
        ]
      ],
      "goal": "Verify full grouped rows counts and totals",
      "mentor": [
        "Compare independently calculated Books and Music records with every field in the group table. Verify nullable counts and ensure the total of known observations is thirty five."
      ],
      "check": "How many known observations belong to Music?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Verify left joins preserve totals and unmatched categories",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n",
      "highlight": [
        [
          66,
          72
        ]
      ],
      "goal": "Verify left joins preserve totals and unmatched categories",
      "mentor": [
        "Join the grouped fixture with a deliberately incomplete lookup. The output must retain Music with null department metadata and preserve the original aggregate values and counts."
      ],
      "check": "What does left_only indicate after a merge?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Reject duplicate lookup keys without inflating totals",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n",
      "highlight": [
        [
          75,
          79
        ]
      ],
      "goal": "Reject duplicate lookup keys without inflating totals",
      "mentor": [
        "Duplicate one real lookup record and attempt to merge it with the summary. The safety check must reject duplicate keys before any repeated aggregate values appear."
      ],
      "check": "Why disallow duplicated lookup keys?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Check empty CSV produces no rows or chart",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n",
      "highlight": [
        [
          82,
          88
        ]
      ],
      "goal": "Check empty CSV produces no rows or chart",
      "mentor": [
        "Write an actual header-only CSV into the isolated test directory. The report must preserve the schema while returning empty views and groups without creating an empty image."
      ],
      "check": "Does header-only input imply a measured total of zero?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Preserve unknown totals and omit only unknown bars",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n",
      "highlight": [
        [
          91,
          97
        ]
      ],
      "goal": "Preserve unknown totals and omit only unknown bars",
      "mentor": [
        "Construct one all-missing group and one genuine zero observation. The report must distinguish the unknown total from zero and plot only the known zero-valued group."
      ],
      "check": "What does min_count=1 do for an all-null group?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Inspect actual chart objects and decode generated PNG",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n",
      "highlight": [
        [
          100,
          107
        ]
      ],
      "goal": "Inspect actual chart objects and decode generated PNG",
      "mentor": [
        "Build a real Matplotlib figure from the aggregate and verify the actual bar heights, text and axis labels. Decode the resulting PNG to confirm image creation."
      ],
      "check": "How can we verify the chart independently of JSON metadata?",
      "links": [
        48
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Verify PNG dimensions and exclusive file creation",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n",
      "highlight": [
        [
          108,
          115
        ]
      ],
      "goal": "Verify PNG dimensions and exclusive file creation",
      "mentor": [
        "Decode the image using Pillow and check its format and actual size. A second save to the same file must fail and leave the first artifact unchanged."
      ],
      "check": "Why check the actual file rather than just its extension?",
      "links": [
        50
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Reject unsuitable generic chart data",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n",
      "highlight": [
        [
          118,
          124
        ]
      ],
      "goal": "Reject unsuitable generic chart data",
      "mentor": [
        "Ensure the generic helper refuses empty labels, duplicate labels, missing values, nonfinite values and an oversized number of categories. A plotted bar cannot hide invalid data."
      ],
      "check": "Should an infinite number appear in a bar chart?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Check literal NA text and missing column error",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n\n\ndef test_csv_policy(tmp_path):\n    source = tmp_path / \"sales.csv\"\n    source.write_text(\"category,amount\\nNA,0\\n\")\n    assert records(read_sales(source)) == [{\"category\": \"NA\", \"amount\": 0}]\n    with pytest.raises(ValueError, match=\"missing_column\"):\n        read_sales(FIX / \"categories.csv\")\n",
      "highlight": [
        [
          127,
          132
        ]
      ],
      "goal": "Check literal NA text and missing column error",
      "mentor": [
        "Use temporary CSV files to verify that the literal category NA remains text. A CSV containing a different quantity column must fail with a controlled error."
      ],
      "check": "Is literal NA always considered missing in this fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Check actual Chinook query and unchanged fixture bytes",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n\n\ndef test_csv_policy(tmp_path):\n    source = tmp_path / \"sales.csv\"\n    source.write_text(\"category,amount\\nNA,0\\n\")\n    assert records(read_sales(source)) == [{\"category\": \"NA\", \"amount\": 0}]\n    with pytest.raises(ValueError, match=\"missing_column\"):\n        read_sales(FIX / \"categories.csv\")\n\n\ndef test_sql(tmp_path):\n    path = tmp_path / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    frame = load_sql(path)\n    assert dict(zip(aggregate(frame)[\"category\"], aggregate(frame)[\"total\"])) == {\"Brazil\": 5, \"Canada\": 8}\n    assert len(frame) == 13 and path.read_bytes() == before\n",
      "highlight": [
        [
          135,
          141
        ]
      ],
      "goal": "Check actual Chinook query and unchanged fixture bytes",
      "mentor": [
        "Initialize the real pinned database in the isolated test directory and call the actual guarded executor. Independently compare country counts and verify identical database contents afterward."
      ],
      "check": "What does Canada total represent in this demonstration?",
      "links": [
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Reject unsuccessful or excessive SQL result records",
      "phase": "Verify actual transformations",
      "path": "tests/test_explorer.py",
      "snapshot": "from pathlib import Path\nimport pandas as pd\nimport pytest\nfrom PIL import Image\nfrom chinook_gold.database import initialize\nfrom sql_executor.contract import Execution\nfrom frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot\nfrom frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups\nfrom frame_explorer.chart import chart_data, bar_figure, save_png\nfrom frame_explorer.report import analyze\nfrom frame_explorer.sql_source import load_sql, frame_from_execution\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef test_source():\n    frame = read_sales(FIX / \"sales.csv\")\n    assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}\n    assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},\n                              {\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]\n    assert frame[\"amount\"].isna().sum() == 1\n\n\ndef test_row_constructor():\n    value = 9007199254740993\n    frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))\n    assert records(frame) == [{\"x\": value}, {\"x\": None}]\n\n\n@pytest.mark.parametrize(\"columns,rows,error\", [\n    ([\"category\"], [(\"Books\",)], \"missing_column\"),\n    ([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),\n    ([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])\ndef test_shape(columns, rows, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows(columns, rows))\n\n\n@pytest.mark.parametrize(\"category,amount,error\", [\n    (\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),\n    (\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),\n    (\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])\ndef test_invalid_values(category, amount, error):\n    with pytest.raises(ValueError, match=error):\n        normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))\n\n\ndef test_transformations():\n    frame = read_sales(FIX / \"sales.csv\")\n    original = frame.copy(deep=True)\n    filtered = sort_known(filter_known(frame, 10))\n    assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]\n    aggregate(frame)\n    pd.testing.assert_frame_equal(frame, original)\n\n\ndef test_groups():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    assert records(groups) == [\n        {\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},\n        {\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]\n    assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}\n    assert groups[\"total\"].sum() == 35\n\n\ndef test_join():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    joined = join_groups(groups, lookup)\n    assert joined[\"total\"].tolist() == [30, 5]\n    assert records(joined)[1][\"department\"] is None\n    assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]\n\n\ndef test_duplicate_lookup():\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]\n    with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):\n        join_groups(groups, pd.concat([lookup, lookup]))\n\n\ndef test_empty(tmp_path):\n    source = tmp_path / \"empty.csv\"\n    source.write_text(\"category,amount\\n\")\n    chart = tmp_path / \"empty.png\"\n    report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)\n    assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []\n    assert report[\"chart\"] is None and not chart.exists()\n\n\ndef test_unknown_total(tmp_path):\n    frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])\n    report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")\n    assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]\n    assert report[\"unknown_total_groups\"] == 1\n    assert report[\"chart\"][\"labels\"] == [\"Books\"]\n    assert report[\"chart\"][\"values\"] == [0]\n\n\ndef test_chart(tmp_path):\n    groups = aggregate(read_sales(FIX / \"sales.csv\"))\n    fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")\n    assert [p.get_height() for p in ax.patches] == [30, 5]\n    assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]\n    assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]\n    assert ax.get_ylabel() == \"Total (units)\"\n    save_png(fig, tmp_path / \"actual.png\")\n    path = tmp_path / \"actual.png\"\n    with Image.open(path) as image:\n        assert image.format == \"PNG\" and image.size == (864, 528)\n        image.load()\n    before = path.read_bytes()\n    with pytest.raises(FileExistsError):\n        save_png(fig, path)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"rows,error\", [\n    ([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),\n    ([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),\n    ([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])\ndef test_bad_chart(rows, error):\n    with pytest.raises(ValueError, match=error):\n        chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")\n\n\ndef test_csv_policy(tmp_path):\n    source = tmp_path / \"sales.csv\"\n    source.write_text(\"category,amount\\nNA,0\\n\")\n    assert records(read_sales(source)) == [{\"category\": \"NA\", \"amount\": 0}]\n    with pytest.raises(ValueError, match=\"missing_column\"):\n        read_sales(FIX / \"categories.csv\")\n\n\ndef test_sql(tmp_path):\n    path = tmp_path / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    frame = load_sql(path)\n    assert dict(zip(aggregate(frame)[\"category\"], aggregate(frame)[\"total\"])) == {\"Brazil\": 5, \"Canada\": 8}\n    assert len(frame) == 13 and path.read_bytes() == before\n\n\ndef test_bad_sql(tmp_path):\n    with pytest.raises(ValueError, match=\"sql_result_not_successful\"):\n        load_sql(tmp_path / \"absent.db\")\n    assert not (tmp_path / \"absent.db\").exists()\n    with pytest.raises(ValueError, match=\"sql_result_not_successful\"):\n        frame_from_execution(Execution(\"error\", \"DATABASE\", \"failed\", 0))\n    with pytest.raises(ValueError, match=\"sql_result_over_limit\"):\n        frame_from_execution(Execution(\"ok\", \"OK\", \"\", 0, (\"x\",), ((1,),) * 201))\n",
      "highlight": [
        [
          144,
          151
        ]
      ],
      "goal": "Reject unsuccessful or excessive SQL result records",
      "mentor": [
        "Test the adapter boundary using an explicit failed record and an oversized constructed successful record. Neither should be transformed into an apparently valid chart-ready DataFrame."
      ],
      "check": "How does the adapter distinguish failure from no matching rows?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Inspect the completed application directory",
      "phase": "Verify actual transformations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the completed application directory",
      "mentor": [
        "Inspect the completed folder structure. The input fixtures, source modules, test suite and dependency configuration have separate locations so their roles are easy to distinguish."
      ],
      "check": "Where are the synthetic input rows stored?",
      "links": [],
      "command": "ls",
      "output": "Expected: fixtures  pyproject.toml  src  tests  uv.lock (after locking).",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Inspect the actual sales data",
      "phase": "Verify actual transformations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the actual sales data",
      "mentor": [
        "Inspect the four original rows directly before running pandas. The blank last amount is the only missing source measurement and the two Books amounts are known."
      ],
      "check": "How many total rows are present in the source?",
      "links": [],
      "command": "cat fixtures/sales.csv",
      "output": "category,amount\nBooks,10\nBooks,20\nMusic,5\nMusic,",
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Review actual authored files",
      "phase": "Verify actual transformations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Review actual authored files",
      "mentor": [
        "Review every authored input, Python module and test file before recreating the dependencies. The empty fixture is intentionally header only and the package initializer is small."
      ],
      "check": "Which module stores the generic rendering functions?",
      "links": [],
      "command": "find src tests fixtures -type f | sort",
      "output": "Expected authored files:\nfixtures/categories.csv\nfixtures/empty.csv\nfixtures/sales.csv\nsrc/frame_explorer/__init__.py\nsrc/frame_explorer/chart.py\nsrc/frame_explorer/cli.py\nsrc/frame_explorer/frames.py\nsrc/frame_explorer/report.py\nsrc/frame_explorer/sql_source.py\nsrc/frame_explorer/transforms.py\ntests/test_explorer.py",
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Generate the locked dependency graph",
      "phase": "Verify actual transformations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the locked dependency graph",
      "mentor": [
        "Resolve all direct and transitive dependencies into the committed generated lockfile. This generated artifact is separate from the source typing steps in the learning replay."
      ],
      "check": "What does uv lock resolve beyond direct dependency pins?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated with pandas 2.3.3, Matplotlib 3.10.8 and actual upstream packages.",
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Install the locked application",
      "phase": "Verify actual transformations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked application",
      "mentor": [
        "Install the locked Python package and its actual dependencies. The verified examples use its installed console script from an isolated directory rather than importing loose source files."
      ],
      "check": "Which installed command runs the report?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed frame-explorer, pandas 2.3.3, Matplotlib 3.10.8 and actual earlier SQL packages.",
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Run the real CSV report and generate its chart",
      "phase": "Verify actual transformations",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "highlight": [],
      "goal": "Run the real CSV report and generate its chart",
      "mentor": [
        "Run the installed command using the original CSV and lookup. Observe Books and Music totals plus one missing amount; the threshold view shows only the two Books observations."
      ],
      "check": "Which data determines the chart values here?",
      "links": [],
      "command": "uv run --locked frame-explorer --csv fixtures/sales.csv --lookup fixtures/categories.csv --minimum 10 --chart category-totals.png",
      "output": "Verified stdout:\n{\n  \"status\": \"ok\",\n  \"source\": \"fixture_csv\",\n  \"unit\": \"units\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"amount\": 10\n      },\n      {\n        \"category\": \"Books\",\n        \"amount\": 20\n      },\n      {\n        \"category\": \"Music\",\n        \"amount\": 5\n      },\n      {\n        \"category\": \"Music\",\n        \"amount\": null\n      }\n    ]\n  },\n  \"missing_amount_rows\": 1,\n  \"filter_minimum\": 10,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"amount\": 20\n      },\n      {\n        \"category\": \"Books\",\n        \"amount\": 10\n      }\n    ]\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"total\": 30,\n        \"rows\": 2,\n        \"known\": 2,\n        \"missing_rows\": 0\n      },\n      {\n        \"category\": \"Music\",\n        \"total\": 5,\n        \"rows\": 2,\n        \"known\": 1,\n        \"missing_rows\": 1\n      }\n    ]\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"total\": 30,\n        \"rows\": 2,\n        \"known\": 2,\n        \"missing_rows\": 0,\n        \"department\": \"Print\",\n        \"lookup_status\": \"both\"\n      },\n      {\n        \"category\": \"Music\",\n        \"total\": 5,\n        \"rows\": 2,\n        \"known\": 1,\n        \"missing_rows\": 1,\n        \"department\": \"Audio\",\n        \"lookup_status\": \"both\"\n      }\n    ]\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": {\n    \"file\": \"category-totals.png\",\n    \"labels\": [\n      \"Books\",\n      \"Music\"\n    ],\n    \"values\": [\n      30,\n      5\n    ],\n    \"unit\": \"units\"\n  }\n}\nExit 0.",
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Initialize the pinned local Chinook fixture",
      "phase": "Verify actual transformations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Initialize the pinned local Chinook fixture",
      "mentor": [
        "Initialize the actual earlier pinned database before exercising the read-only source adapter. This step only creates the known local fixture; the displayed query never writes it."
      ],
      "check": "How many actual fixture tables exist?",
      "links": [],
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0.",
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Explore actual guarded SQL result rows",
      "phase": "Verify actual transformations",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "highlight": [],
      "goal": "Explore actual guarded SQL result rows",
      "mentor": [
        "Run the same actual report against bounded read-only Chinook result rows. The grouping and chart helper are unchanged; the unit now represents registered customers rather than fictional sales units."
      ],
      "check": "What are the independently verified country totals?",
      "links": [],
      "command": "uv run --locked frame-explorer --db chinook.db --lookup fixtures/categories.csv --chart country-customers.png",
      "output": "Verified stdout:\n{\n  \"status\": \"ok\",\n  \"source\": \"chinook_brazil_canada\",\n  \"unit\": \"customers\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      }\n    ]\n  },\n  \"missing_amount_rows\": 0,\n  \"filter_minimum\": 0,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      }\n    ]\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"total\": 5,\n        \"rows\": 5,\n        \"known\": 5,\n        \"missing_rows\": 0\n      },\n      {\n        \"category\": \"Canada\",\n        \"total\": 8,\n        \"rows\": 8,\n        \"known\": 8,\n        \"missing_rows\": 0\n      }\n    ]\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"total\": 5,\n        \"rows\": 5,\n        \"known\": 5,\n        \"missing_rows\": 0,\n        \"department\": \"South America\",\n        \"lookup_status\": \"both\"\n      },\n      {\n        \"category\": \"Canada\",\n        \"total\": 8,\n        \"rows\": 8,\n        \"known\": 8,\n        \"missing_rows\": 0,\n        \"department\": \"North America\",\n        \"lookup_status\": \"both\"\n      }\n    ]\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": {\n    \"file\": \"country-customers.png\",\n    \"labels\": [\n      \"Brazil\",\n      \"Canada\"\n    ],\n    \"values\": [\n      5,\n      8\n    ],\n    \"unit\": \"customers\"\n  }\n}\nExit 0.",
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Handle an actual empty source",
      "phase": "Verify actual transformations",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "highlight": [],
      "goal": "Handle an actual empty source",
      "mentor": [
        "Run the installed command on the header-only CSV. Inspect the typed empty input, filtered and grouped views and verify that requesting a chart creates no image."
      ],
      "check": "What happens when no groups can be plotted?",
      "links": [],
      "command": "uv run --locked frame-explorer --csv fixtures/empty.csv --lookup fixtures/categories.csv --chart empty.png",
      "output": "Verified stdout:\n{\n  \"status\": \"ok\",\n  \"source\": \"fixture_csv\",\n  \"unit\": \"units\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"missing_amount_rows\": 0,\n  \"filter_minimum\": 0,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": []\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": null\n}\nExit 0.",
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Reject a CSV with a missing required column",
      "phase": "Verify actual transformations",
      "path": "src/frame_explorer/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom .frames import read_sales, read_lookup\nfrom .report import analyze\nfrom .sql_source import load_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")\n    inputs = parser.add_mutually_exclusive_group(required=True)\n    inputs.add_argument(\"--csv\", type=Path)\n    inputs.add_argument(\"--db\", type=Path)\n    parser.add_argument(\"--lookup\", type=Path, required=True)\n    parser.add_argument(\"--minimum\", type=int, default=0)\n    parser.add_argument(\"--chart\", type=Path)\n    args = parser.parse_args()\n    try:\n        frame = read_sales(args.csv) if args.csv else load_sql(args.db)\n        lookup = read_lookup(args.lookup)\n        unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")\n        result = analyze(frame, lookup, unit=unit, source=source,\n                         minimum=args.minimum, chart_path=args.chart)\n    except (OSError, ValueError, TypeError) as exc:\n        code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"\n        print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))\n        return 1\n    print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))\n    return 0\n",
      "highlight": [],
      "goal": "Reject a CSV with a missing required column",
      "mentor": [
        "Try the lookup CSV as a sales source to deliberately omit the required amount column. The actual command returns a controlled error instead of producing misleading totals."
      ],
      "check": "What is the missing-column exit status?",
      "links": [],
      "command": "uv run --locked frame-explorer --csv fixtures/categories.csv --lookup fixtures/categories.csv",
      "output": "Verified stdout:\n{\n  \"status\": \"error\",\n  \"code\": \"missing_column\"\n}\nExit 1.",
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Run the actual regression tests",
      "phase": "Verify actual transformations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual regression tests",
      "mentor": [
        "Run actual pandas transformations, check independent expected totals, nullable types, empty and invalid inputs, real Matplotlib patches and rendered PNG, plus guarded SQLite integration without changes."
      ],
      "check": "Are the actual chart heights verified separately from report metadata?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 26 passed.",
      "focus": null,
      "eventId": "step:96"
    }
  ],
  "result": {
    "id": 97,
    "title": "Your finished DataFrame explorer and chart",
    "description": "Actual installed CLI responses for the synthetic CSV, guarded Chinook rows, empty input and missing required column. 26 pytest checks include exact row types and real chart labels and heights.",
    "examples": [
      {
        "step": 91,
        "title": "Run the real CSV report and generate its chart",
        "method": "CLI",
        "url": "uv run --locked frame-explorer --csv fixtures/sales.csv --lookup fixtures/categories.csv --minimum 10 --chart category-totals.png",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"ok\",\n  \"source\": \"fixture_csv\",\n  \"unit\": \"units\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"amount\": 10\n      },\n      {\n        \"category\": \"Books\",\n        \"amount\": 20\n      },\n      {\n        \"category\": \"Music\",\n        \"amount\": 5\n      },\n      {\n        \"category\": \"Music\",\n        \"amount\": null\n      }\n    ]\n  },\n  \"missing_amount_rows\": 1,\n  \"filter_minimum\": 10,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"amount\": 20\n      },\n      {\n        \"category\": \"Books\",\n        \"amount\": 10\n      }\n    ]\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"total\": 30,\n        \"rows\": 2,\n        \"known\": 2,\n        \"missing_rows\": 0\n      },\n      {\n        \"category\": \"Music\",\n        \"total\": 5,\n        \"rows\": 2,\n        \"known\": 1,\n        \"missing_rows\": 1\n      }\n    ]\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Books\",\n        \"total\": 30,\n        \"rows\": 2,\n        \"known\": 2,\n        \"missing_rows\": 0,\n        \"department\": \"Print\",\n        \"lookup_status\": \"both\"\n      },\n      {\n        \"category\": \"Music\",\n        \"total\": 5,\n        \"rows\": 2,\n        \"known\": 1,\n        \"missing_rows\": 1,\n        \"department\": \"Audio\",\n        \"lookup_status\": \"both\"\n      }\n    ]\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": {\n    \"file\": \"category-totals.png\",\n    \"labels\": [\n      \"Books\",\n      \"Music\"\n    ],\n    \"values\": [\n      30,\n      5\n    ],\n    \"unit\": \"units\"\n  }\n}"
      },
      {
        "step": 93,
        "title": "Explore actual guarded SQL result rows",
        "method": "CLI",
        "url": "uv run --locked frame-explorer --db chinook.db --lookup fixtures/categories.csv --chart country-customers.png",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"ok\",\n  \"source\": \"chinook_brazil_canada\",\n  \"unit\": \"customers\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      }\n    ]\n  },\n  \"missing_amount_rows\": 0,\n  \"filter_minimum\": 0,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Brazil\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      },\n      {\n        \"category\": \"Canada\",\n        \"amount\": 1\n      }\n    ]\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"total\": 5,\n        \"rows\": 5,\n        \"known\": 5,\n        \"missing_rows\": 0\n      },\n      {\n        \"category\": \"Canada\",\n        \"total\": 8,\n        \"rows\": 8,\n        \"known\": 8,\n        \"missing_rows\": 0\n      }\n    ]\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": [\n      {\n        \"category\": \"Brazil\",\n        \"total\": 5,\n        \"rows\": 5,\n        \"known\": 5,\n        \"missing_rows\": 0,\n        \"department\": \"South America\",\n        \"lookup_status\": \"both\"\n      },\n      {\n        \"category\": \"Canada\",\n        \"total\": 8,\n        \"rows\": 8,\n        \"known\": 8,\n        \"missing_rows\": 0,\n        \"department\": \"North America\",\n        \"lookup_status\": \"both\"\n      }\n    ]\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": {\n    \"file\": \"country-customers.png\",\n    \"labels\": [\n      \"Brazil\",\n      \"Canada\"\n    ],\n    \"values\": [\n      5,\n      8\n    ],\n    \"unit\": \"customers\"\n  }\n}"
      },
      {
        "step": 94,
        "title": "Handle an actual empty source",
        "method": "CLI",
        "url": "uv run --locked frame-explorer --csv fixtures/empty.csv --lookup fixtures/categories.csv --chart empty.png",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"ok\",\n  \"source\": \"fixture_csv\",\n  \"unit\": \"units\",\n  \"before\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"missing_amount_rows\": 0,\n  \"filter_minimum\": 0,\n  \"filtered_sorted\": {\n    \"columns\": [\n      \"category\",\n      \"amount\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"amount\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"groups\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\"\n    },\n    \"rows\": []\n  },\n  \"joined\": {\n    \"columns\": [\n      \"category\",\n      \"total\",\n      \"rows\",\n      \"known\",\n      \"missing_rows\",\n      \"department\",\n      \"lookup_status\"\n    ],\n    \"dtypes\": {\n      \"category\": \"string\",\n      \"total\": \"Int64\",\n      \"rows\": \"Int64\",\n      \"known\": \"Int64\",\n      \"missing_rows\": \"Int64\",\n      \"department\": \"string\",\n      \"lookup_status\": \"category\"\n    },\n    \"rows\": []\n  },\n  \"unmatched_groups\": 0,\n  \"unknown_total_groups\": 0,\n  \"chart\": null\n}"
      },
      {
        "step": 95,
        "title": "Reject a CSV with a missing required column",
        "method": "CLI",
        "url": "uv run --locked frame-explorer --csv fixtures/categories.csv --lookup fixtures/categories.csv",
        "status": "Exit 1",
        "type": "stdout · JSON",
        "body": "{\n  \"status\": \"error\",\n  \"code\": \"missing_column\"\n}"
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 26,
      "failures": 0,
      "errors": 0,
      "result": "26 passed",
      "step": 96
    },
    "chart": {
      "file": "category-totals.png",
      "labels": [
        "Books",
        "Music"
      ],
      "values": [
        30,
        5
      ],
      "unit": "units",
      "sha256": "d3ddd662f3621aef96c68ddd2c78142c56bcdb2f3eabeac1a2899484027e3efc",
      "width": 864,
      "height": 528,
      "alt": "Actual Matplotlib bar chart: Books 30 units; Music 5 units."
    },
    "note": "The filter threshold changes only the filtered view; grouping summarizes the full normalized source. Missing amounts do not contribute to observed sums; all-null groups remain unknown and are omitted from the chart. The image is the actual PNG from the verified CSV run, not a live browser calculation. SQL demonstration uses two fixed countries and no LLM."
  },
  "review": {
    "id": 98,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "deps",
        "label": "I can install pinned pandas and Matplotlib.",
        "step": 11
      },
      {
        "id": "source",
        "label": "I can build a frame from actual rows or a CSV.",
        "step": 26
      },
      {
        "id": "type",
        "label": "I can preserve nullable integer values.",
        "step": 33
      },
      {
        "id": "null",
        "label": "I can distinguish missing observations from zero.",
        "step": 79
      },
      {
        "id": "snapshot",
        "label": "I can create before and after row snapshots.",
        "step": 34
      },
      {
        "id": "filter",
        "label": "I can filter known amounts with a boolean mask.",
        "step": 37
      },
      {
        "id": "sort",
        "label": "I can sort the separate view deterministically.",
        "step": 38
      },
      {
        "id": "group",
        "label": "I can calculate totals and counts by category.",
        "step": 40
      },
      {
        "id": "join",
        "label": "I can attach metadata without multiplying rows.",
        "step": 42
      },
      {
        "id": "labels",
        "label": "I can extract checked labels and numeric values.",
        "step": 45
      },
      {
        "id": "bars",
        "label": "I can draw chart bars from the same aggregate.",
        "step": 48
      },
      {
        "id": "png",
        "label": "I can save a real PNG without overwriting.",
        "step": 50
      },
      {
        "id": "sql",
        "label": "I can adapt successful guarded SQL rows.",
        "step": 60
      },
      {
        "id": "test",
        "label": "I can test actual bar heights and axis labels.",
        "step": 80
      },
      {
        "id": "verify",
        "label": "I can verify source preservation, empty input and controlled errors.",
        "step": 96
      }
    ]
  }
};
