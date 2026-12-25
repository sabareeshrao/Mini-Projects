window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository workspace",
    "overview": "Start in the repository checkout to reuse the earlier installed generator. This new project will add explicit question clarification and conversation state without modifying earlier packages.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the active working directory."
      }
    ],
    "interview": {
      "question": "Why locate the repository before installation?",
      "answer": "The new package resolves prior dependencies through repository-relative paths."
    }
  },
  "step:2": {
    "title": "Create the clarification application",
    "overview": "Create a separate application directory for the new conversation boundary. It will pause ambiguous requests and call the earlier generator only after an explicit resolution.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m06-ambiguous-question-clarification/project",
        "explanation": "Creates the new application directory."
      }
    ],
    "interview": {
      "question": "What responsibility belongs to this project?",
      "answer": "Resolving ambiguity before continuing draft generation."
    }
  },
  "step:3": {
    "title": "Enter the application directory",
    "overview": "Enter this independent application directory before creating configuration and source. Subsequent local commands use this directory unless the lesson specifically returns to the repository root.",
    "lines": [
      {
        "code": "cd ai-d04-m06-ambiguous-question-clarification/project",
        "explanation": "Changes the working directory."
      }
    ],
    "interview": {
      "question": "Where will a relative session JSON file be created?",
      "answer": "In the current application directory."
    }
  },
  "step:4": {
    "title": "Confirm Python 3.12",
    "overview": "Confirm the interpreter shared by the completed glossary, schema linker and SQL generator. The new state contract will use the same strict typed validation library.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the interpreter version."
      }
    ],
    "interview": {
      "question": "Which minor Python release is supported?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Confirm the tested package manager",
    "overview": "Check the version of uv before resolving the installed dependencies. The previous generator and its transitive packages will be versioned through the new independent lockfile.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the package manager version."
      }
    ],
    "interview": {
      "question": "What does uv sync install?",
      "answer": "The new distribution and its resolved dependencies."
    }
  },
  "step:6": {
    "title": "Create source directory",
    "overview": "Create the importable source directory for this application. Separate supported clarification choices, conversation state, orchestration and adapters so each responsibility remains understandable to a beginner.",
    "lines": [
      {
        "code": "mkdir -p src/sql_clarify",
        "explanation": "Creates the source package folder."
      }
    ],
    "interview": {
      "question": "Why separate conversation state from fixture responses?",
      "answer": "The same state machine should work with both fixtures and a real model."
    }
  },
  "step:7": {
    "title": "Create regression test directory",
    "overview": "Create a dedicated test directory before implementing conversation transitions. The suite will read the actual prior benchmark and verify no generated SQL is executed during clarification.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the independent test directory."
      }
    ],
    "interview": {
      "question": "Which previous dataset supplies the ambiguous benchmark cases?",
      "answer": "D04-M02's actual 30-question Chinook gold dataset."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package metadata",
    "overview": "Create the configuration file before adding its build and dependency information. The completed SQL generator is the main dependency rather than a copied replacement pipeline.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What information belongs in pyproject.toml?",
      "answer": "Package metadata, dependencies, build settings and console entry points."
    }
  },
  "step:9": {
    "title": "Choose the existing build backend",
    "overview": "Begin with the same pinned setuptools backend used by the previous Python projects. This keeps installing the conversation application consistent with the earlier learning environment.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts build-system settings."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the established setuptools version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      }
    ],
    "interview": {
      "question": "Which backend builds the distribution?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:10": {
    "title": "Pin the real previous generation and validation packages",
    "overview": "Name the independent clarification distribution and declare direct runtime dependencies. The actual prior generator, schema linker, glossary and shared validation contracts remain separate installed packages.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts distribution metadata."
      },
      {
        "code": "name = \"sql-clarify\"",
        "explanation": "Names the new package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Declares the first version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires the established Python release."
      },
      {
        "code": "dependencies = [",
        "explanation": "Starts the runtime requirements."
      },
      {
        "code": "\"sql-draft==0.1.0\", \"schema-link==0.1.0\", \"business-glossary==0.1.0\",",
        "explanation": "Pins the real generation, linking and glossary packages."
      },
      {
        "code": "\"structured-output-generator==0.1.0\", \"prompt-controls==0.1.0\", \"pydantic==2.12.5\",",
        "explanation": "Pins the existing strict output, message and validation packages."
      },
      {
        "code": "]",
        "explanation": "Closes the dependency list."
      }
    ],
    "interview": {
      "question": "Why depend on sql-draft rather than recreate SQL generation?",
      "answer": "It preserves the already tested generation interface and no-execution boundary."
    }
  },
  "step:11": {
    "title": "Resolve the previous components from the repository",
    "overview": "Specify where uv finds the earlier installed packages and their transitive dependencies. We will verify actual imports and invoke the real generation function during resumed requests.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local package source mappings."
      },
      {
        "code": "sql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }",
        "explanation": "Locates the actual prior SQL generator."
      },
      {
        "code": "schema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }",
        "explanation": "Locates the existing schema linker."
      },
      {
        "code": "business-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }",
        "explanation": "Locates the canonical glossary."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Locates the strict schema configuration."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates the prior message and reply interfaces."
      },
      {
        "code": "chinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }",
        "explanation": "Resolves the official Chinook dependency."
      },
      {
        "code": "store-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }",
        "explanation": "Resolves the read-only SQLite connector."
      }
    ],
    "interview": {
      "question": "How does the new package obtain the existing generator source?",
      "answer": "Through the local path dependency on the prior project."
    }
  },
  "step:12": {
    "title": "Register the installed conversation command",
    "overview": "Add a console script for starting and resuming a clarification session. Source discovery locates the new package and pytest is available in the development environment.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts the console script mapping."
      },
      {
        "code": "sql-clarify = \"sql_clarify.cli:main\"",
        "explanation": "Registers the installed command."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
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
      "question": "What Python function does sql-clarify call?",
      "answer": "sql_clarify.cli.main."
    }
  },
  "file:src/sql_clarify/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Create the empty initializer before adding the package version. Later projects can import the bounded clarification state interface without altering the previous generator or glossary.",
    "lines": [
      {
        "code": "touch src/sql_clarify/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why use a distinct package?",
      "answer": "Conversation state is a separate responsibility from SQL drafting."
    }
  },
  "step:14": {
    "title": "Expose the clarification package version",
    "overview": "Declare a version for this new public interface. Downstream graph integration can require this package explicitly while previous source and replay histories remain unchanged.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Declares the new package version."
      }
    ],
    "interview": {
      "question": "What version identifies this implementation?",
      "answer": "0.1.0."
    }
  },
  "file:src/sql_clarify/rules.py": {
    "title": "Create explicit clarification rules",
    "overview": "Before implementing the state machine, define bounded recognized ambiguous questions. Each offered answer will map to a fully specified question using existing business glossary terms.",
    "lines": [
      {
        "code": "touch src/sql_clarify/rules.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why offer choices rather than guess?",
      "answer": "The user decides which metric or comparison definition is intended."
    }
  },
  "step:16": {
    "title": "Import typed records and the shared tokenizer",
    "overview": "Reuse the glossary tokenizer to compare known question variants consistently. Typed immutable data records hold internal rule definitions and resolved questions separately from displayed choice labels.",
    "lines": [
      {
        "code": "import re",
        "explanation": "Imports regular expression matching."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports typed record construction."
      },
      {
        "code": "from business_glossary.catalog import tokens",
        "explanation": "Reuses the shared glossary tokenizer."
      }
    ],
    "interview": {
      "question": "What is a choice label?",
      "answer": "Human-readable text describing a possible meaning."
    }
  },
  "step:17": {
    "title": "Define an explicit internal option record",
    "overview": "Each option needs a stable ID, human-readable meaning and a fully restated question. The resolved question is prepared internally rather than interpolating arbitrary user text.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Creates an immutable internal record."
      },
      {
        "code": "class Option:",
        "explanation": "Defines the option type."
      },
      {
        "code": "id: str",
        "explanation": "Stores a stable choice identifier."
      },
      {
        "code": "label: str",
        "explanation": "Stores the visible meaning."
      },
      {
        "code": "resolved_question: str",
        "explanation": "Stores a complete resolved business question."
      }
    ],
    "interview": {
      "question": "Why give options stable IDs?",
      "answer": "They let callers choose an exact approved resolution."
    }
  },
  "step:18": {
    "title": "Define a recognition rule and its options",
    "overview": "Group known question variants, the clarifying question and permitted options in one record. These curated cases are an inspectable policy, not a generalized natural language classifier.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Creates an immutable rule record."
      },
      {
        "code": "class Rule:",
        "explanation": "Defines the rule type."
      },
      {
        "code": "id: str",
        "explanation": "Stores the rule identifier."
      },
      {
        "code": "examples: tuple[str, ...]",
        "explanation": "Stores recognized question variants."
      },
      {
        "code": "question: str",
        "explanation": "Stores the prompt to ask."
      },
      {
        "code": "options: tuple[Option, ...]",
        "explanation": "Stores its offered options."
      }
    ],
    "interview": {
      "question": "What does a clarification rule contain?",
      "answer": "Recognized variants, one question and explicit candidate meanings."
    }
  },
  "step:19": {
    "title": "Offer distinct meanings of best customers",
    "overview": "Start with the first ambiguous benchmark: best customers could mean revenue or invoice count. Include a five-customer ranking and explicit tie breaking in both resolved definitions.",
    "lines": [
      {
        "code": "BEST = Rule(\"best_customers\", (\"Who are our best customers?\", \"Best customers?\", \"Top customers?\"),",
        "explanation": "Recognizes exact benchmark and short variants."
      },
      {
        "code": "\"Do you mean highest total line revenue or most invoices?\", (",
        "explanation": "Asks which ranking metric is intended."
      },
      {
        "code": "Option(\"top_revenue\", \"Top five by line revenue (cents); ties by ID\",",
        "explanation": "Offers integer-cent revenue ranking."
      },
      {
        "code": "\"Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID.\"),",
        "explanation": "Defines the complete glossary-grounded revenue question."
      },
      {
        "code": "Option(\"top_invoices\", \"Top five by invoice count; ties by ID\",",
        "explanation": "Offers distinct invoice count ranking."
      },
      {
        "code": "\"Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID.\"),",
        "explanation": "Defines the complete invoice-ranking question."
      },
      {
        "code": "))",
        "explanation": "Closes the rule and its choices."
      }
    ],
    "interview": {
      "question": "What does best customers fail to specify?",
      "answer": "The metric used to rank customers."
    }
  },
  "step:20": {
    "title": "Distinguish catalog availability from actual purchases",
    "overview": "Next resolve most popular genres using two meanings that have different business formulas. Catalog track count includes unsold tracks, while tracks sold measures invoice-line quantities.",
    "lines": [
      {
        "code": "POPULAR = Rule(\"popular_genres\", (\"What are our most popular genres?\", \"Most popular genres?\"),",
        "explanation": "Recognizes popularity question variants."
      },
      {
        "code": "\"Do you mean the most catalog tracks or the most units sold?\", (",
        "explanation": "Asks which popularity metric to use."
      },
      {
        "code": "Option(\"genre_catalog\", \"Top five by catalog tracks; ties by name\",",
        "explanation": "Offers catalog track ranking."
      },
      {
        "code": "\"Which five genres have the most catalog tracks? Break ties by genre name.\"),",
        "explanation": "Restates using the canonical catalog metric."
      },
      {
        "code": "Option(\"genre_units\", \"Top five by purchased units; ties by name\",",
        "explanation": "Offers purchased unit ranking."
      },
      {
        "code": "\"Which five genres have the most tracks sold? Break ties by genre name.\"),",
        "explanation": "Restates using the canonical purchased-unit metric."
      },
      {
        "code": "))",
        "explanation": "Closes the popularity rule."
      }
    ],
    "interview": {
      "question": "Why are catalog tracks and units sold different?",
      "answer": "Catalog count describes available tracks; units sold describes actual purchases."
    }
  },
  "step:21": {
    "title": "Ask for both a metric and a dataset-relative period",
    "overview": "The third benchmark leaves both sales meaning and recent period unclear. Offer combinations explicitly so selecting one answer resolves both dimensions without assuming the system date.",
    "lines": [
      {
        "code": "RECENT = Rule(\"recent_sales\", (\"How are recent sales doing?\", \"Recent sales?\"),",
        "explanation": "Recognizes the recent sales benchmark."
      },
      {
        "code": "\"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\", (",
        "explanation": "Asks explicitly about metric and interval."
      },
      {
        "code": "Option(\"revenue_30\", \"Line revenue (cents), last 30 dataset days\",",
        "explanation": "Offers line revenue over 30 dataset days."
      },
      {
        "code": "\"What was line revenue in cents during the last 30 dataset days, including the latest date?\"),",
        "explanation": "Restates the canonical revenue and date intent."
      },
      {
        "code": "Option(\"count_30\", \"Invoice count, last 30 dataset days\",",
        "explanation": "Offers invoice count over 30 dataset days."
      },
      {
        "code": "\"What was the invoice count during the last 30 dataset days, including the latest date?\"),",
        "explanation": "Restates the count and date intent."
      }
    ],
    "interview": {
      "question": "Which two choices must recent sales resolve?",
      "answer": "The business metric and the time window."
    }
  },
  "step:22": {
    "title": "Complete alternative ninety-day choices",
    "overview": "Provide a second time window for each metric. The exact option IDs identify all four supported combinations, so an incomplete or invented reply cannot select a draft.",
    "lines": [
      {
        "code": "Option(\"revenue_90\", \"Line revenue (cents), last 90 dataset days\",",
        "explanation": "Offers line revenue for ninety days."
      },
      {
        "code": "\"What was line revenue in cents during the last 90 dataset days, including the latest date?\"),",
        "explanation": "Restates the revenue and longer interval."
      },
      {
        "code": "Option(\"count_90\", \"Invoice count, last 90 dataset days\",",
        "explanation": "Offers invoice count for ninety days."
      },
      {
        "code": "\"What was the invoice count during the last 90 dataset days, including the latest date?\"),",
        "explanation": "Restates the count and longer interval."
      },
      {
        "code": "))",
        "explanation": "Closes the recent-sales rule."
      }
    ],
    "interview": {
      "question": "Why must selection identify a complete option?",
      "answer": "A metric alone or period alone would leave the original request ambiguous."
    }
  },
  "step:23": {
    "title": "Ask which two periods should be compared",
    "overview": "Add a focused comparison case beyond the benchmark. Comparing revenue without defining the periods is incomplete, so offer year-over-year or month-over-month dataset-relative comparison definitions.",
    "lines": [
      {
        "code": "COMPARE = Rule(\"compare_revenue\", (\"Compare revenue\", \"Compare our revenue\"),",
        "explanation": "Recognizes unspecified comparison variants."
      },
      {
        "code": "\"Compare the latest and previous calendar year, or the latest and previous calendar month?\", (",
        "explanation": "Asks which calendar periods to compare."
      },
      {
        "code": "Option(\"compare_year\", \"Latest calendar year vs previous calendar year\",",
        "explanation": "Offers year comparison."
      },
      {
        "code": "\"Compare line revenue in cents for the latest calendar year and previous year in the data, by year.\"),",
        "explanation": "Restates both dataset-relative years and revenue."
      },
      {
        "code": "Option(\"compare_month\", \"Latest calendar month vs previous calendar month\",",
        "explanation": "Offers month comparison."
      },
      {
        "code": "\"Compare line revenue in cents for the latest calendar month and previous month in the data, by month.\"),",
        "explanation": "Restates both dataset-relative months and revenue."
      },
      {
        "code": "))",
        "explanation": "Closes the comparison rule."
      }
    ],
    "interview": {
      "question": "What is missing from compare revenue?",
      "answer": "The two comparison periods."
    }
  },
  "step:24": {
    "title": "Match only complete recognized question variants",
    "overview": "Avoid discarding extra filters or constraints while recognizing canned ambiguity patterns. Match the entire token sequence and allow only simple English letters, whitespace and punctuation.",
    "lines": [
      {
        "code": "RULES = (BEST, POPULAR, RECENT, COMPARE)",
        "explanation": "Collects the four curated rules."
      },
      {
        "code": "def find_rule(question: str) -> Rule | None:",
        "explanation": "Defines exact variant recognition."
      },
      {
        "code": "if not re.fullmatch(r\"[A-Za-z ?!.]+\", question):",
        "explanation": "Limits the simple recognized form."
      },
      {
        "code": "return None",
        "explanation": "Defers other inputs to the prior generator."
      },
      {
        "code": "words = tokens(question)",
        "explanation": "Uses the shared glossary tokenization."
      },
      {
        "code": "return next((rule for rule in RULES if any(words == tokens(q) for q in rule.examples)), None)",
        "explanation": "Matches complete token sequences rather than substrings."
      }
    ],
    "interview": {
      "question": "Why not match a best-customers substring anywhere?",
      "answer": "A longer question may contain filters that a canned restatement would silently discard."
    }
  },
  "step:25": {
    "title": "Recognize a vague recent-period cue without dropping filters",
    "overview": "For additional questions outside the exact rules, detect recent wording without a stated time range. Ask for a complete restatement so any other original filters remain visible.",
    "lines": [
      {
        "code": "def vague_recent(question: str) -> bool:",
        "explanation": "Defines a small additional temporal guard."
      },
      {
        "code": "words = set(tokens(question))",
        "explanation": "Tokenizes the full question."
      },
      {
        "code": "recent = bool(words & {\"recent\", \"recently\"})",
        "explanation": "Detects recent wording."
      },
      {
        "code": "explicit = bool(re.search(r\"\\b[1-9][0-9]* (?:dataset )?(?:days?|weeks?|months?|years?|quarters?)\\b\", question.casefold()))",
        "explanation": "Looks for an explicit numbered time interval."
      },
      {
        "code": "return recent and not explicit",
        "explanation": "Signals an unresolved recent period."
      }
    ],
    "interview": {
      "question": "What should happen to an unspecified recent revenue question?",
      "answer": "Ask for the intended period before requesting a draft."
    }
  },
  "file:src/sql_clarify/state.py": {
    "title": "Create versioned conversation state",
    "overview": "With the rule definitions ready, create a separate typed state contract. It preserves what the user originally asked, what was clarified and whether generation can proceed.",
    "lines": [
      {
        "code": "touch src/sql_clarify/state.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why store the original question separately?",
      "answer": "It remains available for reviewing whether clarification changed the intended task."
    }
  },
  "step:27": {
    "title": "Reuse prior validation, authorization and generation records",
    "overview": "Import the previous strict Pydantic configuration, question limit and generation result type. The state stores the real prior Generation object when a draft becomes available.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON decoding."
      },
      {
        "code": "from typing import Literal",
        "explanation": "Imports literal types for fixed states."
      },
      {
        "code": "from pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator",
        "explanation": "Imports strict model validation tools."
      },
      {
        "code": "from structured_output.schema import LanguageFact",
        "explanation": "Reuses the previous strict model configuration."
      },
      {
        "code": "from schema_link.context import asks_restricted",
        "explanation": "Reuses prior known restricted-question detection."
      },
      {
        "code": "from schema_link.policy import MAX_QUESTION_BYTES",
        "explanation": "Reuses the upstream question size bound."
      }
    ],
    "interview": {
      "question": "Which type represents a completed prior generation result?",
      "answer": "sql_draft.generator.Generation."
    }
  },
  "step:28": {
    "title": "Declare bounded state serialization and clarification turns",
    "overview": "Reuse the actual draft record and duplicate-key check. Bound the number of explicit answers and serialized state size so the learner can inspect and replay transitions.",
    "lines": [
      {
        "code": "from sql_draft.generator import Generation",
        "explanation": "Imports the actual prior generation record."
      },
      {
        "code": "from sql_draft.schema import unique_object",
        "explanation": "Reuses the previous duplicate JSON property check."
      },
      {
        "code": "MAX_TURNS = 3",
        "explanation": "Caps the number of explicit clarification turns."
      },
      {
        "code": "MAX_STATE_BYTES = 16000",
        "explanation": "Caps serialized state bytes."
      },
      {
        "code": "STRICT = ConfigDict(**LanguageFact.model_config, frozen=True)",
        "explanation": "Uses strict extra-field rejection and frozen state models."
      }
    ],
    "interview": {
      "question": "How many explicit clarification answers can one session accept?",
      "answer": "At most three."
    }
  },
  "step:29": {
    "title": "Check bounded questions before any state transition",
    "overview": "Use the same question byte limit and restricted terms as the actual upstream linker. Reject unusable or known restricted input before displaying rules or calling a provider.",
    "lines": [
      {
        "code": "def check_question(question: str) -> str:",
        "explanation": "Defines the shared question guard."
      },
      {
        "code": "if not isinstance(question, str) or not question.strip():",
        "explanation": "Rejects blank or nontext input."
      },
      {
        "code": "raise ValueError(\"Question must be nonempty.\")",
        "explanation": "Raises the controlled input error."
      },
      {
        "code": "if len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:",
        "explanation": "Enforces the same UTF-8 bound as schema linking."
      },
      {
        "code": "raise ValueError(\"Question exceeds the byte limit.\")",
        "explanation": "Rejects oversized input."
      },
      {
        "code": "if asks_restricted(question):",
        "explanation": "Checks known restricted terms."
      },
      {
        "code": "raise ValueError(\"Requested context is not authorized.\")",
        "explanation": "Returns a controlled authorization error."
      },
      {
        "code": "return question.strip()",
        "explanation": "Returns trimmed original question text."
      }
    ],
    "interview": {
      "question": "Why run the restriction check before matching clarification rules?",
      "answer": "A known restricted request must not be converted into an apparently authorized query."
    }
  },
  "step:30": {
    "title": "Represent visible choices without exposing internal rewrite logic",
    "overview": "A pending response should show stable IDs and understandable labels. Keep internal resolved questions in the rule definitions, not in the caller supplied public choice data.",
    "lines": [
      {
        "code": "class Choice(BaseModel):",
        "explanation": "Defines the visible choice model."
      },
      {
        "code": "model_config = STRICT",
        "explanation": "Uses the shared strict frozen configuration."
      },
      {
        "code": "id: str = Field(min_length=1, max_length=40)",
        "explanation": "Requires a bounded choice ID."
      },
      {
        "code": "label: str = Field(min_length=1, max_length=160)",
        "explanation": "Requires a bounded human-readable label."
      }
    ],
    "interview": {
      "question": "What is included in a visible choice record?",
      "answer": "A stable ID and a human-readable label."
    }
  },
  "step:31": {
    "title": "Define the two supported clarification modes",
    "overview": "A pending question can require an exact offered choice or a complete user restatement. The state records the actual question and any offered options explicitly.",
    "lines": [
      {
        "code": "class Clarification(BaseModel):",
        "explanation": "Defines typed pending clarification."
      },
      {
        "code": "model_config = STRICT",
        "explanation": "Uses strict validation."
      },
      {
        "code": "kind: Literal[\"choice\", \"restatement\"]",
        "explanation": "Distinguishes an offered choice from a full restatement."
      },
      {
        "code": "rule_id: str | None",
        "explanation": "Stores the known rule ID or null."
      },
      {
        "code": "question: str = Field(min_length=1, max_length=400)",
        "explanation": "Stores the bounded question to ask."
      },
      {
        "code": "options: list[Choice] = Field(max_length=4)",
        "explanation": "Stores at most four offered choices."
      }
    ],
    "interview": {
      "question": "When should a full restatement be requested?",
      "answer": "When no exact safe predefined rewrite is available."
    }
  },
  "step:32": {
    "title": "Reject inconsistent pending choice or restatement records",
    "overview": "Check that known choice mode includes a rule and distinct offered choices. A restatement request instead has no rule ID or choice list to manipulate.",
    "lines": [
      {
        "code": "@model_validator(mode=\"after\")",
        "explanation": "Runs a cross-field check after type validation."
      },
      {
        "code": "def consistent(self):",
        "explanation": "Defines consistency verification."
      },
      {
        "code": "if self.kind == \"choice\":",
        "explanation": "Checks the predefined-choice branch."
      },
      {
        "code": "if not self.rule_id or not self.options or len({o.id for o in self.options}) != len(self.options):",
        "explanation": "Requires a rule and nonduplicate options."
      },
      {
        "code": "raise ValueError(\"Choice clarification needs distinct options and a rule.\")",
        "explanation": "Rejects inconsistent choice state."
      },
      {
        "code": "elif self.rule_id is not None or self.options:",
        "explanation": "Checks the full-restatement branch."
      },
      {
        "code": "raise ValueError(\"Restatement cannot contain rule choices.\")",
        "explanation": "Rejects inappropriate predefined choices."
      },
      {
        "code": "return self",
        "explanation": "Returns the validated clarification."
      }
    ],
    "interview": {
      "question": "Can a restatement request contain a fabricated option list?",
      "answer": "No. Restatement mode requires no rule ID or offered choices."
    }
  },
  "step:33": {
    "title": "Record each explicit answer and its effective question",
    "overview": "When the user answers, record the exact question that was asked, answer text and the full resolved request. This provides a reviewable history rather than silent replacement.",
    "lines": [
      {
        "code": "class Resolution(BaseModel):",
        "explanation": "Defines the history entry model."
      },
      {
        "code": "model_config = STRICT",
        "explanation": "Uses strict state validation."
      },
      {
        "code": "asked: str = Field(min_length=1, max_length=400)",
        "explanation": "Preserves the clarification that was asked."
      },
      {
        "code": "answer: str = Field(min_length=1, max_length=500)",
        "explanation": "Preserves the explicit chosen ID or restatement."
      },
      {
        "code": "resolved_question: str = Field(min_length=1, max_length=500)",
        "explanation": "Preserves the resolved request text."
      }
    ],
    "interview": {
      "question": "What does each resolution record preserve?",
      "answer": "The asked clarification, explicit answer and full effective question."
    }
  },
  "step:34": {
    "title": "Define the versioned session fields",
    "overview": "Assemble original request, effective request and prior answers in a single versioned record. Explicit status separates a pending clarification from a completed but still unexecuted SQL draft.",
    "lines": [
      {
        "code": "class Session(BaseModel):",
        "explanation": "Defines the versioned session model."
      },
      {
        "code": "model_config = STRICT",
        "explanation": "Uses strict frozen state configuration."
      },
      {
        "code": "version: Literal[1]",
        "explanation": "Requires supported schema version one."
      },
      {
        "code": "original_question: str = Field(min_length=1, max_length=500)",
        "explanation": "Stores the original question."
      },
      {
        "code": "effective_question: str = Field(min_length=1, max_length=500)",
        "explanation": "Stores the currently effective request."
      },
      {
        "code": "history: list[Resolution] = Field(max_length=MAX_TURNS)",
        "explanation": "Stores bounded explicit clarification history."
      },
      {
        "code": "status: Literal[\"pending\", \"draft\"]",
        "explanation": "Distinguishes pending and draft statuses."
      }
    ],
    "interview": {
      "question": "Which history field links to the current effective question?",
      "answer": "The latest resolution's resolved_question."
    }
  },
  "step:35": {
    "title": "Separate pending clarification from a real generated draft",
    "overview": "Store the prior generator's actual typed output only for completed draft sessions. Record completion requests separately so a zero-call policy clarification and model-requested clarification are distinguishable.",
    "lines": [
      {
        "code": "clarification: Clarification | None",
        "explanation": "Stores the pending clarification or null."
      },
      {
        "code": "generation: Generation | None",
        "explanation": "Stores the real prior generation record or null."
      },
      {
        "code": "model_calls: int = Field(ge=0, le=MAX_TURNS + 1)",
        "explanation": "Records bounded provider calls over the session."
      }
    ],
    "interview": {
      "question": "What is generation while clarification is pending?",
      "answer": "Null; no SQL draft is available."
    }
  },
  "step:36": {
    "title": "Verify question integrity and history continuity",
    "overview": "Validate original and effective questions again when state is imported from JSON. The current question must agree with the most recent resolution, or with the original initially.",
    "lines": [
      {
        "code": "@model_validator(mode=\"after\")",
        "explanation": "Runs after type validation."
      },
      {
        "code": "def consistent(self):",
        "explanation": "Defines conversation-state consistency."
      },
      {
        "code": "check_question(self.original_question)",
        "explanation": "Rechecks original request bounds and restrictions."
      },
      {
        "code": "check_question(self.effective_question)",
        "explanation": "Rechecks the effective request."
      },
      {
        "code": "for turn in self.history:",
        "explanation": "Iterates recorded answers."
      },
      {
        "code": "check_question(turn.resolved_question)",
        "explanation": "Rechecks every recorded resolved question."
      },
      {
        "code": "expected = self.history[-1].resolved_question if self.history else self.original_question",
        "explanation": "Derives the expected effective request."
      }
    ],
    "interview": {
      "question": "What should a session without history contain?",
      "answer": "An effective question equal to the original question."
    }
  },
  "step:37": {
    "title": "Reject a conflicting effective question",
    "overview": "Compare the effective question with the original or last recorded resolution. This ensures imported state cannot independently substitute the current business question without changing its recorded history.",
    "lines": [
      {
        "code": "if self.effective_question != expected:",
        "explanation": "Checks the current question against its recorded source."
      },
      {
        "code": "raise ValueError(\"Session history does not match effective question.\")",
        "explanation": "Rejects inconsistent continuity."
      }
    ],
    "interview": {
      "question": "What if the effective question disagrees with history?",
      "answer": "Reject the state."
    }
  },
  "step:38": {
    "title": "Check calls against recorded clarification turns",
    "overview": "Tie the recorded completion count to the number of transitions present in this state. This guards against inconsistent imported records without claiming server-side authentication or accounting.",
    "lines": [
      {
        "code": "if self.model_calls > len(self.history) + 1:",
        "explanation": "Checks at most one request per transition."
      },
      {
        "code": "raise ValueError(\"Session call count does not match its history.\")",
        "explanation": "Rejects inconsistent recorded call counts."
      }
    ],
    "interview": {
      "question": "How many requests can each transition make?",
      "answer": "At most one completion request through the reused generator."
    }
  },
  "step:39": {
    "title": "Enforce mutually exclusive session branches",
    "overview": "A pending session must never carry a generation record. A completed session must contain a genuine draft-shaped result, with SQL present and no clarification left unresolved.",
    "lines": [
      {
        "code": "if self.status == \"pending\":",
        "explanation": "Handles the pending branch."
      },
      {
        "code": "if self.clarification is None or self.generation is not None:",
        "explanation": "Requires a clarification and no generated record."
      },
      {
        "code": "raise ValueError(\"Pending session cannot contain a SQL draft.\")",
        "explanation": "Rejects SQL in pending state."
      },
      {
        "code": "elif self.clarification is not None or self.generation is None:",
        "explanation": "Checks the draft branch has no pending question."
      },
      {
        "code": "raise ValueError(\"Draft session requires a generation and no clarification.\")",
        "explanation": "Requires a generation record."
      },
      {
        "code": "elif self.generation.status != \"draft\" or self.generation.draft.needs_clarification:",
        "explanation": "Checks the embedded prior result really is a draft."
      },
      {
        "code": "raise ValueError(\"Session requires a completed unexecuted draft.\")",
        "explanation": "Rejects unresolved draft state."
      },
      {
        "code": "return self",
        "explanation": "Returns the consistent session."
      }
    ],
    "interview": {
      "question": "Can a pending session retain old SQL from another turn?",
      "answer": "No. Pending state requires generation to be null."
    }
  },
  "step:40": {
    "title": "Bound and serialize the versioned state",
    "overview": "Convert the typed record including any nested generation to JSON. Enforce a hard byte limit before returning it so saved session files stay small and inspectable.",
    "lines": [
      {
        "code": "def dump_session(session: Session) -> str:",
        "explanation": "Defines serialization of a session."
      },
      {
        "code": "text = session.model_dump_json(indent=2)",
        "explanation": "Serializes the typed record with readable indentation."
      },
      {
        "code": "if len(text.encode(\"utf-8\")) > MAX_STATE_BYTES:",
        "explanation": "Checks serialized UTF-8 byte length."
      },
      {
        "code": "raise ValueError(\"Session exceeds its byte limit.\")",
        "explanation": "Rejects oversized session state."
      },
      {
        "code": "return text",
        "explanation": "Returns the bounded JSON."
      }
    ],
    "interview": {
      "question": "Why use model_dump_json instead of manually assembling state strings?",
      "answer": "It serializes typed nested state consistently."
    }
  },
  "step:41": {
    "title": "Validate imported JSON before allowing resume",
    "overview": "Treat saved state as caller input rather than trusted server memory. Check its byte limit, reject duplicate JSON properties and validate all typed fields and state invariants.",
    "lines": [
      {
        "code": "def load_session(raw: str) -> Session:",
        "explanation": "Defines the saved-state loader."
      },
      {
        "code": "if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_STATE_BYTES:",
        "explanation": "Checks text type and byte size."
      },
      {
        "code": "raise ValueError(\"Invalid or oversized session.\")",
        "explanation": "Returns a controlled size error."
      },
      {
        "code": "try:",
        "explanation": "Starts guarded JSON validation."
      },
      {
        "code": "json.loads(raw, object_pairs_hook=unique_object)",
        "explanation": "Rejects duplicate JSON keys using the prior helper."
      },
      {
        "code": "return Session.model_validate_json(raw)",
        "explanation": "Validates the typed JSON state and invariants."
      },
      {
        "code": "except (ValueError, ValidationError, RecursionError):",
        "explanation": "Catches malformed, inconsistent or deeply nested input."
      },
      {
        "code": "raise ValueError(\"Invalid session JSON.\") from None",
        "explanation": "Reports a sanitized validation error."
      }
    ],
    "interview": {
      "question": "Why revalidate a saved session file?",
      "answer": "A caller could edit it or provide malformed state."
    }
  },
  "file:src/sql_clarify/session.py": {
    "title": "Create the explicit pause and resume state machine",
    "overview": "Now connect rules and state to the actual D04-M05 generator. Start with an original request, stop at a pending question, then allow an explicit validated answer.",
    "lines": [
      {
        "code": "touch src/sql_clarify/session.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a state transition?",
      "answer": "A controlled move from one session status to another."
    }
  },
  "step:43": {
    "title": "Import the actual generator, rules and state interface",
    "overview": "Use the existing installed generate function and provider protocol. The state machine never receives a SQL executor, and only forwards resolved business questions to generation.",
    "lines": [
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path typing."
      },
      {
        "code": "from sql_draft.generator import generate",
        "explanation": "Imports the real generation function."
      },
      {
        "code": "from sql_draft.provider import Provider",
        "explanation": "Reuses the prior provider protocol."
      },
      {
        "code": "from .rules import Rule, find_rule, vague_recent",
        "explanation": "Imports the curated recognition rules and temporal guard."
      },
      {
        "code": "from .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question",
        "explanation": "Imports typed state records and input bounds."
      }
    ],
    "interview": {
      "question": "Which function will be called after resolution?",
      "answer": "The actual sql_draft.generator.generate function."
    }
  },
  "step:44": {
    "title": "Convert a known rule into a public clarification",
    "overview": "Construct the visible choice list from the internal rule definitions. Only the human-readable label and ID are presented; internal rewrite text remains controlled by application code.",
    "lines": [
      {
        "code": "def choice_prompt(rule: Rule) -> Clarification:",
        "explanation": "Defines the rule-to-pending conversion."
      },
      {
        "code": "return Clarification(kind=\"choice\", rule_id=rule.id, question=rule.question,",
        "explanation": "Creates the bounded choice clarification."
      },
      {
        "code": "options=[Choice(id=o.id, label=o.label) for o in rule.options])",
        "explanation": "Builds public choices using only code-defined IDs and labels."
      }
    ],
    "interview": {
      "question": "Why derive visible options from the internal rule?",
      "answer": "The caller cannot invent an option by modifying the displayed label."
    }
  },
  "step:45": {
    "title": "Create a separate complete-restatement request",
    "overview": "Other uncertainties may be returned by the existing glossary or model. Preserve the exact question to ask and require a complete explicit restatement rather than guessing omitted details.",
    "lines": [
      {
        "code": "def restate_prompt(question: str) -> Clarification:",
        "explanation": "Defines a full-restatement clarification."
      },
      {
        "code": "return Clarification(kind=\"restatement\", rule_id=None, question=question, options=[])",
        "explanation": "Stores the question without any fabricated choices."
      }
    ],
    "interview": {
      "question": "What does restatement mode ask the user to supply?",
      "answer": "A fully specified business question preserving intended filters and constraints."
    }
  },
  "step:46": {
    "title": "Begin each transition with fresh input checks",
    "overview": "Define the shared internal transition function used for both starting and resuming. Preserve original text, current question, explicit answer history and recorded model calls across transitions.",
    "lines": [
      {
        "code": "def advance(path: Path, original: str, current: str, history: list[Resolution],",
        "explanation": "Defines the shared transition function."
      },
      {
        "code": "calls: int, provider: Provider) -> Session:",
        "explanation": "Receives prior model call count and provider."
      },
      {
        "code": "current = check_question(current)",
        "explanation": "Checks the current question again."
      },
      {
        "code": "base = {\"version\": 1, \"original_question\": original, \"effective_question\": current,",
        "explanation": "Builds common versioned session fields."
      },
      {
        "code": "\"history\": history}",
        "explanation": "Preserves the answer history."
      },
      {
        "code": "rule = find_rule(current)",
        "explanation": "Looks for an exact known ambiguity."
      }
    ],
    "interview": {
      "question": "Why check the effective request again on every transition?",
      "answer": "A resumed question is new input and must pass the same restrictions."
    }
  },
  "step:47": {
    "title": "Pause recognized rules and vague recent wording before generation",
    "overview": "If a curated rule matches, return its choices immediately with no generation result. Also pause vague recent wording outside the exact rule set instead of guessing dates.",
    "lines": [
      {
        "code": "if rule is not None:",
        "explanation": "Checks for a recognized ambiguity rule."
      },
      {
        "code": "return Session(**base, status=\"pending\", clarification=choice_prompt(rule),",
        "explanation": "Returns pending state with visible choices."
      },
      {
        "code": "generation=None, model_calls=calls)",
        "explanation": "Stores no draft and preserves the call count."
      },
      {
        "code": "if vague_recent(current):",
        "explanation": "Checks the supplemental recent-period guard."
      },
      {
        "code": "prompt = restate_prompt(\"Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.\")",
        "explanation": "Asks for an explicit complete timeframe restatement."
      },
      {
        "code": "return Session(**base, status=\"pending\", clarification=prompt,",
        "explanation": "Returns pending state without a model request."
      },
      {
        "code": "generation=None, model_calls=calls)",
        "explanation": "Keeps SQL absent and calls unchanged."
      }
    ],
    "interview": {
      "question": "Does a recognized pending rule call the prior SQL generator?",
      "answer": "No. The transition returns before calling generate."
    }
  },
  "step:48": {
    "title": "Call the existing generator and preserve subsequent clarification",
    "overview": "If no local rule requires a pause, call the real previous schema-grounded generator. Preserve a clarification returned by that generator as a new pending session rather than allowing SQL.",
    "lines": [
      {
        "code": "result = generate(path, current, provider)",
        "explanation": "Calls the actual completed generator."
      },
      {
        "code": "calls += result.attempts",
        "explanation": "Accumulates its recorded completion requests."
      },
      {
        "code": "if result.status == \"clarification\":",
        "explanation": "Recognizes a prior or model-requested clarification."
      },
      {
        "code": "prompt = restate_prompt(result.draft.clarifying_question)",
        "explanation": "Preserves the exact returned clarifying question."
      },
      {
        "code": "return Session(**base, status=\"pending\", clarification=prompt,",
        "explanation": "Returns a pending session."
      },
      {
        "code": "generation=None, model_calls=calls)",
        "explanation": "Removes SQL results from pending state."
      },
      {
        "code": "return Session(**base, status=\"draft\", clarification=None,",
        "explanation": "Creates a draft session only after successful generation."
      },
      {
        "code": "generation=result, model_calls=calls)",
        "explanation": "Stores the real unexecuted Generation record."
      }
    ],
    "interview": {
      "question": "Can a model-requested clarification be turned into a draft automatically?",
      "answer": "No. It remains pending until the caller explicitly restates the question."
    }
  },
  "step:49": {
    "title": "Start a new session with the original question",
    "overview": "Validate the new question once before initializing conversation state. Begin with no history and no completion requests, and let the shared transition determine whether clarification is needed.",
    "lines": [
      {
        "code": "def start(path: Path, question: str, provider: Provider) -> Session:",
        "explanation": "Defines the public starting operation."
      },
      {
        "code": "original = check_question(question)",
        "explanation": "Checks and preserves the original question."
      },
      {
        "code": "return advance(path, original, original, [], 0, provider)",
        "explanation": "Runs the initial transition with empty history and zero calls."
      }
    ],
    "interview": {
      "question": "What is the initial answer history?",
      "answer": "An empty list."
    }
  },
  "step:50": {
    "title": "Allow resume only from bounded pending state",
    "overview": "Define the separate resume operation and check the provided state before accepting an answer. A completed draft cannot be resumed, and exhausted sessions cannot keep looping indefinitely.",
    "lines": [
      {
        "code": "def resume(path: Path, session: Session, answer: str, provider: Provider,",
        "explanation": "Defines the public resume interface."
      },
      {
        "code": "*, restated: bool = False) -> Session:",
        "explanation": "Distinguishes choice IDs from explicit restatement mode."
      },
      {
        "code": "if session.status != \"pending\" or session.clarification is None:",
        "explanation": "Requires an existing pending clarification."
      },
      {
        "code": "raise ValueError(\"Only a pending session can resume.\")",
        "explanation": "Rejects completed sessions."
      },
      {
        "code": "if len(session.history) >= MAX_TURNS:",
        "explanation": "Checks the explicit answer budget."
      },
      {
        "code": "raise ValueError(\"Clarification limit reached; start a new full question.\")",
        "explanation": "Rejects further turns when the budget is exhausted."
      },
      {
        "code": "pending = session.clarification",
        "explanation": "Reads the pending question record."
      },
      {
        "code": "rule = find_rule(session.effective_question)",
        "explanation": "Recomputes current recognition using trusted rules."
      }
    ],
    "interview": {
      "question": "Can a completed draft accept another clarification answer?",
      "answer": "No. Start a new session instead."
    }
  },
  "step:51": {
    "title": "Resolve a choice only against current application rules",
    "overview": "Never treat a stored user-editable option label as authoritative. Recompute the rule and compare its pending state, then map only an exact approved answer ID.",
    "lines": [
      {
        "code": "if rule is not None:",
        "explanation": "Handles an actual recognized rule."
      },
      {
        "code": "if restated or pending != choice_prompt(rule):",
        "explanation": "Checks mode and recomputed choice state."
      },
      {
        "code": "raise ValueError(\"Choose a current offered rule option.\")",
        "explanation": "Rejects modified or inappropriate choices."
      },
      {
        "code": "option = next((o for o in rule.options if o.id == answer), None)",
        "explanation": "Finds the exact internal option ID."
      },
      {
        "code": "if option is None:",
        "explanation": "Checks for a missing option."
      },
      {
        "code": "raise ValueError(\"Answer is not an offered option.\")",
        "explanation": "Rejects invalid selections before generation."
      },
      {
        "code": "current = option.resolved_question",
        "explanation": "Uses the trusted fully resolved question."
      }
    ],
    "interview": {
      "question": "Why validate a selected ID against the trusted rule?",
      "answer": "A modified session file must not invent a resolved question."
    }
  },
  "step:52": {
    "title": "Require explicit complete restatement for other uncertainty",
    "overview": "For non-rule pending sessions, reject choice IDs and partial replies masquerading as predefined answers. Require the caller to submit a changed full question and validate it again.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Handles non-rule ambiguity."
      },
      {
        "code": "if not restated or pending.kind != \"restatement\":",
        "explanation": "Requires explicit restatement mode."
      },
      {
        "code": "raise ValueError(\"Submit a complete restated question.\")",
        "explanation": "Rejects unsupported choice submissions."
      },
      {
        "code": "current = check_question(answer)",
        "explanation": "Validates the supplied full business question."
      },
      {
        "code": "if current.casefold() == session.effective_question.casefold():",
        "explanation": "Checks whether it merely repeats the request."
      },
      {
        "code": "raise ValueError(\"Restated question must change the request.\")",
        "explanation": "Rejects unchanged restatement."
      }
    ],
    "interview": {
      "question": "Why reject a repeated unchanged restatement?",
      "answer": "It does not resolve anything and would cause another unnecessary transition."
    }
  },
  "step:53": {
    "title": "Append the explicit answer before resuming generation",
    "overview": "Build a new history record from the pending question, actual answer and resolved request. Run the shared transition again so any remaining ambiguity can still pause safely.",
    "lines": [
      {
        "code": "turn = Resolution(asked=pending.question, answer=answer, resolved_question=current)",
        "explanation": "Records what was asked and explicitly answered."
      },
      {
        "code": "return advance(path, session.original_question, current,",
        "explanation": "Preserves original question and resolved current request."
      },
      {
        "code": "[*session.history, turn], session.model_calls, provider)",
        "explanation": "Appends a new history item and re-enters the transition."
      }
    ],
    "interview": {
      "question": "What happens if the new question is still ambiguous?",
      "answer": "The next transition returns another pending clarification with no draft."
    }
  },
  "file:src/sql_clarify/fixture.py": {
    "title": "Create an explicitly scripted resolved-question provider",
    "overview": "Implement a small fixture adapter for the approved resolutions, not a new SQL execution path. It accepts the actual prior grounded message contract and returns draft JSON.",
    "lines": [
      {
        "code": "touch src/sql_clarify/fixture.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Are these scripted drafts live model outputs?",
      "answer": "No. They are authored reproducible response fixtures."
    }
  },
  "step:55": {
    "title": "Import the prior provider and actual reply shape",
    "overview": "Reuse the prior provider's existing simple-question fixture for requests outside the newly supported choices. The new adapter only adds deterministic drafts for the resolved choice examples.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON for grounded requests and replies."
      },
      {
        "code": "from datetime import date",
        "explanation": "Imports safe ISO date parsing."
      },
      {
        "code": "from prompt_controls.provider import Reply",
        "explanation": "Reuses the shared provider reply container."
      },
      {
        "code": "from sql_draft.fixtures import FixtureClient",
        "explanation": "Reuses the actual earlier simple-question fixture."
      },
      {
        "code": "from .rules import RULES",
        "explanation": "Imports the trusted resolution rules."
      }
    ],
    "interview": {
      "question": "Why delegate ordinary questions to the prior fixture?",
      "answer": "It keeps the earlier ten SQL generation examples available without duplicating them."
    }
  },
  "step:56": {
    "title": "Define canonical reusable fixture metric expressions",
    "overview": "Author the resolved response examples using the exact prior glossary revenue expression. This is fixed scripted text, not a database call or general SQL query planner.",
    "lines": [
      {
        "code": "REVENUE = \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"",
        "explanation": "Defines canonical line revenue expression."
      },
      {
        "code": "INVOICES = \"COUNT(DISTINCT Invoice.InvoiceId)\"",
        "explanation": "Defines distinct invoice count."
      },
      {
        "code": "LINE_JOIN = \"FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId\"",
        "explanation": "Defines the actual invoice-to-line join text."
      },
      {
        "code": "GENRE_JOIN = \"FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId\"",
        "explanation": "Defines the actual genre-to-track join text."
      }
    ],
    "interview": {
      "question": "How is line revenue expressed in cents?",
      "answer": "Round unit price to integer cents, multiply by quantity, then sum."
    }
  },
  "step:57": {
    "title": "Draft the two approved customer ranking definitions",
    "overview": "Use invoice customer IDs for both customer-ranking examples, avoiding restricted contact fields. The revenue ranking joins invoice lines; invoice count needs only the authorized Invoice table.",
    "lines": [
      {
        "code": "FIXED_DRAFTS = {",
        "explanation": "Starts the explicit fixed response mapping."
      },
      {
        "code": "\"top_revenue\": (f\"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5\",",
        "explanation": "Drafts the approved revenue ranking."
      },
      {
        "code": "\"Rank purchasing customer IDs by line revenue cents, breaking ties by ID.\"),",
        "explanation": "Describes the ranking and tie rule."
      },
      {
        "code": "\"top_invoices\": (f\"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5\",",
        "explanation": "Drafts the distinct-invoice ranking."
      },
      {
        "code": "\"Rank purchasing customer IDs by distinct invoices, breaking ties by ID.\"),",
        "explanation": "Describes the alternative ranking definition."
      }
    ],
    "interview": {
      "question": "Why not SELECT customer names in this lesson?",
      "answer": "The prior authorized schema exposes customer identifiers, not personal names."
    }
  },
  "step:58": {
    "title": "Draft both catalog and purchased-unit genre rankings",
    "overview": "Use the selected Genre-to-Track relationship for the catalog version. The actual-purchases alternative adds InvoiceLine through Track, sums quantity and applies explicit ordering and a five-row limit.",
    "lines": [
      {
        "code": "\"genre_catalog\": (f\"SELECT Genre.Name, COUNT(DISTINCT Track.TrackId) AS track_count {GENRE_JOIN} GROUP BY Genre.GenreId, Genre.Name ORDER BY track_count DESC, Genre.Name LIMIT 5\",",
        "explanation": "Drafts the catalog-only genre ranking."
      },
      {
        "code": "\"Count catalog tracks by genre, ordering ties by genre name.\"),",
        "explanation": "Describes catalog count and tie order."
      },
      {
        "code": "\"genre_units\": (f\"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold {GENRE_JOIN} JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5\",",
        "explanation": "Drafts the purchased-unit ranking through the actual bridge."
      },
      {
        "code": "\"Rank genres by purchased quantities, ordering ties by genre name.\"),",
        "explanation": "Describes purchased quantity and ordering."
      },
      {
        "code": "}",
        "explanation": "Closes the fixed responses."
      }
    ],
    "interview": {
      "question": "What extra table does purchased-unit popularity require?",
      "answer": "InvoiceLine, joined to Track by TrackId."
    }
  },
  "step:59": {
    "title": "Draft explicit rolling-period metrics using the supplied anchor",
    "overview": "For the four approved recent-sales choices, construct scripted SQL using the actual latest date and a known interval. Parse the anchor as an ISO date before interpolation.",
    "lines": [
      {
        "code": "def period_draft(choice: str, anchor: str) -> tuple[str, str]:",
        "explanation": "Defines a fixture helper for approved rolling periods."
      },
      {
        "code": "latest = date.fromisoformat(anchor).isoformat()",
        "explanation": "Parses and normalizes the actual ISO dataset date."
      },
      {
        "code": "metric, days = choice.split(\"_\")",
        "explanation": "Separates the known metric and interval ID."
      },
      {
        "code": "expression, source, unit = (REVENUE, LINE_JOIN, \"revenue_cents\") if metric == \"revenue\" else (INVOICES, \"FROM Invoice\", \"invoice_count\")",
        "explanation": "Selects the canonical expression and source."
      },
      {
        "code": "sql = f\"SELECT {expression} AS {unit} {source} WHERE date(Invoice.InvoiceDate) > date('{latest}', '-{days} days') AND date(Invoice.InvoiceDate) <= date('{latest}')\"",
        "explanation": "Drafts the bounded date predicate with inclusive end."
      },
      {
        "code": "return sql, f\"Use the last {days} dataset days ending {latest} for {unit}.\"",
        "explanation": "Returns SQL text and its intended date explanation."
      }
    ],
    "interview": {
      "question": "Why does the recent sales example use the dataset date?",
      "answer": "The fixture's data may end before the current system date."
    }
  },
  "step:60": {
    "title": "Draft dataset-relative calendar comparisons",
    "overview": "Use the two approved comparison definitions to group by month or year. Limit the date window to the previous calendar period through the actual latest date.",
    "lines": [
      {
        "code": "def compare_draft(choice: str, anchor: str) -> tuple[str, str]:",
        "explanation": "Defines the comparison fixture helper."
      },
      {
        "code": "latest = date.fromisoformat(anchor).isoformat()",
        "explanation": "Validates and normalizes the dataset anchor."
      },
      {
        "code": "unit, width = (\"year\", 4) if choice == \"compare_year\" else (\"month\", 7)",
        "explanation": "Selects year or month grouping based on the trusted choice."
      },
      {
        "code": "period = f\"substr(Invoice.InvoiceDate, 1, {width})\"",
        "explanation": "Builds the corresponding date prefix expression."
      },
      {
        "code": "sql = f\"SELECT {period} AS period, {REVENUE} AS revenue_cents {LINE_JOIN} WHERE date(Invoice.InvoiceDate) >= date('{latest}', 'start of {unit}', '-1 {unit}') AND date(Invoice.InvoiceDate) <= date('{latest}') GROUP BY {period} ORDER BY period\"",
        "explanation": "Drafts a bounded two-period revenue comparison."
      },
      {
        "code": "return sql, f\"Compare the latest and previous calendar {unit} in available data.\"",
        "explanation": "Returns SQL text and a short intended comparison description."
      }
    ],
    "interview": {
      "question": "What does the comparison choice determine?",
      "answer": "The grouping granularity and the starting calendar boundary."
    }
  },
  "step:61": {
    "title": "Recognize only exact internally resolved fixture questions",
    "overview": "Implement a provider with explicit scripted provenance. It examines the actual user-data message and looks up whether the question exactly matches one of the internal resolved options.",
    "lines": [
      {
        "code": "class ResolvedFixture:",
        "explanation": "Defines the scripted clarification provider."
      },
      {
        "code": "mode = \"SCRIPTED_CLARIFICATION\"",
        "explanation": "Labels it as fixture output rather than inference."
      },
      {
        "code": "def complete(self, messages):",
        "explanation": "Implements the prior provider completion method."
      },
      {
        "code": "data = json.loads(messages[-1][\"content\"])",
        "explanation": "Decodes actual grounded user data."
      },
      {
        "code": "option = next((o for rule in RULES for o in rule.options if o.resolved_question == data[\"question\"]), None)",
        "explanation": "Finds the exact resolved option."
      },
      {
        "code": "if option is None:",
        "explanation": "Checks whether no new fixture matches."
      },
      {
        "code": "return FixtureClient().complete(messages)",
        "explanation": "Delegates other questions to the existing provider fixture."
      }
    ],
    "interview": {
      "question": "Where does the adapter get its resolved question?",
      "answer": "From the prior generator's actual grounded user message."
    }
  },
  "step:62": {
    "title": "Return the selected scripted draft through the real parser",
    "overview": "Select the fixed or dataset-relative response using the trusted option ID. Return the same four required fields that the previous generator will validate before producing a draft.",
    "lines": [
      {
        "code": "if option.id in FIXED_DRAFTS:",
        "explanation": "Checks for a fixed ranking example."
      },
      {
        "code": "sql, explanation = FIXED_DRAFTS[option.id]",
        "explanation": "Gets its SQL and explanation."
      },
      {
        "code": "elif option.id.startswith(\"compare_\"):",
        "explanation": "Identifies the known comparison option."
      },
      {
        "code": "sql, explanation = compare_draft(option.id, data[\"latest_date\"])",
        "explanation": "Builds that date-anchored fixture response."
      },
      {
        "code": "else:",
        "explanation": "Handles known rolling-period options."
      },
      {
        "code": "sql, explanation = period_draft(option.id, data[\"latest_date\"])",
        "explanation": "Builds the corresponding date-anchored response."
      },
      {
        "code": "payload = {\"sql\": sql, \"reasoning\": explanation, \"needs_clarification\": False, \"clarifying_question\": None}",
        "explanation": "Creates the exact previous four-field response shape."
      },
      {
        "code": "return Reply(json.dumps(payload), None)",
        "explanation": "Returns JSON through the shared reply record."
      }
    ],
    "interview": {
      "question": "Does the fixture bypass the prior SQLDraft parser?",
      "answer": "No. Its JSON reply goes through the actual previous generate function."
    }
  },
  "file:src/sql_clarify/cli.py": {
    "title": "Create an installed session command",
    "overview": "Expose separate start and resume commands that can be connected through JSON state files. Default to scripted responses and use explicit opt-in for the prior local model.",
    "lines": [
      {
        "code": "touch src/sql_clarify/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "How does the command preserve state across separate processes?",
      "answer": "It prints versioned JSON that can be saved and provided to resume."
    }
  },
  "step:64": {
    "title": "Import CLI parsing and bounded state loading",
    "overview": "Use the previous Ollama client without implementing another model transport. Read saved session state with the strict parser before selecting an answer or resuming the generator.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command-line argument parsing."
      },
      {
        "code": "import sqlite3",
        "explanation": "Imports SQLite error typing for controlled upstream failures."
      },
      {
        "code": "import sys",
        "explanation": "Imports stderr access."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports path typing."
      },
      {
        "code": "from sql_draft.provider import OllamaClient",
        "explanation": "Reuses the previous local model transport."
      },
      {
        "code": "from .fixture import ResolvedFixture",
        "explanation": "Imports the new scripted response adapter."
      },
      {
        "code": "from .session import start, resume",
        "explanation": "Imports the actual session transitions."
      },
      {
        "code": "from .state import MAX_STATE_BYTES, dump_session, load_session",
        "explanation": "Imports bounded serialization and parsing."
      }
    ],
    "interview": {
      "question": "Which local model adapter is reused?",
      "answer": "The prior sql_draft.provider.OllamaClient."
    }
  },
  "step:65": {
    "title": "Declare a command for an initial business question",
    "overview": "Create an explicit start subcommand taking a database path and business question. The database is only used for prior authorized linker reads if the state permits generation.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the CLI entry function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Clarify questions before generating SQL drafts.\")",
        "explanation": "Creates a descriptive parser."
      },
      {
        "code": "sub = parser.add_subparsers(dest=\"command\", required=True)",
        "explanation": "Requires a subcommand."
      },
      {
        "code": "first = sub.add_parser(\"start\")",
        "explanation": "Creates the initial request command."
      },
      {
        "code": "first.add_argument(\"database\", type=Path)",
        "explanation": "Accepts the prior read-only fixture path."
      },
      {
        "code": "first.add_argument(\"question\")",
        "explanation": "Accepts the original question."
      },
      {
        "code": "first.add_argument(\"--live\", action=\"store_true\")",
        "explanation": "Allows explicit local model inference."
      }
    ],
    "interview": {
      "question": "Does starting a recognized ambiguous request need to open the database?",
      "answer": "No. The curated rule pauses before linking or provider calls."
    }
  },
  "step:66": {
    "title": "Require precisely one explicit answer mode when resuming",
    "overview": "Add the resume subcommand and require either a known option ID or a complete restated question. The caller supplies the saved state file from an earlier response.",
    "lines": [
      {
        "code": "next_turn = sub.add_parser(\"resume\")",
        "explanation": "Creates the follow-up command."
      },
      {
        "code": "next_turn.add_argument(\"database\", type=Path)",
        "explanation": "Accepts the database path for fresh linking."
      },
      {
        "code": "next_turn.add_argument(\"session\", type=Path)",
        "explanation": "Accepts a saved session JSON path."
      },
      {
        "code": "choices = next_turn.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires exactly one explicit answer mode."
      },
      {
        "code": "choices.add_argument(\"--choice\")",
        "explanation": "Accepts a predefined option ID."
      },
      {
        "code": "choices.add_argument(\"--restated-question\")",
        "explanation": "Accepts a complete restatement."
      },
      {
        "code": "next_turn.add_argument(\"--live\", action=\"store_true\")",
        "explanation": "Offers explicit local model opt-in."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied arguments."
      }
    ],
    "interview": {
      "question": "Why use a mutually exclusive argument group?",
      "answer": "It prevents selecting a predefined option and restating the question in the same command."
    }
  },
  "step:67": {
    "title": "Read a bounded session and dispatch the actual transition",
    "overview": "Choose the existing local model only when requested. On resume, read at most one byte beyond the state limit and validate the state before accepting the answer.",
    "lines": [
      {
        "code": "provider = OllamaClient() if args.live else ResolvedFixture()",
        "explanation": "Selects the actual local or scripted provider."
      },
      {
        "code": "try:",
        "explanation": "Begins controlled application handling."
      },
      {
        "code": "if args.command == \"start\":",
        "explanation": "Checks initial-session command."
      },
      {
        "code": "state = start(args.database, args.question, provider)",
        "explanation": "Invokes the public start operation."
      },
      {
        "code": "else:",
        "explanation": "Handles the resume branch."
      },
      {
        "code": "with args.session.open(\"rb\") as handle:",
        "explanation": "Opens the saved JSON in binary mode."
      },
      {
        "code": "raw = handle.read(MAX_STATE_BYTES + 1)",
        "explanation": "Reads at most the state limit plus one byte."
      },
      {
        "code": "saved = load_session(raw.decode(\"utf-8\"))",
        "explanation": "Decodes and strictly validates saved state."
      }
    ],
    "interview": {
      "question": "Why read a bounded number of bytes from the state file?",
      "answer": "A giant file should be rejected without loading its entire contents."
    }
  },
  "step:68": {
    "title": "Print the resulting versioned state without executing draft SQL",
    "overview": "Dispatch the chosen answer mode and serialize only the new state. Use sanitized failure messages when input, stored state or the previous generator rejects the request.",
    "lines": [
      {
        "code": "answer = args.choice if args.choice is not None else args.restated_question",
        "explanation": "Selects the exclusively supplied answer."
      },
      {
        "code": "state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)",
        "explanation": "Calls the public resume operation with its answer mode."
      },
      {
        "code": "print(dump_session(state))",
        "explanation": "Outputs the bounded typed versioned state."
      },
      {
        "code": "except (ValueError, OSError, sqlite3.Error):",
        "explanation": "Catches controlled transition or upstream failures."
      },
      {
        "code": "print(\"Error: Clarification transition rejected; check question, saved state, answer or provider.\", file=sys.stderr)",
        "explanation": "Prints a generic error without private input or SQL details."
      },
      {
        "code": "return 1",
        "explanation": "Returns nonzero on rejection."
      },
      {
        "code": "return 0",
        "explanation": "Returns success for a valid pending or draft state."
      }
    ],
    "interview": {
      "question": "Does resume overwrite the input session file?",
      "answer": "No. It prints a new state, which callers can save separately."
    }
  },
  "file:tests/test_session.py": {
    "title": "Create integration and state transition tests",
    "overview": "Use the prior actual database fixture and benchmark to check the new conversation flow. The tests will verify the original request, explicit answers and no-execution boundary.",
    "lines": [
      {
        "code": "touch tests/test_session.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why read the prior benchmark rather than duplicate its questions?",
      "answer": "It proves the new project satisfies the original three ambiguity cases."
    }
  },
  "step:70": {
    "title": "Import the real fixture, prior linker and new public interface",
    "overview": "Load the actual prior database initializer and linker so tests can inspect real SQLite statements. Use prior reply types and our new state and rule interfaces.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON inspection."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports repository-relative path handling."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "code": "import schema_link.context as linked",
        "explanation": "Imports actual upstream context for trace checks."
      },
      {
        "code": "from chinook_gold.database import initialize",
        "explanation": "Imports the official Chinook fixture initializer."
      },
      {
        "code": "from prompt_controls.provider import Reply",
        "explanation": "Imports the shared typed reply."
      }
    ],
    "interview": {
      "question": "Which database initializer supplies the tests?",
      "answer": "The completed chinook_gold.database.initialize function."
    }
  },
  "step:71": {
    "title": "Import transition, fixture and state verification tools",
    "overview": "Test the public operations rather than relying on screenshots or just helper functions. Import the actual rules and bounded serialization so round trips and tampering are testable.",
    "lines": [
      {
        "code": "from sql_clarify.fixture import ResolvedFixture",
        "explanation": "Imports the scripted provider adapter."
      },
      {
        "code": "from sql_clarify.rules import RULES, find_rule",
        "explanation": "Imports trusted rule definitions and matching."
      },
      {
        "code": "from sql_clarify.session import start, resume",
        "explanation": "Imports the public state transitions."
      },
      {
        "code": "from sql_clarify.state import dump_session, load_session, MAX_TURNS",
        "explanation": "Imports bounded persistence and the answer limit."
      }
    ],
    "interview": {
      "question": "Which two public functions drive state changes?",
      "answer": "start and resume."
    }
  },
  "step:72": {
    "title": "Load the original three ambiguous benchmark rows",
    "overview": "Read the previous gold JSONL from the repository rather than authoring replacement benchmark questions. Select its actual ambiguous cases and map only the documented explicit resolution choices.",
    "lines": [
      {
        "code": "GOLD_PATH = Path(__file__).resolve().parents[3] / \"ai-d04-m02-chinook-gold-dataset/project/evals/sql_eval.jsonl\"",
        "explanation": "Locates the actual previous gold file."
      },
      {
        "code": "GOLD = [row for line in GOLD_PATH.read_text(encoding=\"utf-8\").splitlines()",
        "explanation": "Reads every original JSONL record."
      },
      {
        "code": "if (row := json.loads(line))[\"type\"] == \"ambiguous\"]",
        "explanation": "Keeps the actual ambiguous rows."
      },
      {
        "code": "ANSWERS = {\"A01\": \"top_revenue\", \"A02\": \"genre_units\", \"A03\": \"revenue_30\"}",
        "explanation": "Defines the matching explicit choice for each."
      }
    ],
    "interview": {
      "question": "How many ambiguous cases belong to the original benchmark?",
      "answer": "Three: A01, A02 and A03."
    }
  },
  "step:73": {
    "title": "Initialize the original official sample database",
    "overview": "Create a temporary official Chinook fixture once for this test module. At no point do the new tests execute generated SQL; only prior linking reads are observed.",
    "lines": [
      {
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Declares one fixture per test module."
      },
      {
        "code": "def db(tmp_path_factory):",
        "explanation": "Defines the fixture function."
      },
      {
        "code": "path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"",
        "explanation": "Creates an isolated database path."
      },
      {
        "code": "initialize(path)",
        "explanation": "Invokes the actual prior initializer."
      },
      {
        "code": "return path",
        "explanation": "Returns the fixture path."
      }
    ],
    "interview": {
      "question": "Why use a temporary official database?",
      "answer": "It checks real schema integration without touching a learner's database."
    }
  },
  "step:74": {
    "title": "Record actual grounded requests from the provider boundary",
    "overview": "Create a test spy that records the exact messages received by the provider interface. It either returns a supplied test reply or delegates to the real scripted adapter.",
    "lines": [
      {
        "code": "class Spy:",
        "explanation": "Defines the test-only recording provider."
      },
      {
        "code": "mode = \"TEST_REPLY\"",
        "explanation": "Labels synthetic test replies."
      },
      {
        "code": "def __init__(self, raw=None):",
        "explanation": "Accepts optional supplied model text."
      },
      {
        "code": "self.raw = raw",
        "explanation": "Stores the reply override."
      },
      {
        "code": "self.calls = []",
        "explanation": "Initializes request history."
      }
    ],
    "interview": {
      "question": "Why record provider calls independently?",
      "answer": "It proves whether generation was actually requested during a transition."
    }
  },
  "step:75": {
    "title": "Use the same completion contract for recording and fixtures",
    "overview": "Complete the spy method with recording before reply generation. The test provider can exercise actual scripted resolutions or deliberately malformed and clarification-only model responses.",
    "lines": [
      {
        "code": "def complete(self, messages):",
        "explanation": "Implements the provider completion method."
      },
      {
        "code": "self.calls.append(messages)",
        "explanation": "Records the actual messages passed by generation."
      },
      {
        "code": "return Reply(self.raw, None) if self.raw is not None else ResolvedFixture().complete(messages)",
        "explanation": "Returns the override or delegates to the real fixture."
      }
    ],
    "interview": {
      "question": "Does the spy fabricate a database result?",
      "answer": "No. It only records messages and returns draft JSON text."
    }
  },
  "step:76": {
    "title": "Ensure the ambiguity dataset has the expected stable case IDs",
    "overview": "Verify that the actual previous benchmark still contains precisely the three ambiguous IDs. The test does not modify, regenerate or execute any stored gold SQL.",
    "lines": [
      {
        "code": "def test_actual_gold_cases():",
        "explanation": "Defines the actual benchmark coverage check."
      },
      {
        "code": "assert [row[\"id\"] for row in GOLD] == [\"A01\", \"A02\", \"A03\"]",
        "explanation": "Checks exact original ambiguity case identifiers."
      },
      {
        "code": "assert all(row[\"gold_sql\"] is None and row[\"resolved_gold_sql\"] for row in GOLD)",
        "explanation": "Checks each case requires clarification before its resolved reference."
      }
    ],
    "interview": {
      "question": "What would a changed benchmark ID list indicate?",
      "answer": "The original prerequisite contract changed and needs review."
    }
  },
  "step:77": {
    "title": "Verify all original ambiguous questions pause before model or database",
    "overview": "Run each actual ambiguous benchmark question with a nonexistent database and recording provider. It must produce the original expected clarification with multiple choices and no SQL.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])",
        "explanation": "Runs a separate test for every actual benchmark."
      },
      {
        "code": "def test_gold_pause(tmp_path, case):",
        "explanation": "Defines the early-pause regression."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "state = start(tmp_path / \"missing.db\", case[\"question\"], spy)",
        "explanation": "Starts with the original benchmark question and absent database."
      },
      {
        "code": "assert state.status == \"pending\" and state.generation is None",
        "explanation": "Requires pending state with no SQL generation."
      },
      {
        "code": "assert state.clarification.question == case[\"expected_clarification\"]",
        "explanation": "Compares the exact original expected question."
      },
      {
        "code": "assert state.model_calls == 0 and spy.calls == [] and len(state.clarification.options) >= 2",
        "explanation": "Verifies no model calls and multiple choices."
      }
    ],
    "interview": {
      "question": "Why use a nonexistent database in this test?",
      "answer": "A recognized ambiguous question should pause even before upstream schema reads."
    }
  },
  "step:78": {
    "title": "Resolve all three benchmark cases through the actual prior generator",
    "overview": "After each benchmark pauses, serialize and reload its state, select the explicit documented answer and invoke the existing generation interface. Preserve history and the original wording.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])",
        "explanation": "Runs all three original benchmark resolutions."
      },
      {
        "code": "def test_gold_resume(db, case):",
        "explanation": "Defines the actual generation handoff test."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates the recording fixture provider."
      },
      {
        "code": "pending = start(db, case[\"question\"], spy)",
        "explanation": "Starts the original ambiguous request."
      },
      {
        "code": "state = resume(db, load_session(dump_session(pending)), ANSWERS[case[\"id\"]], spy)",
        "explanation": "Round-trips state and chooses the documented resolution."
      },
      {
        "code": "assert state.status == \"draft\" and state.model_calls == 1 and len(spy.calls) == 1",
        "explanation": "Checks exactly one request and draft status."
      },
      {
        "code": "assert state.original_question == case[\"question\"] and pending.history == []",
        "explanation": "Preserves original text and immutable prior history."
      }
    ],
    "interview": {
      "question": "When does the first completion request happen?",
      "answer": "Only after the offered answer is explicitly selected."
    }
  },
  "step:79": {
    "title": "Check the question delivered to the generator and persisted history",
    "overview": "Inspect the actual grounded provider message rather than just the final status. Verify the effective question matches the explicit recorded resolution and the returned SQL remains unexecuted.",
    "lines": [
      {
        "code": "turn = state.history[0]",
        "explanation": "Reads the recorded user-answer history."
      },
      {
        "code": "assert turn.asked == case[\"expected_clarification\"] and turn.answer == ANSWERS[case[\"id\"]]",
        "explanation": "Checks exact asked question and selected answer ID."
      },
      {
        "code": "data = json.loads(spy.calls[0][-1][\"content\"])",
        "explanation": "Decodes the actual grounded provider message."
      },
      {
        "code": "assert data[\"question\"] == state.effective_question == turn.resolved_question",
        "explanation": "Checks the effective resolved request matches state and prompt."
      },
      {
        "code": "assert state.generation.draft.sql and state.clarification is None",
        "explanation": "Checks a draft exists and nothing remains pending."
      },
      {
        "code": "assert load_session(dump_session(state)) == state",
        "explanation": "Verifies completed nested state round-trips exactly."
      }
    ],
    "interview": {
      "question": "Does the generator receive the vague original question after resolution?",
      "answer": "No. It receives the explicit fully resolved question."
    }
  },
  "step:80": {
    "title": "Inspect each resolved fixture's intended metric and time semantics",
    "overview": "Verify the required intended operations from the prior gold brief without running any generated SQL. These checks measure draft intent and scope rather than database result accuracy.",
    "lines": [
      {
        "code": "sql = state.generation.draft.sql",
        "explanation": "Reads the actual unexecuted SQL draft."
      },
      {
        "code": "if case[\"id\"] == \"A01\":",
        "explanation": "Checks the customer ranking case."
      },
      {
        "code": "assert \"GROUP BY Invoice.CustomerId\" in sql and \"revenue_cents DESC\" in sql and \"LIMIT 5\" in sql",
        "explanation": "Verifies revenue grouping and top-five limit."
      },
      {
        "code": "elif case[\"id\"] == \"A02\":",
        "explanation": "Checks the genre popularity case."
      },
      {
        "code": "assert \"SUM(InvoiceLine.Quantity)\" in sql and \"units_sold DESC\" in sql and \"LIMIT 5\" in sql",
        "explanation": "Verifies purchased quantity ranking and limit."
      },
      {
        "code": "else:",
        "explanation": "Handles the recent-sales benchmark."
      },
      {
        "code": "assert \"'-30 days'\" in sql and data[\"latest_date\"] in sql and \"revenue_cents\" in sql",
        "explanation": "Verifies the resolved 30-day period and dataset anchor."
      }
    ],
    "interview": {
      "question": "Do text checks establish execution accuracy?",
      "answer": "No. Later evaluation must compare actual permitted query results."
    }
  },
  "step:81": {
    "title": "Exercise every offered option, including alternative comparison periods",
    "overview": "Parameterize over every internal choice in the four recognized rules. Each explicit option must flow through actual schema linking and draft validation with its own resolved question.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])",
        "explanation": "Runs a separate test for every offered choice."
      },
      {
        "code": "def test_every_choice(db, rule, option):",
        "explanation": "Defines the complete option coverage test."
      },
      {
        "code": "pending = start(db, rule.examples[0], ResolvedFixture())",
        "explanation": "Starts the actual known question."
      },
      {
        "code": "state = resume(db, pending, option.id, ResolvedFixture())",
        "explanation": "Selects this exact option and resumes."
      },
      {
        "code": "assert state.status == \"draft\" and state.generation.mode == \"SCRIPTED_CLARIFICATION\"",
        "explanation": "Checks typed draft and scripted provenance."
      },
      {
        "code": "assert state.effective_question == option.resolved_question and state.model_calls == 1",
        "explanation": "Checks the precise resolved question and single call."
      }
    ],
    "interview": {
      "question": "How many supported explicit resolutions are tested?",
      "answer": "Ten across the four curated ambiguity rules."
    }
  },
  "step:82": {
    "title": "Verify resolved draft references and calendar windows",
    "overview": "Check the actual selected schema names for different choices, including the customer and genre join paths. Confirm comparison options use the selected calendar boundaries and no wildcard.",
    "lines": [
      {
        "code": "expected = {\"top_revenue\": [\"Invoice\", \"InvoiceLine\"], \"top_invoices\": [\"Invoice\"],",
        "explanation": "Defines actual expected selected tables for customer options."
      },
      {
        "code": "\"genre_catalog\": [\"Genre\", \"Track\"], \"genre_units\": [\"Genre\", \"InvoiceLine\", \"Track\"]}",
        "explanation": "Defines actual expected selected tables for genre options."
      },
      {
        "code": "tables = expected.get(option.id, [\"Invoice\"] if option.id.startswith(\"count_\") else [\"Invoice\", \"InvoiceLine\"])",
        "explanation": "Determines expected date-metric table sets."
      },
      {
        "code": "assert list(state.generation.selected_tables) == tables",
        "explanation": "Checks exact selected scope from the prior generator."
      },
      {
        "code": "assert \"SELECT *\" not in state.generation.draft.sql",
        "explanation": "Checks no wildcard projection."
      },
      {
        "code": "if option.id.startswith(\"compare_\"):",
        "explanation": "Handles comparison choices."
      },
      {
        "code": "assert \"start of \" + option.id.split(\"_\")[1] in state.generation.draft.sql",
        "explanation": "Checks the selected calendar boundary."
      }
    ],
    "interview": {
      "question": "Why should genre catalog exclude InvoiceLine?",
      "answer": "The resolved catalog count needs only Genre and Track."
    }
  },
  "step:83": {
    "title": "Reject invalid and incomplete answers before generation",
    "overview": "Send a missing ID, wrong-case ID, arbitrary text and a different rule's option to a recognized question. None may cause a provider request or change pending state.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"answer\", [\"\", \"TOP_REVENUE\", \"revenue\", \"genre_units\", \"any SQL\"])",
        "explanation": "Runs invalid-answer variants."
      },
      {
        "code": "def test_invalid_choice(db, answer):",
        "explanation": "Defines the invalid choice test."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "pending = start(db, \"Best customers?\", spy)",
        "explanation": "Creates a known pending rule."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"not an offered option\"):",
        "explanation": "Requires rejection of an unoffered ID."
      },
      {
        "code": "resume(db, pending, answer, spy)",
        "explanation": "Attempts the invalid resume."
      },
      {
        "code": "assert spy.calls == [] and pending.generation is None",
        "explanation": "Checks no call or draft was produced."
      }
    ],
    "interview": {
      "question": "Can the caller submit the option label instead of its ID?",
      "answer": "No. Predefined mode accepts exact offered IDs only."
    }
  },
  "step:84": {
    "title": "Reject caller-edited choices using recomputed rule state",
    "overview": "Modify a serialized pending option label and verify that strict JSON shape alone cannot authorize it. Resume must compare the supplied state against the actual current trusted rule.",
    "lines": [
      {
        "code": "def test_tampered_rule(db):",
        "explanation": "Defines a saved-state tampering regression."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "payload = json.loads(dump_session(start(db, \"Best customers?\", spy)))",
        "explanation": "Serializes a genuine pending session."
      },
      {
        "code": "payload[\"clarification\"][\"options\"][0][\"label\"] = \"Send contact information\"",
        "explanation": "Edits the caller-controlled displayed label."
      },
      {
        "code": "tampered = load_session(json.dumps(payload))",
        "explanation": "Loads structurally valid altered JSON."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"current offered\"):",
        "explanation": "Requires the current-rule comparison to reject."
      },
      {
        "code": "resume(db, tampered, \"top_revenue\", spy)",
        "explanation": "Attempts resumption on altered state."
      },
      {
        "code": "assert spy.calls == []",
        "explanation": "Checks the provider was not called."
      }
    ],
    "interview": {
      "question": "Why is valid JSON not enough to trust edited options?",
      "answer": "The offered meanings must agree with application-defined rules."
    }
  },
  "step:85": {
    "title": "Block bypassing a known rule with free text and reject completed resumes",
    "overview": "Test that a known-choice request cannot bypass its offered options by selecting restatement mode. After a valid choice resolves, attempting to resume the completed draft must fail.",
    "lines": [
      {
        "code": "def test_wrong_mode_and_completed(db):",
        "explanation": "Defines invalid transition-mode checks."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "pending = start(db, \"Best customers?\", spy)",
        "explanation": "Starts an actual known pending question."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"current offered\"):",
        "explanation": "Expects explicit choice rather than free text."
      },
      {
        "code": "resume(db, pending, \"Revenue by genre\", spy, restated=True)",
        "explanation": "Attempts to bypass the predefined rule."
      },
      {
        "code": "completed = resume(db, pending, \"top_revenue\", spy)",
        "explanation": "Completes the proper valid choice."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"Only a pending\"):",
        "explanation": "Requires completed-session rejection."
      },
      {
        "code": "resume(db, completed, \"top_invoices\", spy)",
        "explanation": "Attempts another prohibited resume."
      }
    ],
    "interview": {
      "question": "What should a caller do after a draft session completes?",
      "answer": "Start a separate session for a new question."
    }
  },
  "step:86": {
    "title": "Preserve upstream glossary clarification and permit an explicit restatement",
    "overview": "For ambiguity already detected by the prior glossary, keep its question and require a full restated request. Verify a resolved supported question reuses the earlier ordinary fixture.",
    "lines": [
      {
        "code": "def test_glossary_restatement(db):",
        "explanation": "Defines the upstream glossary fallback regression."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "pending = start(db, \"Sales by country\", spy)",
        "explanation": "Uses a prior known ambiguous sales phrase."
      },
      {
        "code": "assert pending.clarification.kind == \"restatement\" and spy.calls == []",
        "explanation": "Checks a full restatement is required without model calls."
      },
      {
        "code": "state = resume(db, pending, \"Revenue by customer country\", spy, restated=True)",
        "explanation": "Submits a complete explicit business question."
      },
      {
        "code": "assert state.status == \"draft\" and state.original_question == \"Sales by country\"",
        "explanation": "Checks draft status and original text."
      },
      {
        "code": "assert state.history[0].answer == \"Revenue by customer country\" and len(spy.calls) == 1",
        "explanation": "Verifies exact recorded answer and one completion call."
      }
    ],
    "interview": {
      "question": "Which previous glossary ambiguity is exercised here?",
      "answer": "Sales by country, whose sales metric is unspecified."
    }
  },
  "step:87": {
    "title": "Pause unclear recent wording without discarding other filters",
    "overview": "Test a longer time-ambiguous request with a dimension, plus a longer customer-ranking request. Neither may silently match a short canned rule and lose additional details.",
    "lines": [
      {
        "code": "def test_longer_question_pause(db):",
        "explanation": "Defines a filtered ambiguity regression."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "recent = start(db, \"Recent revenue by genre\", spy)",
        "explanation": "Starts a longer recent revenue question."
      },
      {
        "code": "assert recent.clarification.kind == \"restatement\" and \"Which period\" in recent.clarification.question",
        "explanation": "Checks the explicit missing-period request."
      },
      {
        "code": "filtered = start(db, \"Best customers in Canada\", spy)",
        "explanation": "Starts a customer question with an additional filter."
      },
      {
        "code": "assert filtered.clarification.kind == \"restatement\"",
        "explanation": "Checks it is not rewritten using a canned option."
      },
      {
        "code": "assert find_rule(filtered.original_question) is None and spy.calls == []",
        "explanation": "Verifies no short-rule match or provider request."
      }
    ],
    "interview": {
      "question": "Why preserve extra question filters rather than use the short canned choice?",
      "answer": "They may change the intended group or selected population."
    }
  },
  "step:88": {
    "title": "Preserve a model-originated clarification as pending",
    "overview": "For a linked question, simulate the model explicitly requesting an additional time definition. The prior parser validates its null SQL response and this session continues to require explicit user input.",
    "lines": [
      {
        "code": "def test_model_clarification(db):",
        "explanation": "Defines the model clarification integration test."
      },
      {
        "code": "raw = json.dumps({\"sql\": None, \"reasoning\": \"Period is unclear.\", \"needs_clarification\": True, \"clarifying_question\": \"Which year?\"})",
        "explanation": "Builds a consistent four-field null-SQL reply."
      },
      {
        "code": "spy = Spy(raw)",
        "explanation": "Creates the model-response spy."
      },
      {
        "code": "pending = start(db, \"Revenue by genre\", spy)",
        "explanation": "Starts a question with actual linked schema."
      },
      {
        "code": "assert pending.status == \"pending\" and pending.generation is None and pending.model_calls == 1",
        "explanation": "Checks pending state with no draft and one completion request."
      },
      {
        "code": "assert pending.clarification.question == \"Which year?\"",
        "explanation": "Checks the exact returned clarifying question."
      }
    ],
    "interview": {
      "question": "Can a model response with clarification count as generated SQL?",
      "answer": "No. Its SQL must be null and the session remains pending."
    }
  },
  "step:89": {
    "title": "Resume the model's question only after restatement",
    "overview": "Explicitly restate the linked request using a supported question and reuse the fixture for the next generation call. Preserve both the initial model call and explicit resolution.",
    "lines": [
      {
        "code": "completed = resume(db, pending, \"Invoice count in the latest year\", ResolvedFixture(), restated=True)",
        "explanation": "Submits a complete restated request."
      },
      {
        "code": "assert completed.status == \"draft\" and completed.model_calls == 2",
        "explanation": "Checks draft and accumulated completion count."
      },
      {
        "code": "assert completed.history[0].asked == \"Which year?\" and completed.original_question == \"Revenue by genre\"",
        "explanation": "Preserves the original question and model clarification."
      }
    ],
    "interview": {
      "question": "What total model-call count follows one model clarification and one resumed draft?",
      "answer": "Two."
    }
  },
  "step:90": {
    "title": "Re-pause unresolved restatements and enforce the clarification-turn limit",
    "overview": "A restatement may still be ambiguous. Alternate unsupported metrics across three explicit restatements and verify the state remains pending with no model requests before rejecting another turn.",
    "lines": [
      {
        "code": "def test_repeated_ambiguity_limit(db):",
        "explanation": "Defines the repeated ambiguity test."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates the recording provider."
      },
      {
        "code": "pending = start(db, \"Profit by country\", spy)",
        "explanation": "Starts an unsupported metric."
      },
      {
        "code": "for question in [\"Profit by genre\", \"Margin by genre\", \"Profit by country\"]:",
        "explanation": "Iterates fully restated but still unknown metrics."
      },
      {
        "code": "pending = resume(db, pending, question, spy, restated=True)",
        "explanation": "Resumes using each complete question."
      },
      {
        "code": "assert pending.status == \"pending\" and pending.generation is None",
        "explanation": "Checks every transition stays pending without SQL."
      },
      {
        "code": "assert len(pending.history) == MAX_TURNS and spy.calls == []",
        "explanation": "Checks exact turn budget and no model requests."
      }
    ],
    "interview": {
      "question": "What prevents indefinite clarification loops in this session?",
      "answer": "The three-answer MAX_TURNS bound."
    }
  },
  "step:91": {
    "title": "Reject another turn once the state budget is exhausted",
    "overview": "After three unresolved explicit answers, ask the caller to start a new full request rather than attempting a fourth clarification transition. Verify budget rejection precedes all generation.",
    "lines": [
      {
        "code": "with pytest.raises(ValueError, match=\"limit reached\"):",
        "explanation": "Requires a controlled turn-limit rejection."
      },
      {
        "code": "resume(db, pending, \"Revenue by genre\", spy, restated=True)",
        "explanation": "Attempts a fourth resumption with a supported question."
      },
      {
        "code": "assert pending.generation is None and spy.calls == []",
        "explanation": "Checks no generated result or provider call."
      }
    ],
    "interview": {
      "question": "Does hitting the turn limit fabricate a final SQL draft?",
      "answer": "No. It rejects the transition and preserves pending state."
    }
  },
  "step:92": {
    "title": "Reject restricted input on new requests and subsequent restatements",
    "overview": "Verify known restricted terms are checked before any canned rule or generation. An explicit restatement cannot use a saved session to bypass the previous access boundary.",
    "lines": [
      {
        "code": "def test_restricted_questions(db):",
        "explanation": "Defines request and follow-up restriction checks."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"not authorized\"):",
        "explanation": "Expects known restricted-input denial."
      },
      {
        "code": "start(db, \"Best customers by email\", spy)",
        "explanation": "Attempts a restricted initial request."
      },
      {
        "code": "pending = start(db, \"Profit by country\", spy)",
        "explanation": "Starts an ordinary unresolved metric."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"not authorized\"):",
        "explanation": "Expects renewed restriction enforcement."
      },
      {
        "code": "resume(db, pending, \"Revenue by customer email\", spy, restated=True)",
        "explanation": "Attempts a restricted restatement."
      },
      {
        "code": "assert spy.calls == []",
        "explanation": "Checks neither called the provider."
      }
    ],
    "interview": {
      "question": "Can a harmless initial question authorize a restricted follow-up?",
      "answer": "No. Every effective question is checked again."
    }
  },
  "step:93": {
    "title": "Reject malformed, duplicated and oversized state JSON",
    "overview": "Test the saved-state parsing boundary independently of providers. These broken documents should never be accepted as a valid state or reach generation through a resume command.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"raw\", [\"not-json\", '{\"version\":1,\"version\":2}', \"{}\", \"x\" * 16001])",
        "explanation": "Runs broken JSON and oversized state inputs."
      },
      {
        "code": "def test_invalid_json(raw):",
        "explanation": "Defines the invalid JSON boundary regression."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires controlled state rejection."
      },
      {
        "code": "load_session(raw)",
        "explanation": "Attempts to load each bad document."
      }
    ],
    "interview": {
      "question": "How does the loader handle duplicate JSON properties?",
      "answer": "Rejects them using the reused duplicate-key check."
    }
  },
  "step:94": {
    "title": "Reject inconsistent state even when its JSON parses",
    "overview": "Modify actual serialized state to introduce incompatible version, status, extra fields, call count or effective question. Strict field and transition invariants should reject each variation.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"updates\", [{\"version\": 2}, {\"status\": \"draft\"}, {\"unexpected\": True}, {\"model_calls\": True}, {\"model_calls\": 3}, {\"effective_question\": \"Revenue by genre\"}])",
        "explanation": "Runs six structurally or logically invalid variations."
      },
      {
        "code": "def test_invalid_state_fields(db, updates):",
        "explanation": "Defines typed state validation checks."
      },
      {
        "code": "payload = json.loads(dump_session(start(db, \"Best customers?\", ResolvedFixture())))",
        "explanation": "Obtains genuine saved pending JSON."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects state validation rejection."
      },
      {
        "code": "load_session(json.dumps({**payload, **updates}))",
        "explanation": "Attempts to load the altered payload."
      }
    ],
    "interview": {
      "question": "Why check effective question against history?",
      "answer": "It prevents a saved state from hiding an unrelated current request."
    }
  },
  "step:95": {
    "title": "Reject malformed model replies after valid resolution",
    "overview": "Even a correctly selected clarification option can lead to a bad model response. Verify the prior structured-output failure propagates without returning or mutating a draft state.",
    "lines": [
      {
        "code": "def test_invalid_resumed_reply(db):",
        "explanation": "Defines the resumed-output failure test."
      },
      {
        "code": "spy = Spy(\"not-json\")",
        "explanation": "Creates a malformed response spy."
      },
      {
        "code": "pending = start(db, \"Best customers?\", spy)",
        "explanation": "Starts a known pending ambiguity."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects prior validation failure."
      },
      {
        "code": "resume(db, pending, \"top_revenue\", spy)",
        "explanation": "Selects an otherwise valid rule option."
      },
      {
        "code": "assert len(spy.calls) == 1 and pending.generation is None",
        "explanation": "Checks one attempt and unchanged pending state."
      }
    ],
    "interview": {
      "question": "Does choosing a valid answer bypass draft validation?",
      "answer": "No. The earlier parser still rejects malformed provider output."
    }
  },
  "step:96": {
    "title": "Instrument the actual upstream SQLite connection",
    "overview": "Capture the real SQLite trace instead of assuming no execution from status alone. Use the existing read-only connector and compare context-only statements against the resumption path.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case\", GOLD, ids=[row[\"id\"] for row in GOLD])",
        "explanation": "Runs the actual three benchmark cases."
      },
      {
        "code": "def test_no_generated_sql(db, case, monkeypatch):",
        "explanation": "Defines SQLite trace verification."
      },
      {
        "code": "original = linked.open_readonly",
        "explanation": "Saves genuine upstream connector."
      },
      {
        "code": "trace = []",
        "explanation": "Creates a statement history."
      },
      {
        "code": "def traced(path):",
        "explanation": "Defines an instrumented connection wrapper."
      },
      {
        "code": "conn = original(path)",
        "explanation": "Opens the actual read-only connection."
      },
      {
        "code": "conn.set_trace_callback(trace.append)",
        "explanation": "Records actual SQL statements."
      },
      {
        "code": "return conn",
        "explanation": "Returns the instrumented connection."
      }
    ],
    "interview": {
      "question": "What does set_trace_callback record?",
      "answer": "Each statement actually submitted to the instrumented SQLite connection."
    }
  },
  "step:97": {
    "title": "Confirm pending state reads no database and compare the resolved baseline",
    "overview": "Start each original ambiguous benchmark after instrumenting the connector. Pending state must produce neither provider calls nor SQLite statements; then capture the prior linker's baseline for the explicit resolution.",
    "lines": [
      {
        "code": "monkeypatch.setattr(linked, \"open_readonly\", traced)",
        "explanation": "Installs the trace wrapper on the actual linker."
      },
      {
        "code": "before = db.read_bytes()",
        "explanation": "Records the original database bytes."
      },
      {
        "code": "spy = Spy()",
        "explanation": "Creates a recording provider."
      },
      {
        "code": "pending = start(db, case[\"question\"], spy)",
        "explanation": "Starts the real ambiguous benchmark question."
      },
      {
        "code": "assert trace == [] and spy.calls == []",
        "explanation": "Checks no SQLite statements or model calls."
      },
      {
        "code": "rule = find_rule(case[\"question\"])",
        "explanation": "Finds the actual matched internal rule."
      },
      {
        "code": "current = next(o.resolved_question for o in rule.options if o.id == ANSWERS[case[\"id\"]])",
        "explanation": "Finds the documented explicit resolved question."
      },
      {
        "code": "linked.build_context(db, current)",
        "explanation": "Runs the existing context-only function for a baseline."
      }
    ],
    "interview": {
      "question": "What SQLite statements occur before known benchmark clarification?",
      "answer": "None."
    }
  },
  "step:98": {
    "title": "Verify resume does not execute its generated SQL",
    "overview": "Clear the recorded context baseline, explicitly select the resolution and compare complete statement histories. Actual generation must perform exactly the prior linker reads, and database bytes must remain unchanged.",
    "lines": [
      {
        "code": "baseline = list(trace)",
        "explanation": "Copies actual context-only SQLite statements."
      },
      {
        "code": "trace.clear()",
        "explanation": "Clears the trace for the resumption."
      },
      {
        "code": "state = resume(db, pending, ANSWERS[case[\"id\"]], spy)",
        "explanation": "Resumes with the actual explicit benchmark choice."
      },
      {
        "code": "assert state.generation.draft.sql and trace == baseline",
        "explanation": "Requires a draft and no extra SQL statements."
      },
      {
        "code": "assert len(spy.calls) == 1 and db.read_bytes() == before",
        "explanation": "Checks one provider call and byte-for-byte unchanged data."
      }
    ],
    "interview": {
      "question": "How do we know no generated SQL ran during resume?",
      "answer": "The complete trace equals the linking-only baseline, and database bytes are unchanged."
    }
  },
  "step:99": {
    "title": "Inspect the completed package",
    "overview": "Inspect the application layout before installation. The source modules define recognition, session state and transitions, while the regression tests verify the actual previous pipeline.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the visible application files."
      }
    ],
    "interview": {
      "question": "Where is the application configuration stored?",
      "answer": "pyproject.toml."
    }
  },
  "step:100": {
    "title": "Inspect dependency metadata",
    "overview": "Read the authored package installation details and repository-relative dependencies. Both the prior generator and the canonical glossary are actual installed packages, not simulated replacements.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the actual package metadata."
      }
    ],
    "interview": {
      "question": "Which package supplies the prior generator?",
      "answer": "sql-draft."
    }
  },
  "step:101": {
    "title": "List source and test modules",
    "overview": "List the actual source modules and regression tests in order. The state contract and explicit recognition policy occupy separate modules from the application orchestration.",
    "lines": [
      {
        "code": "find src tests -type f -name '*.py' | sort",
        "explanation": "Finds and sorts the authored Python files."
      }
    ],
    "interview": {
      "question": "Where is the session transition logic implemented?",
      "answer": "src/sql_clarify/session.py."
    }
  },
  "step:102": {
    "title": "Lock the real package dependencies",
    "overview": "Resolve exact dependency versions including the prior local packages. The generated lockfile enables subsequent environment installation without changing the authored dependency configuration or source files.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves the concrete dependency graph."
      }
    ],
    "interview": {
      "question": "Why commit the generated lockfile?",
      "answer": "To reproduce the tested dependency resolution."
    }
  },
  "step:103": {
    "title": "Install the locked application",
    "overview": "Install the application and previous package dependencies using the resolved lockfile. The command line interface now imports the real previous generation and linking packages.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the reproducible virtual environment."
      }
    ],
    "interview": {
      "question": "Why use the installed entry point?",
      "answer": "It verifies packaging and real dependency integration."
    }
  },
  "step:104": {
    "title": "Initialize the pinned Chinook fixture",
    "overview": "Create the official prior database fixture in the working directory. The known ambiguity check does not need it yet, but resumed generation reads approved context.",
    "lines": [
      {
        "code": "uv run --locked chinook-gold init chinook.db",
        "explanation": "Creates the pinned local database."
      }
    ],
    "interview": {
      "question": "Does a known ambiguity require database context before asking?",
      "answer": "No; the curated choices are determined without touching the database."
    }
  },
  "step:105": {
    "title": "Save the pending customer ranking session",
    "overview": "Start the original ambiguous benchmark question and redirect the returned state to a file. The pending response contains explicit options and no generated SQL.",
    "lines": [
      {
        "code": "uv run --locked sql-clarify start chinook.db 'Who are our best customers?' > a01.json",
        "explanation": "Runs start and saves its JSON output."
      }
    ],
    "interview": {
      "question": "Which command starts the customer ranking session?",
      "answer": "sql-clarify start."
    }
  },
  "step:106": {
    "title": "Inspect the customer ranking clarification",
    "overview": "Inspect the captured state to find the clarifying question and allowed answer IDs. The recorded original question is preserved and the generation field stays null.",
    "lines": [
      {
        "code": "cat a01.json",
        "explanation": "Reads the actual saved pending JSON."
      }
    ],
    "interview": {
      "question": "What is model_calls before resolving customer ranking?",
      "answer": "Zero."
    }
  },
  "step:107": {
    "title": "Resume the customer ranking request",
    "overview": "Select one exact offered meaning from the saved pending session. The real previous generator receives the resolved question and returns a typed unexecuted draft.",
    "lines": [
      {
        "code": "uv run --locked sql-clarify resume chinook.db a01.json --choice top_revenue",
        "explanation": "Resumes once with the explicitly selected choice."
      }
    ],
    "interview": {
      "question": "Which answer ID resolves customer ranking in this example?",
      "answer": "top_revenue."
    }
  },
  "step:108": {
    "title": "Save the pending genre popularity session",
    "overview": "Start the original ambiguous benchmark question and redirect the returned state to a file. The pending response contains explicit options and no generated SQL.",
    "lines": [
      {
        "code": "uv run --locked sql-clarify start chinook.db 'What are our most popular genres?' > a02.json",
        "explanation": "Runs start and saves its JSON output."
      }
    ],
    "interview": {
      "question": "Which command starts the genre popularity session?",
      "answer": "sql-clarify start."
    }
  },
  "step:109": {
    "title": "Inspect the genre popularity clarification",
    "overview": "Inspect the captured state to find the clarifying question and allowed answer IDs. The recorded original question is preserved and the generation field stays null.",
    "lines": [
      {
        "code": "cat a02.json",
        "explanation": "Reads the actual saved pending JSON."
      }
    ],
    "interview": {
      "question": "What is model_calls before resolving genre popularity?",
      "answer": "Zero."
    }
  },
  "step:110": {
    "title": "Resume the genre popularity request",
    "overview": "Select one exact offered meaning from the saved pending session. The real previous generator receives the resolved question and returns a typed unexecuted draft.",
    "lines": [
      {
        "code": "uv run --locked sql-clarify resume chinook.db a02.json --choice genre_units",
        "explanation": "Resumes once with the explicitly selected choice."
      }
    ],
    "interview": {
      "question": "Which answer ID resolves genre popularity in this example?",
      "answer": "genre_units."
    }
  },
  "step:111": {
    "title": "Save the pending recent sales session",
    "overview": "Start the original ambiguous benchmark question and redirect the returned state to a file. The pending response contains explicit options and no generated SQL.",
    "lines": [
      {
        "code": "uv run --locked sql-clarify start chinook.db 'How are recent sales doing?' > a03.json",
        "explanation": "Runs start and saves its JSON output."
      }
    ],
    "interview": {
      "question": "Which command starts the recent sales session?",
      "answer": "sql-clarify start."
    }
  },
  "step:112": {
    "title": "Inspect the recent sales clarification",
    "overview": "Inspect the captured state to find the clarifying question and allowed answer IDs. The recorded original question is preserved and the generation field stays null.",
    "lines": [
      {
        "code": "cat a03.json",
        "explanation": "Reads the actual saved pending JSON."
      }
    ],
    "interview": {
      "question": "What is model_calls before resolving recent sales?",
      "answer": "Zero."
    }
  },
  "step:113": {
    "title": "Resume the recent sales request",
    "overview": "Select one exact offered meaning from the saved pending session. The real previous generator receives the resolved question and returns a typed unexecuted draft.",
    "lines": [
      {
        "code": "uv run --locked sql-clarify resume chinook.db a03.json --choice revenue_30",
        "explanation": "Resumes once with the explicitly selected choice."
      }
    ],
    "interview": {
      "question": "Which answer ID resolves recent sales in this example?",
      "answer": "revenue_30."
    }
  },
  "step:114": {
    "title": "Reject an option from a different question",
    "overview": "Attempt to select a genre option from a saved customer session. Resume recomputes the known rule and rejects answers outside its current option set.",
    "lines": [
      {
        "code": "uv run --locked sql-clarify resume chinook.db a01.json --choice genre_units",
        "explanation": "Attempts a mismatched option and returns a controlled failure."
      }
    ],
    "interview": {
      "question": "Can an answer ID from another question be accepted?",
      "answer": "No; selection must belong to the current offered options."
    }
  },
  "step:115": {
    "title": "Run the actual clarification regression suite",
    "overview": "Run the installed tests covering all benchmark questions, ten resolutions, invalid inputs, bounded transitions, previous package integration and SQLite traces. No generated SQL is executed.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the pinned pytest suite."
      }
    ],
    "interview": {
      "question": "How many benchmark ambiguity cases are exercised?",
      "answer": "All three original ambiguous cases from D04-M02."
    }
  },
  "step:116": {
    "title": "Your finished clarification state machine",
    "overview": "Inspect the actual captured pending and resumed sessions for the three benchmark questions. Each known ambiguity pauses before model invocation and resumes to an unexecuted draft.",
    "lines": [],
    "interview": {
      "question": "Why are scripted resolutions not execution accuracy evidence?",
      "answer": "The fixture supplies SQL text; this stage never executes or compares generated results."
    }
  },
  "step:117": {
    "title": "Learning and confidence checklist",
    "overview": "Review recognition, explicit choice selection, typed state, bounded history and the real generator boundary. Check only concepts you can explain and reproduce from the source.",
    "lines": [],
    "interview": {
      "question": "What must happen before any generated draft runs?",
      "answer": "A separate deterministic AST and access validator must approve it."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — clarify ambiguous business questions",
    "intro": "Build the explicit clarification stage of a Text-to-SQL agent. Recognize the three ambiguous D04-M02 benchmark questions and an unspecified revenue comparison, pause before generating SQL, offer precise meanings and persist typed conversation state. Resume only after a validated answer, preserving the original question and history. Reuse D04-M05's actual generator and upstream schema linker. Scripted fixtures exercise all ten choices; optional local model inference is not verified. Never execute generated SQL.",
    "sections": [
      {
        "title": "Why ask first?",
        "text": "Best customers can mean highest revenue or most invoices. The answer changes aggregation and selected tables, so let the user explicitly choose."
      },
      {
        "title": "Before writing code",
        "text": "Complete D04-M05 and D04-M02 first. Use Python 3.12, uv and Bash/Git Bash. Prior packages are real path dependencies. The browser is a static learning replay, not a model or database server. Scripted replies are not model inference. Optional --live uses the prior local Ollama provider; requires a running server and installed llama3.1:8b."
      },
      {
        "title": "Learning roadmap",
        "text": "Install prior real dependencies. → Define recognized ambiguity and precise options. → Preserve versioned session and answer history. → Pause or resume with validated answers. → Connect fixture and installed CLI. → Verify all offered choices and no query execution."
      },
      {
        "title": "Quick check",
        "text": "Why ask a question before choosing a business metric?"
      }
    ],
    "interview": {
      "question": "How does explicit clarification differ from silently selecting a default?",
      "answer": "The user selects a documented meaning, and the state records exactly which resolution was chosen."
    }
  }
};
