window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your workspace",
    "overview": "Before writing Python or SQL, identify your working directory so you know where the project files and local database will be created.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "What does pwd show?",
      "answer": "It prints the absolute path of your current working directory."
    }
  },
  "step:2": {
    "title": "Create the project directory",
    "overview": "Now that you know the workspace location, make a dedicated folder for this lesson so the database and source files remain together.",
    "lines": [
      {
        "code": "mkdir -p agentic-text-to-sql-01-database-setup",
        "explanation": "Creates the folder if it does not exist."
      }
    ],
    "interview": {
      "question": "Why give this project its own folder?",
      "answer": "Its database, scripts and tests stay separate. "
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "The project folder now exists. Move into it so relative paths in the upcoming touch commands refer to this project instead of its parent.",
    "lines": [
      {
        "code": "cd agentic-text-to-sql-01-database-setup",
        "explanation": "Changes the current working directory."
      }
    ],
    "interview": {
      "question": "Does mkdir also change directories?",
      "answer": "No. Use cd to enter the new directory."
    }
  },
  "step:4": {
    "title": "Confirm Python",
    "overview": "With the folder ready, confirm that Python is installed. Its standard library includes SQLite and unittest, so this lesson needs no external packages.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python interpreter version."
      }
    ],
    "interview": {
      "question": "Do you need to install sqlite3 with pip?",
      "answer": "No. It is part of Python’s standard library."
    }
  },
  "step:5": {
    "title": "Inspect the empty folder",
    "overview": "Before creating the first file, list the contents of the project folder. An empty folder makes it easy to notice each file as it appears.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the contents of the current directory."
      }
    ],
    "interview": {
      "question": "Why run ls before creating files?",
      "answer": "To check where you are and whether files already exist."
    }
  },
  "file:schema.sql": {
    "title": "Create schema.sql",
    "overview": "The folder is ready. Start with a separate SQL file that defines the shapes of our tables before any example data is inserted.",
    "lines": [
      {
        "code": "touch schema.sql",
        "explanation": "Creates an empty file for the next source edits."
      }
    ],
    "interview": {
      "question": "What does a schema describe?",
      "answer": "It describes tables, columns, constraints and relationships."
    }
  },
  "step:7": {
    "title": "Define departments",
    "overview": "Start with the department table, where every department has one unique identifying number and a required name that cannot appear twice.",
    "lines": [
      {
        "code": "CREATE TABLE departments (",
        "explanation": "Creates a table named departments."
      },
      {
        "code": "id INTEGER PRIMARY KEY,",
        "explanation": "Defines a unique integer identifier."
      },
      {
        "code": "name TEXT NOT NULL UNIQUE",
        "explanation": "Requires a unique, nonempty SQL value for each name."
      },
      {
        "code": ");",
        "explanation": "Closes the table definition."
      }
    ],
    "interview": {
      "question": "Why use PRIMARY KEY?",
      "answer": "It uniquely identifies each table row."
    }
  },
  "step:8": {
    "title": "Define employees",
    "overview": "Departments can contain many employees. Define a second table with a reference to the department identifier and a constraint that rejects negative salaries.",
    "lines": [
      {
        "code": "CREATE TABLE employees (",
        "explanation": "Creates the employees table."
      },
      {
        "code": "id INTEGER PRIMARY KEY,",
        "explanation": "Identifies each employee uniquely."
      },
      {
        "code": "name TEXT NOT NULL,",
        "explanation": "Requires an employee name."
      },
      {
        "code": "department_id INTEGER NOT NULL REFERENCES departments(id),",
        "explanation": "Links each employee to an existing department."
      },
      {
        "code": "salary INTEGER NOT NULL CHECK (salary >= 0)",
        "explanation": "Requires a nonnegative integer salary."
      },
      {
        "code": ");",
        "explanation": "Closes the second table definition."
      }
    ],
    "interview": {
      "question": "What does a foreign key connect?",
      "answer": "A value in one table to a key in another table."
    }
  },
  "file:seed.sql": {
    "title": "Create seed.sql",
    "overview": "The tables now have a defined structure but contain no rows. Create a separate seed file so practice data can be loaded predictably.",
    "lines": [
      {
        "code": "touch seed.sql",
        "explanation": "Creates an empty file for the next source edits."
      }
    ],
    "interview": {
      "question": "What is seed data?",
      "answer": "Initial sample records used to populate an empty database."
    }
  },
  "step:10": {
    "title": "Insert departments",
    "overview": "Add two fictional departments before inserting employees. Because employees refer to department identifiers, the referenced rows must exist before those employee rows are loaded.",
    "lines": [
      {
        "code": "INSERT INTO departments VALUES",
        "explanation": "Starts an insertion into the departments table."
      },
      {
        "code": "(1, 'Engineering'),",
        "explanation": "Adds Engineering with identifier 1."
      },
      {
        "code": "(2, 'Operations');",
        "explanation": "Adds Operations with identifier 2."
      }
    ],
    "interview": {
      "question": "Why insert departments first?",
      "answer": "Employee foreign keys refer to department rows."
    }
  },
  "step:11": {
    "title": "Insert employees",
    "overview": "Now populate employees with fictional names and annual salaries in whole US dollars. Each row includes its department identifier so later queries can join tables.",
    "lines": [
      {
        "code": "INSERT INTO employees VALUES",
        "explanation": "Starts inserting employee records."
      },
      {
        "code": "(101, 'Maya', 1, 95000),",
        "explanation": "Adds Maya to Engineering."
      },
      {
        "code": "(102, 'Leo', 1, 82000),",
        "explanation": "Adds Leo to Engineering."
      },
      {
        "code": "(103, 'Nina', 2, 72000),",
        "explanation": "Adds Nina to Operations."
      },
      {
        "code": "(104, 'Sam', 2, 68000);",
        "explanation": "Adds Sam to Operations."
      }
    ],
    "interview": {
      "question": "Why store a department ID instead of its name?",
      "answer": "An ID references the department reliably without duplicating its name."
    }
  },
  "step:12": {
    "title": "Read the schema file",
    "overview": "After defining both tables, inspect the schema from the terminal. Reading the finished SQL helps confirm the columns and relationships before Python executes it.",
    "lines": [
      {
        "code": "cat schema.sql",
        "explanation": "Prints the contents of schema.sql."
      }
    ],
    "interview": {
      "question": "Does cat execute SQL?",
      "answer": "No. It displays the file contents."
    }
  },
  "file:database.py": {
    "title": "Create database.py",
    "overview": "The SQL scripts are ready. Create a Python file that initializes the database and opens a separate read-only connection when retrieving query results.",
    "lines": [
      {
        "code": "touch database.py",
        "explanation": "Creates an empty file for the next source edits."
      }
    ],
    "interview": {
      "question": "What does Python need to communicate with SQLite?",
      "answer": "The built-in sqlite3 library."
    }
  },
  "step:14": {
    "title": "Import standard library tools",
    "overview": "Import the tools for accepting terminal commands, formatting results, connecting to SQLite and locating files relative to the Python script rather than the current directory.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Reads command-line arguments."
      },
      {
        "code": "import json",
        "explanation": "Converts Python data into JSON."
      },
      {
        "code": "import sqlite3",
        "explanation": "Connects Python to SQLite."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Closes a resource automatically at the end of a block."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Represents filesystem paths."
      },
      {
        "code": "HERE = Path(__file__).resolve().parent",
        "explanation": "Finds the directory containing this script."
      }
    ],
    "interview": {
      "question": "Why resolve the script directory?",
      "answer": "SQL scripts can be found even when the current working directory changes."
    }
  },
  "step:15": {
    "title": "Define the approved employee query",
    "overview": "Define a named query that retrieves employee identifiers, names and salaries. Choosing a named statement avoids receiving unrestricted SQL from the beginning of the lesson.",
    "lines": [
      {
        "code": "QUERIES = {",
        "explanation": "Creates a dictionary of named SQL examples."
      },
      {
        "code": "\"employees\": (",
        "explanation": "Registers the employees example."
      },
      {
        "code": "\"SELECT id, name, salary FROM employees ORDER BY id\",",
        "explanation": "Reads three columns in stable identifier order."
      },
      {
        "code": "(),",
        "explanation": "Requires no bound parameters."
      },
      {
        "code": "),",
        "explanation": "Ends this query entry."
      }
    ],
    "interview": {
      "question": "What does SELECT return?",
      "answer": "Rows containing the requested columns."
    }
  },
  "step:16": {
    "title": "Add a department filter",
    "overview": "Add another query that connects employees with their departments. The question mark is a parameter placeholder, so the sample department value stays separate from SQL.",
    "lines": [
      {
        "code": "\"department\": (",
        "explanation": "Registers the department example."
      },
      {
        "code": "\"SELECT e.name, d.name AS department FROM employees e \"",
        "explanation": "Selects employee and department names."
      },
      {
        "code": "\"JOIN departments d ON e.department_id = d.id \"",
        "explanation": "Joins matching department identifiers."
      },
      {
        "code": "\"WHERE d.name = ? ORDER BY e.id\",",
        "explanation": "Filters by a bound value and orders rows."
      },
      {
        "code": "(\"Engineering\",),",
        "explanation": "Supplies Engineering as the fixed example value."
      },
      {
        "code": "),",
        "explanation": "Ends the department query entry."
      }
    ],
    "interview": {
      "question": "What does the question mark mean in SQLite?",
      "answer": "It is a placeholder supplied separately when executing the statement."
    }
  },
  "step:17": {
    "title": "Add the salary aggregate",
    "overview": "Add an aggregate query to calculate average salary per department. Grouping creates one summary row for each matching department rather than one row per employee.",
    "lines": [
      {
        "code": "\"average\": (",
        "explanation": "Registers the average salary example."
      },
      {
        "code": "\"SELECT d.name AS department, AVG(e.salary) AS average_salary \"",
        "explanation": "Uses AVG to calculate the mean salary."
      },
      {
        "code": "\"FROM employees e JOIN departments d ON e.department_id = d.id \"",
        "explanation": "Joins employees with department rows."
      },
      {
        "code": "\"GROUP BY d.id, d.name ORDER BY d.id\",",
        "explanation": "Groups by department and sorts results."
      },
      {
        "code": "(),",
        "explanation": "Requires no bound parameters."
      },
      {
        "code": "),",
        "explanation": "Ends this dictionary entry."
      },
      {
        "code": "}",
        "explanation": "Closes the dictionary of approved examples."
      }
    ],
    "interview": {
      "question": "What does GROUP BY do?",
      "answer": "It places matching rows into groups for aggregate calculations."
    }
  },
  "step:18": {
    "title": "Open a new database for initialization",
    "overview": "The queries are defined, but need stored data. Initialize only a new database file, open a write connection, and turn on foreign key enforcement.",
    "lines": [
      {
        "code": "def initialize(path: Path):",
        "explanation": "Defines the initialization function."
      },
      {
        "code": "if path.exists():",
        "explanation": "Checks whether the target file already exists."
      },
      {
        "code": "raise FileExistsError(\"Choose a new database filename.\")",
        "explanation": "Refuses to overwrite an existing file."
      },
      {
        "code": "with closing(sqlite3.connect(path)) as connection:",
        "explanation": "Opens a write connection and guarantees it closes."
      },
      {
        "code": "connection.execute(\"PRAGMA foreign_keys = ON\")",
        "explanation": "Enables enforcement of foreign key constraints."
      }
    ],
    "interview": {
      "question": "Why reject an existing database filename?",
      "answer": "Initialization should not overwrite or unexpectedly modify existing data."
    }
  },
  "step:19": {
    "title": "Execute schema and seed together",
    "overview": "Use both SQL files to build and populate the database inside a transaction. A transaction commits the schema and seed changes together when successful.",
    "lines": [
      {
        "code": "script = (HERE / \"schema.sql\").read_text(encoding=\"utf-8\")",
        "explanation": "Reads the table definitions from disk."
      },
      {
        "code": "script += (HERE / \"seed.sql\").read_text(encoding=\"utf-8\")",
        "explanation": "Appends the seed statements."
      },
      {
        "code": "connection.executescript(\"BEGIN;\\n\" + script + \"COMMIT;\")",
        "explanation": "Runs the combined statements inside an explicit transaction."
      }
    ],
    "interview": {
      "question": "Why use a transaction?",
      "answer": "It groups related database changes into a single unit of work."
    }
  },
  "step:20": {
    "title": "Open an existing database read-only",
    "overview": "Now open databases for querying without permission to modify the file. A read-only URI also prevents a misspelled database filename from silently creating a file.",
    "lines": [
      {
        "code": "def query(path: Path, name: str):",
        "explanation": "Defines a query function accepting a file and example name."
      },
      {
        "code": "statement, values = QUERIES[name]",
        "explanation": "Looks up SQL and its bound parameters."
      },
      {
        "code": "uri = path.resolve().as_uri() + \"?mode=ro\"",
        "explanation": "Builds a read-only SQLite file URI."
      },
      {
        "code": "connection = sqlite3.connect(uri, uri=True)",
        "explanation": "Opens the existing database using that URI."
      }
    ],
    "interview": {
      "question": "Why use mode=ro?",
      "answer": "It prevents this connection from writing to the database."
    }
  },
  "step:21": {
    "title": "Execute and return rows",
    "overview": "Execute the selected SQL statement with its permitted parameters, gather column names and returned rows, and ensure that the connection closes even if a query fails.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts a protected block."
      },
      {
        "code": "cursor = connection.execute(statement, values)",
        "explanation": "Executes SQL with bound values."
      },
      {
        "code": "columns = [column[0] for column in cursor.description]",
        "explanation": "Reads the names of returned columns."
      },
      {
        "code": "rows = cursor.fetchall()",
        "explanation": "Fetches all rows from this small fixture."
      },
      {
        "code": "return {\"columns\": columns, \"rows\": rows}",
        "explanation": "Returns a dictionary containing columns and rows."
      },
      {
        "code": "finally:",
        "explanation": "Runs cleanup whether execution succeeds or fails."
      },
      {
        "code": "connection.close()",
        "explanation": "Closes the read-only connection."
      }
    ],
    "interview": {
      "question": "What does fetchall return?",
      "answer": "All remaining result rows from the cursor."
    }
  },
  "step:22": {
    "title": "Create command-line options",
    "overview": "Make the two database operations accessible from a terminal command. Arguments specify whether to initialize or query, the database path, and an optional named query.",
    "lines": [
      {
        "code": "def main():",
        "explanation": "Defines the command-line entry function."
      },
      {
        "code": "parser = argparse.ArgumentParser()",
        "explanation": "Creates the argument parser."
      },
      {
        "code": "parser.add_argument(\"action\", choices=[\"init\", \"query\"])",
        "explanation": "Restricts the operation to init or query."
      },
      {
        "code": "parser.add_argument(\"database\", type=Path)",
        "explanation": "Reads a filesystem path as a Path object."
      },
      {
        "code": "parser.add_argument(\"name\", nargs=\"?\", choices=QUERIES)",
        "explanation": "Accepts one optional approved query name."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the arguments supplied in the terminal."
      }
    ],
    "interview": {
      "question": "Why restrict the query name to choices?",
      "answer": "It catches unknown examples before SQL execution."
    }
  },
  "step:23": {
    "title": "Dispatch the chosen command",
    "overview": "Use the parsed action to initialize the file or print a query result as JSON. Reject missing or unexpected query names instead of guessing user intent.",
    "lines": [
      {
        "code": "if args.action == \"init\":",
        "explanation": "Checks whether the init action was requested."
      },
      {
        "code": "if args.name is not None:",
        "explanation": "Checks for an unexpected query name."
      },
      {
        "code": "parser.error(\"init does not take a query name\")",
        "explanation": "Reports invalid usage."
      },
      {
        "code": "initialize(args.database)",
        "explanation": "Runs the initialization function."
      },
      {
        "code": "print(\"Database initialized.\")",
        "explanation": "Prints a success message."
      },
      {
        "code": "elif args.name is None:",
        "explanation": "Detects a query without a name."
      },
      {
        "code": "parser.error(\"query requires a name\")",
        "explanation": "Reports the missing name."
      }
    ],
    "interview": {
      "question": "Why return JSON instead of printing raw tuples?",
      "answer": "JSON gives downstream tools a consistent structured format."
    }
  },
  "step:24": {
    "title": "Print query output and run the entry point",
    "overview": "Finally, handle the valid query case and call the entry point only when Python runs this file as the main script, not when tests import it.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Handles a valid query request."
      },
      {
        "code": "print(json.dumps(query(args.database, args.name)))",
        "explanation": "Serializes query results as JSON."
      },
      {
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether this file is executed directly."
      },
      {
        "code": "main()",
        "explanation": "Starts the command-line program."
      }
    ],
    "interview": {
      "question": "What does the main guard prevent?",
      "answer": "It prevents command-line parsing from running when tests import the module."
    }
  },
  "step:25": {
    "title": "Inspect the project files",
    "overview": "The core project is built. Check that the three source files exist in this folder before running any commands that create or query the database.",
    "lines": [
      {
        "code": "find . -maxdepth 1 -type f",
        "explanation": "Lists only the files directly inside the project directory."
      }
    ],
    "interview": {
      "question": "What does find do here?",
      "answer": "It discovers files matching the supplied path and options."
    }
  },
  "step:26": {
    "title": "Initialize the SQLite database",
    "overview": "Execute the initialization program using a new database filename. Python now creates the file, runs the schema and inserts our four fictional employee records.",
    "lines": [
      {
        "code": "python database.py init sample.db",
        "explanation": "Creates the sample database on disk."
      }
    ],
    "interview": {
      "question": "When is sample.db created?",
      "answer": "When the initialization function opens the new file and executes the schema."
    }
  },
  "step:27": {
    "title": "Read employee records",
    "overview": "The database is populated. Execute the first named query and inspect returned columns and rows to confirm that Python can retrieve data in identifier order.",
    "lines": [
      {
        "code": "python database.py query sample.db employees",
        "explanation": "Reads employees through the approved query."
      }
    ],
    "interview": {
      "question": "What determines the order of returned employee rows?",
      "answer": "The ORDER BY id clause."
    }
  },
  "step:28": {
    "title": "Filter by department",
    "overview": "Now use the department query to join both tables and filter Engineering. Notice how the output contains the human-readable department instead of only an identifier.",
    "lines": [
      {
        "code": "python database.py query sample.db department",
        "explanation": "Returns matching Engineering employees."
      }
    ],
    "interview": {
      "question": "How is Engineering supplied to SQLite?",
      "answer": "As a bound parameter, not SQL text."
    }
  },
  "step:29": {
    "title": "Calculate department averages",
    "overview": "Run the final example to calculate an average salary for each department. Compare the aggregate rows with the four original employee rows from the first query.",
    "lines": [
      {
        "code": "python database.py query sample.db average",
        "explanation": "Returns the calculated average for each department."
      }
    ],
    "interview": {
      "question": "Why are there two rows instead of four?",
      "answer": "GROUP BY produces one aggregate row per department."
    }
  },
  "file:test_database.py": {
    "title": "Create test_database.py",
    "overview": "The three example queries work from a terminal. Add automated tests that create fresh temporary databases and verify both correct results and important failure behavior.",
    "lines": [
      {
        "code": "touch test_database.py",
        "explanation": "Creates an empty file for the next source edits."
      }
    ],
    "interview": {
      "question": "Why use a temporary database in tests?",
      "answer": "It isolates tests from personal or previously created database files."
    }
  },
  "step:31": {
    "title": "Prepare independent database tests",
    "overview": "Import Python’s built-in testing tools and our database helpers. The test class will construct an isolated database for every test so outcomes are reproducible.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Uses SQLite for exception and constraint checks."
      },
      {
        "code": "import tempfile",
        "explanation": "Creates isolated temporary directories."
      },
      {
        "code": "import unittest",
        "explanation": "Provides the Python testing framework."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Handles filesystem paths."
      },
      {
        "code": "from database import initialize, query",
        "explanation": "Imports the two functions under test."
      },
      {
        "code": "class DatabaseTests(unittest.TestCase):",
        "explanation": "Defines a group of automated test cases."
      }
    ],
    "interview": {
      "question": "Is an external testing package needed?",
      "answer": "No, unittest is part of the standard library."
    }
  },
  "step:32": {
    "title": "Initialize a fresh fixture for each test",
    "overview": "Each test starts with a newly created database in a unique temporary directory. Register cleanup so its files are removed automatically once the test finishes.",
    "lines": [
      {
        "code": "def setUp(self):",
        "explanation": "Runs before each test method."
      },
      {
        "code": "self.temp = tempfile.TemporaryDirectory()",
        "explanation": "Creates a unique temporary directory."
      },
      {
        "code": "self.addCleanup(self.temp.cleanup)",
        "explanation": "Registers automatic cleanup."
      },
      {
        "code": "self.path = Path(self.temp.name) / \"test.db\"",
        "explanation": "Constructs a database filename inside it."
      },
      {
        "code": "initialize(self.path)",
        "explanation": "Initializes the fictional dataset."
      }
    ],
    "interview": {
      "question": "When does setUp run?",
      "answer": "Before every individual test method."
    }
  },
  "step:33": {
    "title": "Verify employee rows and columns",
    "overview": "Create a test for the first named query. Check the exact output columns, the number of records, and the first ordered row to verify the contract.",
    "lines": [
      {
        "code": "def test_employees(self):",
        "explanation": "Defines the employee query test."
      },
      {
        "code": "result = query(self.path, \"employees\")",
        "explanation": "Runs the employee query."
      },
      {
        "code": "self.assertEqual(result[\"columns\"], [\"id\", \"name\", \"salary\"])",
        "explanation": "Checks the returned column names."
      },
      {
        "code": "self.assertEqual(len(result[\"rows\"]), 4)",
        "explanation": "Checks that four rows were returned."
      },
      {
        "code": "self.assertEqual(result[\"rows\"][0], (101, \"Maya\", 95000))",
        "explanation": "Checks the first row’s identifier, name and salary."
      }
    ],
    "interview": {
      "question": "Why assert exact output columns?",
      "answer": "Downstream code needs predictable names and ordering."
    }
  },
  "step:34": {
    "title": "Verify the join and filter",
    "overview": "Verify that the join and bound department filter return precisely the two Engineering employees, rather than including employees from Operations or unrelated departments in the result.",
    "lines": [
      {
        "code": "def test_department(self):",
        "explanation": "Defines a test of the filtered query."
      },
      {
        "code": "result = query(self.path, \"department\")",
        "explanation": "Runs the department example."
      },
      {
        "code": "self.assertEqual(result[\"rows\"], [",
        "explanation": "Compares the returned list with expected rows."
      },
      {
        "code": "(\"Maya\", \"Engineering\"), (\"Leo\", \"Engineering\")",
        "explanation": "Specifies the two exact Engineering rows."
      },
      {
        "code": "])",
        "explanation": "Closes the assertion."
      }
    ],
    "interview": {
      "question": "What should an exact result test catch?",
      "answer": "Missing, extra, incorrect or misordered rows."
    }
  },
  "step:35": {
    "title": "Verify average salaries",
    "overview": "Check that SQL computes the average values correctly for each department. The expected results are independently calculated from the known sample salaries rather than copied blindly.",
    "lines": [
      {
        "code": "def test_average(self):",
        "explanation": "Defines a test for grouped averages."
      },
      {
        "code": "result = query(self.path, \"average\")",
        "explanation": "Runs the average salary query."
      },
      {
        "code": "self.assertEqual(result[\"rows\"], [",
        "explanation": "Compares rows to known expected values."
      },
      {
        "code": "(\"Engineering\", 88500.0), (\"Operations\", 70000.0)",
        "explanation": "Specifies both expected department averages."
      },
      {
        "code": "])",
        "explanation": "Closes the assertion."
      }
    ],
    "interview": {
      "question": "How is Engineering average calculated?",
      "answer": "Add 95000 and 82000, then divide by two."
    }
  },
  "step:36": {
    "title": "Reject accidental reinitialization",
    "overview": "The database already exists when this test starts. Verify that initializing it a second time raises an error instead of modifying the original fixture unexpectedly.",
    "lines": [
      {
        "code": "def test_existing_file(self):",
        "explanation": "Defines the existing database failure test."
      },
      {
        "code": "with self.assertRaises(FileExistsError):",
        "explanation": "Expects the file-exists exception."
      },
      {
        "code": "initialize(self.path)",
        "explanation": "Attempts to initialize the existing file."
      }
    ],
    "interview": {
      "question": "What does assertRaises check?",
      "answer": "That executing a block raises the specified exception."
    }
  },
  "step:37": {
    "title": "Reject missing databases and unknown queries",
    "overview": "Cover two failure cases before declaring the foundation complete: a missing database cannot be queried read-only, and a name outside our approved dictionary cannot be executed.",
    "lines": [
      {
        "code": "def test_missing_file(self):",
        "explanation": "Defines the missing file test."
      },
      {
        "code": "with self.assertRaises(sqlite3.OperationalError):",
        "explanation": "Expects an SQLite operational error."
      },
      {
        "code": "query(Path(self.temp.name) / \"absent.db\", \"employees\")",
        "explanation": "Attempts a read-only query on a nonexistent database."
      },
      {
        "code": "def test_unknown_query(self):",
        "explanation": "Defines a test for a query outside the catalog."
      },
      {
        "code": "with self.assertRaises(KeyError):",
        "explanation": "Expects an unknown-key exception."
      },
      {
        "code": "query(self.path, \"unapproved\")",
        "explanation": "Attempts an unapproved query name."
      }
    ],
    "interview": {
      "question": "Why test invalid requests?",
      "answer": "They confirm errors are reported rather than silently producing misleading results."
    }
  },
  "step:38": {
    "title": "Run the real automated tests",
    "overview": "Run all tests against temporary SQLite databases using standard unittest. Confirm correct rows, aggregate results and error cases before presenting the completed mini-project output.",
    "lines": [
      {
        "code": "python -m unittest discover -v",
        "explanation": "Discovers and runs every automated test."
      }
    ],
    "interview": {
      "question": "How many tests must pass here?",
      "answer": "All six tests must pass."
    }
  },
  "step:39": {
    "title": "Inspect the completed database interaction",
    "overview": "The database is initialized, queries are verified, and results are ready to inspect. Open the Database Lab to compare captured columns and rows with each statement.",
    "lines": [],
    "interview": {
      "question": "Is the browser running Python?",
      "answer": "No. Its results are captured from real local Python execution."
    }
  },
  "step:40": {
    "title": "Learning and confidence checklist",
    "overview": "Review the implementation and mark only the skills you can reproduce without assistance. Return to a teaching step to practice any skill that remains unclear.",
    "lines": [],
    "interview": {
      "question": "What does this checklist measure?",
      "answer": "Your own reported confidence, not measured mastery."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — build a database foundation",
    "intro": "Build a fictional employee database with Python and SQLite, initialize related tables, then run three approved SQL examples through a read-only connection. This is the foundation for a later agent that must query real data reliably.",
    "sections": [
      {
        "title": "Problem and flow",
        "text": "An assistant will eventually ask the database questions. First, create a real SQLite database with linked tables and learn how Python obtains exact rows."
      },
      {
        "title": "Prerequisites",
        "text": "Basic Python syntax is helpful. Use Python 3.12 and Bash or Git Bash on your machine; no package installation, model API, or external database server is required. The browser is a teaching replay with captured SQLite outputs, not a live Python runtime."
      },
      {
        "title": "Learning roadmap",
        "text": "Set up the workspace and Python. → Create tables with a foreign key. → Seed a small fictional dataset. → Build Python initialization and read-only query functions. → Execute queries and verify results with automated tests."
      }
    ],
    "interview": {
      "question": "Why build database execution before adding an LLM?",
      "answer": "An agent needs a database and a reliable execution contract before it can generate queries."
    }
  }
};
