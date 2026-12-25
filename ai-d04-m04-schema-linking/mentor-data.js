window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository workspace",
    "overview": "Start from the repository root to reuse the actual installed earlier packages. The schema linker will be a new project without modifying any completed component.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "Why start in the repository checkout?",
      "answer": "The new package resolves its previous dependencies through local relative paths."
    }
  },
  "step:2": {
    "title": "Create a separate schema linking project",
    "overview": "Create a new application directory for schema discovery and linking. Earlier projects remain independent, while their typed glossary and database interfaces become dependencies of this application.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m04-schema-linking/project",
        "explanation": "Creates this project and its application directory."
      }
    ],
    "interview": {
      "question": "What responsibility belongs to the new project?",
      "answer": "Selecting and exposing only relevant authorized schema context."
    }
  },
  "step:3": {
    "title": "Enter the application directory",
    "overview": "Enter the application directory before writing its independent package configuration. All subsequent commands run here unless a different working directory is explicitly mentioned during verification.",
    "lines": [
      {
        "code": "cd ai-d04-m04-schema-linking/project",
        "explanation": "Changes into the new application directory."
      }
    ],
    "interview": {
      "question": "Where is a local fixture created when its path is relative?",
      "answer": "In the current working directory."
    }
  },
  "step:4": {
    "title": "Confirm the Python interpreter",
    "overview": "Confirm the Python version shared by the earlier SQLite and structured output applications. This avoids mixing incompatible package or runtime versions when installing the new linker.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the interpreter version."
      }
    ],
    "interview": {
      "question": "Which Python version is required?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Confirm the package manager",
    "overview": "Confirm the same package manager used in the prerequisites before resolving dependencies. The new lockfile will include the previous packages and the pinned Pydantic validation library.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "Why generate an independent lockfile?",
      "answer": "It captures the exact dependencies needed by this application."
    }
  },
  "step:6": {
    "title": "Create the source folder",
    "overview": "Create the importable source folder before authoring package modules. We will separate authorization, SQLite metadata, table selection and the assembled response so each has a focused role.",
    "lines": [
      {
        "code": "mkdir -p src/schema_link",
        "explanation": "Creates the Python source package directory."
      }
    ],
    "interview": {
      "question": "Why separate policy from schema retrieval?",
      "answer": "One declares permitted data; the other enforces that policy while reading."
    }
  },
  "step:7": {
    "title": "Create the test folder",
    "overview": "Create a separate directory for regression tests before implementation. Tests will use an official temporary Chinook fixture and deliberately altered fixtures to check the access boundary.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test directory."
      }
    ],
    "interview": {
      "question": "Why use isolated databases for access tests?",
      "answer": "They allow intentional changes without touching the original fixture."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package metadata",
    "overview": "Create the package configuration before writing its first lines. It will describe the independent distribution, the previous packages it actually imports, and the installed console command.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is declared in pyproject.toml?",
      "answer": "Build system, distribution metadata, dependencies, package discovery and command entry points."
    }
  },
  "step:9": {
    "title": "Declare the reproducible build backend",
    "overview": "Begin with the existing setuptools configuration rather than introducing another build system. Pin the tested backend to keep the packaging behavior familiar and repeatable for learners.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build-system mapping."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the tested setuptools release."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the package build backend."
      }
    ],
    "interview": {
      "question": "Which build backend is reused?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:10": {
    "title": "Name the new distribution and dependencies",
    "overview": "Give the new package its own identity. Depend on the real glossary, Chinook explorer, original read only connector, structured-output package and Pydantic for typed table selections.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts project metadata."
      },
      {
        "code": "name = \"schema-link\"",
        "explanation": "Names the independent distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Defines its version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = [",
        "explanation": "Starts runtime dependencies."
      },
      {
        "code": "\"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",",
        "explanation": "Pins the real database and glossary dependencies."
      },
      {
        "code": "\"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",",
        "explanation": "Pins the earlier structured validation package and Pydantic."
      },
      {
        "code": "]",
        "explanation": "Closes the list."
      }
    ],
    "interview": {
      "question": "Which library validates selection JSON?",
      "answer": "Pydantic, using the strict configuration from the earlier structured-output package."
    }
  },
  "step:11": {
    "title": "Resolve the earlier installed packages locally",
    "overview": "Declare the local path sources for the actual packages in this repository. The structured output package also requires the completed prompt controls project, so resolve that transitive source explicitly.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local path source mappings."
      },
      {
        "code": "business-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }",
        "explanation": "Installs the actual business glossary."
      },
      {
        "code": "chinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }",
        "explanation": "Installs the prior Chinook explorer."
      },
      {
        "code": "store-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }",
        "explanation": "Installs the original SQLite connection package."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Installs the prior structured-output distribution."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Resolves its real prompt-controls dependency."
      }
    ],
    "interview": {
      "question": "What is a transitive dependency?",
      "answer": "A package required by another dependency rather than directly by our application."
    }
  },
  "step:12": {
    "title": "Register the schema-link command",
    "overview": "Expose a console command that can run outside the source directory. Standard package discovery finds the new importable modules under src, as in the earlier projects.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts the console script mapping."
      },
      {
        "code": "schema-link = \"schema_link.cli:main\"",
        "explanation": "Maps the installed command to its main function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery configuration."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Finds Python packages under src."
      }
    ],
    "interview": {
      "question": "What does the schema-link console command invoke?",
      "answer": "schema_link.cli.main."
    }
  },
  "step:13": {
    "title": "Pin the test dependency",
    "overview": "Declare pytest separately from runtime dependencies so the installed CLI needs only its actual application libraries. The development environment will run real database and validation tests.",
    "lines": [
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the established pytest release."
      }
    ],
    "interview": {
      "question": "Does sample retrieval require pytest at runtime?",
      "answer": "No. pytest is only a development test dependency."
    }
  },
  "file:src/schema_link/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Create the empty initializer before adding a package version. Later projects can import schema linking as an independent library rather than calling a copied implementation.",
    "lines": [
      {
        "code": "touch src/schema_link/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What does __init__.py establish here?",
      "answer": "A regular importable Python package."
    }
  },
  "step:15": {
    "title": "Declare the linker version",
    "overview": "Give the package its first version while keeping the official Chinook data version separate. Future SQL generation code can require this tested public interface explicitly.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes the schema linking package version."
      }
    ],
    "interview": {
      "question": "Why version the schema linker independently?",
      "answer": "Its selection rules can change without modifying the source database."
    }
  },
  "file:src/schema_link/policy.py": {
    "title": "Create the schema access policy",
    "overview": "Before discovering any data, define the permitted names and size limits. This keeps model or user input from becoming an authorization decision when selecting tables later.",
    "lines": [
      {
        "code": "touch src/schema_link/policy.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is an allowlist?",
      "answer": "An explicit set of permitted objects; everything outside it is denied."
    }
  },
  "step:17": {
    "title": "Import identifier validation tools",
    "overview": "SQLite identifiers cannot be passed as ordinary value parameters in a SELECT column list. We will construct expressions only from explicitly authorized and safely quoted names.",
    "lines": [
      {
        "code": "import re",
        "explanation": "Imports regular expressions for strict identifier checking."
      }
    ],
    "interview": {
      "question": "Why not bind a column name with a question mark?",
      "answer": "SQLite binds values, not identifiers such as table or column names."
    }
  },
  "step:18": {
    "title": "Allow only columns needed by the glossary",
    "overview": "Start a narrow policy with customer grouping, genre and invoice fields. The customer table deliberately excludes names and contact details, and invoice billing location is limited to country.",
    "lines": [
      {
        "code": "ALLOWED = {",
        "explanation": "Begins the fixed table-to-column allowlist."
      },
      {
        "code": "\"Customer\": (\"CustomerId\", \"Country\"),",
        "explanation": "Permits only customer ID and registered country."
      },
      {
        "code": "\"Genre\": (\"GenreId\", \"Name\"),",
        "explanation": "Permits genre ID and label."
      },
      {
        "code": "\"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),",
        "explanation": "Permits invoice ID, customer link, date and billing country."
      }
    ],
    "interview": {
      "question": "Which customer columns are authorized?",
      "answer": "CustomerId and Country only."
    }
  },
  "step:19": {
    "title": "Allow line items and the track bridge",
    "overview": "Complete the policy with safe line item fields and selected track metadata. Other Chinook tables remain unavailable, and track names or composer details are not required for this lesson.",
    "lines": [
      {
        "code": "\"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),",
        "explanation": "Permits line identity, join keys, price and quantity."
      },
      {
        "code": "\"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),",
        "explanation": "Permits track identity, genre link and nonpersonal numeric metadata."
      },
      {
        "code": "}",
        "explanation": "Closes the explicit data policy."
      }
    ],
    "interview": {
      "question": "Why authorize Track even for a revenue by genre question?",
      "answer": "It bridges InvoiceLine.TrackId to Genre through Track.GenreId."
    }
  },
  "step:20": {
    "title": "Set hard context and sampling limits",
    "overview": "Set small bounds for the schema linker before accepting questions or proposals. Every selected table will have at most three projected sample rows and the response has a byte ceiling.",
    "lines": [
      {
        "code": "MAX_TABLES = 5",
        "explanation": "Caps the number of selected tables."
      },
      {
        "code": "MAX_SAMPLES = 3",
        "explanation": "Caps sample rows per selected table."
      },
      {
        "code": "MAX_QUESTION_BYTES = 500",
        "explanation": "Bounds untrusted question size."
      },
      {
        "code": "MAX_SELECTION_BYTES = 512",
        "explanation": "Bounds selection JSON size."
      },
      {
        "code": "MAX_CONTEXT_BYTES = 16_000",
        "explanation": "Bounds the final serialized context."
      }
    ],
    "interview": {
      "question": "How many sample rows can each selected table return?",
      "answer": "At most three."
    }
  },
  "step:21": {
    "title": "Quote only simple authorized SQL identifiers",
    "overview": "Column and table names used in SQL must come from the policy or validated metadata. Reject anything outside simple identifier syntax before adding SQLite double quotes.",
    "lines": [
      {
        "code": "def quote(name: str) -> str:",
        "explanation": "Defines a helper for SQL identifiers."
      },
      {
        "code": "if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\", name):",
        "explanation": "Checks that only simple identifier characters occur."
      },
      {
        "code": "raise ValueError(\"Invalid SQL identifier.\")",
        "explanation": "Rejects unexpected identifier syntax."
      },
      {
        "code": "return f'\"{name}\"'",
        "explanation": "Returns the identifier wrapped in double quotes."
      }
    ],
    "interview": {
      "question": "Does identifier quoting replace the allowlist?",
      "answer": "No. Callers must still establish that each name is authorized."
    }
  },
  "step:22": {
    "title": "Generate placeholders for bound metadata filters",
    "overview": "Unlike identifiers in a SELECT list, names compared as values can be safely bound. Build a placeholder list for the fixed number of authorized metadata filter values.",
    "lines": [
      {
        "code": "def placeholders(values: tuple[str, ...]) -> str:",
        "explanation": "Defines a placeholder-list builder."
      },
      {
        "code": "return \", \".join(\"?\" for _ in values)",
        "explanation": "Creates one bound-value marker per approved value."
      }
    ],
    "interview": {
      "question": "What will these placeholders bind?",
      "answer": "Allowed table names or column names used as comparison values."
    }
  },
  "file:src/schema_link/schema.py": {
    "title": "Create the authorized SQLite metadata module",
    "overview": "The allowlist is a policy only until database operations enforce it. Create the metadata module that reads approved names, validates schema types and constructs sanitized samples.",
    "lines": [
      {
        "code": "touch src/schema_link/schema.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Should the application return raw CREATE TABLE SQL for Customer?",
      "answer": "No. It would expose restricted column names and constraints."
    }
  },
  "step:24": {
    "title": "Import schema record and sanitization utilities",
    "overview": "Use typed records to capture authorized metadata, regular expressions to validate declared types, and the numeric and date libraries to sanitize sample values without returning free text.",
    "lines": [
      {
        "code": "import math",
        "explanation": "Imports numeric finiteness checks."
      },
      {
        "code": "import re",
        "explanation": "Imports strict type and date patterns."
      },
      {
        "code": "import sqlite3",
        "explanation": "Imports the SQLite connection type."
      },
      {
        "code": "from dataclasses import dataclass, asdict",
        "explanation": "Imports immutable typed metadata and serialization."
      },
      {
        "code": "from datetime import date",
        "explanation": "Imports ISO calendar date validation."
      },
      {
        "code": "from .policy import ALLOWED, MAX_SAMPLES, quote, placeholders",
        "explanation": "Imports the fixed authorization and sample policy."
      }
    ],
    "interview": {
      "question": "Why sanitize values even after column authorization?",
      "answer": "An allowed column could contain unexpected text or malformed values."
    }
  },
  "step:25": {
    "title": "Represent an approved column and its key metadata",
    "overview": "A column record names a real permitted column and its validated SQLite declaration. Include nullability and primary key order so projected CREATE statements preserve the relevant constraints.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes column metadata immutable."
      },
      {
        "code": "class Column:",
        "explanation": "Defines the typed column record."
      },
      {
        "code": "name: str",
        "explanation": "Stores the approved column name."
      },
      {
        "code": "type: str",
        "explanation": "Stores the validated SQLite type declaration."
      },
      {
        "code": "not_null: bool",
        "explanation": "Records the NOT NULL property."
      },
      {
        "code": "pk: int",
        "explanation": "Records primary-key position."
      }
    ],
    "interview": {
      "question": "What does the primary key field indicate?",
      "answer": "Zero means not a primary key; positive values indicate key position."
    }
  },
  "step:26": {
    "title": "Represent a real authorized foreign-key edge",
    "overview": "A join edge connects two tables through their corresponding key columns. Store the source and target separately so the linker can walk relationships in either direction later.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes a join relationship immutable."
      },
      {
        "code": "class Join:",
        "explanation": "Defines one foreign-key relationship."
      },
      {
        "code": "table: str",
        "explanation": "Names the referencing table."
      },
      {
        "code": "column: str",
        "explanation": "Names its foreign-key column."
      },
      {
        "code": "target: str",
        "explanation": "Names the referenced table."
      },
      {
        "code": "target_column: str",
        "explanation": "Names its referenced key column."
      }
    ],
    "interview": {
      "question": "What is the direction recorded here?",
      "answer": "The foreign-key table and column point to the referenced table and column."
    }
  },
  "step:27": {
    "title": "Discover only present authorized tables",
    "overview": "Query the SQLite schema catalog with a bound allowlist filter instead of listing every table. An unauthorized table name cannot enter this result even if it exists.",
    "lines": [
      {
        "code": "def discover_tables(conn: sqlite3.Connection) -> list[str]:",
        "explanation": "Defines authorized table discovery."
      },
      {
        "code": "allowed = tuple(ALLOWED)",
        "explanation": "Collects approved table names."
      },
      {
        "code": "sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"",
        "explanation": "Builds a metadata query with bound allowlist markers."
      },
      {
        "code": "return [row[0] for row in conn.execute(sql, allowed)]",
        "explanation": "Returns only present table names in deterministic order."
      }
    ],
    "interview": {
      "question": "Does this query return Employee or Playlist?",
      "answer": "No. Neither name belongs to the approved table policy."
    }
  },
  "step:28": {
    "title": "Read only authorized column metadata",
    "overview": "For a requested table, require it to exist in the discovered allowlist before inspecting columns. Filter the pragma metadata query using only the approved column names.",
    "lines": [
      {
        "code": "def read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:",
        "explanation": "Defines approved column inspection."
      },
      {
        "code": "if table not in available or table not in ALLOWED:",
        "explanation": "Checks that the table is present and allowed."
      },
      {
        "code": "raise ValueError(\"Missing or unauthorized table.\")",
        "explanation": "Rejects missing or unauthorized names."
      },
      {
        "code": "allowed = ALLOWED[table]",
        "explanation": "Retrieves the fixed approved column list."
      },
      {
        "code": "sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '",
        "explanation": "Reads only necessary pragma metadata fields."
      },
      {
        "code": "f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')",
        "explanation": "Filters to approved names in source order."
      },
      {
        "code": "rows = conn.execute(sql, (table, *allowed)).fetchall()",
        "explanation": "Binds table and column names as metadata values."
      }
    ],
    "interview": {
      "question": "Why check the table before reading pragma metadata?",
      "answer": "An unapproved or missing table must be rejected before its schema is fetched."
    }
  },
  "step:29": {
    "title": "Reject mismatched schemas and unsafe type declarations",
    "overview": "The expected policy columns must all actually exist. Validate the observed SQLite type against narrow known forms before reusing that type inside a projected CREATE statement.",
    "lines": [
      {
        "code": "if {row[0] for row in rows} != set(allowed):",
        "explanation": "Compares actual approved column names to the required policy."
      },
      {
        "code": "raise ValueError(\"Authorized schema columns are missing.\")",
        "explanation": "Rejects missing declared columns."
      },
      {
        "code": "type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"",
        "explanation": "Allows only known Chinook type patterns."
      },
      {
        "code": "if any(not re.fullmatch(type_pattern, row[1]) for row in rows):",
        "explanation": "Checks each observed declaration."
      },
      {
        "code": "raise ValueError(\"Unsupported authorized column type.\")",
        "explanation": "Rejects unsupported types without exposing their text."
      },
      {
        "code": "return [Column(name, sql_type, bool(not_null), pk)",
        "explanation": "Creates typed authorized metadata rows."
      },
      {
        "code": "for name, sql_type, not_null, pk in rows]",
        "explanation": "Converts pragma nullability to a Boolean."
      }
    ],
    "interview": {
      "question": "Why validate a type declaration before emitting DDL?",
      "answer": "An arbitrary declaration could contain unexpected text or unsupported syntax."
    }
  },
  "step:30": {
    "title": "Inspect actual single-column foreign keys",
    "overview": "Read the real foreign-key metadata only for authorized present tables. Select edges referencing authorized tables and source columns, while ignoring composite constraints rather than presenting incomplete joins.",
    "lines": [
      {
        "code": "def discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:",
        "explanation": "Defines authorized foreign-key discovery."
      },
      {
        "code": "joins = []",
        "explanation": "Starts an empty edge list."
      },
      {
        "code": "tables = tuple(available)",
        "explanation": "Collects only available table names."
      },
      {
        "code": "for table in available:",
        "explanation": "Visits each approved present table."
      },
      {
        "code": "columns = ALLOWED[table]",
        "explanation": "Gets its allowed source columns."
      },
      {
        "code": "sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '",
        "explanation": "Reads source column, target table and target column metadata."
      },
      {
        "code": "f'WHERE \"table\" IN ({placeholders(tables)}) '",
        "explanation": "Filters target tables to the approved present set."
      },
      {
        "code": "f'AND \"from\" IN ({placeholders(columns)}) ')",
        "explanation": "Filters the foreign-key source column to the policy."
      }
    ],
    "interview": {
      "question": "Why ignore composite foreign keys in this small fixture linker?",
      "answer": "A partial composite key could describe an incorrect join."
    }
  },
  "step:31": {
    "title": "Keep only complete and authorized foreign-key edges",
    "overview": "The fixture uses single column foreign keys. Count each foreign key group and return only one-column relationships whose target column also belongs to the approved policy.",
    "lines": [
      {
        "code": "sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '",
        "explanation": "Adds a subquery identifying single-column key groups."
      },
      {
        "code": "'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')",
        "explanation": "Keeps deterministic key order."
      },
      {
        "code": "for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):",
        "explanation": "Binds approved metadata values and reads the filtered relationships."
      },
      {
        "code": "if target_column in ALLOWED[target]:",
        "explanation": "Checks authorization on the referenced key."
      },
      {
        "code": "joins.append(Join(table, column, target, target_column))",
        "explanation": "Stores the actual approved edge."
      },
      {
        "code": "return joins",
        "explanation": "Returns only permitted relationships."
      }
    ],
    "interview": {
      "question": "Why check the referenced column as well?",
      "answer": "Both ends of a join must be authorized."
    }
  },
  "step:32": {
    "title": "Generate projected CREATE statements from approved metadata",
    "overview": "A raw schema statement for a table can reveal restricted columns, defaults or references. Instead, construct a CREATE TABLE description using exactly the validated approved column metadata.",
    "lines": [
      {
        "code": "def projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:",
        "explanation": "Defines a projected DDL renderer."
      },
      {
        "code": "parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")",
        "explanation": "Renders each approved column and nullability."
      },
      {
        "code": "for c in columns]",
        "explanation": "Uses only the validated metadata records."
      },
      {
        "code": "primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)",
        "explanation": "Orders primary key columns by actual position."
      },
      {
        "code": "if primary:",
        "explanation": "Checks whether a primary key exists."
      },
      {
        "code": "parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")",
        "explanation": "Adds a projected primary key constraint."
      }
    ],
    "interview": {
      "question": "Is the projected DDL a full database migration?",
      "answer": "No. It describes authorized context, not the complete original schema."
    }
  },
  "step:33": {
    "title": "Include only links inside the selected context",
    "overview": "Append foreign-key constraints only for relationships connecting selected tables. The projected statement never copies raw defaults, restricted foreign keys or actual data from the original table definition.",
    "lines": [
      {
        "code": "for j in joins:",
        "explanation": "Visits authorized selected relationships."
      },
      {
        "code": "if j.table == table:",
        "explanation": "Adds only edges referencing from this table."
      },
      {
        "code": "parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")",
        "explanation": "Renders the approved foreign-key identifiers."
      },
      {
        "code": "return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"",
        "explanation": "Builds the bounded projected CREATE TABLE statement."
      }
    ],
    "interview": {
      "question": "Which foreign keys can appear in projected DDL?",
      "answer": "Only approved relationships whose two tables are selected."
    }
  },
  "step:34": {
    "title": "Mask unstructured text and retain only safe value shapes",
    "overview": "Samples must be useful for understanding data types without leaking arbitrary free text. Keep nulls, finite numbers in numeric columns, and a validated date, then mask everything else.",
    "lines": [
      {
        "code": "def sanitize(value, column: Column):",
        "explanation": "Defines value sanitization using approved metadata."
      },
      {
        "code": "if value is None:",
        "explanation": "Checks for SQL NULL."
      },
      {
        "code": "return None",
        "explanation": "Preserves missing values."
      },
      {
        "code": "if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):",
        "explanation": "Accepts actual numeric values only for numeric columns."
      },
      {
        "code": "return value if math.isfinite(value) else \"<redacted>\"",
        "explanation": "Rejects nonfinite numeric values."
      },
      {
        "code": "if column.type == \"DATETIME\" and isinstance(value, str):",
        "explanation": "Handles text only in a declared date column."
      },
      {
        "code": "if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):",
        "explanation": "Requires an exact supported date or timestamp shape."
      },
      {
        "code": "try:",
        "explanation": "Begins validation of the calendar date."
      }
    ],
    "interview": {
      "question": "What happens to a free-text country or genre sample?",
      "answer": "It becomes the literal placeholder <redacted>."
    }
  },
  "step:35": {
    "title": "Validate dates and redact all other text",
    "overview": "A string with a date-like appearance may still represent an invalid day. Parse the date component with the calendar library and redact unexpected text or other value types.",
    "lines": [
      {
        "code": "return date.fromisoformat(value[:10]).isoformat()",
        "explanation": "Returns only a validated ISO calendar date."
      },
      {
        "code": "except ValueError:",
        "explanation": "Handles invalid calendar date text."
      },
      {
        "code": "pass",
        "explanation": "Continues to masking for an invalid date."
      },
      {
        "code": "return \"<redacted>\"",
        "explanation": "Redacts every other sample value."
      }
    ],
    "interview": {
      "question": "Does the model receive raw text from sample rows?",
      "answer": "No. Only approved numeric values, valid ISO dates, nulls and redaction placeholders."
    }
  },
  "step:36": {
    "title": "Construct a bounded explicit-column sample query",
    "overview": "The sample query is generated from already validated metadata, not a model-provided SQL statement. Require a real primary key for deterministic ordering and refuse an unapproved column selection.",
    "lines": [
      {
        "code": "def sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:",
        "explanation": "Defines limited sample retrieval."
      },
      {
        "code": "if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):",
        "explanation": "Checks the exact approved projection for the table."
      },
      {
        "code": "raise ValueError(\"Unauthorized sample projection.\")",
        "explanation": "Rejects a mismatched or unauthorized projection."
      },
      {
        "code": "primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)",
        "explanation": "Finds actual primary key columns."
      },
      {
        "code": "if not primary:",
        "explanation": "Requires stable key metadata."
      },
      {
        "code": "raise ValueError(\"Sample requires a primary key.\")",
        "explanation": "Rejects missing primary key ordering."
      },
      {
        "code": "projection = \", \".join(quote(c.name) for c in columns)",
        "explanation": "Builds an explicit quoted select list."
      },
      {
        "code": "ordering = \", \".join(quote(c.name) for c in primary)",
        "explanation": "Builds deterministic primary-key ordering."
      }
    ],
    "interview": {
      "question": "Why order samples by the primary key?",
      "answer": "The same database produces stable first rows without arbitrary row ordering."
    }
  },
  "step:37": {
    "title": "Read at most three rows and sanitize every value",
    "overview": "Bind the fixed row limit to the SELECT instead of retrieving unrestricted data. Sanitize each value using the corresponding column metadata before the row can enter the returned context.",
    "lines": [
      {
        "code": "sql = f\"SELECT {projection} FROM {quote(table)} ORDER BY {ordering} LIMIT ?\"",
        "explanation": "Builds the explicit-column bounded query."
      },
      {
        "code": "rows = conn.execute(sql, (MAX_SAMPLES,)).fetchall()",
        "explanation": "Fetches no more than the fixed sample limit."
      },
      {
        "code": "return [[sanitize(value, column) for value, column in zip(row, columns)]",
        "explanation": "Sanitizes each value using its matching column."
      },
      {
        "code": "for row in rows]",
        "explanation": "Returns only sanitized rows."
      }
    ],
    "interview": {
      "question": "Does this code use SELECT star?",
      "answer": "No. It selects only explicit approved columns with LIMIT 3."
    }
  },
  "step:38": {
    "title": "Assemble the selected table's authorized schema and samples",
    "overview": "Gather real approved column records, projected DDL and sanitized bounded rows into a structured table context. The caller passes only selected table names and approved selected relationships.",
    "lines": [
      {
        "code": "def table_context(conn, table: str, available: list[str], joins: list[Join]) -> dict:",
        "explanation": "Defines a selected-table context builder."
      },
      {
        "code": "columns = read_columns(conn, table, available)",
        "explanation": "Reads only permitted actual column metadata."
      },
      {
        "code": "return {\"table\": table, \"create_table\": projected_ddl(table, columns, joins),",
        "explanation": "Renders the projected authorized CREATE statement."
      },
      {
        "code": "\"columns\": [asdict(column) for column in columns],",
        "explanation": "Serializes typed column and key details."
      },
      {
        "code": "\"sample_rows\": sample_rows(conn, table, columns)}",
        "explanation": "Fetches at most three sanitized projected rows."
      }
    ],
    "interview": {
      "question": "What does a table context contain?",
      "answer": "Name, projected CREATE statement, approved columns, and at most three sanitized rows."
    }
  },
  "file:src/schema_link/selection.py": {
    "title": "Create the typed table selection module",
    "overview": "Authorized metadata is ready but a candidate still needs strict structural and semantic validation. Create a module to derive relevant root tables and complete necessary join paths.",
    "lines": [
      {
        "code": "touch src/schema_link/selection.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What does structured output validation check first?",
      "answer": "The selection's JSON object shape and field types."
    }
  },
  "step:40": {
    "title": "Import graph and structured-output dependencies",
    "overview": "Use a queue for a shortest path search and Pydantic for the typed selection boundary. Reuse the prior language-fact model's strict configuration rather than its domain fields.",
    "lines": [
      {
        "code": "import re",
        "explanation": "Imports qualified reference matching."
      },
      {
        "code": "from collections import deque",
        "explanation": "Imports a queue for breadth-first search."
      },
      {
        "code": "from pydantic import BaseModel, ConfigDict, Field, ValidationError",
        "explanation": "Imports the actual strict validation library."
      },
      {
        "code": "from structured_output.schema import LanguageFact",
        "explanation": "Reuses the earlier strict structured-output configuration."
      },
      {
        "code": "from business_glossary.catalog import tokens",
        "explanation": "Reuses the glossary's normalized whole-word tokenizer."
      },
      {
        "code": "from .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES",
        "explanation": "Imports authorization and selection size limits."
      },
      {
        "code": "from .schema import Join",
        "explanation": "Imports the real authorized join record."
      }
    ],
    "interview": {
      "question": "Why reuse only the earlier model configuration?",
      "answer": "This project needs table names, not language and creator fields."
    }
  },
  "step:41": {
    "title": "Define strict structured output for table selection",
    "overview": "The prior structured output model used strict types and forbade extra fields. Copy its configuration into a new schema whose only field is a bounded table list.",
    "lines": [
      {
        "code": "class TableSelection(BaseModel):",
        "explanation": "Defines the new Pydantic table selection model."
      },
      {
        "code": "model_config = ConfigDict(**LanguageFact.model_config)",
        "explanation": "Reuses the prior model's strict and extra-forbidden configuration."
      },
      {
        "code": "tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)",
        "explanation": "Requires a bounded list of string table names."
      }
    ],
    "interview": {
      "question": "What is accepted by this new schema?",
      "answer": "A JSON object containing a nonempty list of up to five string table names."
    }
  },
  "step:42": {
    "title": "Parse candidate JSON and reject invalid or duplicate tables",
    "overview": "Validate the size and typed structure of candidate output before using any names. Convert errors to a controlled message rather than allowing invalid selections to reach metadata queries.",
    "lines": [
      {
        "code": "def parse_selection(raw: str) -> TableSelection:",
        "explanation": "Defines the strict JSON parsing boundary."
      },
      {
        "code": "if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:",
        "explanation": "Checks type and UTF-8 byte length."
      },
      {
        "code": "raise ValueError(\"Table selection exceeds its byte limit.\")",
        "explanation": "Rejects an oversized candidate."
      },
      {
        "code": "try:",
        "explanation": "Begins controlled validation."
      },
      {
        "code": "selection = TableSelection.model_validate_json(raw)",
        "explanation": "Validates JSON using the new typed schema."
      },
      {
        "code": "except ValidationError:",
        "explanation": "Handles validation failures."
      },
      {
        "code": "raise ValueError(\"Invalid table selection JSON.\") from None",
        "explanation": "Raises a generic input error without echoing untrusted content."
      }
    ],
    "interview": {
      "question": "Can an extra SQL field enter TableSelection?",
      "answer": "No. The inherited strict configuration forbids additional fields."
    }
  },
  "step:43": {
    "title": "Require unique canonical table names",
    "overview": "The typed list may still contain identical names. Reject repeated tables before graph validation so a candidate cannot inflate the selected context or add redundant samples.",
    "lines": [
      {
        "code": "if len(set(selection.tables)) != len(selection.tables):",
        "explanation": "Compares the unique table names with the list length."
      },
      {
        "code": "raise ValueError(\"Duplicate table selection.\")",
        "explanation": "Rejects duplicate candidate entries."
      },
      {
        "code": "return selection",
        "explanation": "Returns the validated typed selection."
      }
    ],
    "interview": {
      "question": "Why reject duplicate names instead of silently accepting them?",
      "answer": "A valid selection must name each table once."
    }
  },
  "step:44": {
    "title": "Extract table and column references from trusted glossary formulas",
    "overview": "The prior glossary describes canonical formulas and date rules as trusted configuration. Extract qualified names from those expressions to identify the actual tables needed for a metric or dimension.",
    "lines": [
      {
        "code": "def qualified_refs(text: str) -> set[tuple[str, str]]:",
        "explanation": "Defines extraction of trusted qualified references."
      },
      {
        "code": "return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))",
        "explanation": "Collects Table.Column pairs from the approved expression."
      }
    ],
    "interview": {
      "question": "Why inspect the formula instead of every dependency hint?",
      "answer": "Some glossary dependencies are conditional join bridges, not always necessary root tables."
    }
  },
  "step:45": {
    "title": "Declare simple temporal context cues",
    "overview": "Time questions involving purchases may need invoice dates even if revenue itself lives on invoice lines. Keep a small explicit vocabulary of temporal cues without claiming full intent understanding.",
    "lines": [
      {
        "code": "TIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",",
        "explanation": "Declares date-related words for simple purchase questions."
      },
      {
        "code": "\"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}",
        "explanation": "Adds explicit period and relative-date cues."
      }
    ],
    "interview": {
      "question": "Does this vocabulary resolve a complete natural-language time interval?",
      "answer": "No. It only signals that invoice date context may be needed."
    }
  },
  "step:46": {
    "title": "Derive required roots from approved matching definitions",
    "overview": "Only canonical definitions from the prior glossary should determine required table and column references. Validate their listed dependencies against the new policy and reject references that violate it.",
    "lines": [
      {
        "code": "def required_tables(matches: list[dict], question: str) -> set[str]:",
        "explanation": "Defines derivation from trusted matched glossary entries."
      },
      {
        "code": "required = set()",
        "explanation": "Starts a set of required tables."
      },
      {
        "code": "for item in matches:",
        "explanation": "Visits the matched definitions."
      },
      {
        "code": "dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}",
        "explanation": "Converts declared dependencies into qualified pairs."
      },
      {
        "code": "refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])",
        "explanation": "Extracts formula and temporal rule references."
      },
      {
        "code": "if not refs or not refs <= dependencies:",
        "explanation": "Checks every referenced field has a declared dependency."
      },
      {
        "code": "raise ValueError(\"Glossary formula references are inconsistent.\")",
        "explanation": "Rejects inconsistent glossary context."
      }
    ],
    "interview": {
      "question": "What makes a required root different from a bridge?",
      "answer": "A root supplies a formula or date field; a bridge exists only to connect roots."
    }
  },
  "step:47": {
    "title": "Enforce approved columns and add temporal invoice context",
    "overview": "Require every declared dependency to belong to the narrow policy before selecting tables. If a purchasing formula uses invoice lines and the question has time cues, include Invoice.",
    "lines": [
      {
        "code": "if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):",
        "explanation": "Checks all declared dependencies against the access policy."
      },
      {
        "code": "raise ValueError(\"Glossary references unauthorized columns.\")",
        "explanation": "Rejects an unauthorized glossary dependency."
      },
      {
        "code": "required.update(table for table, _ in refs)",
        "explanation": "Collects the tables actually referenced in formulas or date rules."
      },
      {
        "code": "words = set(tokens(question))",
        "explanation": "Normalizes the question with the prior tokenizer."
      },
      {
        "code": "if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):",
        "explanation": "Checks purchase-line questions for explicit temporal cues or years."
      },
      {
        "code": "required.add(\"Invoice\")",
        "explanation": "Adds the authorized invoice date context."
      },
      {
        "code": "return required",
        "explanation": "Returns required root tables."
      }
    ],
    "interview": {
      "question": "Why include Invoice for revenue by genre in the latest year?",
      "answer": "Invoice.InvoiceDate supplies the time context that invoice lines lack."
    }
  },
  "step:48": {
    "title": "Build an undirected graph from actual allowed keys",
    "overview": "A foreign key is recorded directionally, but the linker can traverse it either way to find a connecting path. Build adjacency sets from actual approved metadata edges.",
    "lines": [
      {
        "code": "def neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:",
        "explanation": "Defines the graph adjacency mapping."
      },
      {
        "code": "graph = {table: set() for table in available}",
        "explanation": "Creates an empty neighbor set for each authorized table."
      },
      {
        "code": "for join in joins:",
        "explanation": "Visits each actual allowed foreign key."
      },
      {
        "code": "graph[join.table].add(join.target)",
        "explanation": "Adds its forward adjacency."
      },
      {
        "code": "graph[join.target].add(join.table)",
        "explanation": "Adds the reverse adjacency."
      },
      {
        "code": "return graph",
        "explanation": "Returns the bidirectional graph."
      }
    ],
    "interview": {
      "question": "Can a graph edge connect through an unauthorized table?",
      "answer": "No. The discovered join list already excludes unauthorized tables and columns."
    }
  },
  "step:49": {
    "title": "Start breadth-first search from connected tables",
    "overview": "A queue explores a graph in increasing path length. Begin from the already connected context tables, retain a visited set, and stop when the required target is reached.",
    "lines": [
      {
        "code": "def shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:",
        "explanation": "Defines shortest authorized path discovery."
      },
      {
        "code": "queue = deque([table] for table in sorted(starts))",
        "explanation": "Queues each connected start as a one-table path."
      },
      {
        "code": "visited = set(starts)",
        "explanation": "Marks the starting tables as visited."
      },
      {
        "code": "while queue:",
        "explanation": "Continues while candidate paths remain."
      },
      {
        "code": "path = queue.popleft()",
        "explanation": "Removes the oldest candidate path."
      },
      {
        "code": "if path[-1] == target:",
        "explanation": "Checks whether its final table is the target."
      },
      {
        "code": "return path",
        "explanation": "Returns the shortest discovered path."
      }
    ],
    "interview": {
      "question": "Why use a queue for breadth-first search?",
      "answer": "It explores shorter paths before longer paths."
    }
  },
  "step:50": {
    "title": "Expand only unseen reachable authorized neighbors",
    "overview": "Visit adjacent tables in a stable alphabetical order so equally short paths are deterministic. Mark each neighbor before enqueueing it to prevent cycles from repeating work.",
    "lines": [
      {
        "code": "for neighbor in sorted(graph[path[-1]] - visited):",
        "explanation": "Visits only unseen neighbors in stable order."
      },
      {
        "code": "visited.add(neighbor)",
        "explanation": "Marks each neighbor as visited."
      },
      {
        "code": "queue.append([*path, neighbor])",
        "explanation": "Queues the extended path."
      },
      {
        "code": "raise ValueError(\"No authorized join path connects required tables.\")",
        "explanation": "Rejects a target that cannot be reached."
      }
    ],
    "interview": {
      "question": "What happens when no allowed path connects two required tables?",
      "answer": "The selection is rejected rather than returning disconnected schema."
    }
  },
  "step:51": {
    "title": "Connect required roots with the actual join bridges",
    "overview": "Require all root tables to exist within the discovered policy view. Starting from a stable root, connect the remaining roots with shortest paths and union their bridge tables.",
    "lines": [
      {
        "code": "def connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:",
        "explanation": "Defines connection of required roots."
      },
      {
        "code": "if not required or not required <= set(available):",
        "explanation": "Checks nonempty roots and real authorization."
      },
      {
        "code": "raise ValueError(\"Required table is missing or unauthorized.\")",
        "explanation": "Rejects a missing required table."
      },
      {
        "code": "graph = neighbors(available, joins)",
        "explanation": "Creates the graph from actual allowed keys."
      },
      {
        "code": "connected = {min(required)}",
        "explanation": "Starts from a stable canonical root."
      },
      {
        "code": "for target in sorted(required - connected):",
        "explanation": "Visits each remaining root."
      },
      {
        "code": "connected.update(shortest_path(graph, connected, target))",
        "explanation": "Adds its shortest authorized path to the connected set."
      },
      {
        "code": "return connected",
        "explanation": "Returns all necessary roots and bridges."
      }
    ],
    "interview": {
      "question": "Which path connects revenue to genre in Chinook?",
      "answer": "InvoiceLine → Track → Genre."
    }
  },
  "step:52": {
    "title": "Validate proposed names and require all formula root tables",
    "overview": "Structured type validation does not prove table relevance or authorization. Compare candidate names with the real discovered set, then require the proposal to cover every formula root.",
    "lines": [
      {
        "code": "def plan(selection: TableSelection, required: set[str], available: list[str], joins: list[Join]) -> dict:",
        "explanation": "Defines semantic selection validation."
      },
      {
        "code": "proposed = set(selection.tables)",
        "explanation": "Collects unique proposed table names."
      },
      {
        "code": "if not proposed <= set(available):",
        "explanation": "Checks every proposal is actually allowed and present."
      },
      {
        "code": "raise ValueError(\"Selection contains a missing or unauthorized table.\")",
        "explanation": "Rejects invalid or unapproved names."
      },
      {
        "code": "if not required <= proposed:",
        "explanation": "Checks all required formula roots are present."
      },
      {
        "code": "raise ValueError(\"Selection omits a required formula table.\")",
        "explanation": "Rejects an incomplete proposal."
      }
    ],
    "interview": {
      "question": "What if a model proposes an invented table?",
      "answer": "Semantic validation rejects it even if the JSON shape is correct."
    }
  },
  "step:53": {
    "title": "Add missing bridges and reject irrelevant approved tables",
    "overview": "Compute the actual connected closure independently of the candidate. Reject any proposed table outside that relevant closure and add missing bridge tables without asking a model to invent joins.",
    "lines": [
      {
        "code": "selected = connect_roots(required, available, joins)",
        "explanation": "Computes the necessary connected closure."
      },
      {
        "code": "if not proposed <= selected or len(selected) > MAX_TABLES:",
        "explanation": "Checks relevance and the maximum table count."
      },
      {
        "code": "raise ValueError(\"Selection is irrelevant or exceeds the table limit.\")",
        "explanation": "Rejects an unrelated proposal or excessive context."
      },
      {
        "code": "return {\"proposed_tables\": sorted(proposed), \"required_tables\": sorted(required),",
        "explanation": "Returns the proposed and required roots in stable order."
      },
      {
        "code": "\"selected_tables\": sorted(selected), \"added_bridges\": sorted(selected - proposed)}",
        "explanation": "Returns selected tables and missing bridges that were added."
      }
    ],
    "interview": {
      "question": "Why reject an authorized but irrelevant Customer table for revenue by genre?",
      "answer": "Authorization alone does not make it relevant to that question's schema context."
    }
  },
  "file:src/schema_link/context.py": {
    "title": "Create the context assembly module",
    "overview": "The schema authorization and selection pieces are available independently. Combine them into one read only context pipeline that obtains matching glossary definitions, validates responses and fetches selected schemas only.",
    "lines": [
      {
        "code": "touch src/schema_link/context.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Will this module generate or execute user-requested SQL?",
      "answer": "No. It performs fixed read-only metadata and bounded sample queries."
    }
  },
  "step:55": {
    "title": "Import the actual earlier glossary and database helpers",
    "overview": "Use the prior glossary's pure matching function so it cannot discover unrestricted database schema. Reuse the original connection helper and date anchor, then bring in the linker functions.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON serialization for context bounds."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Imports automatic connection closure."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports typed join serialization."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path handling."
      },
      {
        "code": "from business_glossary.catalog import load_catalog, tokens",
        "explanation": "Reuses the real catalog loader and tokenizer."
      },
      {
        "code": "from business_glossary.lookup import lookup",
        "explanation": "Reuses the pure deterministic glossary lookup."
      },
      {
        "code": "from chinook_gold.database import latest_date",
        "explanation": "Reuses the actual dataset date metadata function."
      }
    ],
    "interview": {
      "question": "Why not call the earlier database-backed glossary command unchanged?",
      "answer": "Its general validation scans all table metadata; this project requires a narrower authorized view."
    }
  },
  "step:56": {
    "title": "Compose policy, schema and selection interfaces",
    "overview": "Import the original URI read only connection and focused linker modules. These functions perform separate validation tasks, and the assembly will coordinate them without duplicating their implementation.",
    "lines": [
      {
        "code": "from store_sql.database import open_readonly",
        "explanation": "Reuses the verified read-only SQLite connection."
      },
      {
        "code": "from .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES",
        "explanation": "Imports the fixed question and output caps."
      },
      {
        "code": "from .schema import discover_tables, discover_joins, table_context",
        "explanation": "Imports authorized metadata and selected table retrieval."
      },
      {
        "code": "from .selection import required_tables, parse_selection, plan",
        "explanation": "Imports strict parsing, root derivation and graph validation."
      }
    ],
    "interview": {
      "question": "Which helper opens the actual SQLite database?",
      "answer": "The original store_sql.database.open_readonly."
    }
  },
  "step:57": {
    "title": "Declare known restricted business-request cues",
    "overview": "Reject obvious requests for contact fields and disallowed personnel data before assembling a schema context. This lexical check is supplementary; the actual table and column allowlist still enforces access.",
    "lines": [
      {
        "code": "RESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",",
        "explanation": "Lists explicit contact and address cues."
      },
      {
        "code": "\"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",",
        "explanation": "Adds names and company-related cues."
      },
      {
        "code": "\"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",",
        "explanation": "Adds location and disallowed personnel or composer cues."
      },
      {
        "code": "\"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}",
        "explanation": "Adds compact restricted billing field names."
      },
      {
        "code": "RESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")",
        "explanation": "Lists common multiword restricted requests."
      }
    ],
    "interview": {
      "question": "Is lexical detection a complete privacy classifier?",
      "answer": "No. The fixed metadata and sample authorization is the enforcement boundary."
    }
  },
  "step:58": {
    "title": "Detect known restricted words and whole phrases",
    "overview": "Normalize the incoming question exactly as the earlier glossary does. Check fixed restricted words and complete phrase boundaries without passing arbitrary question text into SQLite metadata queries.",
    "lines": [
      {
        "code": "def asks_restricted(question: str) -> bool:",
        "explanation": "Defines the supplemental restricted-query check."
      },
      {
        "code": "words = tokens(question)",
        "explanation": "Tokenizes the question using the prior glossary."
      },
      {
        "code": "text = \" \" + \" \".join(words) + \" \"",
        "explanation": "Builds whole-word boundaries for phrase tests."
      },
      {
        "code": "return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))",
        "explanation": "Checks configured restricted words or complete phrases."
      }
    ],
    "interview": {
      "question": "What controls actual access if a restricted request uses unfamiliar wording?",
      "answer": "The explicit allowlist still prevents restricted fields from being fetched."
    }
  },
  "step:59": {
    "title": "Enforce a serialized response size ceiling",
    "overview": "Even a bounded set of table names and sample rows can produce too much context. Measure the actual JSON serialization before returning it to the caller or later model.",
    "lines": [
      {
        "code": "def bounded(payload: dict) -> dict:",
        "explanation": "Defines the final context-size check."
      },
      {
        "code": "if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:",
        "explanation": "Measures the actual serialized JSON byte length."
      },
      {
        "code": "raise ValueError(\"Schema context exceeds its byte limit.\")",
        "explanation": "Rejects an oversized response."
      },
      {
        "code": "return payload",
        "explanation": "Returns the accepted response unchanged."
      }
    ],
    "interview": {
      "question": "What happens if the serialized response exceeds sixteen thousand bytes?",
      "answer": "The pipeline returns an error instead of oversized context."
    }
  },
  "step:60": {
    "title": "Read authorized names, edges and the real date anchor",
    "overview": "Start with only allowed present table names and allowed foreign-key edges. Before reading the actual latest date, ensure the Invoice table belongs to the discovered authorized view.",
    "lines": [
      {
        "code": "def discover(conn) -> tuple[list[str], list, str]:",
        "explanation": "Defines the initial authorized discovery stage."
      },
      {
        "code": "available = discover_tables(conn)",
        "explanation": "Reads only allowed present table names."
      },
      {
        "code": "if \"Invoice\" not in available:",
        "explanation": "Checks that the authorized date source is present."
      },
      {
        "code": "raise ValueError(\"Required date-anchor table is missing.\")",
        "explanation": "Rejects a missing date-anchor table."
      },
      {
        "code": "return available, discover_joins(conn, available), latest_date(conn)",
        "explanation": "Returns authorized names, real join metadata and latest date."
      }
    ],
    "interview": {
      "question": "Does discovery fetch sample rows for every table?",
      "answer": "No. It reads only allowed table names, key metadata and the invoice date anchor."
    }
  },
  "step:61": {
    "title": "Expose discovery without returning table rows",
    "overview": "Use one read only connection and a read transaction for the metadata snapshot. The discovery command returns the narrow authorized table view and verified edges but no sample content.",
    "lines": [
      {
        "code": "def discover_database(path: Path) -> dict:",
        "explanation": "Defines a public initial metadata interface."
      },
      {
        "code": "with closing(open_readonly(path)) as conn:",
        "explanation": "Opens the original read-only connection and ensures closure."
      },
      {
        "code": "conn.execute(\"BEGIN\")",
        "explanation": "Begins a consistent read transaction."
      },
      {
        "code": "available, joins, anchor = discover(conn)",
        "explanation": "Obtains authorized discovery metadata."
      },
      {
        "code": "return bounded({\"available_tables\": available, \"latest_date\": anchor,",
        "explanation": "Returns names and the actual date under the size bound."
      },
      {
        "code": "\"joins\": [asdict(join) for join in joins]})",
        "explanation": "Serializes the approved key edges only."
      }
    ],
    "interview": {
      "question": "What is returned by the initial discover command?",
      "answer": "Allowed present table names, authorized joins and the fixture's latest invoice date."
    }
  },
  "step:62": {
    "title": "Represent blocked or unresolved requests without schema samples",
    "overview": "A restricted, ambiguous or unsupported question should not produce a table context. Use the same response shape with empty schema and selection fields and preserve only appropriate glossary context.",
    "lines": [
      {
        "code": "def empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:",
        "explanation": "Defines an empty response for blocked or unresolved requests."
      },
      {
        "code": "return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,",
        "explanation": "Records status and optional date without a selection mode."
      },
      {
        "code": "\"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],",
        "explanation": "Leaves all proposed, required and selected table lists empty."
      },
      {
        "code": "\"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}",
        "explanation": "Leaves joins and samples empty while preserving safe glossary context."
      }
    ],
    "interview": {
      "question": "How many sample rows are returned for an unresolved question?",
      "answer": "None; linking pauses before selected table retrieval."
    }
  },
  "step:63": {
    "title": "Retain only glossary dependency columns relevant to selected context",
    "overview": "A definition can include optional join dependency hints for other metric combinations. Preserve its canonical formula and meaning while restricting returned dependency hints to selected tables.",
    "lines": [
      {
        "code": "def project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:",
        "explanation": "Defines projection of matched glossary context."
      },
      {
        "code": "return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]",
        "explanation": "Copies each canonical record while filtering its dependency list."
      },
      {
        "code": "if name.split(\".\", 1)[0] in selected]}",
        "explanation": "Keeps only dependency names belonging to selected tables."
      },
      {
        "code": "for item in matches]",
        "explanation": "Applies the projection to each matched definition."
      }
    ],
    "interview": {
      "question": "Does filtering dependency hints rewrite the canonical revenue formula?",
      "answer": "No. The formula and date rule stay unchanged."
    }
  },
  "step:64": {
    "title": "Bound the question and block recognized restricted requests",
    "overview": "Accept a nonempty question of bounded byte length and reject obvious restricted field requests before opening the database. This means denied questions cannot trigger sample retrieval or metadata disclosure.",
    "lines": [
      {
        "code": "def build_context(path: Path, question: str, selection_json: str | None = None) -> dict:",
        "explanation": "Defines the public schema linking interface."
      },
      {
        "code": "if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:",
        "explanation": "Checks question type, nonblank content and byte length."
      },
      {
        "code": "raise ValueError(\"Question must be nonempty and within the byte limit.\")",
        "explanation": "Rejects invalid or oversized input."
      },
      {
        "code": "if asks_restricted(question):",
        "explanation": "Checks explicit restricted request cues."
      },
      {
        "code": "return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))",
        "explanation": "Returns a bounded denial without reading database content."
      }
    ],
    "interview": {
      "question": "Does a restricted request open a database connection?",
      "answer": "No. The early return avoids database access for recognized restricted requests."
    }
  },
  "step:65": {
    "title": "Discover the authorized snapshot and retrieve glossary meaning",
    "overview": "Open the actual database in read only mode and begin a transaction. Obtain the narrow discovery metadata, then reuse the previous pure glossary matcher with the real date.",
    "lines": [
      {
        "code": "with closing(open_readonly(path)) as conn:",
        "explanation": "Opens the actual database read-only."
      },
      {
        "code": "conn.execute(\"BEGIN\")",
        "explanation": "Begins one consistent metadata and sampling transaction."
      },
      {
        "code": "available, joins, anchor = discover(conn)",
        "explanation": "Obtains approved table metadata and latest date."
      },
      {
        "code": "glossary = lookup(load_catalog(), question, anchor)",
        "explanation": "Reuses the actual prior glossary matching code."
      },
      {
        "code": "if glossary[\"status\"] != \"matched\":",
        "explanation": "Checks whether a metric is recognized without ambiguity."
      },
      {
        "code": "if selection_json is not None:",
        "explanation": "Checks for an inappropriate candidate in an unresolved request."
      },
      {
        "code": "raise ValueError(\"Cannot select tables until a metric is matched.\")",
        "explanation": "Rejects attempting selection before metric clarification."
      }
    ],
    "interview": {
      "question": "Why use the pure glossary lookup rather than scanning the full schema?",
      "answer": "The authorized discovery view must remain the only schema source for this project."
    }
  },
  "step:66": {
    "title": "Pause unresolved questions before schema retrieval",
    "overview": "When a metric is missing or ambiguous, return the existing glossary status and clarification options. Leave selected schemas and rows empty so the next stage cannot guess a definition.",
    "lines": [
      {
        "code": "return bounded(empty_context(glossary[\"status\"], glossary[\"message\"], anchor,",
        "explanation": "Returns unresolved status, safe message and actual date."
      },
      {
        "code": "[], glossary[\"clarifications\"]))",
        "explanation": "Returns clarification choices without selected glossary or schema."
      },
      {
        "code": "matches = glossary[\"matches\"]",
        "explanation": "Collects recognized canonical definitions for matched requests."
      },
      {
        "code": "required = required_tables(matches, question)",
        "explanation": "Derives their authorized formula and temporal root tables."
      }
    ],
    "interview": {
      "question": "What happens to a question containing sales without a metric definition?",
      "answer": "It returns clarify without selected schema or sample rows."
    }
  },
  "step:67": {
    "title": "Validate either a deterministic or externally supplied JSON proposal",
    "overview": "The lesson uses a deterministic root-table candidate by default, not a live model. External candidate JSON can exercise the same strict boundary before semantic authorization and bridge checks.",
    "lines": [
      {
        "code": "mode = \"provided_json\" if selection_json is not None else \"deterministic\"",
        "explanation": "Labels the proposal source truthfully."
      },
      {
        "code": "raw = selection_json if selection_json is not None else json.dumps({\"tables\": sorted(required)})",
        "explanation": "Creates a deterministic structured candidate only if none is supplied."
      },
      {
        "code": "selection = parse_selection(raw)",
        "explanation": "Validates exact structured JSON using Pydantic."
      },
      {
        "code": "chosen = plan(selection, required, available, joins)",
        "explanation": "Validates semantic relevance, authorization and join bridges."
      },
      {
        "code": "selected = set(chosen[\"selected_tables\"])",
        "explanation": "Collects the final authorized selected table names."
      }
    ],
    "interview": {
      "question": "Is the default selector an actual LLM response?",
      "answer": "No. It is deterministic, and the supplied-JSON option tests the typed model boundary."
    }
  },
  "step:68": {
    "title": "Fetch only the selected authorized table contexts",
    "overview": "Filter the discovered foreign-key graph to edges connecting the selected tables. Then retrieve projected schema and at most three sanitized samples for exactly those tables, not every discovered table.",
    "lines": [
      {
        "code": "selected_joins = [join for join in joins if join.table in selected and join.target in selected]",
        "explanation": "Filters actual key edges to selected endpoints."
      },
      {
        "code": "tables = [table_context(conn, table, available, selected_joins) for table in sorted(selected)]",
        "explanation": "Fetches metadata and bounded rows only for selected tables."
      },
      {
        "code": "return bounded({\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\",",
        "explanation": "Builds the linked status with an honest limitation."
      },
      {
        "code": "\"latest_date\": anchor, \"selection_mode\": mode, **chosen,",
        "explanation": "Includes the date, proposal mode and validated plan."
      },
      {
        "code": "\"joins\": [asdict(join) for join in selected_joins], \"tables\": tables,",
        "explanation": "Serializes selected join relationships and table contexts."
      },
      {
        "code": "\"glossary\": project_definitions(matches, selected), \"clarifications\": []})",
        "explanation": "Includes projected matching glossary definitions and applies the output bound."
      }
    ],
    "interview": {
      "question": "Which tables are sampled for revenue by genre?",
      "answer": "Genre, InvoiceLine and the necessary Track bridge."
    }
  },
  "file:src/schema_link/cli.py": {
    "title": "Create the installed command interface",
    "overview": "The public discovery and linking functions are now complete. Expose both operations as a small command line interface that returns structured JSON for future model integration.",
    "lines": [
      {
        "code": "touch src/schema_link/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What commands should the learner use?",
      "answer": "schema-link discover and schema-link link."
    }
  },
  "step:70": {
    "title": "Import command parsing, serialization and the public linker",
    "overview": "Use standard command line and JSON utilities to provide a runnable interface. Map expected database and validation failures to controlled errors without echoing raw unsafe metadata.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command-line parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports structured JSON serialization."
      },
      {
        "code": "import sqlite3",
        "explanation": "Imports database error types."
      },
      {
        "code": "import sys",
        "explanation": "Imports standard error output."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path conversion."
      },
      {
        "code": "import yaml",
        "explanation": "Imports YAML parsing errors from the prior config layer."
      },
      {
        "code": "from .context import discover_database, build_context",
        "explanation": "Imports the actual public discovery and linking functions."
      }
    ],
    "interview": {
      "question": "Why avoid showing raw SQLite error text in the CLI?",
      "answer": "Unexpected schema errors could include restricted or untrusted identifiers."
    }
  },
  "step:71": {
    "title": "Define distinct discovery and linking commands",
    "overview": "Separate initial authorized table discovery from question-specific linking. Provide a database path for both operations, and accept an entire quoted question only for the link command.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed CLI function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")",
        "explanation": "Describes the program's purpose."
      },
      {
        "code": "actions = parser.add_subparsers(dest=\"action\", required=True)",
        "explanation": "Requires a discovery or linking operation."
      },
      {
        "code": "discover = actions.add_parser(\"discover\")",
        "explanation": "Creates the discovery subcommand."
      },
      {
        "code": "discover.add_argument(\"db\", type=Path)",
        "explanation": "Accepts its database path."
      },
      {
        "code": "link = actions.add_parser(\"link\")",
        "explanation": "Creates the linking subcommand."
      },
      {
        "code": "link.add_argument(\"db\", type=Path)",
        "explanation": "Accepts its database path."
      },
      {
        "code": "link.add_argument(\"question\")",
        "explanation": "Accepts the complete business question."
      }
    ],
    "interview": {
      "question": "Why provide a separate discover command?",
      "answer": "It demonstrates the initial metadata view without fetching any sample rows."
    }
  },
  "step:72": {
    "title": "Allow a bounded external candidate and dispatch to the public API",
    "overview": "An optional candidate JSON value demonstrates the structured-output boundary with invented or malformed responses. The default remains deterministic, and all candidate values pass through validation.",
    "lines": [
      {
        "code": "link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")",
        "explanation": "Accepts an optional external structured selection."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the chosen command and arguments."
      },
      {
        "code": "try:",
        "explanation": "Begins controlled execution."
      },
      {
        "code": "if args.action == \"discover\":",
        "explanation": "Checks which command was selected."
      },
      {
        "code": "result = discover_database(args.db)",
        "explanation": "Calls the real metadata discovery interface."
      },
      {
        "code": "else:",
        "explanation": "Handles the linking command."
      },
      {
        "code": "result = build_context(args.db, args.question, args.selection)",
        "explanation": "Calls the validated linking context interface."
      },
      {
        "code": "print(json.dumps(result, ensure_ascii=True))",
        "explanation": "Prints a bounded structured JSON result."
      }
    ],
    "interview": {
      "question": "Can a candidate JSON field provide executable SQL?",
      "answer": "No. The typed selection only allows a table name list."
    }
  },
  "step:73": {
    "title": "Return controlled policy and database errors",
    "overview": "A rejected selection is a normal validation error, while invalid database metadata is a separate unavailable context error. Avoid raw database exception text and return a nonzero exit status.",
    "lines": [
      {
        "code": "except ValueError as error:",
        "explanation": "Handles controlled validation errors."
      },
      {
        "code": "print(f\"Error: {error}\", file=sys.stderr)",
        "explanation": "Prints the already controlled validation message."
      },
      {
        "code": "return 1",
        "explanation": "Signals an unsuccessful command."
      },
      {
        "code": "except (OSError, sqlite3.Error, yaml.YAMLError):",
        "explanation": "Handles unavailable database or resource operations."
      },
      {
        "code": "print(\"Error: Schema context unavailable.\", file=sys.stderr)",
        "explanation": "Prints a generic error without raw database details."
      },
      {
        "code": "return 1",
        "explanation": "Signals an unsuccessful operation."
      },
      {
        "code": "return 0",
        "explanation": "Returns zero for a successful structured response."
      }
    ],
    "interview": {
      "question": "What happens when a candidate names Employee?",
      "answer": "The CLI exits one with a controlled authorization error."
    }
  },
  "file:tests/test_context.py": {
    "title": "Create the real database access tests",
    "overview": "The installed interface is complete, but the security boundary needs independent tests against real data. Verify actual selected columns, relationship paths, bounded samples and invalid proposals.",
    "lines": [
      {
        "code": "touch tests/test_context.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What makes these tests real rather than illustrative?",
      "answer": "They use official Chinook SQLite data and the installed prior dependencies."
    }
  },
  "step:75": {
    "title": "Import the actual fixture and typed selection interfaces",
    "overview": "Use the previous fixture initializer and verified connection rather than creating a simplified stand-in. Import the real public linker and selection parser to exercise their contracts.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON for candidate and context checks."
      },
      {
        "code": "import sqlite3",
        "explanation": "Imports SQLite for deliberate test-only fixture changes."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Imports automatic connection cleanup."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "code": "from chinook_gold.database import initialize",
        "explanation": "Reuses the official fixture initializer."
      },
      {
        "code": "from store_sql.database import open_readonly",
        "explanation": "Reuses the actual read-only connector."
      },
      {
        "code": "from schema_link.context import build_context, discover_database, bounded",
        "explanation": "Imports the public context interfaces."
      }
    ],
    "interview": {
      "question": "What database resource supplies the regression fixture?",
      "answer": "The official pinned Chinook SQL distribution from D04-M02."
    }
  },
  "step:76": {
    "title": "Import policy limits and graph helpers",
    "overview": "Inspect the same policy constants and actual validation functions used by the application. This lets tests verify hard size limits and graph failure paths without altering runtime policy.",
    "lines": [
      {
        "code": "from schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES",
        "explanation": "Imports the actual access policy and byte bound."
      },
      {
        "code": "from schema_link.schema import read_columns",
        "explanation": "Imports the approved metadata retrieval function."
      },
      {
        "code": "from schema_link.selection import connect_roots, parse_selection, TableSelection",
        "explanation": "Imports the real graph and typed JSON validation interfaces."
      }
    ],
    "interview": {
      "question": "What is tested directly in addition to the integrated CLI?",
      "answer": "The strict selection parser, graph connection and context byte bound."
    }
  },
  "step:77": {
    "title": "Initialize an isolated official Chinook database",
    "overview": "Construct a temporary module-scoped official fixture by invoking the existing initializer. Tests that only read metadata or samples can safely share it while mutation tests use separate files.",
    "lines": [
      {
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Declares one fixture per test module."
      },
      {
        "code": "def db(tmp_path_factory):",
        "explanation": "Defines the test fixture function."
      },
      {
        "code": "path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"",
        "explanation": "Creates an isolated database path."
      },
      {
        "code": "initialize(path)",
        "explanation": "Calls the verified prior official initializer."
      },
      {
        "code": "return path",
        "explanation": "Returns the resulting fixture path."
      }
    ],
    "interview": {
      "question": "Why use module scope here?",
      "answer": "It avoids reloading the official fixture for every read-only case."
    }
  },
  "step:78": {
    "title": "Verify the discovery view excludes unauthorized tables",
    "overview": "Inspect the discovery response from the actual official database. It must expose the five authorized tables, four allowed foreign-key edges and real latest date without samples.",
    "lines": [
      {
        "code": "def test_discovery(db):",
        "explanation": "Defines the actual metadata discovery regression test."
      },
      {
        "code": "result = discover_database(db)",
        "explanation": "Obtains the authorized discovery response."
      },
      {
        "code": "assert result[\"available_tables\"] == sorted(ALLOWED)",
        "explanation": "Checks the exact allowed present tables."
      },
      {
        "code": "assert len(result[\"joins\"]) == 4",
        "explanation": "Checks all four actual allowed foreign keys."
      },
      {
        "code": "assert result[\"latest_date\"] == \"2025-12-22\"",
        "explanation": "Checks the real available date anchor."
      },
      {
        "code": "assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}",
        "explanation": "Ensures discovery has no sample or full table context fields."
      }
    ],
    "interview": {
      "question": "Which Chinook tables are discovered?",
      "answer": "Customer, Genre, Invoice, InvoiceLine and Track only."
    }
  },
  "step:79": {
    "title": "Verify revenue by genre adds the required Track bridge",
    "overview": "Run the central example and assert its root tables rather than accepting a fixed list without explanation. Check the selected set and bridge match the actual schema.",
    "lines": [
      {
        "code": "def test_genre_revenue_bridge(db):",
        "explanation": "Defines the central graph and glossary consistency test."
      },
      {
        "code": "result = build_context(db, \"Revenue by genres\")",
        "explanation": "Links an actual revenue-by-genre question."
      },
      {
        "code": "assert result[\"status\"] == \"linked\"",
        "explanation": "Checks successful authorized linking."
      },
      {
        "code": "assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]",
        "explanation": "Checks the canonical formula roots."
      },
      {
        "code": "assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]",
        "explanation": "Checks the connected table closure."
      },
      {
        "code": "assert result[\"added_bridges\"] == [\"Track\"]",
        "explanation": "Checks the automatically added bridge."
      },
      {
        "code": "assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}",
        "explanation": "Checks matching prior glossary definitions."
      }
    ],
    "interview": {
      "question": "Which two roots are required for revenue by genre?",
      "answer": "Genre and InvoiceLine; Track is added as a bridge."
    }
  },
  "step:80": {
    "title": "Verify the actual foreign-key join paths",
    "overview": "Do not assume the bridge alone proves the correct relationship. Check its real source and destination columns in the returned allowed join list for the selected context.",
    "lines": [
      {
        "code": "def test_genre_join_keys(db):",
        "explanation": "Defines the actual selected-key test."
      },
      {
        "code": "result = build_context(db, \"Revenue by genre\")",
        "explanation": "Obtains the genre revenue context."
      },
      {
        "code": "edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])",
        "explanation": "Converts serialized edges into comparable tuples."
      },
      {
        "code": "for j in result[\"joins\"]}",
        "explanation": "Collects only returned selected relationships."
      },
      {
        "code": "assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),",
        "explanation": "Checks the line-to-track key."
      },
      {
        "code": "(\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}",
        "explanation": "Checks the track-to-genre key."
      }
    ],
    "interview": {
      "question": "Which foreign keys connect genre to the invoice line?",
      "answer": "InvoiceLine.TrackId to Track.TrackId, and Track.GenreId to Genre.GenreId."
    }
  },
  "step:81": {
    "title": "Verify a different bridge for registered customer country",
    "overview": "Use the prior glossary's country definition to exercise a separate multi-table path. The selected schema must link invoice lines to customers through Invoice and exclude Genre and Track.",
    "lines": [
      {
        "code": "def test_customer_country_bridge(db):",
        "explanation": "Defines the separate customer-country bridge scenario."
      },
      {
        "code": "result = build_context(db, \"Revenue by country\")",
        "explanation": "Obtains the recognized revenue and customer-country context."
      },
      {
        "code": "assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]",
        "explanation": "Checks root table requirements."
      },
      {
        "code": "assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]",
        "explanation": "Checks the authorized connected schema."
      },
      {
        "code": "assert result[\"added_bridges\"] == [\"Invoice\"]",
        "explanation": "Verifies Invoice was added as a bridge."
      },
      {
        "code": "assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]",
        "explanation": "Checks fetched table contexts exactly match the selected set."
      }
    ],
    "interview": {
      "question": "Which table bridges revenue to customer country?",
      "answer": "Invoice, through InvoiceId and CustomerId."
    }
  },
  "step:82": {
    "title": "Avoid unrelated tables for a catalog-only metric",
    "overview": "A glossary dimension can contain join hints needed for another metric. A catalog track count by genre needs Track and Genre only, not InvoiceLine or Invoice.",
    "lines": [
      {
        "code": "def test_catalog_tracks_excludes_sales_tables(db):",
        "explanation": "Defines the catalog-only relevance test."
      },
      {
        "code": "result = build_context(db, \"catalog tracks by genre\")",
        "explanation": "Links the catalog track and genre definitions."
      },
      {
        "code": "assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]",
        "explanation": "Requires only the necessary authorized tables."
      },
      {
        "code": "assert result[\"added_bridges\"] == []",
        "explanation": "Checks no bridge was needed."
      },
      {
        "code": "assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]",
        "explanation": "Checks conditional line dependencies are omitted."
      },
      {
        "code": "for name in item[\"dependencies\"])",
        "explanation": "Checks every returned projected glossary dependency."
      }
    ],
    "interview": {
      "question": "Why should invoice lines be omitted for catalog tracks by genre?",
      "answer": "The metric counts catalog rows, not purchased line quantities."
    }
  },
  "step:83": {
    "title": "Verify date context appears when purchase questions need it",
    "overview": "A revenue question mentioning the available year must include the invoice date source. Also verify active customers keeps its explicit trailing-period rule with only the Invoice table.",
    "lines": [
      {
        "code": "def test_time_context(db):",
        "explanation": "Defines temporal metadata coverage."
      },
      {
        "code": "result = build_context(db, \"Revenue by genre in 2025\")",
        "explanation": "Links a purchase question with an explicit year."
      },
      {
        "code": "assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]",
        "explanation": "Checks the authorized date source and join path."
      },
      {
        "code": "assert result[\"latest_date\"] == \"2025-12-22\"",
        "explanation": "Checks the actual fixture anchor."
      },
      {
        "code": "active = build_context(db, \"active customers\")",
        "explanation": "Links the prior active-customer definition."
      },
      {
        "code": "assert active[\"selected_tables\"] == [\"Invoice\"]",
        "explanation": "Checks only the invoice table is relevant."
      },
      {
        "code": "assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]",
        "explanation": "Checks the canonical bound date-rule placeholder."
      }
    ],
    "interview": {
      "question": "Why cannot the line item table supply InvoiceDate?",
      "answer": "The date belongs to the Invoice table."
    }
  },
  "step:84": {
    "title": "Verify supplied structured selections cannot skip automatic bridges",
    "overview": "Provide a candidate JSON containing only the required roots and require the same authorized connected result. This exercises the actual Pydantic validation boundary without calling a model.",
    "lines": [
      {
        "code": "def test_provided_json_adds_bridge(db):",
        "explanation": "Defines a provided-candidate integration test."
      },
      {
        "code": "result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')",
        "explanation": "Submits a valid typed candidate missing one bridge."
      },
      {
        "code": "assert result[\"selection_mode\"] == \"provided_json\"",
        "explanation": "Checks the honest selection source label."
      },
      {
        "code": "assert result[\"added_bridges\"] == [\"Track\"]",
        "explanation": "Checks the linker adds the required path."
      },
      {
        "code": "assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]",
        "explanation": "Checks the final authorized selected tables."
      }
    ],
    "interview": {
      "question": "What does provided_json mode mean?",
      "answer": "The caller supplied structured candidate JSON; no live model was used."
    }
  },
  "step:85": {
    "title": "Reject malformed and wrong-shaped candidate JSON",
    "overview": "Test multiple candidate structures that should fail before any table reads. Strict Pydantic validation rejects malformed JSON, wrong types, empty arrays and fields outside the model contract.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"raw\", [",
        "explanation": "Parametrizes invalid structured candidate inputs."
      },
      {
        "code": "\"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',",
        "explanation": "Checks malformed JSON, empty lists and wrong value types."
      },
      {
        "code": "'{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',",
        "explanation": "Checks that an extra SQL field is forbidden."
      },
      {
        "code": "'{\"tables\":[\"Genre\",\"Genre\"]}'])",
        "explanation": "Checks that duplicate table names are rejected."
      },
      {
        "code": "def test_invalid_selection_json(raw):",
        "explanation": "Defines one test per invalid shape."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires a controlled parsing failure."
      },
      {
        "code": "parse_selection(raw)",
        "explanation": "Runs the actual strict selection parser."
      }
    ],
    "interview": {
      "question": "Why reject a candidate with an additional sql field?",
      "answer": "The boundary allows only a table list, not executable instructions."
    }
  },
  "step:86": {
    "title": "Reject invented, unauthorized, irrelevant and incomplete proposals",
    "overview": "A candidate may be well-formed yet semantically unsafe. Test an invented table, an actual unauthorized table, an irrelevant authorized table and a proposal missing a required formula root.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"proposed\", [",
        "explanation": "Parametrizes semantic candidate failures."
      },
      {
        "code": "[\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],",
        "explanation": "Checks an invented and an unauthorized real table."
      },
      {
        "code": "[\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])",
        "explanation": "Checks an unrelated allowed table and missing root."
      },
      {
        "code": "def test_invalid_semantic_selection(db, proposed):",
        "explanation": "Defines a real context integration test."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects rejection before sample retrieval."
      },
      {
        "code": "build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))",
        "explanation": "Passes each proposal through actual structured and graph validation."
      }
    ],
    "interview": {
      "question": "Is a well-formed table list always safe?",
      "answer": "No. It must also contain real authorized relevant tables and all required roots."
    }
  },
  "step:87": {
    "title": "Pause clarification and unsupported requests without samples",
    "overview": "The previous glossary distinguishes ambiguous questions from unrecognized metrics. Verify both outcomes stop linking before constructing any table context, even when a grouping dimension is recognized.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])",
        "explanation": "Parametrizes ambiguous and unsupported business inputs."
      },
      {
        "code": "def test_unresolved(db, question, status):",
        "explanation": "Defines one test per unresolved case."
      },
      {
        "code": "result = build_context(db, question)",
        "explanation": "Runs the real linker."
      },
      {
        "code": "assert result[\"status\"] == status",
        "explanation": "Checks the expected unresolved state."
      },
      {
        "code": "assert result[\"tables\"] == result[\"selected_tables\"] == []",
        "explanation": "Checks there are no selected schema or sample contexts."
      },
      {
        "code": "assert result[\"joins\"] == []",
        "explanation": "Checks no join paths are returned."
      }
    ],
    "interview": {
      "question": "What context is returned for an unresolved sales request?",
      "answer": "Clarification choices and the date anchor, with no selected tables or samples."
    }
  },
  "step:88": {
    "title": "Reject an obvious restricted request before connecting",
    "overview": "Use a missing database path to prove an explicit restricted contact request cannot open the database. A safe denial needs no metadata and returns no sensitive data.",
    "lines": [
      {
        "code": "def test_restricted_question_before_database_access(tmp_path):",
        "explanation": "Defines a denied question regression test."
      },
      {
        "code": "path = tmp_path / \"not-created.db\"",
        "explanation": "Chooses a nonexistent path."
      },
      {
        "code": "result = build_context(path, \"revenue by customer email\")",
        "explanation": "Attempts a recognized restricted contact request."
      },
      {
        "code": "assert result[\"status\"] == \"restricted\"",
        "explanation": "Checks the controlled restriction status."
      },
      {
        "code": "assert result[\"tables\"] == result[\"joins\"] == []",
        "explanation": "Checks no table context or edges are emitted."
      },
      {
        "code": "assert result[\"latest_date\"] is None",
        "explanation": "Checks no database date was read."
      },
      {
        "code": "assert not path.exists()",
        "explanation": "Confirms no database file was created."
      }
    ],
    "interview": {
      "question": "What happens to revenue by customer email?",
      "answer": "The request is denied without opening the database."
    }
  },
  "step:89": {
    "title": "Verify projected CREATE statements and actual permitted columns",
    "overview": "Inspect every selected table's column list, projected schema and bounded row arrays. Customer contact attributes and invoice addresses must not enter any authorized context or DDL.",
    "lines": [
      {
        "code": "def test_projected_columns_and_sample_bounds(db):",
        "explanation": "Defines a comprehensive projected schema test."
      },
      {
        "code": "result = build_context(db, \"revenue by country and genre\")",
        "explanation": "Links a question requiring all five authorized tables."
      },
      {
        "code": "for table in result[\"tables\"]:",
        "explanation": "Visits selected table contexts."
      },
      {
        "code": "names = [column[\"name\"] for column in table[\"columns\"]]",
        "explanation": "Collects the actual approved column names."
      },
      {
        "code": "assert set(names) == set(ALLOWED[table[\"table\"]])",
        "explanation": "Checks exact equality with the fixed access policy."
      },
      {
        "code": "assert len(table[\"sample_rows\"]) <= 3",
        "explanation": "Checks the per-table hard row limit."
      },
      {
        "code": "assert all(len(row) == len(names) for row in table[\"sample_rows\"])",
        "explanation": "Checks every sample row matches its explicit projection."
      },
      {
        "code": "assert table[\"create_table\"].startswith('CREATE TABLE \"')",
        "explanation": "Checks the DDL is a projected CREATE statement."
      }
    ],
    "interview": {
      "question": "Why are Customer.FirstName and Email absent from projected DDL?",
      "answer": "They are excluded by the approved column policy before metadata and sample retrieval."
    }
  },
  "step:90": {
    "title": "Verify restricted field names never enter the projected context",
    "overview": "Serialize the context and check obvious restricted schema names are absent. These fields can exist in the official database but must not leak through raw CREATE SQL or samples.",
    "lines": [
      {
        "code": "serialized = json.dumps(result)",
        "explanation": "Serializes the actual selected context."
      },
      {
        "code": "for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):",
        "explanation": "Enumerates restricted real schema names."
      },
      {
        "code": "assert name not in serialized",
        "explanation": "Checks none appears in the returned context."
      }
    ],
    "interview": {
      "question": "Should a raw Customer CREATE statement be copied to the response?",
      "answer": "No; it contains fields outside the approved projection."
    }
  },
  "step:91": {
    "title": "Prove redaction even if an allowed text field contains sensitive content",
    "overview": "Create a separate test fixture containing a sentinel in allowed country text and restricted email. The returned context must mask the country sample and never read the email.",
    "lines": [
      {
        "code": "def test_sanitized_samples(tmp_path):",
        "explanation": "Defines a deliberate sanitization regression test."
      },
      {
        "code": "path = tmp_path / \"sentinel.db\"",
        "explanation": "Creates a separate fixture file."
      },
      {
        "code": "initialize(path)",
        "explanation": "Loads the official database into that path."
      },
      {
        "code": "with closing(sqlite3.connect(path)) as conn:",
        "explanation": "Opens only this test fixture for a controlled mutation."
      },
      {
        "code": "conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",",
        "explanation": "Updates an allowed text field and a restricted column."
      },
      {
        "code": "(\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))",
        "explanation": "Binds sentinel test values rather than interpolating SQL."
      },
      {
        "code": "conn.commit()",
        "explanation": "Commits the isolated change."
      },
      {
        "code": "result = build_context(path, \"revenue by country\")",
        "explanation": "Obtains the actual relevant context."
      }
    ],
    "interview": {
      "question": "Why plant a sentinel in an allowed column?",
      "answer": "Column authorization alone does not guarantee that arbitrary text values are safe."
    }
  },
  "step:92": {
    "title": "Verify no planted text escapes the returned context",
    "overview": "Find the authorized customer projection in the returned table list and check its first sampled country value. Also verify neither planted sentinel appears anywhere in serialized output.",
    "lines": [
      {
        "code": "customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")",
        "explanation": "Finds the selected Customer context."
      },
      {
        "code": "assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]",
        "explanation": "Checks deterministic key ordering and masked text."
      },
      {
        "code": "assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)",
        "explanation": "Checks the allowed-column sentinel was not exposed."
      },
      {
        "code": "assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)",
        "explanation": "Checks the restricted-column sentinel never appears."
      }
    ],
    "interview": {
      "question": "What should the first allowed country sample look like?",
      "answer": "It is the redaction placeholder, not the stored free text."
    }
  },
  "step:93": {
    "title": "Trace actual sample and schema reads to prove selected-only retrieval",
    "overview": "Instrument the real connection in a test without replacing its behavior. SQLite's trace hook records executed statements so we can verify which tables actually supplied sample rows.",
    "lines": [
      {
        "code": "def test_selected_metadata_and_sample_trace(db, monkeypatch):",
        "explanation": "Defines the actual SQLite trace regression test."
      },
      {
        "code": "trace = []",
        "explanation": "Creates a list for executed statements."
      },
      {
        "code": "def traced(path):",
        "explanation": "Defines a wrapper using the genuine connector."
      },
      {
        "code": "conn = open_readonly(path)",
        "explanation": "Opens the actual read-only database."
      },
      {
        "code": "conn.set_trace_callback(trace.append)",
        "explanation": "Records executed SQLite SQL via its trace callback."
      },
      {
        "code": "return conn",
        "explanation": "Returns that same real connection."
      },
      {
        "code": "monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)",
        "explanation": "Instrument only this test's context connection factory."
      },
      {
        "code": "result = build_context(db, \"revenue by genre\")",
        "explanation": "Runs the selected schema retrieval."
      }
    ],
    "interview": {
      "question": "Why inspect real executed statements rather than only returned output?",
      "answer": "The application could otherwise fetch all data and filter only afterward."
    }
  },
  "step:94": {
    "title": "Assert sample queries are bounded and exclude unrelated columns",
    "overview": "Filter traced SELECT statements by their explicit quoted projection and row limit. Ensure exactly the selected tables are sampled and that column metadata is fetched only for those tables.",
    "lines": [
      {
        "code": "samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]",
        "explanation": "Collects the actual bounded sample queries."
      },
      {
        "code": "assert len(samples) == 3",
        "explanation": "Checks precisely three sample reads."
      },
      {
        "code": "assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)",
        "explanation": "Checks each query retrieves a selected table."
      },
      {
        "code": "assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)",
        "explanation": "Checks the real bound limit and no wildcard projection."
      },
      {
        "code": "metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]",
        "explanation": "Collects actual column metadata queries."
      },
      {
        "code": "assert len(metadata) == 3",
        "explanation": "Checks only three selected column inspections."
      },
      {
        "code": "assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)",
        "explanation": "Checks each metadata inspection is for a selected table."
      }
    ],
    "interview": {
      "question": "Which three table sample queries must execute for the genre case?",
      "answer": "Genre, InvoiceLine and Track."
    }
  },
  "step:95": {
    "title": "Reject a missing required table in the actual database",
    "overview": "Create a separate official fixture and deliberately remove Genre before running the genre revenue linker. A required table can be absent even when it is present in the policy.",
    "lines": [
      {
        "code": "def test_missing_required_table(tmp_path):",
        "explanation": "Defines a real missing-table regression test."
      },
      {
        "code": "path = tmp_path / \"missing-genre.db\"",
        "explanation": "Chooses an isolated test database."
      },
      {
        "code": "initialize(path)",
        "explanation": "Initializes the official fixture."
      },
      {
        "code": "with closing(sqlite3.connect(path)) as conn:",
        "explanation": "Opens only the test database for modification."
      },
      {
        "code": "conn.execute(\"DROP TABLE Genre\")",
        "explanation": "Removes a required table in the test fixture."
      },
      {
        "code": "conn.commit()",
        "explanation": "Commits the isolated schema change."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"missing or unauthorized\"):",
        "explanation": "Expects the controlled semantic selection error."
      },
      {
        "code": "build_context(path, \"revenue by genre\")",
        "explanation": "Runs the actual schema linker."
      }
    ],
    "interview": {
      "question": "Does membership in the allowlist prove a table actually exists?",
      "answer": "No. The requested table must be present in live authorized discovery."
    }
  },
  "step:96": {
    "title": "Reject a disconnected authorized graph instead of guessing joins",
    "overview": "A set of required approved tables may still have no authorized path between them. Exercise the graph helper with disconnected nodes and confirm it fails rather than inventing relationships.",
    "lines": [
      {
        "code": "def test_disconnected_graph():",
        "explanation": "Defines a disconnected graph regression test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"No authorized join path\"):",
        "explanation": "Expects failure when no authorized path exists."
      },
      {
        "code": "connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])",
        "explanation": "Passes two valid nodes without any known connecting key."
      }
    ],
    "interview": {
      "question": "Can the graph algorithm create a foreign key absent from metadata?",
      "answer": "No. It only traverses the supplied approved relationships."
    }
  },
  "step:97": {
    "title": "Verify input and output byte limits",
    "overview": "Bound not only the number of rows but also question size, candidate JSON size and final serialized content. Oversized values should fail even if they contain otherwise valid text.",
    "lines": [
      {
        "code": "def test_context_limits(db):",
        "explanation": "Defines the hard byte-bound tests."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"byte limit\"):",
        "explanation": "Expects an oversized question error."
      },
      {
        "code": "build_context(db, \"revenue \" + \"x\" * 500)",
        "explanation": "Submits text beyond the question limit."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"byte limit\"):",
        "explanation": "Expects an oversized selection error."
      },
      {
        "code": "parse_selection(\" \" * 513)",
        "explanation": "Submits candidate JSON beyond its byte cap."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"byte limit\"):",
        "explanation": "Expects an oversized final context error."
      },
      {
        "code": "bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})",
        "explanation": "Submits a response that exceeds the serialized byte ceiling."
      }
    ],
    "interview": {
      "question": "Why use UTF-8 byte length for bounds?",
      "answer": "Characters may occupy multiple bytes, so byte size gives an actual serialization limit."
    }
  },
  "step:98": {
    "title": "Check unchanged database bytes and forbidden writes",
    "overview": "Read the original database bytes and run both discovery and linking. Independently try writing through the reused read only connection and verify the original file bytes remain unchanged.",
    "lines": [
      {
        "code": "def test_readonly_unchanged(db):",
        "explanation": "Defines the real database integrity check."
      },
      {
        "code": "before = db.read_bytes()",
        "explanation": "Captures original file bytes."
      },
      {
        "code": "discover_database(db)",
        "explanation": "Runs authorized initial discovery."
      },
      {
        "code": "build_context(db, \"revenue by country and genre\")",
        "explanation": "Runs the full multi-table context pipeline."
      },
      {
        "code": "with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):",
        "explanation": "Opens the genuine read-only connection and expects write rejection."
      },
      {
        "code": "conn.execute(\"DELETE FROM Invoice\")",
        "explanation": "Attempts a forbidden mutation in the test fixture."
      },
      {
        "code": "assert db.read_bytes() == before",
        "explanation": "Checks that nothing changed."
      }
    ],
    "interview": {
      "question": "Does this lesson authorize arbitrary user SQL just because the connector is read only?",
      "answer": "No. It exposes fixed metadata and limited projected samples only."
    }
  },
  "step:99": {
    "title": "Confirm the typed selection reuses strict configuration",
    "overview": "Inspect the generated Pydantic schema and verify additional fields are forbidden. This proves the new typed output has its own domain shape and inherits the earlier validation contract.",
    "lines": [
      {
        "code": "def test_selection_schema_contract():",
        "explanation": "Defines a strict schema contract regression test."
      },
      {
        "code": "schema = TableSelection.model_json_schema()",
        "explanation": "Generates the actual Pydantic JSON schema."
      },
      {
        "code": "assert schema[\"additionalProperties\"] is False",
        "explanation": "Checks no additional properties are allowed."
      },
      {
        "code": "assert set(schema[\"properties\"]) == {\"tables\"}",
        "explanation": "Checks the exact approved field name."
      },
      {
        "code": "assert schema[\"properties\"][\"tables\"][\"maxItems\"] == 5",
        "explanation": "Checks the maximum list length."
      }
    ],
    "interview": {
      "question": "What is the only field allowed by the selection schema?",
      "answer": "tables, a bounded list of strings."
    }
  },
  "step:100": {
    "title": "Reject direct requests for an unauthorized table schema",
    "overview": "Test the metadata function separately with an actual disallowed table name. Even bypassing the question matcher, approved metadata retrieval must reject that name before querying the schema.",
    "lines": [
      {
        "code": "def test_unauthorized_metadata_rejected(db):",
        "explanation": "Defines direct metadata-boundary verification."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Uses the true read-only connection."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"Missing or unauthorized table\"):",
        "explanation": "Requires the controlled policy error."
      },
      {
        "code": "read_columns(conn, \"Employee\", [\"Employee\"])",
        "explanation": "Attempts to pass an unauthorized table despite a forged available list."
      }
    ],
    "interview": {
      "question": "Does the low-level metadata function trust a caller-supplied available list?",
      "answer": "No. It also checks the fixed approved table policy."
    }
  },
  "step:101": {
    "title": "Inspect the project layout",
    "overview": "Review the independent application after authoring the modules and tests. Source and tests are separated, while the generated lockfile keeps all reused package versions reproducible.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists visible files and directories."
      }
    ],
    "interview": {
      "question": "Which directory holds the independent regression suite?",
      "answer": "tests."
    }
  },
  "step:102": {
    "title": "Inspect the dependency and entry-point declaration",
    "overview": "Read the completed package configuration before running the application. Confirm the actual local dependency paths and the installed command declaration rather than relying on copied source.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the authored package metadata."
      }
    ],
    "interview": {
      "question": "Which path dependency provides prior strict model configuration?",
      "answer": "structured-output-generator."
    }
  },
  "step:103": {
    "title": "Inspect the declared table policy",
    "overview": "Review the explicit authorized table and column policy before running discovery. Notice how the customer projection deliberately includes only its identifier and registered country fields.",
    "lines": [
      {
        "code": "head -n 10 src/schema_link/policy.py",
        "explanation": "Prints the opening policy lines."
      }
    ],
    "interview": {
      "question": "What is the default for a table not listed in ALLOWED?",
      "answer": "Denied."
    }
  },
  "step:104": {
    "title": "Find the authored Python source and tests",
    "overview": "List the actual Python files recursively to confirm the package layout. Each small module has a specific responsibility in the authorized schema linking context pipeline.",
    "lines": [
      {
        "code": "find src tests -type f -name '*.py' | sort",
        "explanation": "Finds and sorts the Python source and test paths."
      }
    ],
    "interview": {
      "question": "Which module contains the typed candidate and graph validation?",
      "answer": "selection.py."
    }
  },
  "step:105": {
    "title": "Generate the independent dependency lockfile",
    "overview": "Resolve the new package and previous distributions with the tested dependency manager. The generated lockfile is committed rather than manually typed during the guided lesson.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates reproducible dependency metadata."
      }
    ],
    "interview": {
      "question": "Does locking call a language model?",
      "answer": "No. It resolves package dependencies."
    }
  },
  "step:106": {
    "title": "Install the locked environment",
    "overview": "Install the exact locked environment with the actual earlier packages. This makes their public Python interfaces and the prior Chinook command available to the learner locally.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs locked dependencies and this package."
      }
    ],
    "interview": {
      "question": "Why install rather than copy the earlier modules?",
      "answer": "Installation verifies their real interfaces and keeps each project independent."
    }
  },
  "step:107": {
    "title": "Initialize the actual earlier Chinook database",
    "overview": "Create a fresh official fixture by invoking the completed Chinook explorer command. The new linker will use this file through the original read only connection.",
    "lines": [
      {
        "code": "uv run --locked chinook-gold init chinook.db",
        "explanation": "Creates a new local official Chinook fixture."
      }
    ],
    "interview": {
      "question": "Does schema discovery recreate the fixture on every request?",
      "answer": "No. The prior init command is a separate one-time setup operation."
    }
  },
  "step:108": {
    "title": "Discover authorized table names and real keys",
    "overview": "Run the initial discovery stage independently of a question. Inspect the five permitted tables, actual authorized foreign keys and fixture date without exposing full schemas or samples.",
    "lines": [
      {
        "code": "uv run --locked schema-link discover chinook.db",
        "explanation": "Returns only the permitted initial discovery view."
      }
    ],
    "interview": {
      "question": "How many actual permitted join edges are discovered?",
      "answer": "Four."
    }
  },
  "step:109": {
    "title": "Link revenue to genre using the Track bridge",
    "overview": "Ask the central business question using the default deterministic structured proposal. Inspect the required roots, added Track bridge, projected CREATE tables, masked samples and matching glossary definitions.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Revenue by genre'",
        "explanation": "Returns only the linked Genre, InvoiceLine and Track contexts."
      }
    ],
    "interview": {
      "question": "Which bridge did the linker add automatically?",
      "answer": "Track."
    }
  },
  "step:110": {
    "title": "Link revenue to customer country safely",
    "overview": "Use a second business dimension to exercise a different shortest path. Invoice connects line items to Customer, while the projected customer schema contains no contact fields.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Revenue by country'",
        "explanation": "Returns the Customer, Invoice and InvoiceLine contexts."
      }
    ],
    "interview": {
      "question": "Which customer fields can enter the response?",
      "answer": "CustomerId and Country; free-text country samples are masked."
    }
  },
  "step:111": {
    "title": "Validate a supplied structured root-table proposal",
    "overview": "Send a well-formed candidate containing the two formula roots. The same strict validation and actual join graph complete the missing bridge before any table context is retrieved.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\"]}'",
        "explanation": "Exercises the typed selection boundary with caller-supplied JSON."
      }
    ],
    "interview": {
      "question": "Which output field distinguishes an externally provided proposal?",
      "answer": "selection_mode, which reads provided_json."
    }
  },
  "step:112": {
    "title": "Include invoice date metadata for a temporal revenue question",
    "overview": "A purchase question mentioning a calendar year requires invoice dates. Verify the selected context adds Invoice while preserving the necessary genre bridge and real dataset anchor.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Revenue by genre in 2025'",
        "explanation": "Adds the date-source table for the recognized temporal cue."
      }
    ],
    "interview": {
      "question": "Does this stage already generate the year-filtered SQL?",
      "answer": "No. It supplies schema and temporal context only."
    }
  },
  "step:113": {
    "title": "Pause a question with unresolved sales meaning",
    "overview": "The prior glossary reports ambiguous sales meaning before table selection. Return the explicit clarification options and actual data date, with no selected schema or sample rows.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Sales by country'",
        "explanation": "Returns clarification instead of guessing a metric or selecting tables."
      }
    ],
    "interview": {
      "question": "Can a guessed revenue table be sampled here?",
      "answer": "No. Ambiguity pauses the selection pipeline."
    }
  },
  "step:114": {
    "title": "Return unknown for unsupported profit",
    "overview": "Ask for a missing metric definition to confirm the linker does not invent a schema context based only on a recognized grouping dimension. No sample rows are fetched.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Profit by country'",
        "explanation": "Returns unknown without a selected schema."
      }
    ],
    "interview": {
      "question": "Why does customer country alone not justify table selection?",
      "answer": "Profit is not an approved glossary metric."
    }
  },
  "step:115": {
    "title": "Deny a request for customer email context",
    "overview": "Request a known restricted contact field alongside an approved metric. The supplemental lexical check returns a controlled denial before opening the database or fetching any samples.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Revenue by customer email'",
        "explanation": "Returns restricted with no schema, samples or date."
      }
    ],
    "interview": {
      "question": "Is the lexical check the sole authorization control?",
      "answer": "No. The explicit table and column policy also enforces retrieval."
    }
  },
  "step:116": {
    "title": "Reject a well-formed but invented table",
    "overview": "Provide valid JSON with an invented table name. Structural validation succeeds, but semantic validation rejects the unknown name before fetching any selected schema or sample rows.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\",\"Invented\"]}'",
        "explanation": "Exercises semantic rejection of a fabricated name."
      }
    ],
    "interview": {
      "question": "Why is JSON syntax validation alone insufficient?",
      "answer": "It does not establish that table names are real or authorized."
    }
  },
  "step:117": {
    "title": "Reject an actual but unauthorized table",
    "overview": "Propose a real Chinook table outside the five-table policy. Existence in the database does not authorize disclosure, so the selection fails before any sample retrieval.",
    "lines": [
      {
        "code": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\",\"Employee\"]}'",
        "explanation": "Tests the missing-or-unauthorized table boundary."
      }
    ],
    "interview": {
      "question": "Is Employee permitted merely because it exists in Chinook?",
      "answer": "No. It is outside the explicit authorization view."
    }
  },
  "step:118": {
    "title": "Run the complete real schema-linking test suite",
    "overview": "Run the actual database and structured validation tests. Verify join bridges, authorized schema projections, trace evidence, restricted text redaction, byte limits, missing tables and unchanged data.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the pinned regression suite against real Chinook fixtures."
      }
    ],
    "interview": {
      "question": "What do the SQLite trace assertions demonstrate?",
      "answer": "Only the selected table projections are actually sampled."
    }
  },
  "step:119": {
    "title": "Your finished authorized schema linker",
    "overview": "The linker returns only selected projected schema, real approved join relationships, bounded sanitized samples and matched glossary context. Rejected or unresolved requests return no schema samples.",
    "lines": [],
    "interview": {
      "question": "What is ready for the next Text-to-SQL lesson?",
      "answer": "A bounded authorized context and validated selected table plan."
    }
  },
  "step:120": {
    "title": "Learning and confidence checklist",
    "overview": "Check the security and schema concepts you can reproduce independently. The next project will use this authorized context for SQL generation, while execution validation remains a later responsibility.",
    "lines": [],
    "interview": {
      "question": "Why distinguish schema linking from SQL validation?",
      "answer": "Linking selects context; a future validator must still verify any generated SQL."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — restrict schema before SQL generation",
    "intro": "A Text-to-SQL agent should not receive every table or unrestricted database samples. Build a schema linker over the actual Chinook fixture that discovers a five-table authorized view, uses the existing glossary to derive relevant formula roots, validates strict table-selection JSON and adds join bridges using real foreign keys. Fetch only selected projected CREATE statements, column and key metadata, and up to three sanitized samples per table. No live model or generated SQL execution is required.",
    "sections": [
      {
        "title": "Why restrict schema context?",
        "text": "A full Customer CREATE statement includes contact fields that are irrelevant to a revenue question. The linker authorizes both table and column access before constructing projected DDL or sample queries. It finds the actual keys needed to join distinct formula tables."
      },
      {
        "title": "Before writing code",
        "text": "Complete D04-M03, D04-M02 and D01-M02 first. Reuse the real business-glossary lookup, chinook-gold date and fixture setup, store-sql read-only connection and strict Pydantic configuration from structured-output-generator. Work from Mini-Projects with Python 3.12, uv and Bash/Git Bash. The default table proposal is deterministic; optional JSON is a caller-supplied model-boundary exercise. The browser is static replay; run the local CLI for actual SQLite execution."
      },
      {
        "title": "Learning roadmap",
        "text": "Package the focused schema linker with the actual prior dependencies. → Define the explicit five-table column policy and context limits. → Discover approved schema metadata and foreign keys, render projected DDL and mask sample text. → Validate typed selection JSON, derive metric roots and traverse real allowed join edges. → Assemble bounded context from selected tables only and test rejected, ambiguous and missing cases."
      },
      {
        "title": "Quick check",
        "text": "Why would dumping a complete database schema expose unnecessary information?"
      }
    ],
    "interview": {
      "question": "Why does selecting authorized tables not replace SQL execution validation?",
      "answer": "The later SQL generator may still invent columns or unsafe operations; this step only restricts and links input context."
    }
  }
};
