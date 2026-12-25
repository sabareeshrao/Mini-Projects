window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository workspace",
    "overview": "Start at the repository root because the new application installs the completed Chinook package directly. The earlier database explorer remains unchanged and reusable throughout this lesson.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "Why start at the repository root?",
      "answer": "The project and relative dependency paths are defined from this checkout."
    }
  },
  "step:2": {
    "title": "Create the independent application directory",
    "overview": "Create a separate application for the business glossary rather than adding new responsibilities to the explorer. This program will explain metric definitions before SQL generation.",
    "lines": [
      {
        "code": "mkdir -p ai-d04-m03-business-glossary/project",
        "explanation": "Creates this project and its application folder."
      }
    ],
    "interview": {
      "question": "Why separate metric lookup from SQL execution?",
      "answer": "The glossary defines what a query should mean before constructing or running it."
    }
  },
  "step:3": {
    "title": "Enter the glossary application",
    "overview": "Enter the new application folder to keep all relative dependency paths predictable. Commands that follow will be run here unless the lesson explicitly says otherwise.",
    "lines": [
      {
        "code": "cd ai-d04-m03-business-glossary/project",
        "explanation": "Changes into the new application folder."
      }
    ],
    "interview": {
      "question": "Where will the command create a local database?",
      "answer": "In the selected working directory or the supplied absolute path."
    }
  },
  "step:4": {
    "title": "Confirm Python",
    "overview": "Reuse the same Python interpreter version as the earlier Chinook benchmark. Keeping the runtime consistent allows the installed glossary package to import the verified database interfaces.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the current Python version."
      }
    ],
    "interview": {
      "question": "Why keep Python 3.12 for this lesson?",
      "answer": "The local dependencies already target Python 3.12."
    }
  },
  "step:5": {
    "title": "Confirm uv",
    "overview": "Confirm the established package manager before installing a new YAML parser. Its generated lockfile records versions for both new and reused dependencies in this lesson.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What will uv resolve for us?",
      "answer": "The local Chinook and SQL packages, PyYAML and the development test dependencies."
    }
  },
  "step:6": {
    "title": "Create the package directory",
    "overview": "Create the importable source folder where approved business definitions and lookup logic will live together. Package resources keep definitions available even outside the repository directory.",
    "lines": [
      {
        "code": "mkdir -p src/business_glossary",
        "explanation": "Creates the new package directory."
      }
    ],
    "interview": {
      "question": "Why place glossary.yaml inside the package?",
      "answer": "The installed command must locate it reliably from any working directory."
    }
  },
  "step:7": {
    "title": "Create the test directory",
    "overview": "Keep test cases apart from implementation files, as in the SQL benchmark. They will exercise real database metadata, deterministic phrase matches and ambiguous or unknown requests.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates a separate test folder."
      }
    ],
    "interview": {
      "question": "Why keep tests separate from runtime source?",
      "answer": "They verify the public behavior without becoming production application logic."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package configuration",
    "overview": "Create the empty package configuration before adding build metadata. This project owns the glossary while importing the previously implemented SQLite functionality through local installable packages.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What does pyproject.toml configure?",
      "answer": "Packaging metadata, dependencies, console commands and test tooling."
    }
  },
  "step:9": {
    "title": "Declare the build backend",
    "overview": "Begin with the same build system as the previous project. Keeping the backend pinned avoids introducing a different packaging mechanism before we learn metric lookup.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the tested setuptools version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the Python build backend."
      }
    ],
    "interview": {
      "question": "Why pin the setuptools version?",
      "answer": "A known build backend makes packaging reproducible."
    }
  },
  "step:10": {
    "title": "Name the glossary and pin runtime dependencies",
    "overview": "Declare the independent distribution and its dependencies. PyYAML reads our small structured configuration, while the previous packages provide Chinook metadata access and the read only connection.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts the project metadata."
      },
      {
        "code": "name = \"business-glossary\"",
        "explanation": "Names the distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Defines its first release."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]",
        "explanation": "Pins the actual prior packages and YAML parser."
      }
    ],
    "interview": {
      "question": "What new library is introduced here?",
      "answer": "PyYAML, for parsing the structured glossary resource."
    }
  },
  "step:11": {
    "title": "Resolve both actual earlier projects",
    "overview": "Point uv at the local repository paths instead of recreating the earlier source. The new package imports both the Chinook metadata and the read only SQLite contract.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local dependency sources."
      },
      {
        "code": "chinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }",
        "explanation": "Resolves the previous Chinook project."
      },
      {
        "code": "store-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }",
        "explanation": "Resolves the original SQL package."
      }
    ],
    "interview": {
      "question": "How do these path sources avoid duplicated code?",
      "answer": "uv installs the previous project distributions directly from their directories."
    }
  },
  "step:12": {
    "title": "Expose the command and bundle the glossary",
    "overview": "Register a command that will return glossary records as JSON. Packaged YAML is the authoritative definition resource, so the installed CLI can read it from anywhere.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts installed command registration."
      },
      {
        "code": "metric-lookup = \"business_glossary.cli:main\"",
        "explanation": "Maps metric-lookup to the main function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Finds Python packages under src."
      },
      {
        "code": "[tool.setuptools.package-data]",
        "explanation": "Starts packaged resource settings."
      },
      {
        "code": "business_glossary = [\"glossary.yaml\"]",
        "explanation": "Ships the authoritative YAML file."
      }
    ],
    "interview": {
      "question": "Why use package data for YAML?",
      "answer": "Configuration accompanies the installed Python distribution."
    }
  },
  "step:13": {
    "title": "Pin the test framework",
    "overview": "Add pytest in a separate development group. The glossary lookup only requires the runtime dependencies, while developers need an automated way to compare matching behavior.",
    "lines": [
      {
        "code": "[dependency-groups]",
        "explanation": "Starts the development dependency group."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the previously used pytest release."
      }
    ],
    "interview": {
      "question": "Is pytest required for the installed lookup itself?",
      "answer": "No. It verifies the behavior during development."
    }
  },
  "file:src/business_glossary/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Create the initializer before adding version metadata. The new distribution has its own identity and can expose records to later schema selection and SQL generation lessons.",
    "lines": [
      {
        "code": "touch src/business_glossary/__init__.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What makes business_glossary an importable package?",
      "answer": "Its package directory and __init__.py file."
    }
  },
  "step:15": {
    "title": "Declare the package version",
    "overview": "Record the version so consumers can identify the glossary implementation separately from the earlier data release. We will also version the structure of the definitions themselves.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes the installed package version."
      }
    ],
    "interview": {
      "question": "Why version the application separately from its data?",
      "answer": "Code and business definition changes may follow different release schedules."
    }
  },
  "file:src/business_glossary/glossary.yaml": {
    "title": "Create the business definition resource",
    "overview": "Create an empty YAML resource for the project’s curated business vocabulary. Instead of inferring a formula from every user question, we will explicitly document approved lesson definitions.",
    "lines": [
      {
        "code": "touch src/business_glossary/glossary.yaml",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What is a business glossary in this project?",
      "answer": "A versioned collection of canonical metric and dimension definitions."
    }
  },
  "step:17": {
    "title": "Introduce YAML mappings and the definition list",
    "overview": "Introduce a version number and a sequence of definitions. YAML uses indentation to associate nested fields, and each dash begins an individual entry in the list.",
    "lines": [
      {
        "code": "schema_version: 1",
        "explanation": "Identifies the glossary format version."
      },
      {
        "code": "definitions:",
        "explanation": "Starts the sequence of approved definitions."
      }
    ],
    "interview": {
      "question": "What does schema_version describe here?",
      "answer": "The structure of the YAML definition format, not the Chinook release."
    }
  },
  "step:18": {
    "title": "Ground revenue in invoice line prices",
    "overview": "Business users may call invoice totals and line revenue the same thing. Adopt the earlier benchmark's exact line revenue expression, with integer cents to avoid fractional currency drift.",
    "lines": [
      {
        "code": "- id: revenue",
        "explanation": "Assigns canonical ID revenue."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"revenue\", \"line revenue\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Line revenue in integer cents, not billed invoice totals.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"All available data unless the user supplies an explicit period.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Which quantity multiplies the line unit price?",
      "answer": "InvoiceLine.Quantity, not the number of invoices."
    }
  },
  "step:19": {
    "title": "Define the customer country dimension",
    "overview": "A dimension describes how a metric is grouped rather than how much is measured. Define country as the customer's registered country and name the join columns.",
    "lines": [
      {
        "code": "- id: customer_country",
        "explanation": "Assigns canonical ID customer_country."
      },
      {
        "code": "kind: dimension",
        "explanation": "Classifies the entry as a dimension."
      },
      {
        "code": "aliases: [\"country\", \"customer country\", \"customer countries\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Customer's registered country; not the invoice billing address.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"Customer.Country\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"Use the stored customer country; no date filter by itself.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "What does an unqualified country mean in this glossary?",
      "answer": "Customer.Country; BillingCountry is a distinct dimension."
    }
  },
  "step:20": {
    "title": "Distinguish invoice billing country",
    "overview": "The same business question may refer to a billing location rather than the customer location. Record a separate dimension so neither country field is substituted silently.",
    "lines": [
      {
        "code": "- id: billing_country",
        "explanation": "Assigns canonical ID billing_country."
      },
      {
        "code": "kind: dimension",
        "explanation": "Classifies the entry as a dimension."
      },
      {
        "code": "aliases: [\"billing country\", \"billing countries\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Country on the invoice billing address, distinct from registered customer country.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"Invoice.BillingCountry\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"Use billing country recorded on the invoice.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Why distinguish customer country and billing country?",
      "answer": "They describe different database attributes and can differ."
    }
  },
  "step:21": {
    "title": "Anchor active customers to real data",
    "overview": "Active customers needs a specific period and distinct counting rule. Match the preceding benchmark's trailing twelve month window, excluding the lower boundary and including the latest date.",
    "lines": [
      {
        "code": "- id: active_customers",
        "explanation": "Assigns canonical ID active_customers."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"active customers\", \"active customer count\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"COUNT(DISTINCT Invoice.CustomerId)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Why use latest_date rather than today's date?",
      "answer": "The fixture ends at its own latest invoice date."
    }
  },
  "step:22": {
    "title": "Count invoices without multiplying joined rows",
    "overview": "Invoice count treats every invoice as one order. The distinct expression avoids counting the same invoice repeatedly when a later query joins its multiple invoice lines.",
    "lines": [
      {
        "code": "- id: invoice_count",
        "explanation": "Assigns canonical ID invoice_count."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Number of distinct invoices; invoices represent orders in this fixture.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Invoice.InvoiceId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"All available data unless the user supplies an explicit period.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Why count distinct invoice IDs after joins?",
      "answer": "One invoice can have many line rows."
    }
  },
  "step:23": {
    "title": "Distinguish purchasing customers from all customers",
    "overview": "The glossary separates people who purchased from the complete registered customer list. Count distinct customer identifiers from invoices, which lets later SQL apply an explicit period.",
    "lines": [
      {
        "code": "- id: purchasing_customers",
        "explanation": "Assigns canonical ID purchasing_customers."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Distinct customers who have at least one invoice in the selected period.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"COUNT(DISTINCT Invoice.CustomerId)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Invoice.CustomerId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"All available data unless the user supplies an explicit period.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Does purchasing customers include someone with no invoices?",
      "answer": "No. Its source is the invoice table."
    }
  },
  "step:24": {
    "title": "Define registered customer count",
    "overview": "Registered customers is a different metric from purchasing customers and active customers. Count customer records independently of invoice activity, without inventing a nonexistent registration timestamp.",
    "lines": [
      {
        "code": "- id: registered_customers",
        "explanation": "Assigns canonical ID registered_customers."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"registered customers\", \"customer count\", \"total customers\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Number of distinct customer records in the catalog.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"COUNT(DISTINCT Customer.CustomerId)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Customer.CustomerId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"Current customer register; no registration date is available.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Can registration date be inferred from InvoiceDate?",
      "answer": "No. InvoiceDate measures purchases, not customer registration."
    }
  },
  "step:25": {
    "title": "Measure units sold instead of revenue",
    "overview": "Units sold adds line quantities rather than prices or the count of catalogue tracks. Giving the phrase a separate canonical meaning prevents a later model mixing units.",
    "lines": [
      {
        "code": "- id: tracks_sold",
        "explanation": "Assigns canonical ID tracks_sold."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Total track units purchased on invoice lines.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"SUM(InvoiceLine.Quantity)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"All available data unless the user supplies an explicit period.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "What does tracks sold measure?",
      "answer": "Total purchased quantities on invoice lines."
    }
  },
  "step:26": {
    "title": "Count the available catalog tracks",
    "overview": "The track catalog describes inventory of available recordings, not purchases. Count distinct track identifiers without needing invoice lines, preserving even tracks that have never been purchased.",
    "lines": [
      {
        "code": "- id: catalog_tracks",
        "explanation": "Assigns canonical ID catalog_tracks."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Number of distinct tracks in the catalog, including unsold tracks.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"COUNT(DISTINCT Track.TrackId)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Track.TrackId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"Current track catalog; not limited by invoice dates.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Why not count TrackId from InvoiceLine here?",
      "answer": "That would exclude catalog tracks with no purchases."
    }
  },
  "step:27": {
    "title": "Define average order value consistently",
    "overview": "Average order value combines the same line revenue numerator with a distinct invoice denominator. Use real division and guard zero invoices so an empty set stays undefined.",
    "lines": [
      {
        "code": "- id: average_order_value",
        "explanation": "Assigns canonical ID average_order_value."
      },
      {
        "code": "kind: metric",
        "explanation": "Classifies the entry as a metric."
      },
      {
        "code": "aliases: [\"average order value\", \"aov\", \"average invoice value\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"All available data unless the user supplies an explicit period.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Why use NULLIF on the denominator?",
      "answer": "Zero invoices should produce an undefined value rather than an invented average."
    }
  },
  "step:28": {
    "title": "Record genre as a grouping dimension",
    "overview": "Genre labels belong to tracks through a foreign key relationship. Include the bridge columns needed to relate invoice line revenue to the genre name later.",
    "lines": [
      {
        "code": "- id: genre",
        "explanation": "Assigns canonical ID genre."
      },
      {
        "code": "kind: dimension",
        "explanation": "Classifies the entry as a dimension."
      },
      {
        "code": "aliases: [\"genre\", \"genres\", \"music genre\"]",
        "explanation": "Lists explicit phrases that can select this entry."
      },
      {
        "code": "description: \"Genre name assigned to a track; join invoice lines through Track.\"",
        "explanation": "States the business meaning."
      },
      {
        "code": "formula: \"Genre.Name\"",
        "explanation": "Records the approved expression, not a generated query."
      },
      {
        "code": "dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]",
        "explanation": "Names the required schema columns."
      },
      {
        "code": "date_rule: \"Use the genre assigned in the current catalog.\"",
        "explanation": "Documents the date assumption."
      }
    ],
    "interview": {
      "question": "Which table bridges lines and genres?",
      "answer": "Track, through TrackId and GenreId."
    }
  },
  "step:29": {
    "title": "Start an explicit ambiguity dictionary",
    "overview": "Some common questions have multiple valid business interpretations. Instead of guessing what sales or customers means, declare phrases that require clarification before choosing a metric.",
    "lines": [
      {
        "code": "ambiguities:",
        "explanation": "Starts the list of ambiguous phrases."
      }
    ],
    "interview": {
      "question": "Why use a separate ambiguity list?",
      "answer": "Different business meanings must not be silently mapped to one metric."
    }
  },
  "step:30": {
    "title": "Clarify the meaning of sales",
    "overview": "Sales can mean money, units or orders. Each corresponds to a different formula in our glossary, so return the alternatives instead of choosing one arbitrarily.",
    "lines": [
      {
        "code": "- id: sales",
        "explanation": "Names the ambiguity record."
      },
      {
        "code": "aliases: [\"sales\", \"total sales\"]",
        "explanation": "Lists phrases that trigger clarification."
      },
      {
        "code": "options: [\"revenue\", \"tracks_sold\", \"invoice_count\"]",
        "explanation": "Points to existing canonical definition IDs."
      },
      {
        "code": "question: \"Do you mean line revenue, units sold, or number of invoices?\"",
        "explanation": "Defines the user-facing clarification question."
      }
    ],
    "interview": {
      "question": "Can sales safely default to revenue?",
      "answer": "Not in this project; it can mean any of three defined metrics."
    }
  },
  "step:31": {
    "title": "Clarify an unspecified customer count",
    "overview": "A customer count depends on whether we mean registered records, purchasers or recent purchasers. Record those three approved alternatives so the lookup preserves that business distinction.",
    "lines": [
      {
        "code": "- id: customers",
        "explanation": "Names the ambiguity record."
      },
      {
        "code": "aliases: [\"customers\", \"number of customers\"]",
        "explanation": "Lists phrases that trigger clarification."
      },
      {
        "code": "options: [\"registered_customers\", \"purchasing_customers\", \"active_customers\"]",
        "explanation": "Points to existing canonical definition IDs."
      },
      {
        "code": "question: \"Do you mean registered, purchasing, or active customers?\"",
        "explanation": "Defines the user-facing clarification question."
      }
    ],
    "interview": {
      "question": "What extra information distinguishes active customers?",
      "answer": "They need the trailing 12 months of available invoice data."
    }
  },
  "step:32": {
    "title": "Clarify customer rankings",
    "overview": "The words best and top do not specify a ranking measure. Link the phrase to revenue and invoice count, matching the earlier benchmark's clarification design.",
    "lines": [
      {
        "code": "- id: best_customers",
        "explanation": "Names the ambiguity record."
      },
      {
        "code": "aliases: [\"best customers\", \"top customers\"]",
        "explanation": "Lists phrases that trigger clarification."
      },
      {
        "code": "options: [\"revenue\", \"invoice_count\"]",
        "explanation": "Points to existing canonical definition IDs."
      },
      {
        "code": "question: \"Do you mean customers ranked by line revenue or invoice count?\"",
        "explanation": "Defines the user-facing clarification question."
      }
    ],
    "interview": {
      "question": "Why not select a ranking formula automatically?",
      "answer": "The user has not specified what best means."
    }
  },
  "file:src/business_glossary/catalog.py": {
    "title": "Create the typed glossary loader",
    "overview": "The YAML definitions now express business rules as data. Create a separate loader that converts those mappings into typed records and rejects invalid or conflicting configurations.",
    "lines": [
      {
        "code": "touch src/business_glossary/catalog.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why validate configuration before a lookup?",
      "answer": "Invalid or conflicting definitions must fail rather than produce misleading metric context."
    }
  },
  "step:34": {
    "title": "Import resource, parsing and schema helpers",
    "overview": "Use the standard resource loader and a pinned YAML parser to read installed definitions. Import metadata functions from the actual Chinook project for later dependency validation.",
    "lines": [
      {
        "code": "import re",
        "explanation": "Imports regular expressions for token and identifier validation."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the typed record decorator."
      },
      {
        "code": "from importlib.resources import files",
        "explanation": "Locates installed resources."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Represents database paths."
      },
      {
        "code": "import yaml",
        "explanation": "Imports the YAML parser."
      },
      {
        "code": "from chinook_gold.database import list_tables, describe_table",
        "explanation": "Reuses the verified database metadata helpers."
      }
    ],
    "interview": {
      "question": "Which earlier schema functions will we reuse?",
      "answer": "list_tables and describe_table from chinook_gold.database."
    }
  },
  "step:35": {
    "title": "Define an immutable business record",
    "overview": "Represent each glossary definition as a frozen dataclass with explicit fields. Keeping the canonical ID, description, formula and dependencies together prevents separate dictionaries from drifting apart.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes this record immutable."
      },
      {
        "code": "class Definition:",
        "explanation": "Defines the glossary definition type."
      },
      {
        "code": "id: str",
        "explanation": "Stores the canonical identifier."
      },
      {
        "code": "kind: str",
        "explanation": "Distinguishes metrics from dimensions."
      },
      {
        "code": "aliases: tuple[str, ...]",
        "explanation": "Stores immutable matching phrases."
      },
      {
        "code": "description: str",
        "explanation": "Explains the business meaning."
      },
      {
        "code": "formula: str",
        "explanation": "Stores the canonical expression."
      },
      {
        "code": "dependencies: tuple[str, ...]",
        "explanation": "Stores qualified schema column names."
      }
    ],
    "interview": {
      "question": "What is the benefit of a frozen dataclass?",
      "answer": "Its fields cannot be reassigned after construction."
    }
  },
  "step:36": {
    "title": "Keep the temporal rule in each record",
    "overview": "The description and formula alone cannot determine the intended period. Add a dedicated field for temporal assumptions so a later query generator can reference them explicitly.",
    "lines": [
      {
        "code": "date_rule: str",
        "explanation": "Stores the approved date interpretation or predicate."
      }
    ],
    "interview": {
      "question": "Why include a date rule alongside the formula?",
      "answer": "The same aggregation may have different meanings over different periods."
    }
  },
  "step:37": {
    "title": "Define explicit clarification records",
    "overview": "An ambiguity record must not be mistaken for a business formula. Give it separate fields for the trigger phrases, allowed canonical options and the clarification question.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the clarification record immutable."
      },
      {
        "code": "class Ambiguity:",
        "explanation": "Defines the ambiguity type."
      },
      {
        "code": "id: str",
        "explanation": "Stores the canonical ambiguity ID."
      },
      {
        "code": "aliases: tuple[str, ...]",
        "explanation": "Stores its matching phrases."
      },
      {
        "code": "options: tuple[str, ...]",
        "explanation": "Stores possible definition IDs."
      },
      {
        "code": "question: str",
        "explanation": "Stores the question to ask the user."
      }
    ],
    "interview": {
      "question": "What does an ambiguity option point to?",
      "answer": "The canonical ID of an existing business definition."
    }
  },
  "step:38": {
    "title": "Group definitions into one versioned catalog",
    "overview": "Group the typed definitions and ambiguity records into a single catalog. The version records the definition resource format, while tuples keep entry order stable after parsing.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the catalog immutable."
      },
      {
        "code": "class Catalog:",
        "explanation": "Defines the complete catalog."
      },
      {
        "code": "schema_version: int",
        "explanation": "Stores the supported resource format version."
      },
      {
        "code": "definitions: tuple[Definition, ...]",
        "explanation": "Holds all approved definition records."
      },
      {
        "code": "ambiguities: tuple[Ambiguity, ...]",
        "explanation": "Holds all explicit clarification records."
      }
    ],
    "interview": {
      "question": "Why use tuples to hold the definitions?",
      "answer": "They preserve a deterministic order and prevent accidental list edits."
    }
  },
  "step:39": {
    "title": "Normalize English text into whole word tokens",
    "overview": "Split questions and aliases into lowercase alphanumeric words rather than comparing arbitrary substrings. This treats capitalization and punctuation consistently without requiring a model or semantic embeddings.",
    "lines": [
      {
        "code": "def tokens(text: str) -> tuple[str, ...]:",
        "explanation": "Defines the reusable token normalization function."
      },
      {
        "code": "return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))",
        "explanation": "Extracts complete lowercase English words and digits."
      }
    ],
    "interview": {
      "question": "Why would substring matching be unsafe here?",
      "answer": "A short word could match inside an unrelated longer word."
    }
  },
  "step:40": {
    "title": "Validate mapping shape before reading fields",
    "overview": "YAML can contain lists, strings or mappings where a record is expected. Require the exact set of named fields before accessing them, avoiding obscure failures later.",
    "lines": [
      {
        "code": "def require_fields(value, fields: set[str]) -> dict:",
        "explanation": "Defines validation for required record keys."
      },
      {
        "code": "if not isinstance(value, dict) or set(value) != fields:",
        "explanation": "Rejects non-mappings and missing or extra keys."
      },
      {
        "code": "raise ValueError(\"Invalid glossary record fields.\")",
        "explanation": "Raises a descriptive configuration error."
      },
      {
        "code": "return value",
        "explanation": "Returns the validated mapping."
      }
    ],
    "interview": {
      "question": "What does checking exact keys prevent?",
      "answer": "Missing fields and unexpected configuration fields."
    }
  },
  "step:41": {
    "title": "Reject empty or mistyped text fields",
    "overview": "A formula or description should be real text, not a null value or number. Validate each field before creating a typed definition and normalize boundary whitespace.",
    "lines": [
      {
        "code": "def require_text(value) -> str:",
        "explanation": "Defines a text validation helper."
      },
      {
        "code": "if not isinstance(value, str) or not value.strip():",
        "explanation": "Checks the value is nonblank text."
      },
      {
        "code": "raise ValueError(\"Glossary text must be nonempty.\")",
        "explanation": "Raises a controlled validation error."
      },
      {
        "code": "return value.strip()",
        "explanation": "Returns the stripped text."
      }
    ],
    "interview": {
      "question": "Does YAML always deserialize a scalar to a string?",
      "answer": "No. It can produce booleans, numbers or null values."
    }
  },
  "step:42": {
    "title": "Require nonempty lists of text",
    "overview": "Aliases, options and dependencies must each contain meaningful strings. Convert the validated YAML lists into tuples so the parsed configuration cannot be accidentally changed by consumers.",
    "lines": [
      {
        "code": "def require_strings(value) -> tuple[str, ...]:",
        "explanation": "Defines validation of text lists."
      },
      {
        "code": "if not isinstance(value, list) or not value:",
        "explanation": "Checks for a nonempty YAML sequence."
      },
      {
        "code": "raise ValueError(\"Glossary lists must be nonempty.\")",
        "explanation": "Raises an explicit validation error."
      },
      {
        "code": "return tuple(require_text(item) for item in value)",
        "explanation": "Validates each item and returns an immutable tuple."
      }
    ],
    "interview": {
      "question": "Why reject an empty alias list?",
      "answer": "A definition with no aliases can never be selected by this matcher."
    }
  },
  "step:43": {
    "title": "Begin parsing a single glossary definition",
    "overview": "Use the shared validators to enforce the definition structure before constructing a dataclass. Reject invalid kinds and identifiers so every matched record has a predictable meaning.",
    "lines": [
      {
        "code": "def read_definition(raw) -> Definition:",
        "explanation": "Begins parsing one definition mapping."
      },
      {
        "code": "item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",",
        "explanation": "Requires the named fields."
      },
      {
        "code": "\"formula\", \"dependencies\", \"date_rule\"})",
        "explanation": "Includes formula, dependencies and date rule in the required fields."
      },
      {
        "code": "name = require_text(item[\"id\"])",
        "explanation": "Validates the canonical ID text."
      },
      {
        "code": "kind = require_text(item[\"kind\"])",
        "explanation": "Validates the definition kind text."
      },
      {
        "code": "if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:",
        "explanation": "Restricts ID syntax and permissible kinds."
      },
      {
        "code": "raise ValueError(\"Invalid definition ID or kind.\")",
        "explanation": "Rejects an invalid ID or type."
      }
    ],
    "interview": {
      "question": "Which two definition kinds are accepted?",
      "answer": "metric and dimension."
    }
  },
  "step:44": {
    "title": "Validate qualified schema column names",
    "overview": "Dependencies represent concrete database columns rather than arbitrary prose or SQL fragments. Require each dependency to use the simple Table.Column shape, then retain the validated tuple.",
    "lines": [
      {
        "code": "dependencies = require_strings(item[\"dependencies\"])",
        "explanation": "Reads the nonempty dependency sequence."
      },
      {
        "code": "if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)",
        "explanation": "Checks the permitted qualified identifier pattern."
      },
      {
        "code": "for d in dependencies):",
        "explanation": "Applies the check to every dependency."
      },
      {
        "code": "raise ValueError(\"Dependencies must be Table.Column names.\")",
        "explanation": "Rejects invalid dependency syntax."
      }
    ],
    "interview": {
      "question": "What does a qualified schema column contain?",
      "answer": "A table name followed by a dot and a column name."
    }
  },
  "step:45": {
    "title": "Construct the validated business definition",
    "overview": "Return the immutable record only after checking the shape, identifier and dependency names. Validate each remaining textual field and alias sequence while assigning the named attributes.",
    "lines": [
      {
        "code": "return Definition(name, kind, require_strings(item[\"aliases\"]),",
        "explanation": "Constructs the typed definition with its validated aliases."
      },
      {
        "code": "require_text(item[\"description\"]), require_text(item[\"formula\"]),",
        "explanation": "Validates the business description and canonical formula."
      },
      {
        "code": "dependencies, require_text(item[\"date_rule\"]))",
        "explanation": "Stores dependencies and the validated temporal rule."
      }
    ],
    "interview": {
      "question": "Why use the validated data rather than returning raw YAML?",
      "answer": "Later matching relies on consistent field types."
    }
  },
  "step:46": {
    "title": "Parse an explicit ambiguity record",
    "overview": "A clarification record references canonical option IDs and contains its own question. Validate its structure and text independently of metric formulas; option targets will be checked later.",
    "lines": [
      {
        "code": "def read_ambiguity(raw) -> Ambiguity:",
        "explanation": "Begins parsing an ambiguity mapping."
      },
      {
        "code": "item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})",
        "explanation": "Requires its exact set of fields."
      },
      {
        "code": "name = require_text(item[\"id\"])",
        "explanation": "Validates its ID text."
      },
      {
        "code": "if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):",
        "explanation": "Checks the allowable ID syntax."
      },
      {
        "code": "raise ValueError(\"Invalid ambiguity ID.\")",
        "explanation": "Rejects malformed identifiers."
      },
      {
        "code": "return Ambiguity(name, require_strings(item[\"aliases\"]),",
        "explanation": "Constructs the typed record with validated aliases."
      },
      {
        "code": "require_strings(item[\"options\"]), require_text(item[\"question\"]))",
        "explanation": "Validates options and clarification question."
      }
    ],
    "interview": {
      "question": "Why validate ambiguity options after all definitions load?",
      "answer": "The referenced definition may appear anywhere in the resource."
    }
  },
  "step:47": {
    "title": "Reject duplicate IDs and missing metric options",
    "overview": "Once the full catalog is available, check the uniqueness of record IDs across both entry types. An ambiguity must reference at least two distinct existing metric definitions.",
    "lines": [
      {
        "code": "def validate_catalog(catalog: Catalog) -> None:",
        "explanation": "Defines full catalog validation."
      },
      {
        "code": "entries = (*catalog.definitions, *catalog.ambiguities)",
        "explanation": "Combines definitions and ambiguity records."
      },
      {
        "code": "if len({entry.id for entry in entries}) != len(entries):",
        "explanation": "Compares unique IDs with total entries."
      },
      {
        "code": "raise ValueError(\"Duplicate glossary ID.\")",
        "explanation": "Rejects duplicates."
      },
      {
        "code": "metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}",
        "explanation": "Collects the canonical metric IDs."
      },
      {
        "code": "for ambiguity in catalog.ambiguities:",
        "explanation": "Visits each ambiguity."
      },
      {
        "code": "if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:",
        "explanation": "Requires distinct options and valid metric targets."
      },
      {
        "code": "raise ValueError(\"Invalid ambiguity options.\")",
        "explanation": "Rejects incorrect clarification options."
      }
    ],
    "interview": {
      "question": "Why require distinct valid ambiguity options?",
      "answer": "A clarification must offer real, different canonical metrics."
    }
  },
  "step:48": {
    "title": "Reject conflicting normalized phrases",
    "overview": "Aliases may overlap, such as tracks and tracks sold, but exact normalized phrases must select only one record. Reject duplicate normalized keys and punctuation only aliases.",
    "lines": [
      {
        "code": "seen = set()",
        "explanation": "Starts a set of normalized aliases."
      },
      {
        "code": "for entry in entries:",
        "explanation": "Visits every configured record."
      },
      {
        "code": "for alias in entry.aliases:",
        "explanation": "Visits each phrase in that record."
      },
      {
        "code": "phrase = tokens(alias)",
        "explanation": "Normalizes the alias to tokens."
      },
      {
        "code": "if not phrase or phrase in seen:",
        "explanation": "Checks for empty or already used tokens."
      },
      {
        "code": "raise ValueError(\"Empty or duplicate normalized alias.\")",
        "explanation": "Rejects ambiguous configuration keys."
      },
      {
        "code": "seen.add(phrase)",
        "explanation": "Remembers the validated phrase."
      }
    ],
    "interview": {
      "question": "Are shorter and longer overlapping aliases allowed?",
      "answer": "Yes. Longest matching decides between them; identical normalized aliases are rejected."
    }
  },
  "step:49": {
    "title": "Load YAML safely and check the schema version",
    "overview": "Parse the supplied resource with safe loading rather than constructing arbitrary Python objects from YAML. Check the top level fields and support only the declared format version.",
    "lines": [
      {
        "code": "def parse_catalog(text: str) -> Catalog:",
        "explanation": "Defines parsing from text."
      },
      {
        "code": "raw = require_fields(yaml.safe_load(text),",
        "explanation": "Safely parses YAML and validates its top-level mapping."
      },
      {
        "code": "{\"schema_version\", \"definitions\", \"ambiguities\"})",
        "explanation": "Requires version, definitions and ambiguities."
      },
      {
        "code": "if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:",
        "explanation": "Checks an exact integer format version."
      },
      {
        "code": "raise ValueError(\"Unsupported glossary schema version.\")",
        "explanation": "Rejects an unsupported version."
      }
    ],
    "interview": {
      "question": "What does safe_load protect against compared with unsafe YAML loading?",
      "answer": "It avoids constructing arbitrary Python objects from YAML tags."
    }
  },
  "step:50": {
    "title": "Build and validate the catalog",
    "overview": "Require a nonempty sequence of definition mappings and an ambiguity sequence before reading their items. Finish by validating shared identifiers, option references and aliases across the catalog.",
    "lines": [
      {
        "code": "if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:",
        "explanation": "Checks the definitions sequence."
      },
      {
        "code": "raise ValueError(\"Definitions must be a nonempty list.\")",
        "explanation": "Rejects missing or incorrectly typed definitions."
      },
      {
        "code": "if not isinstance(raw[\"ambiguities\"], list):",
        "explanation": "Checks the ambiguities sequence."
      },
      {
        "code": "raise ValueError(\"Ambiguities must be a list.\")",
        "explanation": "Rejects an incorrectly typed ambiguity collection."
      },
      {
        "code": "catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),",
        "explanation": "Creates a catalog with parsed definition records."
      },
      {
        "code": "tuple(map(read_ambiguity, raw[\"ambiguities\"])))",
        "explanation": "Parses each clarification record."
      },
      {
        "code": "validate_catalog(catalog)",
        "explanation": "Validates shared catalog constraints."
      },
      {
        "code": "return catalog",
        "explanation": "Returns the validated immutable catalog."
      }
    ],
    "interview": {
      "question": "Why require a nonempty definition sequence?",
      "answer": "A useful glossary must contain at least one canonical definition."
    }
  },
  "step:51": {
    "title": "Read the installed authoritative glossary",
    "overview": "Locate glossary.yaml through Python package resources instead of relying on a relative working directory. Parse its text using the validation function so all CLI calls share identical definitions.",
    "lines": [
      {
        "code": "def load_catalog() -> Catalog:",
        "explanation": "Defines loading from the packaged resource."
      },
      {
        "code": "source = files(\"business_glossary\").joinpath(\"glossary.yaml\")",
        "explanation": "Locates the YAML file relative to the installed package."
      },
      {
        "code": "return parse_catalog(source.read_text(encoding=\"utf-8\"))",
        "explanation": "Reads UTF-8 text and validates the catalog."
      }
    ],
    "interview": {
      "question": "Why not open a bare glossary.yaml path?",
      "answer": "An installed command may run from any directory."
    }
  },
  "step:52": {
    "title": "Inspect real Chinook column metadata",
    "overview": "Check business dependencies against the actual database schema instead of assuming every named column exists. Reuse the completed explorer's read only metadata functions to build a set.",
    "lines": [
      {
        "code": "def validate_schema(catalog: Catalog, db: Path) -> None:",
        "explanation": "Defines dependency validation against a database."
      },
      {
        "code": "known = set()",
        "explanation": "Starts a set of real qualified column names."
      },
      {
        "code": "for table in list_tables(db):",
        "explanation": "Lists actual tables using the previous package."
      },
      {
        "code": "for name, _type, _pk in describe_table(db, table).rows:",
        "explanation": "Reads real column metadata through its public function."
      },
      {
        "code": "known.add(f\"{table}.{name}\")",
        "explanation": "Records each table-qualified column."
      }
    ],
    "interview": {
      "question": "Which previous helper lists a table's columns?",
      "answer": "describe_table from chinook_gold.database."
    }
  },
  "step:53": {
    "title": "Fail explicitly if a declared dependency is absent",
    "overview": "Compare every configured dependency with the inspected schema. A missing column is a configuration error, so fail before returning an unusable business definition to the future agent.",
    "lines": [
      {
        "code": "for definition in catalog.definitions:",
        "explanation": "Visits each approved definition."
      },
      {
        "code": "missing = set(definition.dependencies) - known",
        "explanation": "Computes declared columns absent from the database."
      },
      {
        "code": "if missing:",
        "explanation": "Checks whether anything is missing."
      },
      {
        "code": "raise ValueError(f\"Unknown schema dependencies: {', '.join(sorted(missing))}\")",
        "explanation": "Raises a deterministic error naming missing dependencies."
      }
    ],
    "interview": {
      "question": "What happens if the glossary refers to a nonexistent column?",
      "answer": "Validation rejects the catalog before lookup succeeds."
    }
  },
  "file:src/business_glossary/lookup.py": {
    "title": "Create the business phrase lookup module",
    "overview": "The validated glossary is now available as immutable data. Create the lookup module to match whole phrases against a question and return canonical context without generating SQL.",
    "lines": [
      {
        "code": "touch src/business_glossary/lookup.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Will lookup execute the canonical metric formula?",
      "answer": "No. It retrieves trusted definitions and clarification context only."
    }
  },
  "step:55": {
    "title": "Import typed definitions and reused date access",
    "overview": "Import the catalog records and common phrase tokenizer. Reuse the original read only connection and Chinook date helper to attach the actual dataset anchor to returned context.",
    "lines": [
      {
        "code": "from contextlib import closing",
        "explanation": "Imports automatic connection disposal."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass-to-dictionary conversion."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "code": "from chinook_gold.database import latest_date",
        "explanation": "Reuses the Chinook latest date function."
      },
      {
        "code": "from store_sql.database import open_readonly",
        "explanation": "Reuses the original read-only connection helper."
      },
      {
        "code": "from .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema",
        "explanation": "Imports typed validated definitions and schema helpers."
      }
    ],
    "interview": {
      "question": "Which prior helper supplies the real latest date?",
      "answer": "chinook_gold.database.latest_date."
    }
  },
  "step:56": {
    "title": "Build a deterministic whole phrase index",
    "overview": "Represent every configured alias as a tuple of normalized words, pointing to its typed glossary entry. The loader already rejects exact conflicts, so a dictionary is sufficient.",
    "lines": [
      {
        "code": "def phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:",
        "explanation": "Defines the normalized phrase index type."
      },
      {
        "code": "return {tokens(alias): entry",
        "explanation": "Maps normalized alias tokens to their entry."
      },
      {
        "code": "for entry in (*catalog.definitions, *catalog.ambiguities)",
        "explanation": "Iterates through both record categories."
      },
      {
        "code": "for alias in entry.aliases}",
        "explanation": "Indexes each alias of each record."
      }
    ],
    "interview": {
      "question": "What does the phrase index map to?",
      "answer": "A normalized tuple of words maps to its definition or ambiguity record."
    }
  },
  "step:57": {
    "title": "Scan the normalized question from left to right",
    "overview": "Normalize a question once into whole word tokens and prepare the validated alias index. Start an ordered collection for matched glossary records and a set for deduplication.",
    "lines": [
      {
        "code": "def match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:",
        "explanation": "Defines the deterministic phrase matcher."
      },
      {
        "code": "words = tokens(question)",
        "explanation": "Normalizes the question into words."
      },
      {
        "code": "index = phrase_index(catalog)",
        "explanation": "Builds the dictionary of configured phrases."
      },
      {
        "code": "max_width = max(map(len, index), default=0)",
        "explanation": "Finds the longest configured phrase length."
      },
      {
        "code": "matches, seen = [], set()",
        "explanation": "Creates output and deduplication collections."
      },
      {
        "code": "position = 0",
        "explanation": "Starts at the first question token."
      }
    ],
    "interview": {
      "question": "Why keep a separate set of previously matched IDs?",
      "answer": "The same concept may appear several times in one question."
    }
  },
  "step:58": {
    "title": "Prefer the longest recognized phrase at each position",
    "overview": "Try the longest possible sequence before shorter ones at the current position. This prevents billing country from also selecting customer country, and tracks sold from selecting catalog tracks.",
    "lines": [
      {
        "code": "while position < len(words):",
        "explanation": "Continues until all question words are scanned."
      },
      {
        "code": "for width in range(min(max_width, len(words) - position), 0, -1):",
        "explanation": "Tries candidate widths from longest to shortest."
      },
      {
        "code": "entry = index.get(words[position:position + width])",
        "explanation": "Looks up the current whole-word slice."
      },
      {
        "code": "if entry is not None:",
        "explanation": "Checks for a recognized phrase."
      },
      {
        "code": "if entry.id not in seen:",
        "explanation": "Skips already-returned canonical IDs."
      },
      {
        "code": "matches.append(entry)",
        "explanation": "Adds the matched entry in question order."
      },
      {
        "code": "seen.add(entry.id)",
        "explanation": "Remembers the canonical ID."
      },
      {
        "code": "position += width",
        "explanation": "Consumes the complete matched phrase."
      }
    ],
    "interview": {
      "question": "How does longest-first matching resolve tracks sold?",
      "answer": "The two-word alias consumes both words before tracks can match alone."
    }
  },
  "step:59": {
    "title": "Advance past matched phrases or unmatched words",
    "overview": "Once a phrase is selected, stop the inner search and resume after all of its words. If none matches, advance a single word so scanning always progresses.",
    "lines": [
      {
        "code": "break",
        "explanation": "Stops searching shorter aliases at this position."
      },
      {
        "code": "else:",
        "explanation": "Runs only when the inner loop finds no match."
      },
      {
        "code": "position += 1",
        "explanation": "Skips one unmatched word."
      },
      {
        "code": "return matches",
        "explanation": "Returns deduplicated matches in question order."
      }
    ],
    "interview": {
      "question": "Why advance when no phrase matches?",
      "answer": "Otherwise the loop would remain stuck on an unmatched token."
    }
  },
  "step:60": {
    "title": "Separate business definitions from ambiguity matches",
    "overview": "An ambiguity is not a ready metric, even when its alternatives are valid definitions. Split the matched records by type so downstream code sees explicit, separate clarification choices.",
    "lines": [
      {
        "code": "def lookup(catalog: Catalog, question: str, anchor: str) -> dict:",
        "explanation": "Defines a pure lookup using supplied catalog and date anchor."
      },
      {
        "code": "if not question.strip():",
        "explanation": "Checks the question is not blank."
      },
      {
        "code": "raise ValueError(\"Question must be nonempty.\")",
        "explanation": "Rejects empty requests."
      },
      {
        "code": "entries = match_phrases(catalog, question)",
        "explanation": "Finds deterministic phrase matches."
      },
      {
        "code": "definitions = [entry for entry in entries if isinstance(entry, Definition)]",
        "explanation": "Collects explicit metric and dimension records."
      },
      {
        "code": "ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]",
        "explanation": "Collects unresolved ambiguity records."
      }
    ],
    "interview": {
      "question": "Does an ambiguous phrase count as a matched metric?",
      "answer": "No. It is returned as a separate clarification record."
    }
  },
  "step:61": {
    "title": "Choose a matched, clarify or unknown status",
    "overview": "Prioritize clarification when any curated ambiguous phrase appears. If no metric is recognized, return unknown even if dimensions matched, which prevents a grouping field becoming an invented metric.",
    "lines": [
      {
        "code": "if ambiguities:",
        "explanation": "Checks for recognized ambiguities first."
      },
      {
        "code": "status = \"clarify\"",
        "explanation": "Returns the clarification status."
      },
      {
        "code": "message = \"Resolve the listed ambiguities before selecting a metric.\"",
        "explanation": "Explains that the alternatives remain unresolved."
      },
      {
        "code": "elif not any(entry.kind == \"metric\" for entry in definitions):",
        "explanation": "Checks whether any explicit metric was found."
      },
      {
        "code": "status = \"unknown\"",
        "explanation": "Returns unknown for missing metric meaning."
      },
      {
        "code": "message = \"No supported metric phrase recognized; specify a defined metric.\"",
        "explanation": "Asks for a supported metric phrase."
      },
      {
        "code": "else:",
        "explanation": "Handles the remaining recognized-metric case."
      },
      {
        "code": "status = \"matched\"",
        "explanation": "Marks its definitions as matched."
      }
    ],
    "interview": {
      "question": "What is the status for profit by country?",
      "answer": "unknown, with customer_country as partial recognized context."
    }
  },
  "step:62": {
    "title": "Return the recognized context without executing its formulas",
    "overview": "Serialize recognized business records, clarification options and the provided dataset date into one response. The output says which context matched, not whether the entire natural language question is understood.",
    "lines": [
      {
        "code": "message = \"Recognized glossary context only; remaining intent is not validated.\"",
        "explanation": "States the limited meaning of a match."
      },
      {
        "code": "return {\"schema_version\": catalog.schema_version, \"question\": question,",
        "explanation": "Begins the versioned lookup response."
      },
      {
        "code": "\"status\": status, \"latest_date\": anchor, \"message\": message,",
        "explanation": "Includes status, dataset anchor and explanation."
      },
      {
        "code": "\"matches\": [asdict(item) for item in definitions],",
        "explanation": "Serializes matched canonical records."
      },
      {
        "code": "\"clarifications\": [asdict(item) for item in ambiguities]}",
        "explanation": "Serializes unresolved clarification records."
      }
    ],
    "interview": {
      "question": "Does matched mean arbitrary SQL can be executed safely?",
      "answer": "No. It only means at least one configured metric phrase was recognized."
    }
  },
  "step:63": {
    "title": "Attach the actual Chinook database date",
    "overview": "Load and validate the installed glossary against the real schema before running a lookup. Read the latest date through the existing read only connection, then return the pure match result.",
    "lines": [
      {
        "code": "def lookup_database(db: Path, question: str) -> dict:",
        "explanation": "Defines the public database-backed lookup interface."
      },
      {
        "code": "catalog = load_catalog()",
        "explanation": "Loads the authoritative installed definitions."
      },
      {
        "code": "validate_schema(catalog, db)",
        "explanation": "Checks all declared schema dependencies."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Opens the actual database read-only and ensures closure."
      },
      {
        "code": "anchor = latest_date(conn)",
        "explanation": "Derives the date from available invoice data."
      },
      {
        "code": "return lookup(catalog, question, anchor)",
        "explanation": "Returns only recognized glossary context."
      }
    ],
    "interview": {
      "question": "Which database operations does lookup_database perform?",
      "answer": "Read-only schema discovery and latest-invoice metadata queries; it runs no metric formula."
    }
  },
  "file:src/business_glossary/cli.py": {
    "title": "Create the installed command module",
    "overview": "The reusable lookup now returns a structured explanation of a question's recognized metric context. Create a small command line interface so learners can inspect that actual result locally.",
    "lines": [
      {
        "code": "touch src/business_glossary/cli.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "Why offer a CLI before building an agent UI?",
      "answer": "It makes the underlying behavior independently runnable and testable."
    }
  },
  "step:65": {
    "title": "Import command-line and JSON utilities",
    "overview": "Use standard Python modules to parse the database path and question, and serialize the resulting context as JSON. Import the already defined lookup rather than duplicating it.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports the command-line parser."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "import sqlite3",
        "explanation": "Imports SQLite application errors."
      },
      {
        "code": "import sys",
        "explanation": "Imports standard error output support."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports path handling."
      },
      {
        "code": "import yaml",
        "explanation": "Imports YAML parsing errors."
      },
      {
        "code": "from .lookup import lookup_database",
        "explanation": "Imports the validated database-backed lookup."
      }
    ],
    "interview": {
      "question": "Why convert the response to JSON?",
      "answer": "Future tools can consume the same structured fields programmatically."
    }
  },
  "step:66": {
    "title": "Accept a database path and business question",
    "overview": "Declare exactly two positional inputs for the installed command. The database path identifies the earlier Chinook fixture, and one quoted question is passed to the lookup unchanged.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed command function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")",
        "explanation": "Describes the CLI to the user."
      },
      {
        "code": "parser.add_argument(\"db\", type=Path)",
        "explanation": "Accepts a database file path."
      },
      {
        "code": "parser.add_argument(\"question\")",
        "explanation": "Accepts the natural-language question."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied command-line arguments."
      }
    ],
    "interview": {
      "question": "Why quote a multiword question in Bash?",
      "answer": "The shell then passes the entire question as one argument."
    }
  },
  "step:67": {
    "title": "Output structured context or a controlled error",
    "overview": "Call the public lookup interface and serialize its return value. Configuration and database failures use a nonzero process status, while unknown and clarification responses remain valid JSON.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Begins controlled execution."
      },
      {
        "code": "result = lookup_database(args.db, args.question)",
        "explanation": "Calls the real reusable lookup."
      },
      {
        "code": "print(json.dumps(result, ensure_ascii=False))",
        "explanation": "Prints a JSON response to standard output."
      },
      {
        "code": "except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:",
        "explanation": "Handles known resource, configuration, database and YAML errors."
      },
      {
        "code": "print(f\"Error: {error}\", file=sys.stderr)",
        "explanation": "Writes a controlled error to standard error."
      },
      {
        "code": "return 1",
        "explanation": "Signals a failed process."
      },
      {
        "code": "return 0",
        "explanation": "Signals a successful lookup response."
      }
    ],
    "interview": {
      "question": "Does a clarification result mean the CLI crashed?",
      "answer": "No. Clarification is a successful structured response, not an exception."
    }
  },
  "file:tests/test_glossary.py": {
    "title": "Create the glossary test module",
    "overview": "The installed command is ready for inspection, but matching alone is not enough. Test the definitions against the prior real dataset and verify unknown and ambiguous inputs.",
    "lines": [
      {
        "code": "touch tests/test_glossary.py",
        "explanation": "Creates an empty file before any source is added."
      }
    ],
    "interview": {
      "question": "What makes these tests more than static examples?",
      "answer": "They run against the official Chinook database and actual installed package interfaces."
    }
  },
  "step:69": {
    "title": "Import real database and gold benchmark interfaces",
    "overview": "Use the existing fixture initializer and reference case preview to test consistency independently. The glossary formulas are trusted authored configuration, not queries constructed from the question.",
    "lines": [
      {
        "code": "import sqlite3",
        "explanation": "Imports database errors and test-only direct SQLite access."
      },
      {
        "code": "from contextlib import closing",
        "explanation": "Imports automatic connection cleanup."
      },
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable record replacement for invalid configuration tests."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "code": "from chinook_gold.database import initialize, latest_date",
        "explanation": "Reuses official fixture construction and temporal anchoring."
      },
      {
        "code": "from chinook_gold.gold import preview_case",
        "explanation": "Reuses previously authored gold case execution."
      },
      {
        "code": "from store_sql.database import open_readonly",
        "explanation": "Reuses the verified read-only connection."
      }
    ],
    "interview": {
      "question": "Why compare against the earlier gold answers?",
      "answer": "That provides an independently executed reference for the canonical formulas."
    }
  },
  "step:70": {
    "title": "Import the glossary interfaces under test",
    "overview": "Import the actual catalog loader, validator and matching functions from the new package. Test the public behavior without providing substitute implementations for the source under verification.",
    "lines": [
      {
        "code": "from business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog",
        "explanation": "Imports actual catalog parsing and validation interfaces."
      },
      {
        "code": "from business_glossary.lookup import lookup, lookup_database",
        "explanation": "Imports pure and database-backed lookup functions."
      }
    ],
    "interview": {
      "question": "Which entry point supplies the database-backed lookup?",
      "answer": "lookup_database from business_glossary.lookup."
    }
  },
  "step:71": {
    "title": "Initialize the actual official sample database once",
    "overview": "Create a temporary database using the previous day's tested initializer. Sharing this immutable fixture across read only tests avoids repeatedly importing the same official SQL resource.",
    "lines": [
      {
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Creates one fixture for this test module."
      },
      {
        "code": "def db(tmp_path_factory):",
        "explanation": "Defines the fixture function."
      },
      {
        "code": "path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"",
        "explanation": "Allocates an isolated file path."
      },
      {
        "code": "initialize(path)",
        "explanation": "Loads the existing official data through its real initializer."
      },
      {
        "code": "return path",
        "explanation": "Returns the database path."
      }
    ],
    "interview": {
      "question": "Which database is the fixture based on?",
      "answer": "The pinned official Chinook v1.4.5 source from D04-M02."
    }
  },
  "step:72": {
    "title": "Check the complete glossary and live schema",
    "overview": "Validate the real installed catalog against the official database and assert the expected number of definitions and ambiguity rules. This ensures every declared dependency names a real column.",
    "lines": [
      {
        "code": "def test_catalog_and_live_schema(db):",
        "explanation": "Defines a real catalog and schema regression test."
      },
      {
        "code": "catalog = load_catalog()",
        "explanation": "Loads the installed YAML resource."
      },
      {
        "code": "assert len(catalog.definitions) == 11",
        "explanation": "Checks the total approved definitions."
      },
      {
        "code": "assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8",
        "explanation": "Checks the metric count."
      },
      {
        "code": "assert len(catalog.ambiguities) == 3",
        "explanation": "Checks explicit clarification rules."
      },
      {
        "code": "validate_schema(catalog, db)",
        "explanation": "Validates all dependencies against real schema metadata."
      }
    ],
    "interview": {
      "question": "How many definitions are tracked by this project?",
      "answer": "Eleven: eight metrics and three dimensions."
    }
  },
  "step:73": {
    "title": "Confirm the expected revenue and country context",
    "overview": "Inspect the central example using the real lookup interface. Assert stable canonical IDs, the revenue expression, the stored customer country dimension and the actual invoice date anchor.",
    "lines": [
      {
        "code": "def test_revenue_by_country(db):",
        "explanation": "Defines the central scenario test."
      },
      {
        "code": "result = lookup_database(db, \"Revenue by country\")",
        "explanation": "Runs the real database-backed lookup."
      },
      {
        "code": "assert result[\"status\"] == \"matched\"",
        "explanation": "Checks a recognized metric was found."
      },
      {
        "code": "revenue, country = result[\"matches\"]",
        "explanation": "Unpacks the two matched records."
      },
      {
        "code": "assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")",
        "explanation": "Checks the canonical IDs in question order."
      },
      {
        "code": "assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"",
        "explanation": "Checks the exact line revenue expression."
      },
      {
        "code": "assert country[\"formula\"] == \"Customer.Country\"",
        "explanation": "Checks the registered customer country field."
      },
      {
        "code": "assert result[\"latest_date\"] == \"2025-12-22\"",
        "explanation": "Checks the fixture-relative date."
      }
    ],
    "interview": {
      "question": "What should revenue by country return?",
      "answer": "The revenue metric plus customer_country, with their formulas and required columns."
    }
  },
  "step:74": {
    "title": "Test overlapping phrases, capitalization and duplicates",
    "overview": "Use mixed capitalization and punctuation to verify token normalization. Longest matching must select tracks sold and billing country without also returning the shorter track and country aliases.",
    "lines": [
      {
        "code": "def test_longest_and_deduplication(db):",
        "explanation": "Defines the phrase-overlap regression test."
      },
      {
        "code": "result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")",
        "explanation": "Runs a mixed case question with punctuation and repeat aliases."
      },
      {
        "code": "assert [item[\"id\"] for item in result[\"matches\"]] == [",
        "explanation": "Collects canonical IDs from the actual response."
      },
      {
        "code": "\"tracks_sold\", \"billing_country\", \"revenue\"]",
        "explanation": "Checks longest aliases and deduplication."
      }
    ],
    "interview": {
      "question": "Why should repeated revenue aliases appear once?",
      "answer": "A canonical definition should occur only once in the context."
    }
  },
  "step:75": {
    "title": "Verify unknown and partial-context requests",
    "overview": "A question about profit has no approved metric formula. Country may still be recognized, but the status must remain unknown rather than assuming any available measure is profit.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"question,matched\", [",
        "explanation": "Parametrizes unknown question cases."
      },
      {
        "code": "(\"profit\", []), (\"profit by country\", [\"customer_country\"]),",
        "explanation": "Checks unsupported metric and partial dimension context."
      },
      {
        "code": "(\"countries countryside\", []), (\"country\", [\"customer_country\"])])",
        "explanation": "Checks whole-word matching and dimension-only behavior."
      },
      {
        "code": "def test_unknown(db, question, matched):",
        "explanation": "Defines one test per input pair."
      },
      {
        "code": "result = lookup_database(db, question)",
        "explanation": "Runs the real lookup."
      },
      {
        "code": "assert result[\"status\"] == \"unknown\"",
        "explanation": "Requires unknown status."
      },
      {
        "code": "assert [item[\"id\"] for item in result[\"matches\"]] == matched",
        "explanation": "Checks the exact partial matches."
      }
    ],
    "interview": {
      "question": "Can a recognized dimension by itself produce matched?",
      "answer": "No. At least one explicit metric is required."
    }
  },
  "step:76": {
    "title": "Verify explicit clarification across ambiguous questions",
    "overview": "Exercise all three declared ambiguity families and ensure they return valid alternatives, never an invented primary metric. This mirrors the benchmark distinction between unresolved and clarified questions.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"question,expected\", [",
        "explanation": "Parametrizes the known ambiguity families."
      },
      {
        "code": "(\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),",
        "explanation": "Provides sales and customer examples."
      },
      {
        "code": "(\"best customers\", \"best_customers\")])",
        "explanation": "Provides the customer ranking example."
      },
      {
        "code": "def test_ambiguous(db, question, expected):",
        "explanation": "Defines one regression test per question."
      },
      {
        "code": "result = lookup_database(db, question)",
        "explanation": "Runs the database-backed lookup."
      },
      {
        "code": "assert result[\"status\"] == \"clarify\"",
        "explanation": "Requires explicit clarification status."
      },
      {
        "code": "assert result[\"clarifications\"][0][\"id\"] == expected",
        "explanation": "Verifies the intended ambiguity record."
      },
      {
        "code": "assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])",
        "explanation": "Ensures no guessed metric was returned."
      }
    ],
    "interview": {
      "question": "What status should a question about sales have?",
      "answer": "clarify, offering revenue, units sold or invoice count."
    }
  },
  "step:77": {
    "title": "Verify the canonical active customer context and time window",
    "overview": "Use the real Chinook fixture to confirm the active customer alias takes precedence over generic customers. Check the explicit trailing twelve month rule references the available data date.",
    "lines": [
      {
        "code": "def test_active_customer_context(db):",
        "explanation": "Defines the active-customer context test."
      },
      {
        "code": "result = lookup_database(db, \"Active customers\")",
        "explanation": "Looks up the longer active customers phrase."
      },
      {
        "code": "assert result[\"status\"] == \"matched\"",
        "explanation": "Checks recognized metric status."
      },
      {
        "code": "item, = result[\"matches\"]",
        "explanation": "Requires exactly one matched definition."
      },
      {
        "code": "assert item[\"id\"] == \"active_customers\"",
        "explanation": "Checks the canonical ID."
      },
      {
        "code": "assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"",
        "explanation": "Checks the exact anchored predicate."
      },
      {
        "code": "assert result[\"clarifications\"] == []",
        "explanation": "Verifies no generic-customer clarification was emitted."
      },
      {
        "code": "assert result[\"latest_date\"] == \"2025-12-22\"",
        "explanation": "Checks the actual fixture date."
      }
    ],
    "interview": {
      "question": "What are the window boundaries for active customers?",
      "answer": "Strictly after latest_date minus 12 months and through latest_date inclusive."
    }
  },
  "step:78": {
    "title": "Execute trusted definitions in tests against gold reference rows",
    "overview": "Use only the authored configuration expression in a test query, not the user's text. Compare revenue by country with the prior independently executed Chinook benchmark record.",
    "lines": [
      {
        "code": "def test_revenue_formula_agrees_with_gold(db):",
        "explanation": "Defines the independent formula consistency check."
      },
      {
        "code": "item = next(d for d in load_catalog().definitions if d.id == \"revenue\")",
        "explanation": "Finds the trusted revenue definition."
      },
      {
        "code": "sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"",
        "explanation": "Builds a fixed reference SELECT with the configured expression."
      },
      {
        "code": "\"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"",
        "explanation": "Joins registered customers to invoices."
      },
      {
        "code": "\"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"",
        "explanation": "Joins invoices to line items."
      },
      {
        "code": "\"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")",
        "explanation": "Groups and orders the same five countries deterministically."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Uses the existing read-only connection."
      },
      {
        "code": "assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]",
        "explanation": "Compares executed rows with the prior gold case."
      }
    ],
    "interview": {
      "question": "Does the lookup application execute the revenue formula?",
      "answer": "No. Only this test composes a fixed, trusted comparison query."
    }
  },
  "step:79": {
    "title": "Compare the active-customer formula and predicate with gold",
    "overview": "A correct date rule must reproduce the earlier gold reference, not just look plausible. Execute the trusted active customer expression with the actual latest data date as a parameter.",
    "lines": [
      {
        "code": "def test_active_formula_agrees_with_gold(db):",
        "explanation": "Defines the temporal consistency check."
      },
      {
        "code": "item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")",
        "explanation": "Selects the trusted active-customer record."
      },
      {
        "code": "with closing(open_readonly(db)) as conn:",
        "explanation": "Opens the previous read-only connection."
      },
      {
        "code": "params = {\"latest_date\": latest_date(conn)}",
        "explanation": "Binds the actual latest date from metadata."
      },
      {
        "code": "row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()",
        "explanation": "Runs the trusted aggregate and predicate in the test."
      },
      {
        "code": "gold = preview_case(db, \"T05\")[\"expected_rows\"]",
        "explanation": "Reads the independent gold comparison results."
      },
      {
        "code": "assert row == next((count,) for period, count in gold if period == \"latest_12_months\")",
        "explanation": "Checks the trailing twelve month count."
      }
    ],
    "interview": {
      "question": "Which gold case provides a trailing period comparison?",
      "answer": "T05 from the completed Chinook benchmark."
    }
  },
  "step:80": {
    "title": "Reject duplicate normalized aliases across definitions",
    "overview": "Create an invalid test catalog by replacing one alias with an existing normalized phrase. The validator must reject the exact collision rather than allowing dictionary insertion order to decide.",
    "lines": [
      {
        "code": "def test_conflicting_aliases():",
        "explanation": "Defines a conflicting alias test."
      },
      {
        "code": "catalog = load_catalog()",
        "explanation": "Loads the valid immutable catalog."
      },
      {
        "code": "second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))",
        "explanation": "Creates a changed record with a colliding alias."
      },
      {
        "code": "changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))",
        "explanation": "Creates a temporary altered catalog."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"duplicate normalized alias\"):",
        "explanation": "Expects the configuration collision error."
      },
      {
        "code": "validate_catalog(changed)",
        "explanation": "Runs the actual validator."
      }
    ],
    "interview": {
      "question": "Why reject REVENUE as a new alias for another metric?",
      "answer": "Case normalization makes it identical to the existing revenue alias."
    }
  },
  "step:81": {
    "title": "Reject unresolved references in clarification options",
    "overview": "A clarification cannot suggest a nonexistent measure. Change the sales options within a temporary test record and assert that catalog validation rejects the invented canonical identifier.",
    "lines": [
      {
        "code": "def test_invalid_ambiguity_option():",
        "explanation": "Defines the invalid alternative regression test."
      },
      {
        "code": "catalog = load_catalog()",
        "explanation": "Loads the valid catalog."
      },
      {
        "code": "bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))",
        "explanation": "Creates a temporary ambiguity referencing an undefined metric."
      },
      {
        "code": "changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))",
        "explanation": "Replaces the first ambiguity without changing the resource."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):",
        "explanation": "Expects the invalid option error."
      },
      {
        "code": "validate_catalog(changed)",
        "explanation": "Validates the altered catalog."
      }
    ],
    "interview": {
      "question": "What happens if an option references profit?",
      "answer": "Validation rejects it because profit is not a defined metric."
    }
  },
  "step:82": {
    "title": "Reject an invented schema dependency",
    "overview": "Use an altered in-memory definition with a nonexistent column. The same schema validator used by the CLI should reject it against the actual official database.",
    "lines": [
      {
        "code": "def test_missing_schema_dependency(db):",
        "explanation": "Defines the nonexistent column regression test."
      },
      {
        "code": "catalog = load_catalog()",
        "explanation": "Loads the installed catalog."
      },
      {
        "code": "bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))",
        "explanation": "Creates a definition with a missing column."
      },
      {
        "code": "changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))",
        "explanation": "Builds an in-memory altered catalog."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):",
        "explanation": "Expects a real metadata validation failure."
      },
      {
        "code": "validate_schema(changed, db)",
        "explanation": "Inspects actual database schema."
      }
    ],
    "interview": {
      "question": "Why test against the real fixture instead of a hardcoded column list?",
      "answer": "The schema metadata comes from the database the lookup will actually use."
    }
  },
  "step:83": {
    "title": "Verify malformed version and top-level fields",
    "overview": "Test two invalid YAML documents to catch incompatible resource structure. The parser must reject unsupported versions and nonmapping input before attempting to instantiate typed business records.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"text\", [",
        "explanation": "Parametrizes invalid resource structures."
      },
      {
        "code": "\"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])",
        "explanation": "Checks an unsupported version and nonmapping YAML."
      },
      {
        "code": "def test_invalid_yaml_shape(text):",
        "explanation": "Defines the parser error test."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects a validation failure."
      },
      {
        "code": "parse_catalog(text)",
        "explanation": "Runs the actual parser."
      }
    ],
    "interview": {
      "question": "Why fail for schema_version 2?",
      "answer": "The loader implements version one, so version two may require different fields."
    }
  },
  "step:84": {
    "title": "Prove the latest date is derived, not hardcoded",
    "overview": "Make a separate temporary database for a controlled date change and preserve the shared fixture. The lookup should return its new invoice date without changing any canonical definitions.",
    "lines": [
      {
        "code": "def test_anchor_tracks_database(tmp_path):",
        "explanation": "Defines dynamic date derivation test."
      },
      {
        "code": "path = tmp_path / \"shifted.db\"",
        "explanation": "Chooses an isolated database path."
      },
      {
        "code": "initialize(path)",
        "explanation": "Loads the official fixture into that new file."
      },
      {
        "code": "with closing(sqlite3.connect(path)) as conn:",
        "explanation": "Opens a test-only writable connection."
      },
      {
        "code": "conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")",
        "explanation": "Moves one invoice to a known later date."
      },
      {
        "code": "conn.commit()",
        "explanation": "Commits only the isolated test modification."
      },
      {
        "code": "assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"",
        "explanation": "Checks the actual lookup uses the altered date."
      }
    ],
    "interview": {
      "question": "Why change a date in a separate test-only database?",
      "answer": "It proves the anchor is dynamic without mutating the official shared fixture."
    }
  },
  "step:85": {
    "title": "Check that lookup itself leaves the database untouched",
    "overview": "Read the exact database bytes before running several lookup paths. Also verify that the reused connection rejects a write, ensuring read only metadata queries do not mutate data.",
    "lines": [
      {
        "code": "def test_read_only_and_unchanged(db):",
        "explanation": "Defines a database integrity test."
      },
      {
        "code": "before = db.read_bytes()",
        "explanation": "Captures the original file bytes."
      },
      {
        "code": "for question in (\"revenue\", \"sales\", \"profit\"):",
        "explanation": "Exercises matched, ambiguous and unknown lookup paths."
      },
      {
        "code": "lookup_database(db, question)",
        "explanation": "Runs real database-backed lookup each time."
      },
      {
        "code": "with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):",
        "explanation": "Opens the previous read-only connection and expects write failure."
      },
      {
        "code": "conn.execute(\"DELETE FROM Invoice\")",
        "explanation": "Attempts a prohibited deletion only inside the test fixture."
      },
      {
        "code": "assert db.read_bytes() == before",
        "explanation": "Compares the file bytes after all operations."
      }
    ],
    "interview": {
      "question": "Which connection property protects the database?",
      "answer": "The previous project's SQLite URI mode=ro."
    }
  },
  "step:86": {
    "title": "Reject a missing database without creating one",
    "overview": "The command must not initialize an arbitrary database path during lookup. Exercise the missing-file behavior using a temporary path and verify that the file remains absent.",
    "lines": [
      {
        "code": "def test_missing_database(tmp_path):",
        "explanation": "Defines the missing-file regression check."
      },
      {
        "code": "path = tmp_path / \"missing.db\"",
        "explanation": "Chooses a nonexistent path."
      },
      {
        "code": "with pytest.raises(sqlite3.OperationalError):",
        "explanation": "Expects the original read-only open error."
      },
      {
        "code": "lookup_database(path, \"revenue\")",
        "explanation": "Calls the actual lookup interface."
      },
      {
        "code": "assert not path.exists()",
        "explanation": "Verifies the database was not created."
      }
    ],
    "interview": {
      "question": "What should happen if the database has not been prepared?",
      "answer": "A controlled SQLite error; no new database is created."
    }
  },
  "step:87": {
    "title": "Reject empty questions before matching",
    "overview": "An empty question has no meaningful metric context. Test the pure lookup with whitespace only so it fails explicitly rather than reporting an invented canonical business meaning.",
    "lines": [
      {
        "code": "def test_blank_question():",
        "explanation": "Defines a blank-question regression test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"nonempty\"):",
        "explanation": "Expects the nonempty question validation error."
      },
      {
        "code": "lookup(load_catalog(), \"   \", \"2025-12-22\")",
        "explanation": "Runs the pure lookup with only whitespace."
      }
    ],
    "interview": {
      "question": "What should whitespace-only input produce?",
      "answer": "A ValueError explaining that a nonempty question is required."
    }
  },
  "step:88": {
    "title": "Inspect the application layout",
    "overview": "Review the project root after authoring the application and tests. Source contains the authoritative glossary and lookup modules, while tests independently verify matching and reference formulas.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists visible files and folders."
      }
    ],
    "interview": {
      "question": "Where are the glossary definitions stored?",
      "answer": "In the installed package resource src/business_glossary/glossary.yaml."
    }
  },
  "step:89": {
    "title": "Inspect the new package metadata",
    "overview": "Read the package settings to confirm the actual local dependencies and installed command. The resource entry ensures the glossary is bundled rather than requiring a manual path.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the authored project configuration."
      }
    ],
    "interview": {
      "question": "Which package-data setting supplies glossary.yaml?",
      "answer": "The business_glossary entry under tool.setuptools.package-data."
    }
  },
  "step:90": {
    "title": "Inspect the first glossary entry",
    "overview": "Review the resource header and first definition before installing the package. The revenue expression is fixed configuration rather than something generated from the user's question.",
    "lines": [
      {
        "code": "head -n 9 src/business_glossary/glossary.yaml",
        "explanation": "Prints the first nine lines of the authoritative glossary."
      }
    ],
    "interview": {
      "question": "What is revenue measured in here?",
      "answer": "Integer cents derived from line unit price times quantity."
    }
  },
  "step:91": {
    "title": "Find authored Python and YAML files",
    "overview": "Inspect the actual authored files recursively after completing the source and tests. Package resource data and Python logic have distinct responsibilities but are installed together.",
    "lines": [
      {
        "code": "find src tests -type f \\( -name '*.py' -o -name '*.yaml' \\) | sort",
        "explanation": "Finds Python and YAML paths and sorts them."
      }
    ],
    "interview": {
      "question": "Which module performs deterministic question matching?",
      "answer": "lookup.py."
    }
  },
  "step:92": {
    "title": "Lock the direct and reused dependencies",
    "overview": "Resolve the actual local packages and the pinned YAML parser in a reproducible environment. The generated lockfile is committed so later learners can repeat this installation.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates the uv dependency lockfile."
      }
    ],
    "interview": {
      "question": "Is uv.lock authored line by line in this lesson?",
      "answer": "No. It is generated by uv from the declared dependencies."
    }
  },
  "step:93": {
    "title": "Install the locked glossary environment",
    "overview": "Install the locked project and both real prior distributions. This creates the metric lookup command and makes the previous Chinook initialization command available in the same environment.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked dependencies and local project."
      }
    ],
    "interview": {
      "question": "How can metric-lookup access earlier Python packages?",
      "answer": "They are actual installed local path dependencies."
    }
  },
  "step:94": {
    "title": "Initialize the real prior Chinook fixture",
    "overview": "Use the earlier explorer's installed init command to create an official fixture in this project workspace. The glossary only needs the resulting database for metadata checks.",
    "lines": [
      {
        "code": "uv run --locked chinook-gold init chinook.db",
        "explanation": "Calls the actual D04-M02 initializer on a new file."
      }
    ],
    "interview": {
      "question": "Is this a new copy of database initialization logic?",
      "answer": "No. It calls the previous package's installed CLI."
    }
  },
  "step:95": {
    "title": "Retrieve revenue and registered customer country",
    "overview": "Issue the central business question against the newly initialized dataset. Inspect the returned canonical expressions, required column dependencies and source date rather than executing a generated SQL statement.",
    "lines": [
      {
        "code": "uv run --locked metric-lookup chinook.db 'Revenue by country'",
        "explanation": "Retrieves both the revenue metric and country dimension."
      }
    ],
    "interview": {
      "question": "Which country field should the later query use?",
      "answer": "Customer.Country, joined through the customer identifier."
    }
  },
  "step:96": {
    "title": "Distinguish billing country from customer country",
    "overview": "Send a phrase with capitalization and punctuation, plus two overlapping aliases. The longest whole phrase selects units sold and the invoice billing location without extra matches.",
    "lines": [
      {
        "code": "uv run --locked metric-lookup chinook.db 'TRACKS SOLD by billing-country'",
        "explanation": "Retrieves tracks_sold and billing_country."
      }
    ],
    "interview": {
      "question": "Why is billing country selected instead of customer country?",
      "answer": "The longer normalized billing country phrase consumes both words."
    }
  },
  "step:97": {
    "title": "Retrieve active customers and the database date",
    "overview": "Inspect the active customer definition and its exact trailing twelve month rule. The response attaches the actual maximum invoice date from this database rather than the system clock.",
    "lines": [
      {
        "code": "uv run --locked metric-lookup chinook.db 'Active customers'",
        "explanation": "Retrieves the anchored active customer definition."
      }
    ],
    "interview": {
      "question": "What date anchors this fixture's trailing period?",
      "answer": "2025-12-22, the latest available invoice date."
    }
  },
  "step:98": {
    "title": "Request clarification for ambiguous sales",
    "overview": "Sales is intentionally ambiguous between money, units and invoice counts. Inspect the clarification record and recognized country dimension without assuming one of the possible metric meanings.",
    "lines": [
      {
        "code": "uv run --locked metric-lookup chinook.db 'Sales by country'",
        "explanation": "Returns explicit options for sales instead of guessing."
      }
    ],
    "interview": {
      "question": "Which choices are offered for sales?",
      "answer": "Line revenue, units sold, or number of invoices."
    }
  },
  "step:99": {
    "title": "Preserve partial context for an unknown metric",
    "overview": "Request a metric the project has not defined. The lookup recognizes customer country but returns unknown, making it clear that the profit formula has not been approved.",
    "lines": [
      {
        "code": "uv run --locked metric-lookup chinook.db 'Profit by country'",
        "explanation": "Returns unknown with the recognized grouping dimension."
      }
    ],
    "interview": {
      "question": "Does partial country context make profit supported?",
      "answer": "No. The glossary does not define a profit metric."
    }
  },
  "step:100": {
    "title": "Retrieve multiple recognized metrics exactly once",
    "overview": "Use synonyms for the same definition alongside another metric. The result preserves question order and returns one revenue record plus the distinct invoice count definition.",
    "lines": [
      {
        "code": "uv run --locked metric-lookup chinook.db 'Revenue and line revenue and order count'",
        "explanation": "Retrieves two distinct canonical records without duplicating revenue."
      }
    ],
    "interview": {
      "question": "How many definitions should this question return?",
      "answer": "Two: revenue and invoice_count."
    }
  },
  "step:101": {
    "title": "Reject a missing database path",
    "overview": "Inspect the missing database failure to confirm the glossary does not initialize new files during lookup. A controlled error is returned instead of a guessed date or schema.",
    "lines": [
      {
        "code": "uv run --locked metric-lookup missing.db revenue",
        "explanation": "Attempts lookup against a nonexistent database file."
      }
    ],
    "interview": {
      "question": "Does the error create a new database?",
      "answer": "No. The read-only connection rejects a missing file."
    }
  },
  "step:102": {
    "title": "Run the actual glossary tests",
    "overview": "Execute the real tests against isolated Chinook fixtures. Verify all definitions load, dependencies exist, phrase matching is deterministic, unknown or ambiguous inputs are explicit, and formulas match gold answers.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the pinned pytest suite."
      }
    ],
    "interview": {
      "question": "What do the real formula tests establish?",
      "answer": "The configured revenue and active-customer expressions reproduce the preceding gold results."
    }
  },
  "step:103": {
    "title": "Your finished business glossary",
    "overview": "The installed lookup returns recognized business definitions, required schema columns and the real date anchor. Compare supported, overlapping, ambiguous and unknown examples before integrating schema linking.",
    "lines": [],
    "interview": {
      "question": "What can the next project reuse from this one?",
      "answer": "Validated canonical metric and dimension context, clarification options and dataset-relative dates."
    }
  },
  "step:104": {
    "title": "Learning and confidence checklist",
    "overview": "Check the glossary skills you can explain and reproduce independently. The next lesson will reuse the identified schema dependencies without assuming every business question is already understood.",
    "lines": [],
    "interview": {
      "question": "Why keep glossary lookup separate from model generation?",
      "answer": "The semantic definitions remain deterministic and can be validated independently."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — define business meaning before SQL",
    "intro": "Before a Text-to-SQL agent writes SQL, it needs consistent business meanings. Build a versioned YAML glossary with eleven canonical definitions, including eight metrics and three dimensions. Reuse the real Chinook schema and latest invoice date, retrieve related definitions from questions, and explicitly return clarification or unknown status rather than guessing missing metric meanings. No model or generated SQL execution is required.",
    "sections": [
      {
        "title": "Why define business meaning first?",
        "text": "Revenue, units sold and invoice count are different metrics. Customer country differs from billing country. A glossary records these meanings once and makes them available to later schema linking and SQL generation."
      },
      {
        "title": "Before writing code",
        "text": "Complete D04-M02 first. Reuse its actual chinook-gold package for fixture setup, metadata and latest_date, and D04-M01 store-sql for the read-only connection. Work in the Mini-Projects checkout with Python 3.12, uv and Bash/Git Bash; install PyYAML through the pinned lockfile. The browser shows static source and captured terminal output. Run the installed CLI locally for actual lookup."
      },
      {
        "title": "Learning roadmap",
        "text": "Declare the package and reuse both installed SQL projects. → Author canonical YAML definitions for metrics, dimensions and ambiguous phrases. → Load typed records, validate aliases and check qualified columns against the actual Chinook schema. → Match whole phrases longest first and return matched, clarify or unknown context with the dataset date. → Verify real command output, gold formula consistency, read-only integrity and confidence checklist."
      },
      {
        "title": "Quick check",
        "text": "Why should a query generator use a canonical revenue definition?"
      }
    ],
    "interview": {
      "question": "How is a glossary different from a database schema?",
      "answer": "The schema describes stored columns and relationships; the glossary specifies approved business interpretations and formulas."
    }
  }
};
