window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your workspace",
    "overview": "Before creating the SQLite store, locate your practice workspace. Relative file paths and the database filename will be interpreted from the directory where the command runs.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current directory."
      }
    ],
    "interview": {
      "question": "What does pwd report?",
      "answer": "The current working directory."
    }
  },
  "step:2": {
    "title": "Create the SQL project directory",
    "overview": "Keep this project separate from the earlier typed records exercise. We will build a tiny store with its own package metadata, scripts and isolated tests.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m01-sql-query-fundamentals",
        "explanation": "Creates the named project directory."
      }
    ],
    "interview": {
      "question": "Why isolate the SQL lesson?",
      "answer": "Its database, code and dependencies stay separate from earlier projects."
    }
  },
  "step:3": {
    "title": "Enter the project",
    "overview": "The directory now exists. Enter it so each path in the following commands is relative to the same project root, including our local database file.",
    "lines": [
      {
        "code": "cd ai-d04-m01-sql-query-fundamentals",
        "explanation": "Changes the working directory."
      }
    ],
    "interview": {
      "question": "Does mkdir automatically change your directory?",
      "answer": "No, cd changes the current directory."
    }
  },
  "step:4": {
    "title": "Confirm Python",
    "overview": "Use the Python version established in the earlier foundations. Python includes a SQLite library, so we can create and query a database without installing a database server.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Shows the installed interpreter version."
      }
    ],
    "interview": {
      "question": "Which Python library will connect to SQLite?",
      "answer": "The standard-library sqlite3 module."
    }
  },
  "step:5": {
    "title": "Confirm uv",
    "overview": "Confirm the package manager before declaring our dependencies. We reuse the previous project's tooling to isolate the installation and reproduce the test environment later.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What does uv reproduce?",
      "answer": "The package environment and resolved dependency versions."
    }
  },
  "step:6": {
    "title": "Create the package directory",
    "overview": "Use the familiar src layout from D01-M21 so the installed package is separate from its tests. This directory will contain SQL scripts and Python modules.",
    "lines": [
      {
        "code": "mkdir -p src/store_sql",
        "explanation": "Creates the package directory and its parent."
      }
    ],
    "interview": {
      "question": "Why place the package under src?",
      "answer": "It separates importable source from the project root and tests."
    }
  },
  "step:7": {
    "title": "Create the tests directory",
    "overview": "Create a separate place for checks that exercise real SQLite behavior. Tests will make a fresh database, so they do not depend on the learner's database file.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the tests directory."
      }
    ],
    "interview": {
      "question": "Why should tests use a fresh database?",
      "answer": "They remain reproducible and cannot modify the learner's database."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package metadata",
    "overview": "Start with an empty package configuration file. It will declare the build backend, package identity, entry point and the SQL scripts shipped with the package.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What type of file is pyproject.toml?",
      "answer": "It is the project's TOML configuration and packaging metadata."
    }
  },
  "step:9": {
    "title": "Declare the pinned build backend",
    "overview": "Reuse the same pinned setuptools build backend from the modular Python lesson. The backend packages the Python modules and SQL files into an installable project.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the build dependency."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Chooses the backend that builds the package."
      }
    ],
    "interview": {
      "question": "Why pin setuptools?",
      "answer": "A fixed backend version helps reproduce the package build."
    }
  },
  "step:10": {
    "title": "Name the package and Python version",
    "overview": "Declare an independent package for this lesson. SQLite is available through Python's standard library, so the application itself needs no third party runtime dependencies.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts the package metadata."
      },
      {
        "code": "name = \"store-sql\"",
        "explanation": "Names the installable package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Assigns the initial version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires the supported Python minor version."
      },
      {
        "code": "dependencies = []",
        "explanation": "Declares no external runtime dependencies."
      }
    ],
    "interview": {
      "question": "Why is dependencies empty here?",
      "answer": "SQLite access uses the standard library rather than an external Python dependency."
    }
  },
  "step:11": {
    "title": "Register the installed command",
    "overview": "Give the project a named terminal command rather than relying on the current source directory. The installer will call the CLI function after we implement it.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts the installed command mappings."
      },
      {
        "code": "store-query = \"store_sql.cli:main\"",
        "explanation": "Connects the command to the CLI entry function."
      }
    ],
    "interview": {
      "question": "Where does store-query start executing?",
      "answer": "It calls main in store_sql.cli."
    }
  },
  "step:12": {
    "title": "Include SQL scripts in the package",
    "overview": "The database setup will read real SQL files packaged alongside Python code. Tell setuptools to locate src packages and include those scripts during installation.",
    "lines": [
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Searches under the src directory."
      },
      {
        "code": "[tool.setuptools.package-data]",
        "explanation": "Starts package resource settings."
      },
      {
        "code": "store_sql = [\"*.sql\"]",
        "explanation": "Includes SQL script files in store_sql."
      }
    ],
    "interview": {
      "question": "Why include SQL files as package data?",
      "answer": "The installed application needs them to create the store database."
    }
  },
  "step:13": {
    "title": "Pin the test dependency",
    "overview": "Keep the test framework separate from the application runtime. The development group uses the same pytest version as our prerequisite, allowing our real database tests to run reproducibly.",
    "lines": [
      {
        "code": "[dependency-groups]",
        "explanation": "Declares optional dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for the development environment."
      }
    ],
    "interview": {
      "question": "Does the application require pytest at runtime?",
      "answer": "No. Pytest is a development dependency for executing tests."
    }
  },
  "file:src/store_sql/__init__.py": {
    "title": "Create the package marker",
    "overview": "Python needs a package entry point so our files can be imported consistently. Create the empty initializer first, then record a version for the reusable interface.",
    "lines": [
      {
        "code": "touch src/store_sql/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is the role of __init__.py?",
      "answer": "It marks this directory as a regular Python package."
    }
  },
  "step:15": {
    "title": "Define the package version",
    "overview": "The package structure is ready. Expose a small version string so future learners can identify which version of the SQLite example they installed and tested.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes the package version."
      }
    ],
    "interview": {
      "question": "Which version will be exposed?",
      "answer": "The initial version 0.1.0."
    }
  },
  "file:src/store_sql/schema.sql": {
    "title": "Create the schema script",
    "overview": "A relational database organizes information into tables with named columns. Start a schema script that will define the structure for customers, their orders and order items.",
    "lines": [
      {
        "code": "touch src/store_sql/schema.sql",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a schema?",
      "answer": "The definition of tables, columns, constraints and relationships."
    }
  },
  "step:17": {
    "title": "Create the customers table",
    "overview": "Each customer is one row, and the columns describe its identity, name and city. A primary key makes each row uniquely identifiable even when names match.",
    "lines": [
      {
        "code": "CREATE TABLE customers (",
        "explanation": "Defines a table named customers."
      },
      {
        "code": "id INTEGER PRIMARY KEY,",
        "explanation": "Creates its unique integer identifier."
      },
      {
        "code": "name TEXT NOT NULL,",
        "explanation": "Requires a text name."
      },
      {
        "code": "city TEXT",
        "explanation": "Allows a city or NULL."
      },
      {
        "code": ");",
        "explanation": "Closes the table definition."
      }
    ],
    "interview": {
      "question": "What distinguishes customers with identical names?",
      "answer": "Their unique primary key values."
    }
  },
  "step:18": {
    "title": "Link orders to customers",
    "overview": "A single customer can place many orders. Store each order with its own identifier, referencing the customer's primary key rather than repeating their name and city.",
    "lines": [
      {
        "code": "CREATE TABLE orders (",
        "explanation": "Defines the orders table."
      },
      {
        "code": "id INTEGER PRIMARY KEY,",
        "explanation": "Gives each order its unique identifier."
      },
      {
        "code": "customer_id INTEGER NOT NULL REFERENCES customers(id),",
        "explanation": "Links every order to a customer row."
      },
      {
        "code": "ordered_on TEXT NOT NULL",
        "explanation": "Stores the order date as ISO formatted text."
      },
      {
        "code": ");",
        "explanation": "Closes the orders definition."
      }
    ],
    "interview": {
      "question": "What does customer_id refer to?",
      "answer": "The id of an existing customer."
    }
  },
  "step:19": {
    "title": "Link line items to orders",
    "overview": "An order can include several products. Each item row records quantity and unit price in integer cents, with checks to prevent meaningless negative quantities or prices.",
    "lines": [
      {
        "code": "CREATE TABLE order_items (",
        "explanation": "Defines individual line items."
      },
      {
        "code": "id INTEGER PRIMARY KEY,",
        "explanation": "Identifies each item row."
      },
      {
        "code": "order_id INTEGER NOT NULL REFERENCES orders(id),",
        "explanation": "Links each item to an existing order."
      },
      {
        "code": "product TEXT NOT NULL,",
        "explanation": "Requires a product name."
      },
      {
        "code": "quantity INTEGER NOT NULL CHECK (quantity > 0),",
        "explanation": "Requires a positive quantity."
      },
      {
        "code": "unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0)",
        "explanation": "Stores a nonnegative price in cents."
      },
      {
        "code": ");",
        "explanation": "Closes the items table."
      }
    ],
    "interview": {
      "question": "Why store prices as cents?",
      "answer": "Integer cents avoid floating point rounding for these exact monetary totals."
    }
  },
  "file:src/store_sql/seed.sql": {
    "title": "Create the fixture script",
    "overview": "Our tables are defined but contain no data. Create a separate seed script with a few fictional records so every query can be checked against exact rows.",
    "lines": [
      {
        "code": "touch src/store_sql/seed.sql",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is seed data?",
      "answer": "Known initial rows inserted to populate a database."
    }
  },
  "step:21": {
    "title": "Insert three synthetic customers",
    "overview": "Insert a small customer set. Ada has a known city, Ben has no city, and Cy will have no orders so later left joins reveal missing matches.",
    "lines": [
      {
        "code": "INSERT INTO customers (id, name, city) VALUES",
        "explanation": "Names the destination table and columns."
      },
      {
        "code": "(1, 'Ada', 'Austin'),",
        "explanation": "Adds Ada with a city."
      },
      {
        "code": "(2, 'Ben', NULL),",
        "explanation": "Adds Ben with a missing city."
      },
      {
        "code": "(3, 'Cy', 'Austin');",
        "explanation": "Adds Cy with a city."
      }
    ],
    "interview": {
      "question": "What does NULL mean for Ben's city?",
      "answer": "The value is unknown or missing, not an empty string."
    }
  },
  "step:22": {
    "title": "Insert orders on known dates",
    "overview": "Now insert orders for Ada and Ben, leaving Cy without an order. Choose fixed ISO dates so sorting and date range filtering have deterministic outcomes.",
    "lines": [
      {
        "code": "INSERT INTO orders (id, customer_id, ordered_on) VALUES",
        "explanation": "Identifies the order fields to fill."
      },
      {
        "code": "(10, 1, '2025-01-15'),",
        "explanation": "Adds Ada's January order."
      },
      {
        "code": "(11, 1, '2025-02-01'),",
        "explanation": "Adds Ada's February order."
      },
      {
        "code": "(12, 2, '2025-02-10');",
        "explanation": "Adds Ben's February order."
      }
    ],
    "interview": {
      "question": "Why do the order dates use YYYY-MM-DD?",
      "answer": "That consistent format sorts chronologically as text for these dates."
    }
  },
  "step:23": {
    "title": "Add priced order items",
    "overview": "Populate the linked line items to give Ada two products in her first order and a third later. Ben has one item for comparison in grouped results.",
    "lines": [
      {
        "code": "INSERT INTO order_items (id, order_id, product, quantity, unit_price_cents) VALUES",
        "explanation": "Names item columns for the insert."
      },
      {
        "code": "(100, 10, 'Notebook', 2, 500),",
        "explanation": "Adds two notebooks for order 10."
      },
      {
        "code": "(101, 10, 'Pen', 1, 300),",
        "explanation": "Adds one pen to the same order."
      },
      {
        "code": "(102, 11, 'Bag', 1, 2500),",
        "explanation": "Adds one bag to Ada's next order."
      },
      {
        "code": "(103, 12, 'Pen', 3, 300);",
        "explanation": "Adds three pens for Ben."
      }
    ],
    "interview": {
      "question": "How much revenue does order 10 contain?",
      "answer": "Two notebooks at 500 cents and one pen at 300 cents total 1300 cents."
    }
  },
  "file:src/store_sql/queries.py": {
    "title": "Create the named query module",
    "overview": "With the fixture defined, prepare a module of known SELECT statements. The application will select SQL by name, not execute arbitrary text received from the terminal.",
    "lines": [
      {
        "code": "touch src/store_sql/queries.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why use named queries?",
      "answer": "The caller chooses a known operation rather than supplying arbitrary SQL."
    }
  },
  "step:25": {
    "title": "Select columns from customers",
    "overview": "Begin with an ordinary SELECT to project only the columns we need. ORDER BY id makes the displayed order predictable without changing the underlying table.",
    "lines": [
      {
        "code": "QUERIES: dict[str, str] = {",
        "explanation": "Declares a dictionary from query name to SQL."
      },
      {
        "code": "\"customers\": \"\"\"SELECT id, name, city",
        "explanation": "Selects three customer columns."
      },
      {
        "code": "FROM customers ORDER BY id\"\"\",",
        "explanation": "Reads customers in primary key order."
      }
    ],
    "interview": {
      "question": "What does SELECT id, name, city return?",
      "answer": "Those three columns from each selected customer row."
    }
  },
  "step:26": {
    "title": "Filter by city with a placeholder",
    "overview": "Now restrict the returned rows using WHERE. The question mark is a parameter placeholder, which will receive a city value from Python rather than SQL text.",
    "lines": [
      {
        "code": "\"city\": \"\"\"SELECT id, name",
        "explanation": "Selects only the identifier and name."
      },
      {
        "code": "FROM customers WHERE city = ? ORDER BY id\"\"\",",
        "explanation": "Filters by a bound city and orders matching rows."
      }
    ],
    "interview": {
      "question": "What does WHERE city = ? do?",
      "answer": "It keeps rows whose city equals the bound value."
    }
  },
  "step:27": {
    "title": "Sort dates and limit rows",
    "overview": "Orders have dates, so arrange the latest orders first using descending order. LIMIT then returns only the first two results; the id breaks equal date ties.",
    "lines": [
      {
        "code": "\"recent\": \"\"\"SELECT id, ordered_on",
        "explanation": "Selects order identifiers and dates."
      },
      {
        "code": "FROM orders ORDER BY ordered_on DESC, id",
        "explanation": "Sorts latest date first, then by identifier."
      },
      {
        "code": "LIMIT 2\"\"\",",
        "explanation": "Retains only the first two results."
      }
    ],
    "interview": {
      "question": "Does LIMIT select two rows before or after ORDER BY?",
      "answer": "It limits the ordered result to its first two rows."
    }
  },
  "step:28": {
    "title": "Find missing city values",
    "overview": "A missing value is represented by NULL in SQL. Unlike ordinary values, NULL must be tested using IS NULL rather than comparison with an equals sign.",
    "lines": [
      {
        "code": "\"unknown-city\": \"\"\"SELECT id, name, city",
        "explanation": "Selects customer details including the city."
      },
      {
        "code": "FROM customers WHERE city IS NULL ORDER BY id\"\"\",",
        "explanation": "Keeps only rows with a missing city."
      }
    ],
    "interview": {
      "question": "How do you find rows whose city is missing?",
      "answer": "Use WHERE city IS NULL."
    }
  },
  "step:29": {
    "title": "Join customers to existing orders",
    "overview": "Columns from two tables can appear in the same result. Use aliases and match the customer primary key to the order foreign key with INNER JOIN.",
    "lines": [
      {
        "code": "\"orders\": \"\"\"SELECT c.name, o.id AS order_id, o.ordered_on",
        "explanation": "Selects name and order fields with a readable alias."
      },
      {
        "code": "FROM customers AS c",
        "explanation": "Assigns the shorter alias c to customers."
      },
      {
        "code": "INNER JOIN orders AS o ON c.id = o.customer_id",
        "explanation": "Matches existing orders by customer identifier."
      },
      {
        "code": "ORDER BY o.id\"\"\",",
        "explanation": "Sorts by the order identifier."
      }
    ],
    "interview": {
      "question": "Why does Cy not appear in this query?",
      "answer": "An INNER JOIN only keeps rows with matches on both sides."
    }
  },
  "step:30": {
    "title": "Keep customers with no matching order",
    "overview": "The inner join omitted Cy because no order references that customer. A LEFT JOIN keeps every customer, filling the missing order identifier with a SQL NULL.",
    "lines": [
      {
        "code": "\"left-join\": \"\"\"SELECT c.name, o.id AS order_id",
        "explanation": "Selects customer name and the order identifier."
      },
      {
        "code": "FROM customers AS c",
        "explanation": "Uses customers as the left table."
      },
      {
        "code": "LEFT JOIN orders AS o ON c.id = o.customer_id",
        "explanation": "Keeps each customer even without an order match."
      },
      {
        "code": "ORDER BY c.id, o.id\"\"\",",
        "explanation": "Makes the output deterministic."
      }
    ],
    "interview": {
      "question": "What order_id does Cy receive with a LEFT JOIN?",
      "answer": "NULL, because no matching order exists."
    }
  },
  "step:31": {
    "title": "Group and count matching orders",
    "overview": "The left join can produce several rows for Ada. GROUP BY collects each customer's rows, and COUNT of the order identifier ignores missing matches, giving Cy zero.",
    "lines": [
      {
        "code": "\"counts\": \"\"\"SELECT c.name, COUNT(o.id) AS order_count",
        "explanation": "Computes the number of actual orders per customer."
      },
      {
        "code": "FROM customers AS c",
        "explanation": "Starts from all customers."
      },
      {
        "code": "LEFT JOIN orders AS o ON c.id = o.customer_id",
        "explanation": "Retains customers without orders."
      },
      {
        "code": "GROUP BY c.id, c.name ORDER BY c.id\"\"\",",
        "explanation": "Groups customer rows and orders groups by identifier."
      }
    ],
    "interview": {
      "question": "Why COUNT(o.id) instead of COUNT(*) here?",
      "answer": "COUNT(o.id) ignores NULL, so customers without orders receive zero."
    }
  },
  "step:32": {
    "title": "Calculate revenue across three tables",
    "overview": "Revenue requires the line item's quantity and unit price, not merely the order count. Join customers through orders to items, sum each product, and show zero for missing sales.",
    "lines": [
      {
        "code": "\"revenue\": \"\"\"SELECT c.name,",
        "explanation": "Selects the customer name."
      },
      {
        "code": "COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents",
        "explanation": "Adds each line's integer revenue; replaces absent totals with zero."
      },
      {
        "code": "FROM customers AS c",
        "explanation": "Starts with all customers."
      },
      {
        "code": "LEFT JOIN orders AS o ON c.id = o.customer_id",
        "explanation": "Connects their orders when present."
      },
      {
        "code": "LEFT JOIN order_items AS i ON o.id = i.order_id",
        "explanation": "Connects those orders to item rows."
      },
      {
        "code": "GROUP BY c.id, c.name ORDER BY c.id\"\"\",",
        "explanation": "Returns one total per customer in identifier order."
      }
    ],
    "interview": {
      "question": "Why join orders before order_items?",
      "answer": "Orders bridge a customer identifier to the items belonging to that customer's orders."
    }
  },
  "step:33": {
    "title": "Filter aggregated revenue using HAVING",
    "overview": "WHERE filters individual rows, while HAVING filters groups after aggregation. Use a fixed two thousand cent threshold to identify customers whose combined purchases reach twenty dollars.",
    "lines": [
      {
        "code": "\"high-revenue\": \"\"\"SELECT c.name,",
        "explanation": "Selects the customer name."
      },
      {
        "code": "SUM(i.quantity * i.unit_price_cents) AS revenue_cents",
        "explanation": "Calculates the sum of line revenue."
      },
      {
        "code": "FROM customers AS c",
        "explanation": "Starts at the customer table."
      },
      {
        "code": "INNER JOIN orders AS o ON c.id = o.customer_id",
        "explanation": "Keeps matched customer orders."
      },
      {
        "code": "INNER JOIN order_items AS i ON o.id = i.order_id",
        "explanation": "Keeps matched items."
      },
      {
        "code": "GROUP BY c.id, c.name",
        "explanation": "Forms one group per customer."
      },
      {
        "code": "HAVING SUM(i.quantity * i.unit_price_cents) >= 2000",
        "explanation": "Retains groups with at least 2000 cents."
      },
      {
        "code": "ORDER BY c.id\"\"\",",
        "explanation": "Sorts the remaining customer groups."
      }
    ],
    "interview": {
      "question": "Which clause filters the computed groups?",
      "answer": "HAVING filters groups using aggregate conditions."
    }
  },
  "step:34": {
    "title": "Filter order dates before summing",
    "overview": "The previous totals covered all dates. Filter order dates before aggregating to calculate revenue in a supplied period; the start is inclusive and the end is exclusive.",
    "lines": [
      {
        "code": "\"date-revenue\": \"\"\"SELECT c.name,",
        "explanation": "Selects the customer name."
      },
      {
        "code": "SUM(i.quantity * i.unit_price_cents) AS revenue_cents",
        "explanation": "Computes revenue from matching line items."
      },
      {
        "code": "FROM customers AS c",
        "explanation": "Starts at the customer table."
      },
      {
        "code": "INNER JOIN orders AS o ON c.id = o.customer_id",
        "explanation": "Connects customers with orders."
      },
      {
        "code": "INNER JOIN order_items AS i ON o.id = i.order_id",
        "explanation": "Connects orders with their items."
      },
      {
        "code": "WHERE o.ordered_on >= ? AND o.ordered_on < ?",
        "explanation": "Binds an inclusive start and exclusive end date."
      },
      {
        "code": "GROUP BY c.id, c.name ORDER BY c.id\"\"\",",
        "explanation": "Aggregates only the filtered rows per customer."
      },
      {
        "code": "}",
        "explanation": "Ends the named SQL dictionary."
      }
    ],
    "interview": {
      "question": "Does an order on the end date count?",
      "answer": "No. The less than comparison excludes the end date."
    }
  },
  "file:src/store_sql/database.py": {
    "title": "Create the database access module",
    "overview": "The schema, fixture and named queries are ready. We need a small Python layer that creates the database once and later reads only from that database.",
    "lines": [
      {
        "code": "touch src/store_sql/database.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why separate database access from the CLI?",
      "answer": "The functions can be reused and tested without parsing terminal arguments."
    }
  },
  "step:36": {
    "title": "Import local database helpers",
    "overview": "Import SQLite and file resource helpers from the standard library. The context manager will close connections after each operation, and the package resource reader locates installed SQL scripts.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports Python's SQLite interface."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Imports a helper that closes connections."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the typed record decorator."
      },
      {
        "code": "from importlib.resources import files",
        "explanation": "Locates package resources, including SQL scripts."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports the path abstraction."
      },
      {
        "code": "from .queries import QUERIES",
        "explanation": "Imports the fixed named queries."
      }
    ],
    "interview": {
      "question": "Why use package resources for SQL files?",
      "answer": "They can be located even when the command runs outside the project directory."
    }
  },
  "step:37": {
    "title": "Define a typed query result",
    "overview": "Reuse the dataclass and typed collections from D01-M22. Store column names separately from rows, preserving integers, text and missing values so JSON output reflects actual SQLite results.",
    "lines": [
      {
        "code": "SqlValue = int | str | None",
        "explanation": "Describes the value types our queries return."
      },
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Generates a dataclass with fixed field assignment."
      },
      {
        "code": "class QueryResult:",
        "explanation": "Defines the query result type."
      },
      {
        "code": "columns: tuple[str, ...]",
        "explanation": "Stores ordered column names."
      },
      {
        "code": "rows: list[tuple[SqlValue, ...]]",
        "explanation": "Stores rows as tuples inside a list."
      }
    ],
    "interview": {
      "question": "Why keep column names alongside rows?",
      "answer": "The caller can identify the meaning and order of each returned value."
    }
  },
  "step:38": {
    "title": "Create a new database file",
    "overview": "Start setup by creating a new file exclusively. If the destination already exists, this operation fails rather than accidentally replacing a database the learner has already created.",
    "lines": [
      {
        "code": "def initialize(path: Path) -> None:",
        "explanation": "Defines initialization of a local file."
      },
      {
        "code": "with path.open(\"xb\"):",
        "explanation": "Creates a new file exclusively in binary mode."
      },
      {
        "code": "pass",
        "explanation": "Leaves the newly created file empty."
      },
      {
        "code": "try:",
        "explanation": "Begins error handling for database setup."
      },
      {
        "code": "with closing(sqlite3.connect(path)) as conn:",
        "explanation": "Opens and automatically closes the SQLite connection."
      },
      {
        "code": "conn.execute(\"PRAGMA foreign_keys = ON\")",
        "explanation": "Turns on enforcement of declared foreign keys."
      }
    ],
    "interview": {
      "question": "What does the xb file mode protect against?",
      "answer": "It refuses to overwrite an existing file."
    }
  },
  "step:39": {
    "title": "Execute the schema and seed scripts",
    "overview": "The connection can now create actual database tables. Load the two trusted installed SQL resources, execute them in dependency order, and remove the new file if setup fails.",
    "lines": [
      {
        "code": "for name in (\"schema.sql\", \"seed.sql\"):",
        "explanation": "Visits the schema before the seed script."
      },
      {
        "code": "script = files(\"store_sql\").joinpath(name).read_text(encoding=\"utf-8\")",
        "explanation": "Loads the installed SQL resource as text."
      },
      {
        "code": "conn.executescript(script)",
        "explanation": "Executes the trusted statements on the database."
      },
      {
        "code": "except (OSError, sqlite3.Error):",
        "explanation": "Handles file or SQLite initialization failure."
      },
      {
        "code": "path.unlink(missing_ok=True)",
        "explanation": "Removes only the newly created failed database."
      },
      {
        "code": "raise",
        "explanation": "Propagates the setup error."
      }
    ],
    "interview": {
      "question": "Which script must execute first?",
      "answer": "schema.sql, because the tables must exist before seed rows are inserted."
    }
  },
  "step:40": {
    "title": "Open existing data in read-only mode",
    "overview": "Initialization is the only operation that writes tables. Open the database through a file URI with mode=ro for query execution, refusing missing files and preventing ordinary database writes.",
    "lines": [
      {
        "code": "def open_readonly(path: Path) -> sqlite3.Connection:",
        "explanation": "Defines a helper returning a SQLite connection."
      },
      {
        "code": "uri = path.resolve().as_uri() + \"?mode=ro\"",
        "explanation": "Converts an absolute path to a read-only SQLite URI."
      },
      {
        "code": "return sqlite3.connect(uri, uri=True)",
        "explanation": "Opens that URI as an existing read-only database."
      }
    ],
    "interview": {
      "question": "What happens if mode=ro points at a nonexistent database?",
      "answer": "SQLite raises an error rather than creating a new file."
    }
  },
  "step:41": {
    "title": "Choose a known query and bind parameters",
    "overview": "Check that a requested query name belongs to the fixed dictionary. Then pass its parameter tuple separately to SQLite, so input values cannot alter the SQL statement's structure.",
    "lines": [
      {
        "code": "def run_query(path: Path, name: str, params: tuple[str, ...] = ()) -> QueryResult:",
        "explanation": "Declares database path, query name and optional parameter values."
      },
      {
        "code": "if name not in QUERIES:",
        "explanation": "Checks the known names before execution."
      },
      {
        "code": "raise ValueError(\"Unknown query.\")",
        "explanation": "Rejects an unknown query name."
      },
      {
        "code": "with closing(open_readonly(path)) as conn:",
        "explanation": "Opens and closes the database read-only."
      },
      {
        "code": "cursor = conn.execute(QUERIES[name], params)",
        "explanation": "Executes fixed SQL with separate bound inputs."
      }
    ],
    "interview": {
      "question": "Why pass params separately to execute?",
      "answer": "SQLite binds values instead of interpreting them as SQL syntax."
    }
  },
  "step:42": {
    "title": "Collect column names and actual result rows",
    "overview": "Once SQLite executes the SELECT statement, its cursor contains the result metadata and rows. Read both into the typed record while the connection is still open.",
    "lines": [
      {
        "code": "columns = tuple(item[0] for item in cursor.description)",
        "explanation": "Collects column names in their returned order."
      },
      {
        "code": "rows = cursor.fetchall()",
        "explanation": "Fetches the actual tuples of result values."
      },
      {
        "code": "return QueryResult(columns, rows)",
        "explanation": "Returns the typed result to the caller."
      }
    ],
    "interview": {
      "question": "What does fetchall return?",
      "answer": "All remaining matching rows from the cursor."
    }
  },
  "file:src/store_sql/cli.py": {
    "title": "Create the terminal interface",
    "overview": "The database functions can already be called by Python code. Create a command line interface so learners can initialize the fixture and run every named query themselves.",
    "lines": [
      {
        "code": "touch src/store_sql/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What will the CLI expose?",
      "answer": "An init action and a query action."
    }
  },
  "step:44": {
    "title": "Import command parsing and JSON tools",
    "overview": "The CLI will interpret command arguments, report errors, and convert the typed query result to JSON. Import only the tools needed to connect those responsibilities.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command-line argument parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "import sqlite3",
        "explanation": "Imports SQLite errors for handling."
      },
      {
        "code": "import sys",
        "explanation": "Imports access to standard error."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass dictionary conversion."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports file path handling."
      },
      {
        "code": "from .database import initialize, run_query",
        "explanation": "Imports setup and query operations."
      },
      {
        "code": "from .queries import QUERIES",
        "explanation": "Imports permitted query names."
      }
    ],
    "interview": {
      "question": "Why convert the dataclass using asdict?",
      "answer": "It converts the result fields to a dictionary suitable for JSON serialization."
    }
  },
  "step:45": {
    "title": "Declare init and query subcommands",
    "overview": "The command receives an action and database path. Add required subcommands so creating the fixture and retrieving rows are explicit operations rather than ambiguous arguments.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the CLI entry point and return status."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Explore a tiny SQLite store.\")",
        "explanation": "Creates the argument parser and help text."
      },
      {
        "code": "actions = parser.add_subparsers(dest=\"action\", required=True)",
        "explanation": "Makes an action selection mandatory."
      },
      {
        "code": "init = actions.add_parser(\"init\")",
        "explanation": "Creates the database initialization command."
      },
      {
        "code": "init.add_argument(\"db\", type=Path)",
        "explanation": "Parses init's database path."
      },
      {
        "code": "query = actions.add_parser(\"query\")",
        "explanation": "Creates the read-only query command."
      },
      {
        "code": "query.add_argument(\"db\", type=Path)",
        "explanation": "Parses the query's database path."
      }
    ],
    "interview": {
      "question": "What is a subcommand?",
      "answer": "A named action within a command, such as init or query."
    }
  },
  "step:46": {
    "title": "Restrict query names and accept values",
    "overview": "The query action accepts a name from the dictionary and any positional parameter values. SQLite will receive those values separately, with incorrect counts handled as controlled failures.",
    "lines": [
      {
        "code": "query.add_argument(\"name\", choices=QUERIES)",
        "explanation": "Restricts names to the predefined queries."
      },
      {
        "code": "query.add_argument(\"params\", nargs=\"*\")",
        "explanation": "Collects zero or more values for placeholders."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the learner's arguments."
      }
    ],
    "interview": {
      "question": "How does the CLI reject unsupported query names?",
      "answer": "Argparse validates the name against the dictionary's keys."
    }
  },
  "step:47": {
    "title": "Run the requested database operation",
    "overview": "Connect the parsed arguments to the appropriate function. Initialize a new fixture only on request; otherwise run the named query and serialize the exact column and row results.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts handling expected operation errors."
      },
      {
        "code": "if args.action == \"init\":",
        "explanation": "Checks whether initialization was requested."
      },
      {
        "code": "initialize(args.db)",
        "explanation": "Creates the synthetic fixture file."
      },
      {
        "code": "print(\"Created synthetic store database.\")",
        "explanation": "Reports successful setup."
      },
      {
        "code": "else:",
        "explanation": "Handles the query action instead."
      },
      {
        "code": "result = run_query(args.db, args.name, tuple(args.params))",
        "explanation": "Runs the named query with a parameter tuple."
      },
      {
        "code": "print(json.dumps(asdict(result)))",
        "explanation": "Serializes columns and rows to JSON."
      }
    ],
    "interview": {
      "question": "What format does a successful query print?",
      "answer": "JSON containing ordered columns and result rows."
    }
  },
  "step:48": {
    "title": "Return controlled errors and status codes",
    "overview": "Finish the CLI by handling file, SQL and input errors. Successful commands exit zero; operational failures print a concise message to standard error and exit one.",
    "lines": [
      {
        "code": "except (OSError, ValueError, sqlite3.Error) as error:",
        "explanation": "Catches expected file, input and database errors."
      },
      {
        "code": "print(f\"Error: {error}\", file=sys.stderr)",
        "explanation": "Prints a concise message to standard error."
      },
      {
        "code": "return 1",
        "explanation": "Returns failure status 1."
      },
      {
        "code": "return 0",
        "explanation": "Returns success status 0."
      }
    ],
    "interview": {
      "question": "Why return a nonzero status for an error?",
      "answer": "Scripts and tests can detect unsuccessful execution reliably."
    }
  },
  "file:tests/test_store.py": {
    "title": "Create the SQLite tests",
    "overview": "The CLI and data layer are complete. Create the test file so every query produces verifiable rows, and test database boundaries without relying on the simulator.",
    "lines": [
      {
        "code": "touch tests/test_store.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a test assertion?",
      "answer": "A condition that must be true for the test to pass."
    }
  },
  "step:50": {
    "title": "Import pytest and database operations",
    "overview": "Bring pytest and our actual database functions into the test module. Tests will use the installed application code, not simulated terminal output or a fake SQLite database.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports SQLite's actual error types."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Imports automatic connection closing."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "code": "from store_sql.database import initialize, open_readonly, run_query",
        "explanation": "Imports the real operations to verify."
      }
    ],
    "interview": {
      "question": "Which code will these tests call?",
      "answer": "The same database module that the installed CLI calls."
    }
  },
  "step:51": {
    "title": "Create an isolated database for each test",
    "overview": "Define a pytest fixture that uses a temporary directory. Each test receives a freshly initialized database, making query assertions independent of any changes to a practice file.",
    "lines": [
      {
        "code": "@pytest.fixture",
        "explanation": "Registers a reusable pytest fixture."
      },
      {
        "code": "def db(tmp_path):",
        "explanation": "Accepts pytest's temporary path fixture."
      },
      {
        "code": "path = tmp_path / \"store.db\"",
        "explanation": "Chooses the isolated database filename."
      },
      {
        "code": "initialize(path)",
        "explanation": "Creates the tables and rows."
      },
      {
        "code": "return path",
        "explanation": "Supplies the path to tests."
      }
    ],
    "interview": {
      "question": "What does tmp_path supply?",
      "answer": "A unique temporary directory for that test."
    }
  },
  "step:52": {
    "title": "Verify SELECT columns and rows",
    "overview": "Check the simplest query first, including names, cities and returned column order. Ben's city should remain Python None, which becomes JSON null at the command boundary.",
    "lines": [
      {
        "code": "def test_customers(db):",
        "explanation": "Declares the customer query test."
      },
      {
        "code": "result = run_query(db, \"customers\")",
        "explanation": "Reads the actual customer rows."
      },
      {
        "code": "assert result.columns == (\"id\", \"name\", \"city\")",
        "explanation": "Checks the order of returned columns."
      },
      {
        "code": "assert result.rows == [(1, \"Ada\", \"Austin\"), (2, \"Ben\", None), (3, \"Cy\", \"Austin\")]",
        "explanation": "Checks every expected row including the missing city."
      }
    ],
    "interview": {
      "question": "Why assert column names as well as rows?",
      "answer": "Both form the contract that the CLI returns to the learner."
    }
  },
  "step:53": {
    "title": "Verify filtering and safe parameter binding",
    "overview": "Test a normal city filter, an unmatched city, and a value containing SQL looking characters. Because values are bound, the unusual input must not broaden the results.",
    "lines": [
      {
        "code": "def test_city_filter(db):",
        "explanation": "Declares the city filtering test."
      },
      {
        "code": "assert run_query(db, \"city\", (\"Austin\",)).rows == [(1, \"Ada\"), (3, \"Cy\")]",
        "explanation": "Checks exact Austin matches."
      },
      {
        "code": "assert run_query(db, \"city\", (\"Elsewhere\",)).rows == []",
        "explanation": "Checks the empty result for a missing city."
      },
      {
        "code": "assert run_query(db, \"city\", (\"Austin' OR 1=1 --\",)).rows == []",
        "explanation": "Confirms SQL-looking input remains an ordinary value."
      }
    ],
    "interview": {
      "question": "What should a city that matches nobody return?",
      "answer": "An empty list of rows."
    }
  },
  "step:54": {
    "title": "Verify ordering, limits and NULL",
    "overview": "Check the most recent orders and the missing city query independently. These assertions prove that DESC and LIMIT select the intended rows and IS NULL selects Ben.",
    "lines": [
      {
        "code": "def test_recent_orders(db):",
        "explanation": "Declares a newest-orders test."
      },
      {
        "code": "assert run_query(db, \"recent\").rows == [(12, \"2025-02-10\"), (11, \"2025-02-01\")]",
        "explanation": "Asserts exactly two orders in descending date order."
      },
      {
        "code": "def test_unknown_city(db):",
        "explanation": "Declares a missing-city test."
      },
      {
        "code": "assert run_query(db, \"unknown-city\").rows == [(2, \"Ben\", None)]",
        "explanation": "Confirms Ben's missing city is preserved."
      }
    ],
    "interview": {
      "question": "Which order is newest in the fixture?",
      "answer": "Order 12, on February 10, 2025."
    }
  },
  "step:55": {
    "title": "Compare inner and left join results",
    "overview": "Verify that the inner join only returns real orders, then confirm the left join additionally includes Cy with no matching order. Both should retain the specified ordering.",
    "lines": [
      {
        "code": "def test_inner_join(db):",
        "explanation": "Declares a test for matches on both tables."
      },
      {
        "code": "assert run_query(db, \"orders\").rows == [",
        "explanation": "Runs the inner join and checks its rows."
      },
      {
        "code": "(\"Ada\", 10, \"2025-01-15\"), (\"Ada\", 11, \"2025-02-01\"), (\"Ben\", 12, \"2025-02-10\")]",
        "explanation": "Lists precisely the three matching orders."
      },
      {
        "code": "def test_left_join(db):",
        "explanation": "Declares a test for the customer preserving join."
      },
      {
        "code": "assert run_query(db, \"left-join\").rows == [(\"Ada\", 10), (\"Ada\", 11), (\"Ben\", 12), (\"Cy\", None)]",
        "explanation": "Checks all matching rows and Cy's missing order."
      }
    ],
    "interview": {
      "question": "What does the left join test expect for Cy?",
      "answer": "A row containing Cy and None for order_id."
    }
  },
  "step:56": {
    "title": "Verify order counts and integer revenue",
    "overview": "Now check grouped order counts and revenue, including the zero values for Cy. Exact expected cents prevent a plausible but incorrect join or aggregate from passing.",
    "lines": [
      {
        "code": "def test_counts(db):",
        "explanation": "Declares the order count test."
      },
      {
        "code": "assert run_query(db, \"counts\").rows == [(\"Ada\", 2), (\"Ben\", 1), (\"Cy\", 0)]",
        "explanation": "Checks counts for all three customers."
      },
      {
        "code": "def test_revenue(db):",
        "explanation": "Declares the revenue test."
      },
      {
        "code": "assert run_query(db, \"revenue\").rows == [(\"Ada\", 3800), (\"Ben\", 900), (\"Cy\", 0)]",
        "explanation": "Checks exact integer totals, including zero."
      }
    ],
    "interview": {
      "question": "What is Ada's full revenue in cents?",
      "answer": "3800 cents: 1300 from order 10 plus 2500 from order 11."
    }
  },
  "step:57": {
    "title": "Verify HAVING and date boundaries",
    "overview": "Test a revenue threshold and a fixed date window. February's revenue must exclude Ada's January order, while a range ending February first must exclude the boundary order.",
    "lines": [
      {
        "code": "def test_high_revenue(db):",
        "explanation": "Declares the grouped threshold test."
      },
      {
        "code": "assert run_query(db, \"high-revenue\").rows == [(\"Ada\", 3800)]",
        "explanation": "Checks only Ada passes the threshold."
      },
      {
        "code": "def test_date_revenue(db):",
        "explanation": "Declares the date range test."
      },
      {
        "code": "assert run_query(db, \"date-revenue\", (\"2025-02-01\", \"2025-03-01\")).rows == [(\"Ada\", 2500), (\"Ben\", 900)]",
        "explanation": "Checks February totals from the two matching customers."
      },
      {
        "code": "assert run_query(db, \"date-revenue\", (\"2025-01-01\", \"2025-02-01\")).rows == [(\"Ada\", 1300)]",
        "explanation": "Checks January and excludes the February first order."
      }
    ],
    "interview": {
      "question": "How much February revenue does Ada have?",
      "answer": "2500 cents from the February 1 order only."
    }
  },
  "step:58": {
    "title": "Verify the database cannot be written through the read connection",
    "overview": "The SQL names are fixed, but query access must also be read only at the connection level. Try a harmless update against the disposable database and expect rejection.",
    "lines": [
      {
        "code": "def test_readonly(db):",
        "explanation": "Declares a real read-only connection test."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Opens the same protected database helper."
      },
      {
        "code": "with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):",
        "explanation": "Expects SQLite to reject writes."
      },
      {
        "code": "conn.execute(\"UPDATE customers SET city = 'Test'\")",
        "explanation": "Attempts an update only in the temporary test database."
      },
      {
        "code": "assert run_query(db, \"customers\").rows[0] == (1, \"Ada\", \"Austin\")",
        "explanation": "Confirms fixture content is unchanged."
      }
    ],
    "interview": {
      "question": "Which SQLite connection property prevents that update?",
      "answer": "Opening the file with mode=ro makes it read-only."
    }
  },
  "step:59": {
    "title": "Verify declared relational integrity",
    "overview": "Foreign keys prevent items from referring to nonexistent orders when enforcement is active. Open a temporary test database, turn on enforcement, and verify that an invalid relationship fails.",
    "lines": [
      {
        "code": "def test_foreign_key(db):",
        "explanation": "Declares the relationship constraint test."
      },
      {
        "code": "with closing(sqlite3.connect(db)) as conn:",
        "explanation": "Opens a disposable writable test database."
      },
      {
        "code": "conn.execute(\"PRAGMA foreign_keys = ON\")",
        "explanation": "Enables foreign key checking for this connection."
      },
      {
        "code": "with pytest.raises(sqlite3.IntegrityError):",
        "explanation": "Expects an integrity constraint error."
      },
      {
        "code": "conn.execute(\"INSERT INTO orders VALUES (99, 999, '2025-02-01')\")",
        "explanation": "Tries an order for a nonexistent customer."
      }
    ],
    "interview": {
      "question": "What is a foreign key constraint?",
      "answer": "It requires a referenced key to exist in the related table."
    }
  },
  "step:60": {
    "title": "Verify invalid names and parameter counts",
    "overview": "The public query function should reject names outside the known set, and SQLite should reject missing parameter values. Verify both failures explicitly instead of hiding incorrect inputs.",
    "lines": [
      {
        "code": "def test_unknown_query(db):",
        "explanation": "Declares the invalid query name test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"Unknown query\"):",
        "explanation": "Requires a controlled ValueError."
      },
      {
        "code": "run_query(db, \"invented\")",
        "explanation": "Calls the function with an unknown name."
      },
      {
        "code": "def test_missing_parameter(db):",
        "explanation": "Declares a missing parameter test."
      },
      {
        "code": "with pytest.raises(sqlite3.ProgrammingError):",
        "explanation": "Expects SQLite's binding error."
      },
      {
        "code": "run_query(db, \"city\")",
        "explanation": "Omits the required city value."
      }
    ],
    "interview": {
      "question": "What happens when a placeholder receives no value?",
      "answer": "SQLite raises a parameter binding error."
    }
  },
  "step:61": {
    "title": "Verify initialization and missing file safeguards",
    "overview": "A safe setup must never overwrite a real database, and read mode must not silently create a missing one. Check both path behaviors and the existing fixture rows.",
    "lines": [
      {
        "code": "def test_no_overwrite(db):",
        "explanation": "Declares the existing file protection test."
      },
      {
        "code": "with pytest.raises(FileExistsError):",
        "explanation": "Expects exclusive creation to fail."
      },
      {
        "code": "initialize(db)",
        "explanation": "Attempts to initialize an existing fixture."
      },
      {
        "code": "assert run_query(db, \"customers\").rows[0][1] == \"Ada\"",
        "explanation": "Checks the original value is preserved."
      },
      {
        "code": "def test_missing_db(tmp_path):",
        "explanation": "Declares the missing database test."
      },
      {
        "code": "with pytest.raises(sqlite3.OperationalError):",
        "explanation": "Expects the read-only connection to fail."
      },
      {
        "code": "run_query(tmp_path / \"missing.db\", \"customers\")",
        "explanation": "Attempts to query a nonexistent database file."
      }
    ],
    "interview": {
      "question": "What error protects an existing database during init?",
      "answer": "FileExistsError from exclusive file creation."
    }
  },
  "step:62": {
    "title": "Inspect the project directory",
    "overview": "Review the top level before installing the package. The configuration identifies the project, while source files and automated tests live in their dedicated directories.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists visible project files and directories."
      }
    ],
    "interview": {
      "question": "Where are the SQL scripts located?",
      "answer": "Inside src/store_sql with the Python package."
    }
  },
  "step:63": {
    "title": "Read the fixture statements",
    "overview": "Inspect the exact fixture before executing any queries. Knowing the customer identifiers, order dates, prices and quantities lets us calculate the expected results by hand.",
    "lines": [
      {
        "code": "cat src/store_sql/seed.sql",
        "explanation": "Prints the seed SQL file without executing it."
      }
    ],
    "interview": {
      "question": "Does cat execute the INSERT statements?",
      "answer": "No, it only displays file text."
    }
  },
  "step:64": {
    "title": "Inspect the complete source tree",
    "overview": "List the authored Python and SQL files beneath the two source directories. This confirms that the schema, data, queries, access layer, CLI and tests are present.",
    "lines": [
      {
        "code": "find src/store_sql tests -type f \\( -name '*.py' -o -name '*.sql' \\) | sort",
        "explanation": "Finds source files recursively and sorts their paths."
      }
    ],
    "interview": {
      "question": "Why use find rather than ls here?",
      "answer": "Find traverses nested folders and filters by file name."
    }
  },
  "step:65": {
    "title": "Generate the dependency lockfile",
    "overview": "Resolve the pinned project dependencies using the same environment workflow as the Python foundations. The generated lockfile records the selected versions for consistent installation later.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves dependencies and writes uv.lock."
      }
    ],
    "interview": {
      "question": "Should you manually type uv.lock?",
      "answer": "No. uv generates and maintains it."
    }
  },
  "step:66": {
    "title": "Install the locked project",
    "overview": "Synchronize the environment from the lockfile. This installs our entry point and SQL package resources, making the command usable without modifying the Python import path.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the exact locked project and dependencies."
      }
    ],
    "interview": {
      "question": "What does --locked require?",
      "answer": "The lockfile must agree with the project configuration."
    }
  },
  "step:67": {
    "title": "Create the synthetic store database",
    "overview": "The installed command can now create a database from our actual schema and seed scripts. Run initialization once; later queries will open this same file read only.",
    "lines": [
      {
        "code": "uv run --locked store-query init store.db",
        "explanation": "Creates store.db with the three fixture tables."
      }
    ],
    "interview": {
      "question": "When should init be run?",
      "answer": "Once for each new database filename."
    }
  },
  "step:68": {
    "title": "Read the three customer rows",
    "overview": "Start with the simplest named query to see the shape of the result. The CLI prints actual column names and three rows, preserving the missing city as null.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db customers",
        "explanation": "Runs the customers SELECT and prints its rows."
      }
    ],
    "interview": {
      "question": "What JSON value represents SQL NULL?",
      "answer": "JSON null corresponds to Python None."
    }
  },
  "step:69": {
    "title": "Filter for Austin customers",
    "overview": "Bind Austin to the city placeholder and inspect the returned identifiers and names. Ben is omitted because his city is missing, while Ada and Cy match.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db city Austin",
        "explanation": "Runs the city SELECT with a bound value."
      }
    ],
    "interview": {
      "question": "How many fixture customers live in Austin?",
      "answer": "Two: Ada and Cy."
    }
  },
  "step:70": {
    "title": "Retrieve only the two newest orders",
    "overview": "Read the orders sorted by date from newest to oldest. The two row limit omits January's order and demonstrates why ordering matters before restricting the result.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db recent",
        "explanation": "Runs the date sorted limited query."
      }
    ],
    "interview": {
      "question": "Which order is excluded by LIMIT 2?",
      "answer": "Order 10, the oldest order."
    }
  },
  "step:71": {
    "title": "Find the missing city",
    "overview": "Inspect SQL's explicit missing value filter on the real database. The result contains only Ben, and the third returned value is null rather than a guessed city.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db unknown-city",
        "explanation": "Runs the IS NULL filter."
      }
    ],
    "interview": {
      "question": "Does IS NULL treat an empty string as null?",
      "answer": "No; an empty string is a known string value."
    }
  },
  "step:72": {
    "title": "Show orders with matching customers",
    "overview": "Run the inner join to combine customer names and order dates. Each matched order contributes one row, so Ada appears twice and Cy does not appear.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db orders",
        "explanation": "Runs the two-table inner join."
      }
    ],
    "interview": {
      "question": "Why does Ada appear twice?",
      "answer": "Two order rows reference Ada's customer key."
    }
  },
  "step:73": {
    "title": "Preserve customers with no orders",
    "overview": "Run the left join after the inner join and compare the results. Cy appears with a null order identifier even though no order references that customer.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db left-join",
        "explanation": "Runs the customer-preserving left join."
      }
    ],
    "interview": {
      "question": "Which customer was absent from the inner join?",
      "answer": "Cy."
    }
  },
  "step:74": {
    "title": "Count orders per customer",
    "overview": "Aggregate the joined rows by customer. Because the query counts order identifiers rather than every joined row, Cy receives zero instead of an incorrect count of one.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db counts",
        "explanation": "Runs the grouped COUNT query."
      }
    ],
    "interview": {
      "question": "What order count does the fixture give Ada?",
      "answer": "Two orders."
    }
  },
  "step:75": {
    "title": "Calculate total revenue per customer",
    "overview": "Run the three table query and verify the computed cents against the fixture. The left joins preserve all customers, including Cy whose total is normalized to zero.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db revenue",
        "explanation": "Runs the grouped SUM across customers, orders and items."
      }
    ],
    "interview": {
      "question": "What is Ben's revenue in cents?",
      "answer": "900 cents from three pens at 300 cents each."
    }
  },
  "step:76": {
    "title": "Keep groups above the revenue threshold",
    "overview": "Apply the fixed two thousand cent threshold using HAVING. Compare this output with all customer totals to see that only Ada's group meets the condition.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db high-revenue",
        "explanation": "Runs the grouped threshold query."
      }
    ],
    "interview": {
      "question": "Why does Ben fail the threshold?",
      "answer": "900 cents is below 2000 cents."
    }
  },
  "step:77": {
    "title": "Calculate February revenue",
    "overview": "Supply February first and March first as bound values. The query filters dates before grouping and includes only the two February orders, excluding Ada's January purchase.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db date-revenue 2025-02-01 2025-03-01",
        "explanation": "Binds the date interval to the three-table query."
      }
    ],
    "interview": {
      "question": "What are February's customer totals?",
      "answer": "Ada has 2500 cents and Ben has 900 cents."
    }
  },
  "step:78": {
    "title": "Bind SQL-looking text as a city value",
    "overview": "Test a text value containing quotation and SQL looking words. The query structure cannot change because SQLite receives this text as one bound value, returning no matching rows.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db city 'Austin'\"'\"' OR 1=1 --'",
        "explanation": "Passes the entire string as one parameter."
      }
    ],
    "interview": {
      "question": "Why are no extra rows returned?",
      "answer": "The text is treated as a data value instead of executable SQL."
    }
  },
  "step:79": {
    "title": "Reject a missing city parameter",
    "overview": "Run a query that requires a city without supplying its value. SQLite reports the incorrect number of bindings, and the CLI returns failure without inventing a result.",
    "lines": [
      {
        "code": "uv run --locked store-query query store.db city",
        "explanation": "Demonstrates a missing placeholder value."
      }
    ],
    "interview": {
      "question": "What exit status does this operational error return?",
      "answer": "Exit status 1."
    }
  },
  "step:80": {
    "title": "Run all real SQLite tests",
    "overview": "Run the full test suite against newly initialized temporary SQLite files. The tests assert real result rows, foreign keys, read only access and controlled error behavior.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the pinned pytest suite against actual SQLite databases."
      }
    ],
    "interview": {
      "question": "Are these tests running inside the browser?",
      "answer": "No. They run in the local Python environment."
    }
  },
  "step:81": {
    "title": "Your finished SQLite store in action",
    "overview": "You now have a reproducible local database and named read only queries. Compare the actual outputs, including joined rows, revenue totals, missing values and parameter failures.",
    "lines": [],
    "interview": {
      "question": "Why should totals be checked against known fixture rows?",
      "answer": "Known expected values reveal incorrect joins, filters and aggregation."
    }
  },
  "step:82": {
    "title": "Learning and confidence checklist",
    "overview": "Review the SQL skills you can demonstrate without copying the replay. These are the database foundations needed before creating a realistic SQL benchmark or introducing a model.",
    "lines": [],
    "interview": {
      "question": "What distinguishes a query from an agent?",
      "answer": "A SQL query requests database rows; an agent later decides which operations to perform."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — query a tiny relational store",
    "intro": "A store needs to answer questions such as which customers ordered, how many orders they placed, and how much revenue they generated. Build a tiny SQLite database with three related tables, then retrieve exact rows with named SQL queries through an installed Python command. This lesson uses fictional data and no model.",
    "sections": [
      {
        "title": "How do the records relate?",
        "text": "Ada (customer 1) has orders 10 and 11. Order 10 has two line items; order 11 has one. Ben (2) has order 12. Cy (3) has no orders. Use keys, not customer names, to connect rows."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M21 (modular Python and reproducible tests) and D01-M22 (typed records and JSON). We reuse their src layout, locked package workflow and typed result pattern. Python 3.12 includes SQLite; uv and Bash/Git Bash are used for installation and commands. Initial installation requires package registry access. All application queries are local. The browser displays a static replay; it does not execute SQLite."
      },
      {
        "title": "Learning roadmap",
        "text": "Create a modular Python package and the three linked tables. → Insert small, fixed customer, order and item fixtures. → Read columns, filter rows, sort, limit and handle NULL. → Join tables, group rows and aggregate revenue with date parameters. → Connect a read-only Python CLI and verify real SQLite outputs."
      },
      {
        "title": "Quick check",
        "text": "Why do customers, orders and order items need separate related tables?"
      }
    ],
    "interview": {
      "question": "Why learn SQL before building a Text-to-SQL agent?",
      "answer": "To verify whether generated SQL selects the right rows, joins the right keys and computes accurate totals."
    }
  }
};
