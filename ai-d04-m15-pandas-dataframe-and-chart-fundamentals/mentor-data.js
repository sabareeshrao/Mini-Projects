window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start inside the existing repository so the new DataFrame explorer can install the earlier SQL executor. All other mini projects remain in their own directories.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Displays the working directory."
      }
    ],
    "interview": {
      "question": "Why start inside the repository checkout?",
      "answer": "The optional SQL source uses a prior local package."
    }
  },
  "step:2": {
    "title": "Create the DataFrame explorer",
    "overview": "Create a separate learning application for tabular transformations and charts. Later presentation agents can reuse its helpers rather than implement common pandas operations again.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project",
        "explanation": "Creates the independent project folder."
      }
    ],
    "interview": {
      "question": "What will this prerequisite teach?",
      "answer": "Convert rows into typed tables, accurate summaries and charts."
    }
  },
  "step:3": {
    "title": "Enter the application",
    "overview": "Enter the project before creating the source folders and dependency metadata. The terminal commands later install the libraries and run the actual fixture examples.",
    "lines": [
      {
        "code": "cd ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project",
        "explanation": "Changes to the application directory."
      }
    ],
    "interview": {
      "question": "Where will the virtual environment live?",
      "answer": "Inside the application's project directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Confirm the Python release used by earlier SQL projects. The explorer uses the same release so its optional data source can connect through the existing executor.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Shows the installed Python version."
      }
    ],
    "interview": {
      "question": "Which Python release is required here?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Confirm the package manager before declaring pinned pandas and Matplotlib dependencies. The generated dependency lockfile will allow the tested environment to be recreated later.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "What file pins the full resolved dependency graph?",
      "answer": "uv.lock."
    }
  },
  "step:6": {
    "title": "Create the source folder",
    "overview": "Create the source directory for frame creation, transformations, chart rendering and shell integration. Separating the reusable operations from the command makes later agent integration straightforward.",
    "lines": [
      {
        "code": "mkdir -p src/frame_explorer",
        "explanation": "Creates the importable package folder."
      }
    ],
    "interview": {
      "question": "Why separate transformations from the CLI?",
      "answer": "Other applications can import them without invoking the terminal."
    }
  },
  "step:7": {
    "title": "Create the synthetic fixture directory",
    "overview": "Create a directory for small known input tables. Use fictional categories and quantities so the results can be calculated by hand without involving user data.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates the local fixture folder."
      }
    ],
    "interview": {
      "question": "What makes fixture data useful for learning?",
      "answer": "Expected calculations are easy to verify."
    }
  },
  "step:8": {
    "title": "Create the test directory",
    "overview": "Create a test folder before writing application code. Each transformation will have independently checked rows and data types, including missing values and actual chart labels.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test directory."
      }
    ],
    "interview": {
      "question": "Will the tests inspect real Matplotlib bars?",
      "answer": "Yes, the plotted labels and heights are checked."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package configuration",
    "overview": "Create an empty package configuration before declaring dependencies. The DataFrame application will use the same Python source layout and build tooling as earlier projects.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What describes the installed Python package?",
      "answer": "pyproject.toml."
    }
  },
  "step:10": {
    "title": "Pin the existing build backend",
    "overview": "Use the same setuptools backend as earlier Python projects. Pin its version to make the new explorer install consistently from its actual authored source.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts build metadata."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the tested setuptools version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects its package backend."
      }
    ],
    "interview": {
      "question": "Which backend builds the package?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:11": {
    "title": "Pin pandas Matplotlib and the prior executor",
    "overview": "Declare the package and its Python version, then pin pandas for tabular work and Matplotlib for plotting. Reuse the real Sql Executor and Chinook packages.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "code": "name = \"frame-explorer\"",
        "explanation": "Names the independent application."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its first release."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = [",
        "explanation": "Starts the dependency list."
      },
      {
        "code": "\"pandas==2.3.3\", \"matplotlib==3.10.8\",",
        "explanation": "Pins table and chart libraries."
      },
      {
        "code": "\"sql-executor==0.1.0\", \"chinook-gold==0.1.0\",",
        "explanation": "Pins the actual earlier executor and fixture."
      },
      {
        "code": "]",
        "explanation": "Closes the dependencies."
      }
    ],
    "interview": {
      "question": "Which two new libraries are used?",
      "answer": "pandas 2.3.3 and Matplotlib 3.10.8."
    }
  },
  "step:12": {
    "title": "Locate existing SQL pipeline packages",
    "overview": "Connect the optional real SQL source to its existing local executor and dependencies. This step does not introduce a new database driver or bypass validation.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local package mappings."
      },
      {
        "code": "sql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }",
        "explanation": "Locates the actual executor."
      },
      {
        "code": "sql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }",
        "explanation": "Locates syntax and access validation."
      },
      {
        "code": "sql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }",
        "explanation": "Locates clarification."
      },
      {
        "code": "sql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }",
        "explanation": "Locates draft contracts."
      },
      {
        "code": "schema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }",
        "explanation": "Locates schema selection."
      }
    ],
    "interview": {
      "question": "Why depend on the earlier SQL executor?",
      "answer": "It already enforces read-only validation and resource bounds."
    }
  },
  "step:13": {
    "title": "Resolve remaining local dependency paths",
    "overview": "Complete the relative paths for transitive dependencies from the earlier SQL project. The package installer can now build the actual prior source without copying it.",
    "lines": [
      {
        "code": "business-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }",
        "explanation": "Locates the real glossary."
      },
      {
        "code": "chinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }",
        "explanation": "Locates official Chinook."
      },
      {
        "code": "store-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }",
        "explanation": "Locates the original SQL package."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Locates typed output."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates earlier prompt contracts."
      }
    ],
    "interview": {
      "question": "Which earlier package initializes Chinook?",
      "answer": "chinook-gold."
    }
  },
  "step:14": {
    "title": "Register the explorer command and test framework",
    "overview": "Expose the installed command and configure source discovery before writing the implementation. Pin pytest for checking actual calculated rows, integer types and generated chart data.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts console scripts."
      },
      {
        "code": "frame-explorer = \"frame_explorer.cli:main\"",
        "explanation": "Registers the explorer CLI."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts source discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Finds packages under src."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "What installed command runs the explorer?",
      "answer": "frame-explorer."
    }
  },
  "file:fixtures/sales.csv": {
    "title": "Create the synthetic sales CSV",
    "overview": "Create the first empty CSV file before adding the header and four sales records. A CSV stores each row on one line separated by commas.",
    "lines": [
      {
        "code": "touch fixtures/sales.csv",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What does CSV stand for?",
      "answer": "Comma-separated values."
    }
  },
  "step:16": {
    "title": "Introduce columns and a missing cell",
    "overview": "Write two categories with integer quantities and one deliberately missing amount. These four records have a known total that lets us verify later group calculations.",
    "lines": [
      {
        "code": "category,amount",
        "explanation": "Defines two column names."
      },
      {
        "code": "Books,10",
        "explanation": "Records ten Books units."
      },
      {
        "code": "Books,20",
        "explanation": "Records twenty more Books units."
      },
      {
        "code": "Music,5",
        "explanation": "Records five Music units."
      },
      {
        "code": "Music,",
        "explanation": "Leaves the last Music amount missing."
      }
    ],
    "interview": {
      "question": "What does the final empty amount cell represent?",
      "answer": "A missing amount, not zero."
    }
  },
  "file:fixtures/categories.csv": {
    "title": "Create the category lookup CSV",
    "overview": "Create a second empty CSV to teach joining tables. It will relate category names to department or region labels without changing any of the measured quantities.",
    "lines": [
      {
        "code": "touch fixtures/categories.csv",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a lookup table?",
      "answer": "A table mapping a unique key to descriptive information."
    }
  },
  "step:18": {
    "title": "Introduce a unique key in a lookup table",
    "overview": "Write category metadata using one row per key, including two country labels for the optional SQL example. These records add descriptions without changing the aggregate values.",
    "lines": [
      {
        "code": "category,department",
        "explanation": "Defines lookup key and description."
      },
      {
        "code": "Books,Print",
        "explanation": "Maps Books to Print."
      },
      {
        "code": "Music,Audio",
        "explanation": "Maps Music to Audio."
      },
      {
        "code": "Brazil,South America",
        "explanation": "Maps Brazil to its region."
      },
      {
        "code": "Canada,North America",
        "explanation": "Maps Canada to its region."
      }
    ],
    "interview": {
      "question": "Which shared column connects both tables?",
      "answer": "category."
    }
  },
  "file:fixtures/empty.csv": {
    "title": "Create a header-only CSV fixture",
    "overview": "Create an empty fixture file to distinguish an empty table from a table with missing amounts. Add its schema header in the next code step.",
    "lines": [
      {
        "code": "touch fixtures/empty.csv",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why distinguish empty rows from missing cells?",
      "answer": "An empty table has no observations at all."
    }
  },
  "step:20": {
    "title": "Declare the columns of the empty fixture",
    "overview": "Write only the required CSV header and no observations. The loader should retain the typed schema and produce no summary groups or generated chart.",
    "lines": [
      {
        "code": "category,amount",
        "explanation": "Defines the required columns without any rows."
      }
    ],
    "interview": {
      "question": "How many observations are in this fixture?",
      "answer": "Zero."
    }
  },
  "file:src/frame_explorer/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Create the empty Python package initializer so the upcoming modules can be installed and imported. The explorer remains a small independent reusable application.",
    "lines": [
      {
        "code": "touch src/frame_explorer/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What identifies the source directory as a package?",
      "answer": "The __init__.py file."
    }
  },
  "step:22": {
    "title": "Declare the package version",
    "overview": "Give the package its first version matching the declared distribution metadata. The future agent presenter can explicitly depend on this reusable DataFrame fundamentals implementation.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Stores the module version."
      }
    ],
    "interview": {
      "question": "What is the package version?",
      "answer": "0.1.0."
    }
  },
  "file:src/frame_explorer/frames.py": {
    "title": "Create the reusable frame helpers",
    "overview": "Create the module that converts tabular rows into pandas DataFrames. The first operations will validate column labels and row shapes before applying explicit data types.",
    "lines": [
      {
        "code": "touch src/frame_explorer/frames.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a DataFrame?",
      "answer": "A labeled two-dimensional table of rows and columns."
    }
  },
  "step:24": {
    "title": "Import pandas and basic validation types",
    "overview": "Import pandas with its familiar short alias and Python's path and integer utilities. These tools will keep local CSV and numeric row validation explicit.",
    "lines": [
      {
        "code": "from numbers import Integral",
        "explanation": "Imports the integer number protocol."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports local file paths."
      },
      {
        "code": "import pandas as pd",
        "explanation": "Imports pandas as pd."
      },
      {
        "code": "MAX_ROWS = 10_000",
        "explanation": "Bounds the number of fixture rows."
      },
      {
        "code": "MAX_AMOUNT = 1_000_000_000",
        "explanation": "Bounds each exact integer measurement."
      }
    ],
    "interview": {
      "question": "Why import pandas as pd?",
      "answer": "It is the standard short alias for pandas."
    }
  },
  "step:25": {
    "title": "Check column names and required fields",
    "overview": "Check that a frame has distinct nonempty string column names before selecting the required fields. Fail early if a necessary field is absent or ambiguous.",
    "lines": [
      {
        "code": "def require_columns(frame: pd.DataFrame, *names: str) -> None:",
        "explanation": "Defines a reusable column check."
      },
      {
        "code": "columns = frame.columns",
        "explanation": "Reads actual column labels."
      },
      {
        "code": "if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):",
        "explanation": "Rejects duplicate or empty labels."
      },
      {
        "code": "raise ValueError(\"invalid_column_labels\")",
        "explanation": "Returns a fixed invalid-label error."
      },
      {
        "code": "if not set(names) <= set(columns):",
        "explanation": "Checks all required fields are present."
      },
      {
        "code": "raise ValueError(\"missing_column\")",
        "explanation": "Raises a fixed missing-column error."
      }
    ],
    "interview": {
      "question": "Why reject duplicate column names?",
      "answer": "Selecting one name would otherwise be ambiguous."
    }
  },
  "step:26": {
    "title": "Create an object-typed DataFrame from labeled rows",
    "overview": "Construct a DataFrame directly from records and column names. Check row lengths first and use object dtype to preserve exact integer values alongside nulls before explicit conversion.",
    "lines": [
      {
        "code": "def frame_from_rows(columns, rows) -> pd.DataFrame:",
        "explanation": "Defines the generic row adapter."
      },
      {
        "code": "labels = list(columns)",
        "explanation": "Copies the supplied column names."
      },
      {
        "code": "rows = list(rows)",
        "explanation": "Materializes input records once."
      },
      {
        "code": "if any(len(row) != len(labels) for row in rows):",
        "explanation": "Checks every row width."
      },
      {
        "code": "raise ValueError(\"row_width_mismatch\")",
        "explanation": "Rejects a mismatched record."
      },
      {
        "code": "frame = pd.DataFrame(rows, columns=labels, dtype=object)",
        "explanation": "Creates the actual labeled DataFrame."
      },
      {
        "code": "require_columns(frame)",
        "explanation": "Validates distinct column names."
      },
      {
        "code": "return frame",
        "explanation": "Returns the new frame."
      }
    ],
    "interview": {
      "question": "Why preserve object dtype before normalization?",
      "answer": "It prevents nullable integers from being implicitly converted to floating-point values."
    }
  },
  "step:27": {
    "title": "Read a real CSV with explicit dtypes",
    "overview": "Use pandas read_csv to load the synthetic quantities and choose nullable integer and string types. Only blank amounts become missing; category text remains literal.",
    "lines": [
      {
        "code": "def read_sales(path: Path) -> pd.DataFrame:",
        "explanation": "Defines the local sales loader."
      },
      {
        "code": "try:",
        "explanation": "Starts a guarded read."
      },
      {
        "code": "frame = pd.read_csv(path, dtype={\"category\": \"string\", \"amount\": \"Int64\"},",
        "explanation": "Applies explicit string and nullable integer dtypes."
      },
      {
        "code": "keep_default_na=False, na_values={\"amount\": [\"\"]})",
        "explanation": "Treats only blank amounts as missing."
      },
      {
        "code": "except (OSError, ValueError, TypeError):",
        "explanation": "Catches invalid file or parse input."
      },
      {
        "code": "raise ValueError(\"invalid_sales_csv\") from None",
        "explanation": "Returns a fixed readable error."
      }
    ],
    "interview": {
      "question": "Why use capital I Int64 instead of int64?",
      "answer": "Nullable Int64 preserves integer values and missing pd.NA cells."
    }
  },
  "step:28": {
    "title": "Check the actual CSV shape before further processing",
    "overview": "Require the intended columns and normal row index after parsing. A malformed or unexpected fixture must not proceed silently into numeric transformations or summary calculation.",
    "lines": [
      {
        "code": "require_columns(frame, \"category\", \"amount\")",
        "explanation": "Checks required columns."
      },
      {
        "code": "if list(frame.columns) != [\"category\", \"amount\"] or not isinstance(frame.index, pd.RangeIndex):",
        "explanation": "Checks exact shape and ordinary row index."
      },
      {
        "code": "raise ValueError(\"invalid_sales_shape\")",
        "explanation": "Rejects unexpected parsed shape."
      },
      {
        "code": "return normalize(frame)",
        "explanation": "Returns a normalized copy."
      }
    ],
    "interview": {
      "question": "What column names are required in the sales CSV?",
      "answer": "category and amount, in that order."
    }
  },
  "step:29": {
    "title": "Read actual string lookup columns",
    "overview": "Read the category lookup with explicit string dtype rather than guessing numeric keys. Verify both expected fields and reject malformed shape before joining it to totals.",
    "lines": [
      {
        "code": "def read_lookup(path: Path) -> pd.DataFrame:",
        "explanation": "Defines the local metadata loader."
      },
      {
        "code": "try:",
        "explanation": "Starts a guarded CSV read."
      },
      {
        "code": "frame = pd.read_csv(path, dtype=\"string\", keep_default_na=False)",
        "explanation": "Reads all values as strings."
      },
      {
        "code": "except (OSError, ValueError, TypeError):",
        "explanation": "Catches invalid lookup input."
      },
      {
        "code": "raise ValueError(\"invalid_lookup_csv\") from None",
        "explanation": "Raises a controlled error."
      },
      {
        "code": "require_columns(frame, \"category\", \"department\")",
        "explanation": "Checks required lookup columns."
      }
    ],
    "interview": {
      "question": "Which column describes the category in the lookup?",
      "answer": "department."
    }
  },
  "step:30": {
    "title": "Require the expected lookup shape",
    "overview": "Check the two expected lookup columns and ordinary row index. Return the frame without attaching it to sales yet; joining will be a separate transformation.",
    "lines": [
      {
        "code": "if list(frame.columns) != [\"category\", \"department\"] or not isinstance(frame.index, pd.RangeIndex):",
        "explanation": "Checks the exact lookup table shape."
      },
      {
        "code": "raise ValueError(\"invalid_lookup_shape\")",
        "explanation": "Rejects unexpected shape."
      },
      {
        "code": "return frame",
        "explanation": "Returns the loaded metadata."
      }
    ],
    "interview": {
      "question": "Does reading the lookup perform a join?",
      "answer": "No, it only loads and checks the metadata table."
    }
  },
  "step:31": {
    "title": "Validate required measurement columns and size",
    "overview": "Begin normalization by checking the expected fields and bounding the small local teaching dataset. Work on a copy containing just the two required sales columns.",
    "lines": [
      {
        "code": "def normalize(frame: pd.DataFrame) -> pd.DataFrame:",
        "explanation": "Defines normalization."
      },
      {
        "code": "require_columns(frame, \"category\", \"amount\")",
        "explanation": "Checks expected measurement columns."
      },
      {
        "code": "if len(frame) > MAX_ROWS:",
        "explanation": "Checks the supported row bound."
      },
      {
        "code": "raise ValueError(\"too_many_rows\")",
        "explanation": "Rejects too many records."
      },
      {
        "code": "clean = frame.loc[:, [\"category\", \"amount\"]].copy()",
        "explanation": "Creates an independent two-column copy."
      }
    ],
    "interview": {
      "question": "Why use copy before transforming the frame?",
      "answer": "The caller's original DataFrame must remain unchanged."
    }
  },
  "step:32": {
    "title": "Require actual nonempty category labels",
    "overview": "Verify that each category is a meaningful string and has no surrounding whitespace. Assign the pandas string dtype explicitly so the group keys remain consistent.",
    "lines": [
      {
        "code": "if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean[\"category\"]):",
        "explanation": "Checks every category is a nonblank trimmed string."
      },
      {
        "code": "raise ValueError(\"invalid_category\")",
        "explanation": "Rejects invalid category keys."
      },
      {
        "code": "clean[\"category\"] = clean[\"category\"].astype(\"string\")",
        "explanation": "Converts validated labels to pandas string dtype."
      }
    ],
    "interview": {
      "question": "Why avoid silently filling a missing category?",
      "answer": "Grouping requires an actual key; guessing would mislabel the data."
    }
  },
  "step:33": {
    "title": "Preserve nullable integer quantities and exact totals",
    "overview": "Check present measurements are bounded nonnegative integers rather than booleans or floating values. Convert to nullable Int64 only after inspection so missing cells stay missing.",
    "lines": [
      {
        "code": "present = clean[\"amount\"].dropna()",
        "explanation": "Selects nonmissing observations for validation."
      },
      {
        "code": "if any(isinstance(v, bool) or not isinstance(v, Integral) or not 0 <= v <= MAX_AMOUNT for v in present):",
        "explanation": "Checks integer type and nonnegative numeric bounds."
      },
      {
        "code": "raise ValueError(\"invalid_amount\")",
        "explanation": "Rejects an unsupported amount."
      },
      {
        "code": "clean[\"amount\"] = clean[\"amount\"].astype(\"Int64\")",
        "explanation": "Assigns nullable integer dtype."
      },
      {
        "code": "return clean.reset_index(drop=True)",
        "explanation": "Returns a copy with a clean row index."
      }
    ],
    "interview": {
      "question": "Which values are excluded from integer observations?",
      "answer": "Missing cells, booleans and noninteger values."
    }
  },
  "step:34": {
    "title": "Convert pandas rows to JSON-compatible records",
    "overview": "Build a small reusable JSON formatting helper after normalization. Replace missing pandas cells with explicit Python None values so output contains JSON null instead of NaN.",
    "lines": [
      {
        "code": "def records(frame: pd.DataFrame) -> list[dict]:",
        "explanation": "Defines record serialization."
      },
      {
        "code": "plain = frame.astype(object).where(frame.notna(), None)",
        "explanation": "Converts missing cells to Python None."
      },
      {
        "code": "return plain.to_dict(orient=\"records\")",
        "explanation": "Returns one dictionary per row."
      },
      {
        "code": "def snapshot(frame: pd.DataFrame) -> dict:",
        "explanation": "Defines a table snapshot helper."
      },
      {
        "code": "return {\"columns\": list(frame.columns), \"dtypes\": {name: str(dtype) for name, dtype in frame.dtypes.items()},",
        "explanation": "Includes actual column names and dtype strings."
      },
      {
        "code": "\"rows\": records(frame)}",
        "explanation": "Includes actual JSON-compatible records."
      }
    ],
    "interview": {
      "question": "How does pandas missing data appear in the JSON report?",
      "answer": "As null, not zero or NaN."
    }
  },
  "file:src/frame_explorer/transforms.py": {
    "title": "Create the DataFrame transformation helpers",
    "overview": "Create a module for filtering, stable sorting, grouped totals and lookup joins. Each operation returns a new table rather than modifying the frame supplied by the caller.",
    "lines": [
      {
        "code": "touch src/frame_explorer/transforms.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a nonmutating transformation?",
      "answer": "An operation that returns a new result without changing the input."
    }
  },
  "step:36": {
    "title": "Import pandas and validated frame operations",
    "overview": "Reuse the normalization and column checks from the previous module. The transformations will use pandas methods directly and separate their input validation from arithmetic operations.",
    "lines": [
      {
        "code": "from numbers import Integral",
        "explanation": "Imports the integer protocol."
      },
      {
        "code": "import pandas as pd",
        "explanation": "Imports pandas."
      },
      {
        "code": "from .frames import normalize, require_columns",
        "explanation": "Imports the validated normalization and column helpers."
      }
    ],
    "interview": {
      "question": "Which helper preserves the original measurement frame?",
      "answer": "normalize creates an independent copy."
    }
  },
  "step:37": {
    "title": "Filter known values with a boolean mask",
    "overview": "Select only rows whose amounts are present and at least the requested minimum. Use a boolean mask with loc and return a copy rather than modifying the source.",
    "lines": [
      {
        "code": "def filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:",
        "explanation": "Defines a known-value filter."
      },
      {
        "code": "clean = normalize(frame)",
        "explanation": "Normalizes an independent frame."
      },
      {
        "code": "if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:",
        "explanation": "Checks a nonnegative integer threshold."
      },
      {
        "code": "raise ValueError(\"invalid_minimum\")",
        "explanation": "Rejects invalid thresholds."
      },
      {
        "code": "mask = clean[\"amount\"].notna() & clean[\"amount\"].ge(minimum)",
        "explanation": "Combines presence and threshold comparisons."
      },
      {
        "code": "return clean.loc[mask].copy()",
        "explanation": "Returns matching rows as a copy."
      }
    ],
    "interview": {
      "question": "What is a boolean mask?",
      "answer": "A true or false selection for each row."
    }
  },
  "step:38": {
    "title": "Sort qualifying measurements in a stable order",
    "overview": "Sort the filtered table by amount descending and category ascending for ties. Reset row numbering after sorting so the visible rows remain easy to compare.",
    "lines": [
      {
        "code": "def sort_known(frame: pd.DataFrame) -> pd.DataFrame:",
        "explanation": "Defines the ordering helper."
      },
      {
        "code": "clean = normalize(frame)",
        "explanation": "Copies and normalizes the input."
      },
      {
        "code": "return clean.sort_values([\"amount\", \"category\"], ascending=[False, True],",
        "explanation": "Orders by amount then category."
      },
      {
        "code": "kind=\"stable\", na_position=\"last\").reset_index(drop=True)",
        "explanation": "Uses stable ordering and resets row numbering."
      }
    ],
    "interview": {
      "question": "What happens when two amounts are equal?",
      "answer": "Category ascending determines their order."
    }
  },
  "step:39": {
    "title": "Group the original categories without losing missing rows",
    "overview": "Group the normalized source by category and compute total amounts from valid observations. Using min_count one preserves a wholly missing group as unknown instead of inventing zero.",
    "lines": [
      {
        "code": "def aggregate(frame: pd.DataFrame) -> pd.DataFrame:",
        "explanation": "Defines the aggregation helper."
      },
      {
        "code": "clean = normalize(frame)",
        "explanation": "Normalizes a copy of the source."
      },
      {
        "code": "grouped = clean.groupby(\"category\", sort=True)[\"amount\"]",
        "explanation": "Groups the amount Series by category."
      },
      {
        "code": "totals = grouped.sum(min_count=1).rename(\"total\")",
        "explanation": "Sums present amounts with an explicit null policy."
      },
      {
        "code": "observations = grouped.size().rename(\"rows\")",
        "explanation": "Counts all rows per group."
      },
      {
        "code": "known = grouped.count().rename(\"known\")",
        "explanation": "Counts only known amounts."
      }
    ],
    "interview": {
      "question": "What does sum(min_count=1) prevent?",
      "answer": "It prevents an all-missing category from being treated as zero."
    }
  },
  "step:40": {
    "title": "Combine exact totals and per-group missing counts",
    "overview": "Combine the calculated totals and counts on their shared category index. The difference between all observations and known amounts exposes the missing count for every group.",
    "lines": [
      {
        "code": "summary = pd.concat([totals, observations, known], axis=1).reset_index()",
        "explanation": "Combines grouped results by their shared index."
      },
      {
        "code": "summary[\"missing_rows\"] = summary[\"rows\"] - summary[\"known\"]",
        "explanation": "Calculates exact missing observations per category."
      },
      {
        "code": "return summary",
        "explanation": "Returns the grouped summary table."
      }
    ],
    "interview": {
      "question": "How is missing_rows calculated for each category?",
      "answer": "rows minus known."
    }
  },
  "step:41": {
    "title": "Validate one metadata record per category",
    "overview": "Prepare the lookup for a left join by checking required fields and copying its two columns. Reject missing metadata or duplicate keys to prevent duplicated totals.",
    "lines": [
      {
        "code": "def join_groups(summary: pd.DataFrame, lookup: pd.DataFrame) -> pd.DataFrame:",
        "explanation": "Defines metadata join helper."
      },
      {
        "code": "require_columns(summary, \"category\", \"total\")",
        "explanation": "Checks aggregate keys and totals."
      },
      {
        "code": "require_columns(lookup, \"category\", \"department\")",
        "explanation": "Checks required lookup fields."
      },
      {
        "code": "right = lookup.loc[:, [\"category\", \"department\"]].copy()",
        "explanation": "Copies lookup columns."
      },
      {
        "code": "if right[\"category\"].duplicated().any():",
        "explanation": "Checks uniqueness of the lookup key."
      },
      {
        "code": "raise ValueError(\"duplicate_lookup_key\")",
        "explanation": "Rejects duplicate category keys."
      }
    ],
    "interview": {
      "question": "Why reject duplicate lookup keys before merging?",
      "answer": "They could multiply aggregate rows and inflate totals."
    }
  },
  "step:42": {
    "title": "Left join metadata without dropping categories",
    "overview": "Validate labels and perform a left join on the shared category key with one to one cardinality. Keep unmatched categories and their totals while marking metadata missing.",
    "lines": [
      {
        "code": "for name in (\"category\", \"department\"):",
        "explanation": "Checks both metadata columns."
      },
      {
        "code": "if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in right[name]):",
        "explanation": "Rejects missing or untrimmed text."
      },
      {
        "code": "raise ValueError(\"invalid_lookup_value\")",
        "explanation": "Raises a controlled lookup error."
      },
      {
        "code": "right[name] = right[name].astype(\"string\")",
        "explanation": "Converts validated text to string dtype."
      },
      {
        "code": "return summary.merge(right, on=\"category\", how=\"left\", validate=\"one_to_one\",",
        "explanation": "Merges by category and enforces cardinality."
      },
      {
        "code": "sort=False, indicator=\"lookup_status\")",
        "explanation": "Preserves ordering and records match status."
      }
    ],
    "interview": {
      "question": "What does a left join preserve here?",
      "answer": "Every summarized category, even without matching metadata."
    }
  },
  "file:src/frame_explorer/chart.py": {
    "title": "Create the reusable chart renderer",
    "overview": "Create an independent Matplotlib renderer after the tables are calculated. It will accept explicit label and value columns and ensure that each plotted bar represents a real aggregate.",
    "lines": [
      {
        "code": "touch src/frame_explorer/chart.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What should determine the height of a chart bar?",
      "answer": "The actual corresponding numeric value in the calculated table."
    }
  },
  "step:44": {
    "title": "Import a headless Matplotlib figure and numeric checks",
    "overview": "Import figure and canvas classes directly rather than requiring a desktop window. Use the existing column validator and numeric types to check chart data before drawing.",
    "lines": [
      {
        "code": "from math import isfinite",
        "explanation": "Imports finite-number checking."
      },
      {
        "code": "from numbers import Real, Integral",
        "explanation": "Imports numeric classification types."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports the output path type."
      },
      {
        "code": "from matplotlib.figure import Figure",
        "explanation": "Imports the Matplotlib figure class."
      },
      {
        "code": "from matplotlib.backends.backend_agg import FigureCanvasAgg",
        "explanation": "Imports a renderer that needs no desktop."
      },
      {
        "code": "import pandas as pd",
        "explanation": "Imports pandas for the frame type."
      },
      {
        "code": "from .frames import require_columns",
        "explanation": "Reuses column validation."
      }
    ],
    "interview": {
      "question": "Why use a headless canvas?",
      "answer": "It can render a real chart without a graphical desktop."
    }
  },
  "step:45": {
    "title": "Require distinct labeled finite numeric chart values",
    "overview": "Read the actual category labels and numeric values from the calculated DataFrame. Refuse empty or oversized collections and duplicate labels rather than plotting misleading repeated bars.",
    "lines": [
      {
        "code": "def chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:",
        "explanation": "Defines reusable chart value extraction."
      },
      {
        "code": "require_columns(frame, label_col, value_col)",
        "explanation": "Checks both requested columns."
      },
      {
        "code": "labels = frame[label_col].tolist()",
        "explanation": "Reads actual labels in table order."
      },
      {
        "code": "values = frame[value_col].tolist()",
        "explanation": "Reads the corresponding actual values."
      },
      {
        "code": "if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):",
        "explanation": "Checks label count and valid text."
      },
      {
        "code": "raise ValueError(\"invalid_chart_labels\")",
        "explanation": "Rejects unsuitable chart labels."
      },
      {
        "code": "if len(set(labels)) != len(labels):",
        "explanation": "Checks label uniqueness."
      },
      {
        "code": "raise ValueError(\"duplicate_chart_label\")",
        "explanation": "Rejects repeated labels."
      }
    ],
    "interview": {
      "question": "Why reject duplicate chart labels?",
      "answer": "A label must identify one bar and one actual summarized value."
    }
  },
  "step:46": {
    "title": "Reject missing and nonfinite chart data",
    "overview": "Verify every plotted value is a finite real number and convert numeric scalars to ordinary Python values. The summary will exclude unknown totals explicitly before calling this helper.",
    "lines": [
      {
        "code": "if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):",
        "explanation": "Checks supported finite values and magnitude."
      },
      {
        "code": "raise ValueError(\"invalid_chart_value\")",
        "explanation": "Rejects invalid plotted values."
      },
      {
        "code": "return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]",
        "explanation": "Returns labels and exact integer or real values."
      }
    ],
    "interview": {
      "question": "Should an unknown group total be plotted at zero?",
      "answer": "No; omit the unknown group and disclose why."
    }
  },
  "step:47": {
    "title": "Construct an actual Matplotlib figure and axes",
    "overview": "Create the plotting canvas after extracting checked table values. Require meaningful title and unit labels so later applications cannot render a chart with an ambiguous measurement.",
    "lines": [
      {
        "code": "def bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):",
        "explanation": "Defines a reusable bar figure factory."
      },
      {
        "code": "labels, values = chart_data(frame, label_col, value_col)",
        "explanation": "Extracts real validated labels and values."
      },
      {
        "code": "if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():",
        "explanation": "Requires explicit unit and title text."
      },
      {
        "code": "raise ValueError(\"chart_title_and_unit_required\")",
        "explanation": "Rejects ambiguous annotation."
      },
      {
        "code": "fig = Figure(figsize=(7.2, 4.4), dpi=120, layout=\"constrained\")",
        "explanation": "Creates a sized actual figure."
      },
      {
        "code": "FigureCanvasAgg(fig)",
        "explanation": "Attaches a headless renderer."
      },
      {
        "code": "ax = fig.subplots()",
        "explanation": "Creates one plotting area."
      }
    ],
    "interview": {
      "question": "What is a Matplotlib Figure versus an Axes?",
      "answer": "A Figure is the canvas; an Axes is the plotted area."
    }
  },
  "step:48": {
    "title": "Draw bars directly from the calculated table",
    "overview": "Use the actual labels and numeric values as Matplotlib bar inputs. Add title, labeled axes and exact bar annotations so the viewer can verify the source calculation.",
    "lines": [
      {
        "code": "bars = ax.bar(labels, values, color=\"#C96F23\", width=0.55)",
        "explanation": "Draws one actual bar per table row."
      },
      {
        "code": "ax.set_title(title, loc=\"left\", weight=\"bold\")",
        "explanation": "Adds a descriptive chart title."
      },
      {
        "code": "ax.set_xlabel(label_col.replace(\"_\", \" \").capitalize())",
        "explanation": "Labels the category axis."
      },
      {
        "code": "ax.set_ylabel(f\"{value_col.replace('_', ' ').capitalize()} ({unit})\")",
        "explanation": "Labels the measurement and its unit."
      },
      {
        "code": "ax.bar_label(bars, labels=[str(v) for v in values], padding=4)",
        "explanation": "Annotates bars with exact supplied values."
      },
      {
        "code": "ax.margins(y=0.18)",
        "explanation": "Leaves space around numeric annotations."
      },
      {
        "code": "ax.set_axisbelow(True)",
        "explanation": "Places grid below the bars."
      },
      {
        "code": "ax.grid(axis=\"y\", alpha=0.22)",
        "explanation": "Draws a subtle value-axis grid."
      }
    ],
    "interview": {
      "question": "What determines each bar annotation?",
      "answer": "The numeric value from the same table row."
    }
  },
  "step:49": {
    "title": "Return the completed reusable figure",
    "overview": "Keep category labels readable when the input has multiple groups. Return the real figure and axes so callers and tests can inspect the plotted values.",
    "lines": [
      {
        "code": "if len(labels) > 6:",
        "explanation": "Checks when category labels need extra room."
      },
      {
        "code": "ax.tick_params(axis=\"x\", labelrotation=35)",
        "explanation": "Rotates long sets of tick labels."
      },
      {
        "code": "return fig, ax",
        "explanation": "Returns the actual chart objects."
      }
    ],
    "interview": {
      "question": "Why return Axes with the Figure?",
      "answer": "Tests can independently inspect ticks, bar heights and axis labels."
    }
  },
  "step:50": {
    "title": "Save the actual chart without overwriting an existing file",
    "overview": "Write the chart as a PNG in an explicitly requested new local path. Open in exclusive creation mode so a previous artifact cannot silently be overwritten.",
    "lines": [
      {
        "code": "def save_png(fig: Figure, path: Path) -> None:",
        "explanation": "Defines PNG output."
      },
      {
        "code": "if path.suffix.lower() != \".png\":",
        "explanation": "Checks the requested filename extension."
      },
      {
        "code": "raise ValueError(\"chart_requires_png\")",
        "explanation": "Rejects unsupported file formats."
      },
      {
        "code": "with path.open(\"xb\") as output:",
        "explanation": "Creates a new binary file exclusively."
      },
      {
        "code": "fig.savefig(output, format=\"png\")",
        "explanation": "Saves the genuine Matplotlib chart."
      }
    ],
    "interview": {
      "question": "What does opening with xb prevent?",
      "answer": "Overwriting an already existing output file."
    }
  },
  "file:src/frame_explorer/report.py": {
    "title": "Create the before and after report",
    "overview": "Create the orchestration module for one complete fixture analysis. It will show the original typed rows, filtered and sorted rows, grouped totals and joined metadata.",
    "lines": [
      {
        "code": "touch src/frame_explorer/report.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Which table supplies the final aggregate?",
      "answer": "The complete normalized source, including missing-row counts."
    }
  },
  "step:52": {
    "title": "Connect normalized frames transformations and charts",
    "overview": "Import the actual calculation and formatting helpers. The report will use these independent functions instead of repeating pandas expressions or chart arithmetic in the CLI.",
    "lines": [
      {
        "code": "from pathlib import Path",
        "explanation": "Imports local output paths."
      },
      {
        "code": "import pandas as pd",
        "explanation": "Imports pandas for input typing."
      },
      {
        "code": "from .frames import normalize, records, snapshot",
        "explanation": "Imports frame normalization and display helpers."
      },
      {
        "code": "from .transforms import filter_known, sort_known, aggregate, join_groups",
        "explanation": "Imports actual table transformations."
      },
      {
        "code": "from .chart import bar_figure, chart_data, save_png",
        "explanation": "Imports the reusable real chart renderer."
      }
    ],
    "interview": {
      "question": "Which helper controls JSON missing values?",
      "answer": "frames.records."
    }
  },
  "step:53": {
    "title": "Compute independent before filtered and grouped views",
    "overview": "Normalize the source into a copy, then calculate the filter demonstration and grouped totals separately. The threshold is only for the filtered view, not the summary.",
    "lines": [
      {
        "code": "def analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,",
        "explanation": "Defines the complete report function."
      },
      {
        "code": "minimum: int = 0, chart_path: Path | None = None) -> dict:",
        "explanation": "Accepts explicit unit, source, filter and optional path."
      },
      {
        "code": "if not isinstance(unit, str) or not unit.strip():",
        "explanation": "Requires a nonempty unit."
      },
      {
        "code": "raise ValueError(\"unit_required\")",
        "explanation": "Rejects ambiguous quantities."
      },
      {
        "code": "before = normalize(frame)",
        "explanation": "Captures normalized source rows."
      },
      {
        "code": "filtered = sort_known(filter_known(before, minimum))",
        "explanation": "Filters then sorts a separate view."
      },
      {
        "code": "grouped = aggregate(before)",
        "explanation": "Groups the complete original copy."
      },
      {
        "code": "joined = join_groups(grouped, lookup)",
        "explanation": "Adds checked lookup metadata."
      }
    ],
    "interview": {
      "question": "Does the demonstration threshold change the totals?",
      "answer": "No; grouping uses the entire normalized input."
    }
  },
  "step:54": {
    "title": "Select only known group totals for plotting",
    "overview": "Identify missing group totals before drawing and retain them in the report. Chart eligible groups alone are copied so an unknown value is never presented as zero.",
    "lines": [
      {
        "code": "eligible = grouped.dropna(subset=[\"total\"])",
        "explanation": "Selects groups containing known totals."
      },
      {
        "code": "chart = None",
        "explanation": "Starts without a chart output."
      },
      {
        "code": "omitted = len(grouped) - len(eligible)",
        "explanation": "Counts unknown totals omitted from plotting."
      },
      {
        "code": "if chart_path is not None and not eligible.empty:",
        "explanation": "Checks whether the caller requested a usable chart."
      },
      {
        "code": "labels, values = chart_data(eligible, \"category\", \"total\")",
        "explanation": "Extracts exact table labels and values."
      },
      {
        "code": "fig, ax = bar_figure(eligible, \"category\", \"total\", unit=unit, title=\"Category totals\")",
        "explanation": "Creates the genuine Matplotlib figure."
      }
    ],
    "interview": {
      "question": "Can an all-missing group remain in the summary?",
      "answer": "Yes; its total is null, and it is omitted from the chart."
    }
  },
  "step:55": {
    "title": "Save and describe the exact generated chart",
    "overview": "Save the actual figure using the checked path and report its labels and values from the calculated aggregate. No chart artifact is made for empty eligible input.",
    "lines": [
      {
        "code": "save_png(fig, chart_path)",
        "explanation": "Writes the actual generated PNG."
      },
      {
        "code": "chart = {\"file\": chart_path.name, \"labels\": labels, \"values\": values, \"unit\": unit}",
        "explanation": "Records the chart file and actual plotted values."
      },
      {
        "code": "return {\"source\": source, \"unit\": unit, \"before\": snapshot(before),",
        "explanation": "Begins a structured before and after report."
      },
      {
        "code": "\"missing_amount_rows\": int(before[\"amount\"].isna().sum()),",
        "explanation": "Counts actual missing cells."
      },
      {
        "code": "\"filter_minimum\": int(minimum), \"filtered_sorted\": snapshot(filtered),",
        "explanation": "Records the threshold and independent filtered view."
      }
    ],
    "interview": {
      "question": "What does chart file null mean in the report?",
      "answer": "No new chart was generated for this run."
    }
  },
  "step:56": {
    "title": "Include grouped and joined tables plus omission counts",
    "overview": "Finish the report with actual grouped and joined records, missing lookup count and chart omissions. These explicit counts allow learners to audit data loss and join behavior.",
    "lines": [
      {
        "code": "\"groups\": snapshot(grouped), \"joined\": snapshot(joined),",
        "explanation": "Includes exact grouped and joined snapshots."
      },
      {
        "code": "\"unmatched_groups\": int(joined[\"lookup_status\"].eq(\"left_only\").sum()),",
        "explanation": "Counts categories without matched metadata."
      },
      {
        "code": "\"unknown_total_groups\": omitted, \"chart\": chart}",
        "explanation": "Includes unknown total count and optional chart."
      }
    ],
    "interview": {
      "question": "How can a caller detect missing lookup metadata?",
      "answer": "Inspect unmatched_groups and the lookup_status column."
    }
  },
  "file:src/frame_explorer/sql_source.py": {
    "title": "Create the optional real SQL-row adapter",
    "overview": "Create an optional source module that accepts the actual earlier guarded execution result. The core pandas helpers remain independent of SQL, and the adapter never runs raw unvalidated text.",
    "lines": [
      {
        "code": "touch src/frame_explorer/sql_source.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Which previous project enforces SQL permissions?",
      "answer": "D04-M08 uses the prior validator and its read-only runtime guards."
    }
  },
  "step:58": {
    "title": "Import the actual guarded SQL boundary",
    "overview": "Use the prior execution record and execute_sql function instead of directly connecting pandas to a database. The demonstration query will read two known country groups.",
    "lines": [
      {
        "code": "from pathlib import Path",
        "explanation": "Imports database path type."
      },
      {
        "code": "import pandas as pd",
        "explanation": "Imports pandas for the adapter return type."
      },
      {
        "code": "from sql_executor.contract import Execution",
        "explanation": "Imports the real execution result contract."
      },
      {
        "code": "from sql_executor.executor import execute_sql",
        "explanation": "Imports the real guarded executor."
      },
      {
        "code": "from .frames import frame_from_rows",
        "explanation": "Imports the generic DataFrame row constructor."
      }
    ],
    "interview": {
      "question": "Does pandas itself provide the earlier SQL authorization?",
      "answer": "No; the real M08 executor enforces it."
    }
  },
  "step:59": {
    "title": "Define a narrow fixed authorized SQL fixture query",
    "overview": "Use each registered customer in two explicitly named countries as one observation. The selected table and unit are fixed for this tutorial example, not model generated.",
    "lines": [
      {
        "code": "DEMO_SQL = (",
        "explanation": "Defines the fixed demonstration query."
      },
      {
        "code": "\"SELECT Customer.Country AS category, 1 AS amount FROM Customer \"",
        "explanation": "Selects an approved country column and unit count."
      },
      {
        "code": "\"WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId\"",
        "explanation": "Restricts the query to two countries in deterministic order."
      },
      {
        "code": ")",
        "explanation": "Completes the query string."
      }
    ],
    "interview": {
      "question": "What does each SQL amount of 1 represent?",
      "answer": "One registered customer in the selected countries."
    }
  },
  "step:60": {
    "title": "Convert only successful bounded SQL results to frames",
    "overview": "Check the actual executor record contains a successful result and respects its row ceiling. Use the generic row adapter to preserve the provided column labels and values.",
    "lines": [
      {
        "code": "def frame_from_execution(result: Execution) -> pd.DataFrame:",
        "explanation": "Defines a reusable M08 result adapter."
      },
      {
        "code": "if type(result) is not Execution or result.status != \"ok\" or result.code != \"OK\":",
        "explanation": "Checks actual execution record and success fields."
      },
      {
        "code": "raise ValueError(\"sql_result_not_successful\")",
        "explanation": "Rejects a failed result."
      },
      {
        "code": "if result.row_count > 200:",
        "explanation": "Checks the previous runtime row bound."
      },
      {
        "code": "raise ValueError(\"sql_result_over_limit\")",
        "explanation": "Rejects an excessive result."
      },
      {
        "code": "return frame_from_rows(result.columns, result.rows)",
        "explanation": "Builds a frame from actual columns and rows."
      }
    ],
    "interview": {
      "question": "Can failed SQL execution become an apparently empty DataFrame?",
      "answer": "No; failed outcomes are rejected explicitly."
    }
  },
  "step:61": {
    "title": "Run the fixed query through the prior read-only executor",
    "overview": "Invoke the actual guarded SQL executor with a narrowly trusted Customer selection. Convert only its successful structured result and let the same pandas report process those rows.",
    "lines": [
      {
        "code": "def load_sql(path: Path) -> pd.DataFrame:",
        "explanation": "Defines the fixture database loader."
      },
      {
        "code": "result = execute_sql(path, DEMO_SQL, (\"Customer\",))",
        "explanation": "Executes the fixed query using the real prior guard."
      },
      {
        "code": "return frame_from_execution(result)",
        "explanation": "Converts the verified result rows."
      }
    ],
    "interview": {
      "question": "Which tables can this SQL fixture request read?",
      "answer": "Only the selected Customer table and approved fields."
    }
  },
  "file:src/frame_explorer/cli.py": {
    "title": "Create the local explorer command",
    "overview": "Create the shell interface after implementing both source adapters and the chart renderer. A learner can choose synthetic CSV or trusted SQL rows and request a chart.",
    "lines": [
      {
        "code": "touch src/frame_explorer/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Does this lesson need any live language model?",
      "answer": "No; all data and transformations are deterministic."
    }
  },
  "step:63": {
    "title": "Import the actual source and report functions",
    "overview": "Connect argument parsing and JSON formatting to the reusable frame helpers. The console command will choose one source and delegate every calculation to the report function.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports argument parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON encoding."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports local path types."
      },
      {
        "code": "from .frames import read_sales, read_lookup",
        "explanation": "Imports actual CSV readers."
      },
      {
        "code": "from .report import analyze",
        "explanation": "Imports the report orchestrator."
      },
      {
        "code": "from .sql_source import load_sql",
        "explanation": "Imports the safe SQL source."
      }
    ],
    "interview": {
      "question": "Which function computes the complete report?",
      "answer": "frame_explorer.report.analyze."
    }
  },
  "step:64": {
    "title": "Accept one source and explicit lookup metadata",
    "overview": "Require either a local sales CSV or the trusted Chinook database path, not both. Accept metadata, a known-value filter threshold and an optional new chart path.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed command."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Explore local CSV or guarded SQL fixture rows.\")",
        "explanation": "Creates argument parser help."
      },
      {
        "code": "inputs = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires exactly one source."
      },
      {
        "code": "inputs.add_argument(\"--csv\", type=Path)",
        "explanation": "Accepts a CSV path."
      },
      {
        "code": "inputs.add_argument(\"--db\", type=Path)",
        "explanation": "Accepts a trusted fixture database."
      },
      {
        "code": "parser.add_argument(\"--lookup\", type=Path, required=True)",
        "explanation": "Requires a category lookup CSV."
      },
      {
        "code": "parser.add_argument(\"--minimum\", type=int, default=0)",
        "explanation": "Accepts the demonstration threshold."
      },
      {
        "code": "parser.add_argument(\"--chart\", type=Path)",
        "explanation": "Accepts a new chart output path."
      }
    ],
    "interview": {
      "question": "Why make CSV and database mutually exclusive?",
      "answer": "Each report must have one clearly identified source."
    }
  },
  "step:65": {
    "title": "Preserve source and measurement units across the report",
    "overview": "Choose the actual source from the explicit arguments and label its units consistently. Pass the metadata, threshold and requested chart path to the reusable analysis function.",
    "lines": [
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses caller arguments."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled local input handling."
      },
      {
        "code": "frame = read_sales(args.csv) if args.csv else load_sql(args.db)",
        "explanation": "Loads exactly one actual source."
      },
      {
        "code": "lookup = read_lookup(args.lookup)",
        "explanation": "Reads the required lookup table."
      },
      {
        "code": "unit, source = (\"units\", \"fixture_csv\") if args.csv else (\"customers\", \"chinook_brazil_canada\")",
        "explanation": "Assigns consistent measurement unit and source name."
      },
      {
        "code": "result = analyze(frame, lookup, unit=unit, source=source,",
        "explanation": "Runs the actual analysis."
      },
      {
        "code": "minimum=args.minimum, chart_path=args.chart)",
        "explanation": "Passes explicit filter and chart options."
      }
    ],
    "interview": {
      "question": "What units does the optional SQL example use?",
      "answer": "Customers, rather than synthetic quantity units."
    }
  },
  "step:66": {
    "title": "Emit actual JSON or a controlled local error",
    "overview": "Print the complete report with JSON null for missing values and forbid nonfinite JSON numbers. If input or output creation fails, return a clear controlled error.",
    "lines": [
      {
        "code": "except (OSError, ValueError, TypeError) as exc:",
        "explanation": "Catches controlled input and output failures."
      },
      {
        "code": "code = str(exc) if isinstance(exc, ValueError) and str(exc).replace(\"_\", \"\").isalnum() else \"invalid_input_or_output\"",
        "explanation": "Maps errors to a safe readable code."
      },
      {
        "code": "print(json.dumps({\"status\": \"error\", \"code\": code}, indent=2))",
        "explanation": "Emits a structured failure."
      },
      {
        "code": "return 1",
        "explanation": "Returns failure exit status."
      },
      {
        "code": "print(json.dumps({\"status\": \"ok\", **result}, indent=2, allow_nan=False))",
        "explanation": "Emits the real report without invalid JSON values."
      },
      {
        "code": "return 0",
        "explanation": "Returns successful exit status."
      }
    ],
    "interview": {
      "question": "Which exit status indicates a completed report?",
      "answer": "Zero; controlled errors return one."
    }
  },
  "file:tests/test_explorer.py": {
    "title": "Create the executable regression suite",
    "overview": "Create an empty test module for independent expectations. Exercise real pandas operations, the actual Matplotlib objects and the previous guarded SQLite executor instead of replacing those libraries.",
    "lines": [
      {
        "code": "touch tests/test_explorer.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What should test assertions compare against?",
      "answer": "Independently expected values, labels and errors."
    }
  },
  "step:68": {
    "title": "Import testing and data libraries",
    "overview": "Import actual pandas and pytest as well as standard path helpers. The tests will use fixture paths relative to their source rather than the current directory.",
    "lines": [
      {
        "code": "from pathlib import Path",
        "explanation": "Imports fixture paths."
      },
      {
        "code": "import pandas as pd",
        "explanation": "Imports actual pandas."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest assertions."
      },
      {
        "code": "from PIL import Image",
        "explanation": "Imports PNG image decoding."
      },
      {
        "code": "from chinook_gold.database import initialize",
        "explanation": "Imports real Chinook initialization."
      },
      {
        "code": "from sql_executor.contract import Execution",
        "explanation": "Imports the upstream structured outcome."
      }
    ],
    "interview": {
      "question": "Why use Path relative to the test file?",
      "answer": "The installed command and tests can run from another directory."
    }
  },
  "step:69": {
    "title": "Import all reusable explorer boundaries",
    "overview": "Import the actual functions under test and fix the checked fixture directory. Tests call production functions for all calculations, not independently mocked copies of those functions.",
    "lines": [
      {
        "code": "from frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot",
        "explanation": "Imports actual row and CSV conversion."
      },
      {
        "code": "from frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups",
        "explanation": "Imports real transformations."
      },
      {
        "code": "from frame_explorer.chart import chart_data, bar_figure, save_png",
        "explanation": "Imports the actual chart functions."
      },
      {
        "code": "from frame_explorer.report import analyze",
        "explanation": "Imports the full report."
      },
      {
        "code": "from frame_explorer.sql_source import load_sql, frame_from_execution",
        "explanation": "Imports guarded SQL integration."
      },
      {
        "code": "FIX = Path(__file__).resolve().parents[1] / \"fixtures\"",
        "explanation": "Locates the actual committed fixtures."
      }
    ],
    "interview": {
      "question": "Which unit will tests pass to the synthetic report?",
      "answer": "Units."
    }
  },
  "step:70": {
    "title": "Check exact original rows and nullable data types",
    "overview": "Read the actual four-row CSV and assert its exact values and column types. The missing value remains a pandas nullable integer entry and serializes to null.",
    "lines": [
      {
        "code": "def test_source():",
        "explanation": "Defines the exact input regression."
      },
      {
        "code": "frame = read_sales(FIX / \"sales.csv\")",
        "explanation": "Loads the real CSV."
      },
      {
        "code": "assert snapshot(frame)[\"dtypes\"] == {\"category\": \"string\", \"amount\": \"Int64\"}",
        "explanation": "Checks both dtypes."
      },
      {
        "code": "assert records(frame) == [{\"category\": \"Books\", \"amount\": 10}, {\"category\": \"Books\", \"amount\": 20},",
        "explanation": "Checks original Books rows."
      },
      {
        "code": "{\"category\": \"Music\", \"amount\": 5}, {\"category\": \"Music\", \"amount\": None}]",
        "explanation": "Checks original Music rows including null."
      },
      {
        "code": "assert frame[\"amount\"].isna().sum() == 1",
        "explanation": "Checks the missing count."
      }
    ],
    "interview": {
      "question": "What dtype preserves integer values alongside missing entries?",
      "answer": "Int64, the nullable pandas integer dtype."
    }
  },
  "step:71": {
    "title": "Check generic row construction preserves large integers",
    "overview": "Supply a generator containing a large exact integer and a missing cell. The generic constructor must not consume the iterator twice or coerce the integer to a float.",
    "lines": [
      {
        "code": "def test_row_constructor():",
        "explanation": "Defines generic conversion regression."
      },
      {
        "code": "value = 9007199254740993",
        "explanation": "Chooses an integer beyond float exact precision."
      },
      {
        "code": "frame = frame_from_rows([\"x\"], iter([(value,), (None,)]))",
        "explanation": "Converts the iterator once."
      },
      {
        "code": "assert records(frame) == [{\"x\": value}, {\"x\": None}]",
        "explanation": "Checks exact preserved values."
      }
    ],
    "interview": {
      "question": "Why does object dtype matter during row conversion?",
      "answer": "It preserves large integer precision before schema normalization."
    }
  },
  "step:72": {
    "title": "Reject malformed and duplicate column inputs",
    "overview": "Check missing required columns, invalid row widths and duplicate column labels. These failures must be visible rather than allowing pandas to silently align ambiguous source data.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"columns,rows,error\", [",
        "explanation": "Parameterizes invalid table cases."
      },
      {
        "code": "([\"category\"], [(\"Books\",)], \"missing_column\"),",
        "explanation": "Provides a missing required column."
      },
      {
        "code": "([\"category\", \"amount\"], [(\"Books\",)], \"row_width_mismatch\"),",
        "explanation": "Provides a short row."
      },
      {
        "code": "([\"category\", \"category\"], [(\"Books\", \"Music\")], \"invalid_column_labels\")])",
        "explanation": "Provides duplicate labels."
      },
      {
        "code": "def test_shape(columns, rows, error):",
        "explanation": "Defines the shared regression."
      },
      {
        "code": "with pytest.raises(ValueError, match=error):",
        "explanation": "Requires the expected controlled failure."
      },
      {
        "code": "normalize(frame_from_rows(columns, rows))",
        "explanation": "Runs real conversion and normalization."
      }
    ],
    "interview": {
      "question": "What should happen if a required column is absent?",
      "answer": "Raise a controlled missing_column error."
    }
  },
  "step:73": {
    "title": "Reject invalid quantities and category values",
    "overview": "Parameterize malformed values including booleans, negative and fractional amounts, excessive integers and empty category labels. The fixture policy is strict and never invents repaired values.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"category,amount,error\", [",
        "explanation": "Parameterizes invalid cells."
      },
      {
        "code": "(\"Books\", True, \"invalid_amount\"), (\"Books\", -1, \"invalid_amount\"),",
        "explanation": "Checks booleans and negatives."
      },
      {
        "code": "(\"Books\", 0.5, \"invalid_amount\"), (\"Books\", 10**12, \"invalid_amount\"),",
        "explanation": "Checks fractional and excessive amounts."
      },
      {
        "code": "(\"\", 1, \"invalid_category\"), (None, 1, \"invalid_category\")])",
        "explanation": "Checks blank and missing categories."
      },
      {
        "code": "def test_invalid_values(category, amount, error):",
        "explanation": "Defines a shared regression."
      },
      {
        "code": "with pytest.raises(ValueError, match=error):",
        "explanation": "Requires the exact error code."
      },
      {
        "code": "normalize(frame_from_rows([\"category\", \"amount\"], [(category, amount)]))",
        "explanation": "Calls real normalization."
      }
    ],
    "interview": {
      "question": "Are zero quantities valid under the fixture policy?",
      "answer": "Yes; zero is observed, unlike a missing amount."
    }
  },
  "step:74": {
    "title": "Verify filtering sorting and original frame preservation",
    "overview": "Compute the independent threshold view and then compare the original input against a deep copy. The before table must remain identical after filtering, sorting and grouping.",
    "lines": [
      {
        "code": "def test_transformations():",
        "explanation": "Defines nonmutation regression."
      },
      {
        "code": "frame = read_sales(FIX / \"sales.csv\")",
        "explanation": "Reads actual source fixture."
      },
      {
        "code": "original = frame.copy(deep=True)",
        "explanation": "Takes an independent copy."
      },
      {
        "code": "filtered = sort_known(filter_known(frame, 10))",
        "explanation": "Runs real filtering and sorting."
      },
      {
        "code": "assert records(filtered) == [{\"category\": \"Books\", \"amount\": 20}, {\"category\": \"Books\", \"amount\": 10}]",
        "explanation": "Checks the exact descending filtered rows."
      },
      {
        "code": "aggregate(frame)",
        "explanation": "Runs grouping on the original."
      },
      {
        "code": "pd.testing.assert_frame_equal(frame, original)",
        "explanation": "Checks every original value and dtype."
      }
    ],
    "interview": {
      "question": "Should filtering at ten remove Music from the summary?",
      "answer": "No; the filter view and full-source aggregate are separate."
    }
  },
  "step:75": {
    "title": "Verify full grouped rows counts and totals",
    "overview": "Compare independently calculated Books and Music records with every field in the group table. Verify nullable counts and ensure the total of known observations is thirty five.",
    "lines": [
      {
        "code": "def test_groups():",
        "explanation": "Defines the exact aggregation test."
      },
      {
        "code": "groups = aggregate(read_sales(FIX / \"sales.csv\"))",
        "explanation": "Computes actual grouped records."
      },
      {
        "code": "assert records(groups) == [",
        "explanation": "Starts independent expected rows."
      },
      {
        "code": "{\"category\": \"Books\", \"total\": 30, \"rows\": 2, \"known\": 2, \"missing_rows\": 0},",
        "explanation": "Checks Books and all counts."
      },
      {
        "code": "{\"category\": \"Music\", \"total\": 5, \"rows\": 2, \"known\": 1, \"missing_rows\": 1}]",
        "explanation": "Checks Music and its missing observation."
      },
      {
        "code": "assert snapshot(groups)[\"dtypes\"] == {\"category\": \"string\", \"total\": \"Int64\", \"rows\": \"Int64\", \"known\": \"Int64\", \"missing_rows\": \"Int64\"}",
        "explanation": "Checks every resulting dtype."
      },
      {
        "code": "assert groups[\"total\"].sum() == 35",
        "explanation": "Checks the total of observed amounts."
      }
    ],
    "interview": {
      "question": "How many known observations belong to Music?",
      "answer": "One, because its second row has a missing amount."
    }
  },
  "step:76": {
    "title": "Verify left joins preserve totals and unmatched categories",
    "overview": "Join the grouped fixture with a deliberately incomplete lookup. The output must retain Music with null department metadata and preserve the original aggregate values and counts.",
    "lines": [
      {
        "code": "def test_join():",
        "explanation": "Defines incomplete lookup regression."
      },
      {
        "code": "groups = aggregate(read_sales(FIX / \"sales.csv\"))",
        "explanation": "Calculates actual grouped totals."
      },
      {
        "code": "lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]",
        "explanation": "Keeps only the first lookup row."
      },
      {
        "code": "joined = join_groups(groups, lookup)",
        "explanation": "Runs the checked left join."
      },
      {
        "code": "assert joined[\"total\"].tolist() == [30, 5]",
        "explanation": "Checks totals are not changed."
      },
      {
        "code": "assert records(joined)[1][\"department\"] is None",
        "explanation": "Checks unmatched metadata becomes null."
      },
      {
        "code": "assert joined[\"lookup_status\"].tolist() == [\"both\", \"left_only\"]",
        "explanation": "Checks both merge indicators."
      }
    ],
    "interview": {
      "question": "What does left_only indicate after a merge?",
      "answer": "The category has no matching right-side lookup key."
    }
  },
  "step:77": {
    "title": "Reject duplicate lookup keys without inflating totals",
    "overview": "Duplicate one real lookup record and attempt to merge it with the summary. The safety check must reject duplicate keys before any repeated aggregate values appear.",
    "lines": [
      {
        "code": "def test_duplicate_lookup():",
        "explanation": "Defines duplicated-key regression."
      },
      {
        "code": "groups = aggregate(read_sales(FIX / \"sales.csv\"))",
        "explanation": "Calculates actual totals."
      },
      {
        "code": "lookup = read_lookup(FIX / \"categories.csv\").iloc[:1]",
        "explanation": "Gets a real metadata row."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"duplicate_lookup_key\"):",
        "explanation": "Requires controlled duplicate denial."
      },
      {
        "code": "join_groups(groups, pd.concat([lookup, lookup]))",
        "explanation": "Tries the duplicated lookup."
      }
    ],
    "interview": {
      "question": "Why disallow duplicated lookup keys?",
      "answer": "A duplicate match could multiply summarized rows."
    }
  },
  "step:78": {
    "title": "Check empty CSV produces no rows or chart",
    "overview": "Write an actual header-only CSV into the isolated test directory. The report must preserve the schema while returning empty views and groups without creating an empty image.",
    "lines": [
      {
        "code": "def test_empty(tmp_path):",
        "explanation": "Defines isolated empty CSV test."
      },
      {
        "code": "source = tmp_path / \"empty.csv\"",
        "explanation": "Chooses a temporary input path."
      },
      {
        "code": "source.write_text(\"category,amount\\n\")",
        "explanation": "Writes only the schema header."
      },
      {
        "code": "chart = tmp_path / \"empty.png\"",
        "explanation": "Chooses an unused PNG path."
      },
      {
        "code": "report = analyze(read_sales(source), read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"empty\", chart_path=chart)",
        "explanation": "Runs the complete real report."
      },
      {
        "code": "assert report[\"before\"][\"rows\"] == report[\"groups\"][\"rows\"] == report[\"joined\"][\"rows\"] == []",
        "explanation": "Checks all table views are empty."
      },
      {
        "code": "assert report[\"chart\"] is None and not chart.exists()",
        "explanation": "Checks no chart artifact was created."
      }
    ],
    "interview": {
      "question": "Does header-only input imply a measured total of zero?",
      "answer": "No; there are no observed groups."
    }
  },
  "step:79": {
    "title": "Preserve unknown totals and omit only unknown bars",
    "overview": "Construct one all-missing group and one genuine zero observation. The report must distinguish the unknown total from zero and plot only the known zero-valued group.",
    "lines": [
      {
        "code": "def test_unknown_total(tmp_path):",
        "explanation": "Defines missing versus zero test."
      },
      {
        "code": "frame = frame_from_rows([\"category\", \"amount\"], [(\"Music\", None), (\"Books\", 0)])",
        "explanation": "Constructs actual observation rows."
      },
      {
        "code": "report = analyze(frame, read_lookup(FIX / \"categories.csv\"), unit=\"units\", source=\"unknown\", chart_path=tmp_path / \"known.png\")",
        "explanation": "Runs the actual report and chart."
      },
      {
        "code": "assert [r[\"total\"] for r in report[\"groups\"][\"rows\"]] == [0, None]",
        "explanation": "Checks zero and unknown totals."
      },
      {
        "code": "assert report[\"unknown_total_groups\"] == 1",
        "explanation": "Checks the dropped-chart-group count."
      },
      {
        "code": "assert report[\"chart\"][\"labels\"] == [\"Books\"]",
        "explanation": "Checks the surviving chart label."
      },
      {
        "code": "assert report[\"chart\"][\"values\"] == [0]",
        "explanation": "Checks the known zero bar value."
      }
    ],
    "interview": {
      "question": "What does min_count=1 do for an all-null group?",
      "answer": "Preserves a missing total instead of returning zero."
    }
  },
  "step:80": {
    "title": "Inspect actual chart objects and decode generated PNG",
    "overview": "Build a real Matplotlib figure from the aggregate and verify the actual bar heights, text and axis labels. Decode the resulting PNG to confirm image creation.",
    "lines": [
      {
        "code": "def test_chart(tmp_path):",
        "explanation": "Defines real chart regression."
      },
      {
        "code": "groups = aggregate(read_sales(FIX / \"sales.csv\"))",
        "explanation": "Computes the source aggregate."
      },
      {
        "code": "fig, ax = bar_figure(groups, \"category\", \"total\", unit=\"units\", title=\"Category totals\")",
        "explanation": "Constructs the actual figure and axes."
      },
      {
        "code": "assert [p.get_height() for p in ax.patches] == [30, 5]",
        "explanation": "Checks actual bar heights."
      },
      {
        "code": "assert [t.get_text() for t in ax.get_xticklabels()] == [\"Books\", \"Music\"]",
        "explanation": "Checks category tick labels."
      },
      {
        "code": "assert [t.get_text() for t in ax.texts] == [\"30\", \"5\"]",
        "explanation": "Checks rendered bar annotations."
      },
      {
        "code": "assert ax.get_ylabel() == \"Total (units)\"",
        "explanation": "Checks measurement unit on the axis."
      },
      {
        "code": "save_png(fig, tmp_path / \"actual.png\")",
        "explanation": "Saves the actual plot."
      }
    ],
    "interview": {
      "question": "How can we verify the chart independently of JSON metadata?",
      "answer": "Inspect actual Matplotlib patches and rendered PNG."
    }
  },
  "step:81": {
    "title": "Verify PNG dimensions and exclusive file creation",
    "overview": "Decode the image using Pillow and check its format and actual size. A second save to the same file must fail and leave the first artifact unchanged.",
    "lines": [
      {
        "code": "path = tmp_path / \"actual.png\"",
        "explanation": "Locates the generated image."
      },
      {
        "code": "with Image.open(path) as image:",
        "explanation": "Opens with a real decoder."
      },
      {
        "code": "assert image.format == \"PNG\" and image.size == (864, 528)",
        "explanation": "Checks format and dimensions."
      },
      {
        "code": "image.load()",
        "explanation": "Decodes image content."
      },
      {
        "code": "before = path.read_bytes()",
        "explanation": "Records saved bytes."
      },
      {
        "code": "with pytest.raises(FileExistsError):",
        "explanation": "Requires an exclusive-write failure."
      },
      {
        "code": "save_png(fig, path)",
        "explanation": "Attempts another save."
      },
      {
        "code": "assert path.read_bytes() == before",
        "explanation": "Checks saved bytes are unchanged."
      }
    ],
    "interview": {
      "question": "Why check the actual file rather than just its extension?",
      "answer": "A PNG extension alone does not prove an image was rendered."
    }
  },
  "step:82": {
    "title": "Reject unsuitable generic chart data",
    "overview": "Ensure the generic helper refuses empty labels, duplicate labels, missing values, nonfinite values and an oversized number of categories. A plotted bar cannot hide invalid data.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"rows,error\", [",
        "explanation": "Parameters cover invalid chart inputs."
      },
      {
        "code": "([], \"invalid_chart_labels\"), ([(\"A\", 1), (\"A\", 2)], \"duplicate_chart_label\"),",
        "explanation": "Checks empty and duplicate labels."
      },
      {
        "code": "([(\"A\", None)], \"invalid_chart_value\"), ([(\"A\", float(\"inf\"))], \"invalid_chart_value\"),",
        "explanation": "Checks missing and infinite values."
      },
      {
        "code": "([(str(i), i) for i in range(21)], \"invalid_chart_labels\")])",
        "explanation": "Checks the twenty-bar bound."
      },
      {
        "code": "def test_bad_chart(rows, error):",
        "explanation": "Defines the shared test."
      },
      {
        "code": "with pytest.raises(ValueError, match=error):",
        "explanation": "Requires the exact chart error."
      },
      {
        "code": "chart_data(frame_from_rows([\"name\", \"value\"], rows), \"name\", \"value\")",
        "explanation": "Runs actual extraction."
      }
    ],
    "interview": {
      "question": "Should an infinite number appear in a bar chart?",
      "answer": "No; reject nonfinite numerical values."
    }
  },
  "step:83": {
    "title": "Check literal NA text and missing column error",
    "overview": "Use temporary CSV files to verify that the literal category NA remains text. A CSV containing a different quantity column must fail with a controlled error.",
    "lines": [
      {
        "code": "def test_csv_policy(tmp_path):",
        "explanation": "Defines explicit CSV policy test."
      },
      {
        "code": "source = tmp_path / \"sales.csv\"",
        "explanation": "Chooses a temporary path."
      },
      {
        "code": "source.write_text(\"category,amount\\nNA,0\\n\")",
        "explanation": "Writes literal NA and observed zero."
      },
      {
        "code": "assert records(read_sales(source)) == [{\"category\": \"NA\", \"amount\": 0}]",
        "explanation": "Checks the parsed row."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"missing_column\"):",
        "explanation": "Requires a missing-column failure."
      },
      {
        "code": "read_sales(FIX / \"categories.csv\")",
        "explanation": "Uses a real differently shaped CSV."
      }
    ],
    "interview": {
      "question": "Is literal NA always considered missing in this fixture?",
      "answer": "No; only an empty amount cell is configured as missing."
    }
  },
  "step:84": {
    "title": "Check actual Chinook query and unchanged fixture bytes",
    "overview": "Initialize the real pinned database in the isolated test directory and call the actual guarded executor. Independently compare country counts and verify identical database contents afterward.",
    "lines": [
      {
        "code": "def test_sql(tmp_path):",
        "explanation": "Defines real SQL integration regression."
      },
      {
        "code": "path = tmp_path / \"chinook.db\"",
        "explanation": "Chooses isolated database path."
      },
      {
        "code": "initialize(path)",
        "explanation": "Initializes actual Chinook fixture."
      },
      {
        "code": "before = path.read_bytes()",
        "explanation": "Saves original bytes."
      },
      {
        "code": "frame = load_sql(path)",
        "explanation": "Calls actual guarded read."
      },
      {
        "code": "assert dict(zip(aggregate(frame)[\"category\"], aggregate(frame)[\"total\"])) == {\"Brazil\": 5, \"Canada\": 8}",
        "explanation": "Checks independent customer counts."
      },
      {
        "code": "assert len(frame) == 13 and path.read_bytes() == before",
        "explanation": "Checks row count and unchanged database."
      }
    ],
    "interview": {
      "question": "What does Canada total represent in this demonstration?",
      "answer": "Eight registered customers, not sales amounts."
    }
  },
  "step:85": {
    "title": "Reject unsuccessful or excessive SQL result records",
    "overview": "Test the adapter boundary using an explicit failed record and an oversized constructed successful record. Neither should be transformed into an apparently valid chart-ready DataFrame.",
    "lines": [
      {
        "code": "def test_bad_sql(tmp_path):",
        "explanation": "Defines SQL adapter failures."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"sql_result_not_successful\"):",
        "explanation": "Requires failure for absent DB."
      },
      {
        "code": "load_sql(tmp_path / \"absent.db\")",
        "explanation": "Calls actual database loader."
      },
      {
        "code": "assert not (tmp_path / \"absent.db\").exists()",
        "explanation": "Verifies no database was created."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"sql_result_not_successful\"):",
        "explanation": "Requires explicit failed record rejection."
      },
      {
        "code": "frame_from_execution(Execution(\"error\", \"DATABASE\", \"failed\", 0))",
        "explanation": "Constructs a boundary failure record."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"sql_result_over_limit\"):",
        "explanation": "Requires excessive result rejection."
      },
      {
        "code": "frame_from_execution(Execution(\"ok\", \"OK\", \"\", 0, (\"x\",), ((1,),) * 201))",
        "explanation": "Constructs an oversized trusted-contract test record."
      }
    ],
    "interview": {
      "question": "How does the adapter distinguish failure from no matching rows?",
      "answer": "It checks the actual execution status and code first."
    }
  },
  "step:86": {
    "title": "Inspect the completed application directory",
    "overview": "Inspect the completed folder structure. The input fixtures, source modules, test suite and dependency configuration have separate locations so their roles are easy to distinguish.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the project directory."
      }
    ],
    "interview": {
      "question": "Where are the synthetic input rows stored?",
      "answer": "fixtures/sales.csv."
    }
  },
  "step:87": {
    "title": "Inspect the actual sales data",
    "overview": "Inspect the four original rows directly before running pandas. The blank last amount is the only missing source measurement and the two Books amounts are known.",
    "lines": [
      {
        "code": "cat fixtures/sales.csv",
        "explanation": "Prints the actual CSV fixture."
      }
    ],
    "interview": {
      "question": "How many total rows are present in the source?",
      "answer": "Four observations."
    }
  },
  "step:88": {
    "title": "Review actual authored files",
    "overview": "Review every authored input, Python module and test file before recreating the dependencies. The empty fixture is intentionally header only and the package initializer is small.",
    "lines": [
      {
        "code": "find src tests fixtures -type f | sort",
        "explanation": "Lists the actual project files."
      }
    ],
    "interview": {
      "question": "Which module stores the generic rendering functions?",
      "answer": "src/frame_explorer/chart.py."
    }
  },
  "step:89": {
    "title": "Generate the locked dependency graph",
    "overview": "Resolve all direct and transitive dependencies into the committed generated lockfile. This generated artifact is separate from the source typing steps in the learning replay.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates the exact dependency lock."
      }
    ],
    "interview": {
      "question": "What does uv lock resolve beyond direct dependency pins?",
      "answer": "The full transitive package graph."
    }
  },
  "step:90": {
    "title": "Install the locked application",
    "overview": "Install the locked Python package and its actual dependencies. The verified examples use its installed console script from an isolated directory rather than importing loose source files.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the pinned implementation."
      }
    ],
    "interview": {
      "question": "Which installed command runs the report?",
      "answer": "frame-explorer."
    }
  },
  "step:91": {
    "title": "Run the real CSV report and generate its chart",
    "overview": "Run the installed command using the original CSV and lookup. Observe Books and Music totals plus one missing amount; the threshold view shows only the two Books observations.",
    "lines": [
      {
        "code": "uv run --locked frame-explorer --csv fixtures/sales.csv --lookup fixtures/categories.csv --minimum 10 --chart category-totals.png",
        "explanation": "Runs real analysis and renders the actual chart."
      }
    ],
    "interview": {
      "question": "Which data determines the chart values here?",
      "answer": "The full grouped total table, not the filtered display."
    }
  },
  "step:92": {
    "title": "Initialize the pinned local Chinook fixture",
    "overview": "Initialize the actual earlier pinned database before exercising the read-only source adapter. This step only creates the known local fixture; the displayed query never writes it.",
    "lines": [
      {
        "code": "uv run --locked chinook-gold init chinook.db",
        "explanation": "Initializes the actual database fixture."
      }
    ],
    "interview": {
      "question": "How many actual fixture tables exist?",
      "answer": "Eleven."
    }
  },
  "step:93": {
    "title": "Explore actual guarded SQL result rows",
    "overview": "Run the same actual report against bounded read-only Chinook result rows. The grouping and chart helper are unchanged; the unit now represents registered customers rather than fictional sales units.",
    "lines": [
      {
        "code": "uv run --locked frame-explorer --db chinook.db --lookup fixtures/categories.csv --chart country-customers.png",
        "explanation": "Runs guarded SQL and the same analysis."
      }
    ],
    "interview": {
      "question": "What are the independently verified country totals?",
      "answer": "Brazil five, Canada eight."
    }
  },
  "step:94": {
    "title": "Handle an actual empty source",
    "overview": "Run the installed command on the header-only CSV. Inspect the typed empty input, filtered and grouped views and verify that requesting a chart creates no image.",
    "lines": [
      {
        "code": "uv run --locked frame-explorer --csv fixtures/empty.csv --lookup fixtures/categories.csv --chart empty.png",
        "explanation": "Runs the actual empty-source report."
      }
    ],
    "interview": {
      "question": "What happens when no groups can be plotted?",
      "answer": "No chart is generated."
    }
  },
  "step:95": {
    "title": "Reject a CSV with a missing required column",
    "overview": "Try the lookup CSV as a sales source to deliberately omit the required amount column. The actual command returns a controlled error instead of producing misleading totals.",
    "lines": [
      {
        "code": "uv run --locked frame-explorer --csv fixtures/categories.csv --lookup fixtures/categories.csv",
        "explanation": "Runs the controlled malformed-input case."
      }
    ],
    "interview": {
      "question": "What is the missing-column exit status?",
      "answer": "One, with missing_column."
    }
  },
  "step:96": {
    "title": "Run the actual regression tests",
    "overview": "Run actual pandas transformations, check independent expected totals, nullable types, empty and invalid inputs, real Matplotlib patches and rendered PNG, plus guarded SQLite integration without changes.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the verified pytest suite."
      }
    ],
    "interview": {
      "question": "Are the actual chart heights verified separately from report metadata?",
      "answer": "Yes, tests inspect Matplotlib patches."
    }
  },
  "step:97": {
    "title": "Your finished DataFrame explorer and chart",
    "overview": "Inspect the actual CSV and guarded SQL transcripts, original typed rows, exact summarized totals, generated Matplotlib image, empty input and controlled missing column outcomes.",
    "lines": [],
    "interview": {
      "question": "Does an absent value contribute a zero measurement?",
      "answer": "No. Known values contribute to sums; all missing groups retain unknown totals."
    }
  },
  "step:98": {
    "title": "Learning and confidence checklist",
    "overview": "Review table creation, nullable types, masks, grouping, lookup keys and graphical labels. Check only skills that you can explain and reproduce using a small new fixture.",
    "lines": [],
    "interview": {
      "question": "Why keep chart rendering reusable and independent of SQL?",
      "answer": "The later presenter can plot checked table results from different sources."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — transform rows into trustworthy charts",
    "intro": "Build a reusable pandas DataFrame explorer before the agent's chart presenter. Load synthetic CSV rows or actual guarded SQL rows, verify data types, preserve the original rows, filter and sort a separate view, aggregate known amounts, join descriptive labels and render a real labeled Matplotlib chart from the calculated totals.",
    "sections": [
      {
        "title": "Why DataFrames?",
        "text": "Agent results often arrive as rows. Typed tabular transformations turn them into trustworthy summaries and plotted values without requiring any model-generated calculations."
      },
      {
        "title": "Before writing code",
        "text": "Use Python 3.12, uv 0.13.15, Bash/Git Bash and the committed fixtures. Optional SQL demonstration uses the existing Chinook and D04-M08 executor packages. All inputs are local fixtures; no LLM or user data. The browser replays actual verified command results and a generated PNG; execute the Python project locally."
      },
      {
        "title": "Learning roadmap",
        "text": "Create the pinned package and small fixtures. → Construct DataFrames and normalize explicit nullable types. → Filter, sort and group without mutating the source. → Validate lookup keys and create the labeled chart. → Load guarded SQL rows and expose the local CLI. → Verify exact rows, chart values, errors and unchanged database."
      },
      {
        "title": "Quick check",
        "text": "Why distinguish a missing amount from a measured zero?"
      }
    ],
    "interview": {
      "question": "What makes a data chart trustworthy?",
      "answer": "Explicit units and labels, independently checked calculations, and data points derived directly from the same summary table."
    }
  }
};
