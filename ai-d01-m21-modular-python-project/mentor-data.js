window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your workspace",
    "overview": "Locate your practice directory before creating the project. This matters because relative paths are interpreted from the current directory unless we explicitly choose another base.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "How do you discover your current directory?",
      "answer": "Run pwd in Bash."
    }
  },
  "step:2": {
    "title": "Create a separate project",
    "overview": "Unlike our first single-file application, this project will have a structured source directory and tests. Start by creating an empty directory for those files.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m21-modular-python-project",
        "explanation": "Creates the named project directory."
      }
    ],
    "interview": {
      "question": "Why isolate each mini-project in its own directory?",
      "answer": "Its code, dependencies and test artifacts do not mix with other projects."
    }
  },
  "step:3": {
    "title": "Enter the project",
    "overview": "The directory now exists. Move into it before making any files because the project commands and configuration paths in this lesson start from here.",
    "lines": [
      {
        "code": "cd ai-d01-m21-modular-python-project",
        "explanation": "Changes the working directory."
      }
    ],
    "interview": {
      "question": "Does mkdir also move you into a folder?",
      "answer": "No, use cd to enter it."
    }
  },
  "step:4": {
    "title": "Check the Python version",
    "overview": "Confirm the interpreter before installing libraries. We require Python 3.12 in this lesson so the learner and test environment use the same supported minor version.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Reports the current Python interpreter version."
      }
    ],
    "interview": {
      "question": "Why specify a Python version range?",
      "answer": "It prevents running the project with an unsupported interpreter version."
    }
  },
  "step:5": {
    "title": "Check the uv version",
    "overview": "Check that uv is installed before managing dependencies. It resolves versions, writes a lockfile, creates a virtual environment and runs installed project commands.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What does uv manage here?",
      "answer": "Python environments, dependency resolution, package installation and command execution."
    }
  },
  "step:6": {
    "title": "Create the source directory",
    "overview": "Our package will live inside src instead of at the repository root. This makes package imports depend on installing the project rather than incidental directory visibility.",
    "lines": [
      {
        "code": "mkdir -p src/prompt_formatter",
        "explanation": "Creates the src layout and package directory."
      }
    ],
    "interview": {
      "question": "Why use a src layout?",
      "answer": "It helps prevent accidental imports from an uninstalled project root."
    }
  },
  "step:7": {
    "title": "Create the test directory",
    "overview": "Separate implementation from tests so that automated checks exercise the public package interface. Later we will run pytest independently of the current working directory.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the separate directory for tests."
      }
    ],
    "interview": {
      "question": "What is stored in tests rather than src?",
      "answer": "Automated checks and fixtures, rather than production code."
    }
  },
  "file:pyproject.toml": {
    "title": "Create the project metadata file",
    "overview": "A Python project needs metadata before uv can install it. Create an empty pyproject.toml to describe our package, Python version and build configuration.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What is pyproject.toml?",
      "answer": "A standard configuration file for Python project metadata and tooling."
    }
  },
  "step:9": {
    "title": "Declare the build backend",
    "overview": "The build system tells uv how to turn the source directory into an installable package. Pin the backend so isolated builds use a known version.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts the build-system table."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the build dependency to a specific version."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects setuptools as the build backend."
      }
    ],
    "interview": {
      "question": "What performs the actual package build?",
      "answer": "The configured setuptools build backend."
    }
  },
  "step:10": {
    "title": "Declare the package identity",
    "overview": "Next record the distribution name and version. The supported interpreter range stays within Python 3.12, and the package itself needs no third-party runtime library.",
    "lines": [
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Starts the project metadata table."
      },
      {
        "line": 6,
        "code": "name = \"prompt-formatter\"",
        "explanation": "Names the installed distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Sets the initial package version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts support to Python 3.12."
      },
      {
        "line": 9,
        "code": "dependencies = []",
        "explanation": "Declares no external runtime dependencies."
      }
    ],
    "interview": {
      "question": "Is the distribution name identical to the import name?",
      "answer": "Not necessarily; prompt-formatter is the distribution and prompt_formatter is the import package."
    }
  },
  "step:11": {
    "title": "Declare an installed CLI command",
    "overview": "A script entry point connects a terminal command to a callable inside an installed package. We will implement the target function after declaring this stable interface.",
    "lines": [
      {
        "line": 11,
        "code": "[project.scripts]",
        "explanation": "Starts the console-script entry point table."
      },
      {
        "line": 12,
        "code": "prompt-format = \"prompt_formatter.cli:main\"",
        "explanation": "Maps prompt-format to the main callable in the CLI module."
      }
    ],
    "interview": {
      "question": "How does the terminal know what prompt-format runs?",
      "answer": "The installed project creates a script that invokes the declared module and callable."
    }
  },
  "step:12": {
    "title": "Declare the src layout",
    "overview": "Setuptools needs to discover our package in the source directory. Declare that location rather than relying on Python discovering modules in the current working directory.",
    "lines": [
      {
        "line": 14,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Configures setuptools package discovery."
      },
      {
        "line": 15,
        "code": "where = [\"src\"]",
        "explanation": "Searches for packages inside the src directory."
      }
    ],
    "interview": {
      "question": "What directory does the build backend search for packages?",
      "answer": "It searches src as specified by the package discovery configuration."
    }
  },
  "step:13": {
    "title": "Pin the test dependency",
    "overview": "The app requires no third-party runtime packages, but our development environment needs pytest. Pin its direct version and later let uv lock its transitive dependencies.",
    "lines": [
      {
        "line": 17,
        "code": "[dependency-groups]",
        "explanation": "Starts the development dependency groups."
      },
      {
        "line": 18,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for repeatable development and testing."
      }
    ],
    "interview": {
      "question": "Why separate pytest from runtime dependencies?",
      "answer": "Users of the CLI do not need its test framework to run the program."
    }
  },
  "file:src/prompt_formatter/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Python needs a package directory that can be imported under its own name. The initializer marks this package and exposes its small public version identifier.",
    "lines": [
      {
        "code": "touch src/prompt_formatter/__init__.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What is the role of __init__.py?",
      "answer": "It initializes an ordinary Python package when imported."
    }
  },
  "step:15": {
    "title": "Expose the package version",
    "overview": "Store a small version identifier now. We will import it from a different directory after installation to demonstrate that Python resolves the installed package correctly.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the public package version string."
      }
    ],
    "interview": {
      "question": "What can an import and version check demonstrate?",
      "answer": "The package is importable and exposes the intended version."
    }
  },
  "file:src/prompt_formatter/formatter.py": {
    "title": "Create the formatting module",
    "overview": "The first application placed its logic in a single file. Here we isolate the deterministic text formatting operation so it can be imported and tested independently.",
    "lines": [
      {
        "code": "touch src/prompt_formatter/formatter.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Why separate formatting from the CLI?",
      "answer": "A pure function is easier to reuse and test without parsing terminal arguments."
    }
  },
  "step:17": {
    "title": "Define the formatter and validate input",
    "overview": "Define a reusable function with typed text inputs. Trim the prompt, reject empty records explicitly, and return a labeled record without talking to a language model.",
    "lines": [
      {
        "line": 1,
        "code": "def format_record(prompt: str, model: str) -> str:",
        "explanation": "Declares the function and expected input/output types."
      },
      {
        "line": 2,
        "code": "prompt = prompt.strip()",
        "explanation": "Removes surrounding whitespace from the prompt."
      },
      {
        "line": 3,
        "code": "if not prompt:",
        "explanation": "Detects an empty normalized prompt."
      },
      {
        "line": 4,
        "code": "raise ValueError(\"Prompt cannot be empty.\")",
        "explanation": "Raises a controlled validation exception."
      },
      {
        "line": 5,
        "code": "return f\"[{model}] {prompt}\"",
        "explanation": "Returns the normalized prompt with the model label."
      }
    ],
    "interview": {
      "question": "Does this formatter generate text using a language model?",
      "answer": "No. It only normalizes and labels the supplied prompt."
    }
  },
  "file:src/prompt_formatter/config.py": {
    "title": "Create the configuration module",
    "overview": "Formatting needs a model label but should not hardcode that setting inside the formatting function. Create a separate module responsible for selecting and validating the model.",
    "lines": [
      {
        "code": "touch src/prompt_formatter/config.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Why separate configuration from formatting?",
      "answer": "Configuration can change independently of the reusable logic."
    }
  },
  "step:19": {
    "title": "Import configuration tools",
    "overview": "Python already includes tools for environment variables, TOML configuration and filesystem paths. Import only those tools so the configuration module requires no third-party runtime dependencies.",
    "lines": [
      {
        "line": 1,
        "code": "import os",
        "explanation": "Provides access to process environment variables."
      },
      {
        "line": 2,
        "code": "import tomllib",
        "explanation": "Reads TOML configuration with the standard library."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Provides filesystem path objects."
      }
    ],
    "interview": {
      "question": "Do we need an extra library to read TOML on Python 3.12?",
      "answer": "No. tomllib is included in the standard library."
    }
  },
  "step:20": {
    "title": "Read the environment override",
    "overview": "Choose the environment value first when present. Otherwise read the model from the supplied TOML file; this explicit priority permits deployment overrides without editing source.",
    "lines": [
      {
        "line": 6,
        "code": "def load_model(config_path: Path) -> str:",
        "explanation": "Defines a function accepting an explicit configuration path."
      },
      {
        "line": 7,
        "code": "model = os.getenv(\"FORMAT_MODEL\")",
        "explanation": "Reads FORMAT_MODEL from the process environment."
      },
      {
        "line": 8,
        "code": "if model is None:",
        "explanation": "Falls back only when the variable is absent."
      },
      {
        "line": 9,
        "code": "with config_path.open(\"rb\") as handle:",
        "explanation": "Opens the selected TOML file in binary mode."
      },
      {
        "line": 10,
        "code": "model = tomllib.load(handle).get(\"model\")",
        "explanation": "Parses the file and retrieves the model setting."
      }
    ],
    "interview": {
      "question": "Which setting wins if both environment and TOML specify a model?",
      "answer": "The environment variable wins whenever it is present."
    }
  },
  "step:21": {
    "title": "Reject invalid configuration",
    "overview": "The model may be missing from the file or may contain only spaces. Validate its type and contents before handing it to the formatter.",
    "lines": [
      {
        "line": 11,
        "code": "if not isinstance(model, str) or not model.strip():",
        "explanation": "Rejects missing, nontext, or blank settings."
      },
      {
        "line": 12,
        "code": "raise ValueError(\"Model must be nonempty text.\")",
        "explanation": "Raises a clear configuration validation error."
      },
      {
        "line": 13,
        "code": "return model.strip()",
        "explanation": "Returns a normalized model name."
      }
    ],
    "interview": {
      "question": "Why does an empty environment override fail instead of falling back?",
      "answer": "An explicitly supplied but invalid setting should be noticed, not silently ignored."
    }
  },
  "file:config.toml": {
    "title": "Create the local configuration file",
    "overview": "Create a small TOML file for the default fake model name. It contains ordinary settings rather than credentials, and every example can run completely offline.",
    "lines": [
      {
        "code": "touch config.toml",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Where is the ordinary default stored?",
      "answer": "In config.toml, separate from source code."
    }
  },
  "step:23": {
    "title": "Set the local model label",
    "overview": "Set a deterministic demonstration label, not an actual provider model. All output and tests can now use a known value with no service access.",
    "lines": [
      {
        "line": 1,
        "code": "model = \"demo-model\"",
        "explanation": "Stores the default model label in TOML."
      }
    ],
    "interview": {
      "question": "Is demo-model an API credential?",
      "answer": "No. It is an arbitrary local display label."
    }
  },
  "file:.env.example": {
    "title": "Create an environment template",
    "overview": "Environment settings are process values, not Python constants. Create a template indicating which variable may be provided, without placing private values or credentials in version control.",
    "lines": [
      {
        "code": "touch .env.example",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What is the purpose of .env.example?",
      "answer": "It documents a safe example of a supported setting."
    }
  },
  "step:25": {
    "title": "Document the environment variable",
    "overview": "Record a harmless example of the override variable. This file is documentation: the program does not automatically load it, and our examples set the variable explicitly.",
    "lines": [
      {
        "line": 1,
        "code": "FORMAT_MODEL=demo-model",
        "explanation": "Shows the supported environment variable and a fake value."
      }
    ],
    "interview": {
      "question": "Does this file automatically populate os.getenv?",
      "answer": "No. Set FORMAT_MODEL in the shell or process environment explicitly."
    }
  },
  "file:prompts.txt": {
    "title": "Create the local input file",
    "overview": "A fixture is a controlled input used to reproduce behavior. Create a plain text file containing prompt records so the CLI can demonstrate success and rejection.",
    "lines": [
      {
        "code": "touch prompts.txt",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What is the purpose of a local input fixture?",
      "answer": "It provides repeatable input without accessing external services."
    }
  },
  "step:27": {
    "title": "Add one valid record and one blank record",
    "overview": "Each line is one record, including the empty second line. Our CLI will preserve that blank record so validation can report its exact position.",
    "lines": [
      {
        "line": 1,
        "code": "Explain Python modules",
        "explanation": "Adds a valid prompt; the following empty line is the invalid record."
      }
    ],
    "interview": {
      "question": "Why retain the blank line in this fixture?",
      "answer": "It deliberately exercises the invalid-record behavior."
    }
  },
  "file:src/prompt_formatter/cli.py": {
    "title": "Create the CLI module",
    "overview": "Our formatting and configuration functions exist independently. Create the module that connects them to command-line inputs and terminal outputs, without embedding model or formatting rules again.",
    "lines": [
      {
        "code": "touch src/prompt_formatter/cli.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What boundary does the CLI module handle?",
      "answer": "It translates terminal arguments and file contents into function calls."
    }
  },
  "step:29": {
    "title": "Import the application modules",
    "overview": "Import the argument parser and path helpers, then the two sibling modules through package-relative imports. These imports work when the installed package is invoked.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports command-line parsing utilities."
      },
      {
        "line": 2,
        "code": "import sys",
        "explanation": "Provides standard error output."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path objects."
      },
      {
        "line": 5,
        "code": "from .config import load_model",
        "explanation": "Imports the configuration function from the same package."
      },
      {
        "line": 6,
        "code": "from .formatter import format_record",
        "explanation": "Imports the formatting function from the same package."
      }
    ],
    "interview": {
      "question": "What does the leading dot in .config mean?",
      "answer": "Import config relative to the current package."
    }
  },
  "step:30": {
    "title": "Read explicit CLI paths",
    "overview": "Declare the installed entry point and its two required file paths. A relative path resolves from the caller’s working directory, while an absolute path works independently.",
    "lines": [
      {
        "line": 9,
        "code": "def main() -> int:",
        "explanation": "Declares the entry point with an integer exit status."
      },
      {
        "line": 10,
        "code": "parser = argparse.ArgumentParser(description=\"Format local prompt records.\")",
        "explanation": "Constructs an argument parser and help description."
      },
      {
        "line": 11,
        "code": "parser.add_argument(\"--input\", required=True, type=Path)",
        "explanation": "Requires the path to the input file."
      },
      {
        "line": 12,
        "code": "parser.add_argument(\"--config\", required=True, type=Path)",
        "explanation": "Requires the path to the configuration file."
      },
      {
        "line": 13,
        "code": "args = parser.parse_args()",
        "explanation": "Parses the terminal arguments."
      }
    ],
    "interview": {
      "question": "Why use explicit file paths instead of assuming the source directory?",
      "answer": "A user can run the installed command from any directory."
    }
  },
  "step:31": {
    "title": "Handle missing files and configuration",
    "overview": "Read the selected configuration and input file inside one guarded operation. Invalid settings or inaccessible files should produce a clear terminal error instead of a traceback.",
    "lines": [
      {
        "line": 14,
        "code": "try:",
        "explanation": "Starts the protected file-reading operation."
      },
      {
        "line": 15,
        "code": "model = load_model(args.config)",
        "explanation": "Resolves the configured model label."
      },
      {
        "line": 16,
        "code": "records = args.input.read_text(encoding=\"utf-8\").splitlines()",
        "explanation": "Reads text and splits it into individual prompt records."
      },
      {
        "line": 17,
        "code": "except (OSError, ValueError) as error:",
        "explanation": "Catches filesystem errors and invalid configuration."
      },
      {
        "line": 18,
        "code": "print(f\"Error: {error}\", file=sys.stderr)",
        "explanation": "Prints the failure to standard error."
      },
      {
        "line": 19,
        "code": "return 1",
        "explanation": "Returns a nonzero status to indicate failure."
      }
    ],
    "interview": {
      "question": "Which output stream receives file and configuration errors?",
      "answer": "Standard error, so regular formatted records remain separate."
    }
  },
  "step:32": {
    "title": "Process one record at a time",
    "overview": "Process every record independently and keep its original line number. A blank record reports a controlled error while other valid records still produce normal output.",
    "lines": [
      {
        "line": 20,
        "code": "status = 0",
        "explanation": "Starts with a success exit status."
      },
      {
        "line": 21,
        "code": "for number, prompt in enumerate(records, start=1):",
        "explanation": "Iterates over records with one-based line numbers."
      },
      {
        "line": 22,
        "code": "try:",
        "explanation": "Guards formatting of the current record."
      },
      {
        "line": 23,
        "code": "print(format_record(prompt, model))",
        "explanation": "Prints the normalized valid record."
      },
      {
        "line": 24,
        "code": "except ValueError as error:",
        "explanation": "Catches the formatter validation error."
      },
      {
        "line": 25,
        "code": "print(f\"Record {number}: {error}\", file=sys.stderr)",
        "explanation": "Reports the record number and error on stderr."
      },
      {
        "line": 26,
        "code": "status = 1",
        "explanation": "Remembers that at least one record failed."
      },
      {
        "line": 27,
        "code": "return status",
        "explanation": "Returns the final success or failure status."
      }
    ],
    "interview": {
      "question": "Why continue after a bad record?",
      "answer": "Other valid records can still be formatted, while the exit status records the failure."
    }
  },
  "step:33": {
    "title": "Generate the dependency lock",
    "overview": "We have pinned direct dependencies and completed the package interface. Generate the lockfile so collaborators can reproduce the resolved dependency graph instead of silently updating packages.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves dependencies and writes uv.lock."
      }
    ],
    "interview": {
      "question": "How is uv.lock different from pyproject.toml?",
      "answer": "It records the resolved dependency graph rather than only the requested requirements."
    }
  },
  "step:34": {
    "title": "Install into a fresh environment",
    "overview": "Synchronize the environment using the committed lockfile. The locked flag prevents uv from modifying the resolution, and the installed package provides the new terminal command.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Creates or updates the isolated environment using the existing lockfile."
      }
    ],
    "interview": {
      "question": "What does --locked prevent?",
      "answer": "It refuses to change an outdated lockfile during synchronization."
    }
  },
  "step:35": {
    "title": "Check installed package and version",
    "overview": "Import the installed package and print its version using the environment managed by uv. This confirms Python can locate the package without a custom PYTHONPATH.",
    "lines": [
      {
        "code": "uv run --locked python -c \"import prompt_formatter; print(prompt_formatter.__version__)\"",
        "explanation": "Runs Python inside the locked environment and checks the import."
      }
    ],
    "interview": {
      "question": "Why not add src to PYTHONPATH manually?",
      "answer": "Installation should make the package importable through normal Python import resolution."
    }
  },
  "step:36": {
    "title": "Run both local prompt records",
    "overview": "Run the installed command against both input records. Observe that the valid record is formatted, the empty record reports its line number, and the process fails appropriately.",
    "lines": [
      {
        "code": "uv run --locked prompt-format --input prompts.txt --config config.toml",
        "explanation": "Runs the installed entry point with the local input and configuration paths."
      }
    ],
    "interview": {
      "question": "Why is this command expected to exit with status one?",
      "answer": "One record failed validation even though the valid record was processed."
    }
  },
  "step:37": {
    "title": "Override the model in the shell",
    "overview": "Use a temporary environment override without editing the TOML file. The result illustrates configuration precedence while preserving the same validation behavior for the blank record.",
    "lines": [
      {
        "code": "FORMAT_MODEL=override-demo uv run --locked prompt-format --input prompts.txt --config config.toml",
        "explanation": "Sets a model label for this command only and runs the formatter."
      }
    ],
    "interview": {
      "question": "Does this override edit config.toml?",
      "answer": "No. It supplies a process environment value for this invocation."
    }
  },
  "file:tests/test_prompt_formatter.py": {
    "title": "Create the pytest file",
    "overview": "Now the package is installed and the CLI has demonstrated its behavior. Add automated tests against the public functions and command entry point to protect these expectations.",
    "lines": [
      {
        "code": "touch tests/test_prompt_formatter.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "How does pytest discover this file?",
      "answer": "Its filename begins with test_."
    }
  },
  "step:39": {
    "title": "Import test and package tools",
    "overview": "Import pytest and our package functions using their absolute package names. These imports exercise installation rather than reaching directly into the source directory from the tests.",
    "lines": [
      {
        "line": 1,
        "code": "import pytest",
        "explanation": "Imports pytest and its assertion helpers."
      },
      {
        "line": 3,
        "code": "from prompt_formatter.cli import main",
        "explanation": "Imports the installed CLI entry point."
      },
      {
        "line": 4,
        "code": "from prompt_formatter.config import load_model",
        "explanation": "Imports the installed configuration helper."
      },
      {
        "line": 5,
        "code": "from prompt_formatter.formatter import format_record",
        "explanation": "Imports the installed formatting helper."
      }
    ],
    "interview": {
      "question": "Why do these tests import prompt_formatter rather than src.prompt_formatter?",
      "answer": "The installed public package name is prompt_formatter."
    }
  },
  "step:40": {
    "title": "Create an isolated configuration fixture",
    "overview": "Build a reusable fixture in a temporary test directory. Clear the override for predictable config-file tests; pytest automatically restores the real environment when the test ends.",
    "lines": [
      {
        "line": 8,
        "code": "@pytest.fixture",
        "explanation": "Marks this function as a reusable pytest fixture."
      },
      {
        "line": 9,
        "code": "def local_config(tmp_path, monkeypatch):",
        "explanation": "Requests temporary path and environment fixtures."
      },
      {
        "line": 10,
        "code": "monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)",
        "explanation": "Clears the override without failing if absent."
      },
      {
        "line": 11,
        "code": "path = tmp_path / \"config.toml\"",
        "explanation": "Chooses a temporary configuration path."
      },
      {
        "line": 12,
        "code": "path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")",
        "explanation": "Writes a controlled TOML configuration value."
      },
      {
        "line": 13,
        "code": "return path",
        "explanation": "Returns the path for tests."
      }
    ],
    "interview": {
      "question": "Why use tmp_path instead of editing the real config?",
      "answer": "Tests remain isolated, reproducible, and do not modify project files."
    }
  },
  "step:41": {
    "title": "Test prompt normalization and rejection",
    "overview": "Start with the two core formatting outcomes: a normal prompt loses surrounding whitespace and a blank prompt raises a meaningful validation exception rather than producing output.",
    "lines": [
      {
        "line": 16,
        "code": "def test_format_record():",
        "explanation": "Defines a successful formatting test."
      },
      {
        "line": 17,
        "code": "assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"",
        "explanation": "Checks exact normalized text and model label."
      },
      {
        "line": 20,
        "code": "def test_blank_prompt():",
        "explanation": "Defines an invalid prompt test."
      },
      {
        "line": 21,
        "code": "with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):",
        "explanation": "Expects the specific validation error."
      },
      {
        "line": 22,
        "code": "format_record(\"   \", \"demo\")",
        "explanation": "Supplies whitespace-only input."
      }
    ],
    "interview": {
      "question": "What does pytest.raises verify?",
      "answer": "It checks that the tested operation raises the expected exception."
    }
  },
  "step:42": {
    "title": "Test config fallback and override",
    "overview": "Test the configured model using a real temporary TOML file, then override it with an environment variable. Both tests are deterministic because the fixture controls their inputs.",
    "lines": [
      {
        "line": 25,
        "code": "def test_config_file(local_config):",
        "explanation": "Defines the config-file fallback test."
      },
      {
        "line": 26,
        "code": "assert load_model(local_config) == \"fixture-model\"",
        "explanation": "Checks the model read from the fixture."
      },
      {
        "line": 29,
        "code": "def test_config_override(local_config, monkeypatch):",
        "explanation": "Defines the environment precedence test."
      },
      {
        "line": 30,
        "code": "monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")",
        "explanation": "Sets an isolated temporary environment variable."
      },
      {
        "line": 31,
        "code": "assert load_model(local_config) == \"override\"",
        "explanation": "Checks that the override wins and is trimmed."
      }
    ],
    "interview": {
      "question": "What restores the environment after the override test?",
      "answer": "The pytest monkeypatch fixture automatically restores the prior setting."
    }
  },
  "step:43": {
    "title": "Test missing and invalid configuration",
    "overview": "Verify that a missing file fails explicitly and that a blank override is not silently ignored. These tests document exactly what invalid configuration means for callers.",
    "lines": [
      {
        "line": 34,
        "code": "def test_missing_config(local_config):",
        "explanation": "Defines the missing config test."
      },
      {
        "line": 35,
        "code": "with pytest.raises(FileNotFoundError):",
        "explanation": "Expects a filesystem exception."
      },
      {
        "line": 36,
        "code": "load_model(local_config.parent / \"missing.toml\")",
        "explanation": "Attempts to read a nonexistent fixture file."
      },
      {
        "line": 39,
        "code": "def test_invalid_override(local_config, monkeypatch):",
        "explanation": "Defines the invalid environment override test."
      },
      {
        "line": 40,
        "code": "monkeypatch.setenv(\"FORMAT_MODEL\", \" \")",
        "explanation": "Sets the override to whitespace."
      },
      {
        "line": 41,
        "code": "with pytest.raises(ValueError, match=\"Model must be nonempty\"):",
        "explanation": "Expects a meaningful configuration validation error."
      },
      {
        "line": 42,
        "code": "load_model(local_config)",
        "explanation": "Calls the configuration helper with the invalid override."
      }
    ],
    "interview": {
      "question": "Should a blank override be treated as a valid model?",
      "answer": "No. It is present but invalid, so validation rejects it."
    }
  },
  "step:44": {
    "title": "Prepare a mixed-record CLI test",
    "overview": "Prepare a temporary input file and change into its directory. Supply only relative argument paths to demonstrate that they refer to the caller’s current working directory.",
    "lines": [
      {
        "line": 45,
        "code": "def test_mixed_cli(local_config, tmp_path, monkeypatch, capsys):",
        "explanation": "Defines a CLI test with isolated paths and captured output."
      },
      {
        "line": 46,
        "code": "records = tmp_path / \"prompts.txt\"",
        "explanation": "Chooses the temporary records file."
      },
      {
        "line": 47,
        "code": "records.write_text(\" Hello \\n\\n\", encoding=\"utf-8\")",
        "explanation": "Writes one valid record and one empty record."
      },
      {
        "line": 48,
        "code": "monkeypatch.chdir(tmp_path)",
        "explanation": "Changes the test working directory temporarily."
      },
      {
        "line": 49,
        "code": "monkeypatch.setattr(\"sys.argv\", [\"prompt-format\", \"--input\", \"prompts.txt\",",
        "explanation": "Begins replacing the terminal argument list."
      },
      {
        "line": 50,
        "code": "\"--config\", local_config.name])",
        "explanation": "Supplies the config filename relative to that directory."
      }
    ],
    "interview": {
      "question": "What does monkeypatch.chdir let us exercise?",
      "answer": "The command’s behavior when launched from another working directory."
    }
  },
  "step:45": {
    "title": "Assert mixed CLI results",
    "overview": "Execute the CLI function and inspect its output streams. Assert that valid output reaches standard output, validation reaches standard error, and the exit status indicates failure.",
    "lines": [
      {
        "line": 51,
        "code": "assert main() == 1",
        "explanation": "Checks that mixed records return a failing status."
      },
      {
        "line": 52,
        "code": "result = capsys.readouterr()",
        "explanation": "Captures the separate output streams."
      },
      {
        "line": 53,
        "code": "assert result.out == \"[fixture-model] Hello\\n\"",
        "explanation": "Checks exact normal output."
      },
      {
        "line": 54,
        "code": "assert result.err == \"Record 2: Prompt cannot be empty.\\n\"",
        "explanation": "Checks exact line-numbered error output."
      }
    ],
    "interview": {
      "question": "What does capsys capture?",
      "answer": "It captures standard output and standard error for assertions."
    }
  },
  "step:46": {
    "title": "Run pytest from a clean directory",
    "overview": "Run the complete test suite inside the locked environment. Pytest uses temporary directories for input fixtures and the CLI test deliberately changes into an isolated directory.",
    "lines": [
      {
        "code": "PROJECT=\"$(pwd)\"; (cd \"$(mktemp -d)\" && \"$PROJECT/.venv/bin/python\" -m pytest -q \"$PROJECT/tests\")",
        "explanation": "Runs all seven tests with the uv-managed interpreter."
      }
    ],
    "interview": {
      "question": "Why does the CLI test use a temporary working directory?",
      "answer": "It proves that input paths and package imports do not depend on the repository root."
    }
  },
  "step:47": {
    "title": "Inspect the package source files",
    "overview": "Inspect the source layout after the tests complete. The modules remain separate, with clear responsibilities, while the installed package is importable from outside the project root.",
    "lines": [
      {
        "code": "find src/prompt_formatter -maxdepth 1 -type f",
        "explanation": "Lists source module files without descending into caches."
      }
    ],
    "interview": {
      "question": "Are source files and the virtual environment the same thing?",
      "answer": "No. Source defines the app; the virtual environment holds its interpreter and installed dependencies."
    }
  },
  "intro": {
    "title": "Introduction — turn a script into a package",
    "intro": "The first mini-project ran a single Python script. Now turn a small prompt formatter into an installable package that can be imported and run from other directories. No language model is called.",
    "sections": [
      {
        "title": "What are we building?",
        "text": "A tiny installable prompt formatter with separate configuration, formatter and CLI modules."
      },
      {
        "title": "Before writing code",
        "text": "Complete Basic LLM Application first. Use Bash or Git Bash, Python 3.12, uv, and an optional editor. The first environment sync downloads pinned packages; the formatter and tests themselves need no paid API or network. The browser is a static replay, not an execution environment."
      },
      {
        "title": "Learning roadmap",
        "text": "Check Python and uv; create a src layout. → Declare project metadata, environment and CLI. → Build the formatter and configuration module. → Wire the installed CLI and generate uv.lock. → Run automated tests from a clean directory."
      },
      {
        "title": "Quick check",
        "text": "Can you explain why installing a package differs from running a single script?"
      }
    ],
    "interview": {
      "question": "Why turn a single script into a package?",
      "answer": "It exposes reusable importable functions, an installed command, and a repeatable build and test environment."
    }
  },
  "step:48": {
    "title": "Your finished installed prompt formatter",
    "overview": "The package is installed in a locked Python environment and can format records without API calls. Review the genuine terminal outcomes and the controlled invalid record.",
    "lines": [],
    "interview": {
      "question": "What does the installed command return for mixed valid and invalid records?",
      "answer": "It prints valid records, reports the invalid record to stderr, and returns exit status one."
    }
  },
  "step:49": {
    "title": "Learning and confidence checklist",
    "overview": "You have a working local package and automated tests. Mark only the skills you can explain and reproduce independently before moving to typed records and serialization.",
    "lines": [],
    "interview": {
      "question": "What foundation does this project provide for future agent components?",
      "answer": "A modular, installable, configurable and reproducibly tested project structure."
    },
    "review": true
  }
};
