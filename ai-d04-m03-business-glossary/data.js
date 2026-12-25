globalThis.MINI_PROJECT = {
  "title": "Business Glossary and Metric Lookup",
  "projectId": "ai-d04-m03-business-glossary",
  "stack": "Python 3.12 · PyYAML · SQLite · Chinook · uv · pytest",
  "files": [
    "pyproject.toml",
    "src/business_glossary/__init__.py",
    "src/business_glossary/glossary.yaml",
    "src/business_glossary/catalog.py",
    "src/business_glossary/lookup.py",
    "src/business_glossary/cli.py",
    "tests/test_glossary.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — define business meaning before SQL",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Retrieve deterministic, validated glossary context before the next Text-to-SQL stage.",
    "mentor": [
      "Before a Text-to-SQL agent writes SQL, it needs consistent business meanings. Build a versioned YAML glossary with eleven canonical definitions, including eight metrics and three dimensions. Reuse the real Chinook schema and latest invoice date, retrieve related definitions from questions, and explicitly return clarification or unknown status rather than guessing missing metric meanings. No model or generated SQL execution is required.",
      "Complete D04-M02 first. Reuse its actual chinook-gold package for fixture setup, metadata and latest_date, and D04-M01 store-sql for the read-only connection. Work in the Mini-Projects checkout with Python 3.12, uv and Bash/Git Bash; install PyYAML through the pinned lockfile. The browser shows static source and captured terminal output. Run the installed CLI locally for actual lookup."
    ],
    "check": "Why should a query generator use a canonical revenue definition?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Business Glossary and Metric Lookup",
      "description": "Before a Text-to-SQL agent writes SQL, it needs consistent business meanings. Build a versioned YAML glossary with eleven canonical definitions, including eight metrics and three dimensions. Reuse the real Chinook schema and latest invoice date, retrieve related definitions from questions, and explicitly return clarification or unknown status rather than guessing missing metric meanings. No model or generated SQL execution is required.",
      "flow": [
        {
          "label": "Business question",
          "detail": "Revenue by country"
        },
        {
          "label": "Versioned YAML",
          "detail": "11 canonical definitions · 3 ambiguity rules"
        },
        {
          "label": "Whole phrase lookup",
          "detail": "Longest match · real schema · latest date"
        },
        {
          "label": "Structured context",
          "detail": "Matched / clarify / unknown · no SQL generation"
        }
      ],
      "examples": [
        {
          "request": "metric-lookup chinook.db 'Revenue by country'",
          "status": "matched",
          "body": "revenue + customer_country"
        },
        {
          "request": "metric-lookup chinook.db 'Sales by country'",
          "status": "clarify",
          "body": "Line revenue, units sold, or number of invoices?"
        },
        {
          "request": "metric-lookup chinook.db 'Profit by country'",
          "status": "unknown",
          "body": "No supported metric; customer_country is partial context."
        }
      ],
      "prerequisites": "Complete D04-M02 first. Reuse its actual chinook-gold package for fixture setup, metadata and latest_date, and D04-M01 store-sql for the read-only connection. Work in the Mini-Projects checkout with Python 3.12, uv and Bash/Git Bash; install PyYAML through the pinned lockfile. The browser shows static source and captured terminal output. Run the installed CLI locally for actual lookup.",
      "roadmap": [
        "Declare the package and reuse both installed SQL projects.",
        "Author canonical YAML definitions for metrics, dimensions and ambiguous phrases.",
        "Load typed records, validate aliases and check qualified columns against the actual Chinook schema.",
        "Match whole phrases longest first and return matched, clarify or unknown context with the dataset date.",
        "Verify real command output, gold formula consistency, read-only integrity and confidence checklist."
      ],
      "concepts": [
        {
          "name": "Business glossary",
          "description": "Curated canonical business terms with descriptions, formulas, dependencies and temporal rules."
        },
        {
          "name": "Metric",
          "description": "A quantity that can be measured, such as revenue in cents."
        },
        {
          "name": "Dimension",
          "description": "A field used to group results, such as customer country."
        },
        {
          "name": "Alias",
          "description": "An explicitly supported phrase mapped to one canonical definition."
        },
        {
          "name": "Longest phrase",
          "description": "Consume the most specific matching phrase at a word position before trying shorter ones."
        },
        {
          "name": "Ambiguity",
          "description": "A known phrase whose metric needs clarification."
        },
        {
          "name": "Dataset anchor",
          "description": "The latest invoice date returned by the actual fixture."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI Day 04",
          "After SQLite and Chinook gold SQL."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed parsing and deterministic lookup."
        ],
        [
          "Configuration",
          "YAML · PyYAML 6.0.2",
          "Read versioned business definitions."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Install reproducible local packages."
        ],
        [
          "Reusable components",
          "chinook-gold and store-sql 0.1.0",
          "Actual schema, fixture and read-only connection."
        ],
        [
          "Interface",
          "Installed CLI · JSON",
          "Return structured business context."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Verify actual definitions, matching and reference formulas."
        ],
        [
          "Infrastructure",
          "Local SQLite Chinook v1.4.5",
          "No paid API or model calls."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository workspace",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository workspace",
      "mentor": [
        "Start at the repository root because the new application installs the completed Chinook package directly. The earlier database explorer remains unchanged and reusable throughout this lesson."
      ],
      "check": "Why start at the repository root?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the independent application directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the independent application directory",
      "mentor": [
        "Create a separate application for the business glossary rather than adding new responsibilities to the explorer. This program will explain metric definitions before SQL generation."
      ],
      "check": "Why separate metric lookup from SQL execution?",
      "links": [],
      "command": "mkdir -p ai-d04-m03-business-glossary/project",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the glossary application",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the glossary application",
      "mentor": [
        "Enter the new application folder to keep all relative dependency paths predictable. Commands that follow will be run here unless the lesson explicitly says otherwise."
      ],
      "check": "Where will the command create a local database?",
      "links": [],
      "command": "cd ai-d04-m03-business-glossary/project",
      "output": "Expected: inside the glossary application directory.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python",
      "mentor": [
        "Reuse the same Python interpreter version as the earlier Chinook benchmark. Keeping the runtime consistent allows the installed glossary package to import the verified database interfaces."
      ],
      "check": "Why keep Python 3.12 for this lesson?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm uv",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm uv",
      "mentor": [
        "Confirm the established package manager before installing a new YAML parser. Its generated lockfile records versions for both new and reused dependencies in this lesson."
      ],
      "check": "What will uv resolve for us?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the package directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package directory",
      "mentor": [
        "Create the importable source folder where approved business definitions and lookup logic will live together. Package resources keep definitions available even outside the repository directory."
      ],
      "check": "Why place glossary.yaml inside the package?",
      "links": [],
      "command": "mkdir -p src/business_glossary",
      "output": "Expected: src/business_glossary created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test directory",
      "phase": "Package foundation",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test directory",
      "mentor": [
        "Keep test cases apart from implementation files, as in the SQL benchmark. They will exercise real database metadata, deterministic phrase matches and ambiguous or unknown requests."
      ],
      "check": "Why keep tests separate from runtime source?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create package configuration",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package configuration",
      "mentor": [
        "Create the empty package configuration before adding build metadata. This project owns the glossary while importing the previously implemented SQLite functionality through local installable packages."
      ],
      "check": "What does pyproject.toml configure?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Declare the build backend",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Declare the build backend",
      "mentor": [
        "Begin with the same build system as the previous project. Keeping the backend pinned avoids introducing a different packaging mechanism before we learn metric lookup."
      ],
      "check": "Why pin the setuptools version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Name the glossary and pin runtime dependencies",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Name the glossary and pin runtime dependencies",
      "mentor": [
        "Declare the independent distribution and its dependencies. PyYAML reads our small structured configuration, while the previous packages provide Chinook metadata access and the read only connection."
      ],
      "check": "What new library is introduced here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Resolve both actual earlier projects",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Resolve both actual earlier projects",
      "mentor": [
        "Point uv at the local repository paths instead of recreating the earlier source. The new package imports both the Chinook metadata and the read only SQLite contract."
      ],
      "check": "How do these path sources avoid duplicated code?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Expose the command and bundle the glossary",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nmetric-lookup = \"business_glossary.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nbusiness_glossary = [\"glossary.yaml\"]\n",
      "highlight": [
        [
          15,
          22
        ]
      ],
      "goal": "Expose the command and bundle the glossary",
      "mentor": [
        "Register a command that will return glossary records as JSON. Packaged YAML is the authoritative definition resource, so the installed CLI can read it from anywhere."
      ],
      "check": "Why use package data for YAML?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Pin the test framework",
      "phase": "Package foundation",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nmetric-lookup = \"business_glossary.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nbusiness_glossary = [\"glossary.yaml\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          24,
          25
        ]
      ],
      "goal": "Pin the test framework",
      "mentor": [
        "Add pytest in a separate development group. The glossary lookup only requires the runtime dependencies, while developers need an automated way to compare matching behavior."
      ],
      "check": "Is pytest required for the installed lookup itself?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create the package initializer",
      "phase": "Package foundation",
      "path": "src/business_glossary/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Create the initializer before adding version metadata. The new distribution has its own identity and can expose records to later schema selection and SQL generation lessons."
      ],
      "check": "What makes business_glossary an importable package?",
      "links": [],
      "command": "touch src/business_glossary/__init__.py",
      "output": "Expected: empty src/business_glossary/__init__.py created.",
      "focus": null,
      "eventId": "file:src/business_glossary/__init__.py"
    },
    {
      "id": 15,
      "title": "Declare the package version",
      "phase": "Package foundation",
      "path": "src/business_glossary/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Declare the package version",
      "mentor": [
        "Record the version so consumers can identify the glossary implementation separately from the earlier data release. We will also version the structure of the definitions themselves."
      ],
      "check": "Why version the application separately from its data?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the business definition resource",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the business definition resource",
      "mentor": [
        "Create an empty YAML resource for the project’s curated business vocabulary. Instead of inferring a formula from every user question, we will explicitly document approved lesson definitions."
      ],
      "check": "What is a business glossary in this project?",
      "links": [],
      "command": "touch src/business_glossary/glossary.yaml",
      "output": "Expected: empty src/business_glossary/glossary.yaml created.",
      "focus": null,
      "eventId": "file:src/business_glossary/glossary.yaml"
    },
    {
      "id": 17,
      "title": "Introduce YAML mappings and the definition list",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Introduce YAML mappings and the definition list",
      "mentor": [
        "Introduce a version number and a sequence of definitions. YAML uses indentation to associate nested fields, and each dash begins an individual entry in the list."
      ],
      "check": "What does schema_version describe here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Ground revenue in invoice line prices",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "highlight": [
        [
          3,
          9
        ]
      ],
      "goal": "Ground revenue in invoice line prices",
      "mentor": [
        "Business users may call invoice totals and line revenue the same thing. Adopt the earlier benchmark's exact line revenue expression, with integer cents to avoid fractional currency drift."
      ],
      "check": "Which quantity multiplies the line unit price?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Define the customer country dimension",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n",
      "highlight": [
        [
          10,
          16
        ]
      ],
      "goal": "Define the customer country dimension",
      "mentor": [
        "A dimension describes how a metric is grouped rather than how much is measured. Define country as the customer's registered country and name the join columns."
      ],
      "check": "What does an unqualified country mean in this glossary?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Distinguish invoice billing country",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n",
      "highlight": [
        [
          17,
          23
        ]
      ],
      "goal": "Distinguish invoice billing country",
      "mentor": [
        "The same business question may refer to a billing location rather than the customer location. Record a separate dimension so neither country field is substituted silently."
      ],
      "check": "Why distinguish customer country and billing country?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Anchor active customers to real data",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n",
      "highlight": [
        [
          24,
          30
        ]
      ],
      "goal": "Anchor active customers to real data",
      "mentor": [
        "Active customers needs a specific period and distinct counting rule. Match the preceding benchmark's trailing twelve month window, excluding the lower boundary and including the latest date."
      ],
      "check": "Why use latest_date rather than today's date?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Count invoices without multiplying joined rows",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "highlight": [
        [
          31,
          37
        ]
      ],
      "goal": "Count invoices without multiplying joined rows",
      "mentor": [
        "Invoice count treats every invoice as one order. The distinct expression avoids counting the same invoice repeatedly when a later query joins its multiple invoice lines."
      ],
      "check": "Why count distinct invoice IDs after joins?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Distinguish purchasing customers from all customers",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "highlight": [
        [
          38,
          44
        ]
      ],
      "goal": "Distinguish purchasing customers from all customers",
      "mentor": [
        "The glossary separates people who purchased from the complete registered customer list. Count distinct customer identifiers from invoices, which lets later SQL apply an explicit period."
      ],
      "check": "Does purchasing customers include someone with no invoices?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Define registered customer count",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n",
      "highlight": [
        [
          45,
          51
        ]
      ],
      "goal": "Define registered customer count",
      "mentor": [
        "Registered customers is a different metric from purchasing customers and active customers. Count customer records independently of invoice activity, without inventing a nonexistent registration timestamp."
      ],
      "check": "Can registration date be inferred from InvoiceDate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Measure units sold instead of revenue",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "highlight": [
        [
          52,
          58
        ]
      ],
      "goal": "Measure units sold instead of revenue",
      "mentor": [
        "Units sold adds line quantities rather than prices or the count of catalogue tracks. Giving the phrase a separate canonical meaning prevents a later model mixing units."
      ],
      "check": "What does tracks sold measure?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Count the available catalog tracks",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n",
      "highlight": [
        [
          59,
          65
        ]
      ],
      "goal": "Count the available catalog tracks",
      "mentor": [
        "The track catalog describes inventory of available recordings, not purchases. Count distinct track identifiers without needing invoice lines, preserving even tracks that have never been purchased."
      ],
      "check": "Why not count TrackId from InvoiceLine here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Define average order value consistently",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "highlight": [
        [
          66,
          72
        ]
      ],
      "goal": "Define average order value consistently",
      "mentor": [
        "Average order value combines the same line revenue numerator with a distinct invoice denominator. Use real division and guard zero invoices so an empty set stays undefined."
      ],
      "check": "Why use NULLIF on the denominator?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Record genre as a grouping dimension",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n",
      "highlight": [
        [
          73,
          79
        ]
      ],
      "goal": "Record genre as a grouping dimension",
      "mentor": [
        "Genre labels belong to tracks through a foreign key relationship. Include the bridge columns needed to relate invoice line revenue to the genre name later."
      ],
      "check": "Which table bridges lines and genres?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Start an explicit ambiguity dictionary",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n",
      "highlight": [
        [
          81,
          81
        ]
      ],
      "goal": "Start an explicit ambiguity dictionary",
      "mentor": [
        "Some common questions have multiple valid business interpretations. Instead of guessing what sales or customers means, declare phrases that require clarification before choosing a metric."
      ],
      "check": "Why use a separate ambiguity list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Clarify the meaning of sales",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n  - id: sales\n    aliases: [\"sales\", \"total sales\"]\n    options: [\"revenue\", \"tracks_sold\", \"invoice_count\"]\n    question: \"Do you mean line revenue, units sold, or number of invoices?\"\n",
      "highlight": [
        [
          82,
          85
        ]
      ],
      "goal": "Clarify the meaning of sales",
      "mentor": [
        "Sales can mean money, units or orders. Each corresponds to a different formula in our glossary, so return the alternatives instead of choosing one arbitrarily."
      ],
      "check": "Can sales safely default to revenue?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Clarify an unspecified customer count",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n  - id: sales\n    aliases: [\"sales\", \"total sales\"]\n    options: [\"revenue\", \"tracks_sold\", \"invoice_count\"]\n    question: \"Do you mean line revenue, units sold, or number of invoices?\"\n  - id: customers\n    aliases: [\"customers\", \"number of customers\"]\n    options: [\"registered_customers\", \"purchasing_customers\", \"active_customers\"]\n    question: \"Do you mean registered, purchasing, or active customers?\"\n",
      "highlight": [
        [
          86,
          89
        ]
      ],
      "goal": "Clarify an unspecified customer count",
      "mentor": [
        "A customer count depends on whether we mean registered records, purchasers or recent purchasers. Record those three approved alternatives so the lookup preserves that business distinction."
      ],
      "check": "What extra information distinguishes active customers?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Clarify customer rankings",
      "phase": "Define the business glossary",
      "path": "src/business_glossary/glossary.yaml",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n  - id: sales\n    aliases: [\"sales\", \"total sales\"]\n    options: [\"revenue\", \"tracks_sold\", \"invoice_count\"]\n    question: \"Do you mean line revenue, units sold, or number of invoices?\"\n  - id: customers\n    aliases: [\"customers\", \"number of customers\"]\n    options: [\"registered_customers\", \"purchasing_customers\", \"active_customers\"]\n    question: \"Do you mean registered, purchasing, or active customers?\"\n  - id: best_customers\n    aliases: [\"best customers\", \"top customers\"]\n    options: [\"revenue\", \"invoice_count\"]\n    question: \"Do you mean customers ranked by line revenue or invoice count?\"\n",
      "highlight": [
        [
          90,
          93
        ]
      ],
      "goal": "Clarify customer rankings",
      "mentor": [
        "The words best and top do not specify a ranking measure. Link the phrase to revenue and invoice count, matching the earlier benchmark's clarification design."
      ],
      "check": "Why not select a ranking formula automatically?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Create the typed glossary loader",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the typed glossary loader",
      "mentor": [
        "The YAML definitions now express business rules as data. Create a separate loader that converts those mappings into typed records and rejects invalid or conflicting configurations."
      ],
      "check": "Why validate configuration before a lookup?",
      "links": [],
      "command": "touch src/business_glossary/catalog.py",
      "output": "Expected: empty src/business_glossary/catalog.py created.",
      "focus": null,
      "eventId": "file:src/business_glossary/catalog.py"
    },
    {
      "id": 34,
      "title": "Import resource, parsing and schema helpers",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import resource, parsing and schema helpers",
      "mentor": [
        "Use the standard resource loader and a pinned YAML parser to read installed definitions. Import metadata functions from the actual Chinook project for later dependency validation."
      ],
      "check": "Which earlier schema functions will we reuse?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Define an immutable business record",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n",
      "highlight": [
        [
          10,
          17
        ]
      ],
      "goal": "Define an immutable business record",
      "mentor": [
        "Represent each glossary definition as a frozen dataclass with explicit fields. Keeping the canonical ID, description, formula and dependencies together prevents separate dictionaries from drifting apart."
      ],
      "check": "What is the benefit of a frozen dataclass?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Keep the temporal rule in each record",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n",
      "highlight": [
        [
          18,
          18
        ]
      ],
      "goal": "Keep the temporal rule in each record",
      "mentor": [
        "The description and formula alone cannot determine the intended period. Add a dedicated field for temporal assumptions so a later query generator can reference them explicitly."
      ],
      "check": "Why include a date rule alongside the formula?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Define explicit clarification records",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n",
      "highlight": [
        [
          21,
          26
        ]
      ],
      "goal": "Define explicit clarification records",
      "mentor": [
        "An ambiguity record must not be mistaken for a business formula. Give it separate fields for the trigger phrases, allowed canonical options and the clarification question."
      ],
      "check": "What does an ambiguity option point to?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Group definitions into one versioned catalog",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n",
      "highlight": [
        [
          29,
          33
        ]
      ],
      "goal": "Group definitions into one versioned catalog",
      "mentor": [
        "Group the typed definitions and ambiguity records into a single catalog. The version records the definition resource format, while tuples keep entry order stable after parsing."
      ],
      "check": "Why use tuples to hold the definitions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Normalize English text into whole word tokens",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n",
      "highlight": [
        [
          36,
          37
        ]
      ],
      "goal": "Normalize English text into whole word tokens",
      "mentor": [
        "Split questions and aliases into lowercase alphanumeric words rather than comparing arbitrary substrings. This treats capitalization and punctuation consistently without requiring a model or semantic embeddings."
      ],
      "check": "Why would substring matching be unsafe here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Validate mapping shape before reading fields",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n",
      "highlight": [
        [
          40,
          43
        ]
      ],
      "goal": "Validate mapping shape before reading fields",
      "mentor": [
        "YAML can contain lists, strings or mappings where a record is expected. Require the exact set of named fields before accessing them, avoiding obscure failures later."
      ],
      "check": "What does checking exact keys prevent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Reject empty or mistyped text fields",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n",
      "highlight": [
        [
          46,
          49
        ]
      ],
      "goal": "Reject empty or mistyped text fields",
      "mentor": [
        "A formula or description should be real text, not a null value or number. Validate each field before creating a typed definition and normalize boundary whitespace."
      ],
      "check": "Does YAML always deserialize a scalar to a string?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Require nonempty lists of text",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n",
      "highlight": [
        [
          52,
          55
        ]
      ],
      "goal": "Require nonempty lists of text",
      "mentor": [
        "Aliases, options and dependencies must each contain meaningful strings. Convert the validated YAML lists into tuples so the parsed configuration cannot be accidentally changed by consumers."
      ],
      "check": "Why reject an empty alias list?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Begin parsing a single glossary definition",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n",
      "highlight": [
        [
          58,
          64
        ]
      ],
      "goal": "Begin parsing a single glossary definition",
      "mentor": [
        "Use the shared validators to enforce the definition structure before constructing a dataclass. Reject invalid kinds and identifiers so every matched record has a predictable meaning."
      ],
      "check": "Which two definition kinds are accepted?",
      "links": [
        40,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Validate qualified schema column names",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n",
      "highlight": [
        [
          65,
          68
        ]
      ],
      "goal": "Validate qualified schema column names",
      "mentor": [
        "Dependencies represent concrete database columns rather than arbitrary prose or SQL fragments. Require each dependency to use the simple Table.Column shape, then retain the validated tuple."
      ],
      "check": "What does a qualified schema column contain?",
      "links": [
        42
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Construct the validated business definition",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n",
      "highlight": [
        [
          69,
          71
        ]
      ],
      "goal": "Construct the validated business definition",
      "mentor": [
        "Return the immutable record only after checking the shape, identifier and dependency names. Validate each remaining textual field and alias sequence while assigning the named attributes."
      ],
      "check": "Why use the validated data rather than returning raw YAML?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Parse an explicit ambiguity record",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n",
      "highlight": [
        [
          74,
          80
        ]
      ],
      "goal": "Parse an explicit ambiguity record",
      "mentor": [
        "A clarification record references canonical option IDs and contains its own question. Validate its structure and text independently of metric formulas; option targets will be checked later."
      ],
      "check": "Why validate ambiguity options after all definitions load?",
      "links": [
        30,
        31,
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Reject duplicate IDs and missing metric options",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n",
      "highlight": [
        [
          83,
          90
        ]
      ],
      "goal": "Reject duplicate IDs and missing metric options",
      "mentor": [
        "Once the full catalog is available, check the uniqueness of record IDs across both entry types. An ambiguity must reference at least two distinct existing metric definitions."
      ],
      "check": "Why require distinct valid ambiguity options?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Reject conflicting normalized phrases",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n",
      "highlight": [
        [
          91,
          97
        ]
      ],
      "goal": "Reject conflicting normalized phrases",
      "mentor": [
        "Aliases may overlap, such as tracks and tracks sold, but exact normalized phrases must select only one record. Reject duplicate normalized keys and punctuation only aliases."
      ],
      "check": "Are shorter and longer overlapping aliases allowed?",
      "links": [
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Load YAML safely and check the schema version",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n",
      "highlight": [
        [
          100,
          104
        ]
      ],
      "goal": "Load YAML safely and check the schema version",
      "mentor": [
        "Parse the supplied resource with safe loading rather than constructing arbitrary Python objects from YAML. Check the top level fields and support only the declared format version."
      ],
      "check": "What does safe_load protect against compared with unsafe YAML loading?",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Build and validate the catalog",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n",
      "highlight": [
        [
          105,
          112
        ]
      ],
      "goal": "Build and validate the catalog",
      "mentor": [
        "Require a nonempty sequence of definition mappings and an ambiguity sequence before reading their items. Finish by validating shared identifiers, option references and aliases across the catalog."
      ],
      "check": "Why require a nonempty definition sequence?",
      "links": [
        43,
        46,
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Read the installed authoritative glossary",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n\n\ndef load_catalog() -> Catalog:\n    source = files(\"business_glossary\").joinpath(\"glossary.yaml\")\n    return parse_catalog(source.read_text(encoding=\"utf-8\"))\n",
      "highlight": [
        [
          115,
          117
        ]
      ],
      "goal": "Read the installed authoritative glossary",
      "mentor": [
        "Locate glossary.yaml through Python package resources instead of relying on a relative working directory. Parse its text using the validation function so all CLI calls share identical definitions."
      ],
      "check": "Why not open a bare glossary.yaml path?",
      "links": [
        49
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Inspect real Chinook column metadata",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n\n\ndef load_catalog() -> Catalog:\n    source = files(\"business_glossary\").joinpath(\"glossary.yaml\")\n    return parse_catalog(source.read_text(encoding=\"utf-8\"))\n\n\ndef validate_schema(catalog: Catalog, db: Path) -> None:\n    known = set()\n    for table in list_tables(db):\n        for name, _type, _pk in describe_table(db, table).rows:\n            known.add(f\"{table}.{name}\")\n",
      "highlight": [
        [
          120,
          124
        ]
      ],
      "goal": "Inspect real Chinook column metadata",
      "mentor": [
        "Check business dependencies against the actual database schema instead of assuming every named column exists. Reuse the completed explorer's read only metadata functions to build a set."
      ],
      "check": "Which previous helper lists a table's columns?",
      "links": [
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Fail explicitly if a declared dependency is absent",
      "phase": "Load and validate definitions",
      "path": "src/business_glossary/catalog.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n\n\ndef load_catalog() -> Catalog:\n    source = files(\"business_glossary\").joinpath(\"glossary.yaml\")\n    return parse_catalog(source.read_text(encoding=\"utf-8\"))\n\n\ndef validate_schema(catalog: Catalog, db: Path) -> None:\n    known = set()\n    for table in list_tables(db):\n        for name, _type, _pk in describe_table(db, table).rows:\n            known.add(f\"{table}.{name}\")\n    for definition in catalog.definitions:\n        missing = set(definition.dependencies) - known\n        if missing:\n            raise ValueError(f\"Unknown schema dependencies: {', '.join(sorted(missing))}\")\n",
      "highlight": [
        [
          125,
          128
        ]
      ],
      "goal": "Fail explicitly if a declared dependency is absent",
      "mentor": [
        "Compare every configured dependency with the inspected schema. A missing column is a configuration error, so fail before returning an unusable business definition to the future agent."
      ],
      "check": "What happens if the glossary refers to a nonexistent column?",
      "links": [
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Create the business phrase lookup module",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the business phrase lookup module",
      "mentor": [
        "The validated glossary is now available as immutable data. Create the lookup module to match whole phrases against a question and return canonical context without generating SQL."
      ],
      "check": "Will lookup execute the canonical metric formula?",
      "links": [],
      "command": "touch src/business_glossary/lookup.py",
      "output": "Expected: empty src/business_glossary/lookup.py created.",
      "focus": null,
      "eventId": "file:src/business_glossary/lookup.py"
    },
    {
      "id": 55,
      "title": "Import typed definitions and reused date access",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import typed definitions and reused date access",
      "mentor": [
        "Import the catalog records and common phrase tokenizer. Reuse the original read only connection and Chinook date helper to attach the actual dataset anchor to returned context."
      ],
      "check": "Which prior helper supplies the real latest date?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Build a deterministic whole phrase index",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n",
      "highlight": [
        [
          10,
          13
        ]
      ],
      "goal": "Build a deterministic whole phrase index",
      "mentor": [
        "Represent every configured alias as a tuple of normalized words, pointing to its typed glossary entry. The loader already rejects exact conflicts, so a dictionary is sufficient."
      ],
      "check": "What does the phrase index map to?",
      "links": [
        39,
        48
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Scan the normalized question from left to right",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Scan the normalized question from left to right",
      "mentor": [
        "Normalize a question once into whole word tokens and prepare the validated alias index. Start an ordered collection for matched glossary records and a set for deduplication."
      ],
      "check": "Why keep a separate set of previously matched IDs?",
      "links": [
        56
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Prefer the longest recognized phrase at each position",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n",
      "highlight": [
        [
          22,
          29
        ]
      ],
      "goal": "Prefer the longest recognized phrase at each position",
      "mentor": [
        "Try the longest possible sequence before shorter ones at the current position. This prevents billing country from also selecting customer country, and tracks sold from selecting catalog tracks."
      ],
      "check": "How does longest-first matching resolve tracks sold?",
      "links": [
        57,
        20,
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Advance past matched phrases or unmatched words",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n",
      "highlight": [
        [
          30,
          33
        ]
      ],
      "goal": "Advance past matched phrases or unmatched words",
      "mentor": [
        "Once a phrase is selected, stop the inner search and resume after all of its words. If none matches, advance a single word so scanning always progresses."
      ],
      "check": "Why advance when no phrase matches?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Separate business definitions from ambiguity matches",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n",
      "highlight": [
        [
          36,
          41
        ]
      ],
      "goal": "Separate business definitions from ambiguity matches",
      "mentor": [
        "An ambiguity is not a ready metric, even when its alternatives are valid definitions. Split the matched records by type so downstream code sees explicit, separate clarification choices."
      ],
      "check": "Does an ambiguous phrase count as a matched metric?",
      "links": [
        57,
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Choose a matched, clarify or unknown status",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n    if ambiguities:\n        status = \"clarify\"\n        message = \"Resolve the listed ambiguities before selecting a metric.\"\n    elif not any(entry.kind == \"metric\" for entry in definitions):\n        status = \"unknown\"\n        message = \"No supported metric phrase recognized; specify a defined metric.\"\n    else:\n        status = \"matched\"\n",
      "highlight": [
        [
          42,
          49
        ]
      ],
      "goal": "Choose a matched, clarify or unknown status",
      "mentor": [
        "Prioritize clarification when any curated ambiguous phrase appears. If no metric is recognized, return unknown even if dimensions matched, which prevents a grouping field becoming an invented metric."
      ],
      "check": "What is the status for profit by country?",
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
      "title": "Return the recognized context without executing its formulas",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n    if ambiguities:\n        status = \"clarify\"\n        message = \"Resolve the listed ambiguities before selecting a metric.\"\n    elif not any(entry.kind == \"metric\" for entry in definitions):\n        status = \"unknown\"\n        message = \"No supported metric phrase recognized; specify a defined metric.\"\n    else:\n        status = \"matched\"\n        message = \"Recognized glossary context only; remaining intent is not validated.\"\n    return {\"schema_version\": catalog.schema_version, \"question\": question,\n            \"status\": status, \"latest_date\": anchor, \"message\": message,\n            \"matches\": [asdict(item) for item in definitions],\n            \"clarifications\": [asdict(item) for item in ambiguities]}\n",
      "highlight": [
        [
          50,
          54
        ]
      ],
      "goal": "Return the recognized context without executing its formulas",
      "mentor": [
        "Serialize recognized business records, clarification options and the provided dataset date into one response. The output says which context matched, not whether the entire natural language question is understood."
      ],
      "check": "Does matched mean arbitrary SQL can be executed safely?",
      "links": [
        36
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Attach the actual Chinook database date",
      "phase": "Match question phrases",
      "path": "src/business_glossary/lookup.py",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n    if ambiguities:\n        status = \"clarify\"\n        message = \"Resolve the listed ambiguities before selecting a metric.\"\n    elif not any(entry.kind == \"metric\" for entry in definitions):\n        status = \"unknown\"\n        message = \"No supported metric phrase recognized; specify a defined metric.\"\n    else:\n        status = \"matched\"\n        message = \"Recognized glossary context only; remaining intent is not validated.\"\n    return {\"schema_version\": catalog.schema_version, \"question\": question,\n            \"status\": status, \"latest_date\": anchor, \"message\": message,\n            \"matches\": [asdict(item) for item in definitions],\n            \"clarifications\": [asdict(item) for item in ambiguities]}\n\n\ndef lookup_database(db: Path, question: str) -> dict:\n    catalog = load_catalog()\n    validate_schema(catalog, db)\n    with closing(open_readonly(db)) as conn:\n        anchor = latest_date(conn)\n    return lookup(catalog, question, anchor)\n",
      "highlight": [
        [
          57,
          62
        ]
      ],
      "goal": "Attach the actual Chinook database date",
      "mentor": [
        "Load and validate the installed glossary against the real schema before running a lookup. Read the latest date through the existing read only connection, then return the pure match result."
      ],
      "check": "Which database operations does lookup_database perform?",
      "links": [
        51,
        52,
        55,
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Create the installed command module",
      "phase": "Expose the lookup CLI",
      "path": "src/business_glossary/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed command module",
      "mentor": [
        "The reusable lookup now returns a structured explanation of a question's recognized metric context. Create a small command line interface so learners can inspect that actual result locally."
      ],
      "check": "Why offer a CLI before building an agent UI?",
      "links": [],
      "command": "touch src/business_glossary/cli.py",
      "output": "Expected: empty src/business_glossary/cli.py created.",
      "focus": null,
      "eventId": "file:src/business_glossary/cli.py"
    },
    {
      "id": 65,
      "title": "Import command-line and JSON utilities",
      "phase": "Expose the lookup CLI",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import command-line and JSON utilities",
      "mentor": [
        "Use standard Python modules to parse the database path and question, and serialize the resulting context as JSON. Import the already defined lookup rather than duplicating it."
      ],
      "check": "Why convert the response to JSON?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Accept a database path and business question",
      "phase": "Expose the lookup CLI",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Accept a database path and business question",
      "mentor": [
        "Declare exactly two positional inputs for the installed command. The database path identifies the earlier Chinook fixture, and one quoted question is passed to the lookup unchanged."
      ],
      "check": "Why quote a multiword question in Bash?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Output structured context or a controlled error",
      "phase": "Expose the lookup CLI",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [
        [
          16,
          22
        ]
      ],
      "goal": "Output structured context or a controlled error",
      "mentor": [
        "Call the public lookup interface and serialize its return value. Configuration and database failures use a nonzero process status, while unknown and clarification responses remain valid JSON."
      ],
      "check": "Does a clarification result mean the CLI crashed?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Create the glossary test module",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the glossary test module",
      "mentor": [
        "The installed command is ready for inspection, but matching alone is not enough. Test the definitions against the prior real dataset and verify unknown and ambiguous inputs."
      ],
      "check": "What makes these tests more than static examples?",
      "links": [],
      "command": "touch tests/test_glossary.py",
      "output": "Expected: empty tests/test_glossary.py created.",
      "focus": null,
      "eventId": "file:tests/test_glossary.py"
    },
    {
      "id": 69,
      "title": "Import real database and gold benchmark interfaces",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import real database and gold benchmark interfaces",
      "mentor": [
        "Use the existing fixture initializer and reference case preview to test consistency independently. The glossary formulas are trusted authored configuration, not queries constructed from the question."
      ],
      "check": "Why compare against the earlier gold answers?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Import the glossary interfaces under test",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n",
      "highlight": [
        [
          9,
          10
        ]
      ],
      "goal": "Import the glossary interfaces under test",
      "mentor": [
        "Import the actual catalog loader, validator and matching functions from the new package. Test the public behavior without providing substitute implementations for the source under verification."
      ],
      "check": "Which entry point supplies the database-backed lookup?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Initialize the actual official sample database once",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "highlight": [
        [
          13,
          17
        ]
      ],
      "goal": "Initialize the actual official sample database once",
      "mentor": [
        "Create a temporary database using the previous day's tested initializer. Sharing this immutable fixture across read only tests avoids repeatedly importing the same official SQL resource."
      ],
      "check": "Which database is the fixture based on?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Check the complete glossary and live schema",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Check the complete glossary and live schema",
      "mentor": [
        "Validate the real installed catalog against the official database and assert the expected number of definitions and ambiguity rules. This ensures every declared dependency names a real column."
      ],
      "check": "How many definitions are tracked by this project?",
      "links": [
        52
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Confirm the expected revenue and country context",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n",
      "highlight": [
        [
          28,
          35
        ]
      ],
      "goal": "Confirm the expected revenue and country context",
      "mentor": [
        "Inspect the central example using the real lookup interface. Assert stable canonical IDs, the revenue expression, the stored customer country dimension and the actual invoice date anchor."
      ],
      "check": "What should revenue by country return?",
      "links": [
        18,
        19
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Test overlapping phrases, capitalization and duplicates",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n",
      "highlight": [
        [
          38,
          41
        ]
      ],
      "goal": "Test overlapping phrases, capitalization and duplicates",
      "mentor": [
        "Use mixed capitalization and punctuation to verify token normalization. Longest matching must select tracks sold and billing country without also returning the shorter track and country aliases."
      ],
      "check": "Why should repeated revenue aliases appear once?",
      "links": [
        58
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Verify unknown and partial-context requests",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n",
      "highlight": [
        [
          44,
          50
        ]
      ],
      "goal": "Verify unknown and partial-context requests",
      "mentor": [
        "A question about profit has no approved metric formula. Country may still be recognized, but the status must remain unknown rather than assuming any available measure is profit."
      ],
      "check": "Can a recognized dimension by itself produce matched?",
      "links": [
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Verify explicit clarification across ambiguous questions",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n",
      "highlight": [
        [
          53,
          60
        ]
      ],
      "goal": "Verify explicit clarification across ambiguous questions",
      "mentor": [
        "Exercise all three declared ambiguity families and ensure they return valid alternatives, never an invented primary metric. This mirrors the benchmark distinction between unresolved and clarified questions."
      ],
      "check": "What status should a question about sales have?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Verify the canonical active customer context and time window",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n",
      "highlight": [
        [
          63,
          70
        ]
      ],
      "goal": "Verify the canonical active customer context and time window",
      "mentor": [
        "Use the real Chinook fixture to confirm the active customer alias takes precedence over generic customers. Check the explicit trailing twelve month rule references the available data date."
      ],
      "check": "What are the window boundaries for active customers?",
      "links": [
        21
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Execute trusted definitions in tests against gold reference rows",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n",
      "highlight": [
        [
          73,
          80
        ]
      ],
      "goal": "Execute trusted definitions in tests against gold reference rows",
      "mentor": [
        "Use only the authored configuration expression in a test query, not the user's text. Compare revenue by country with the prior independently executed Chinook benchmark record."
      ],
      "check": "Does the lookup application execute the revenue formula?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Compare the active-customer formula and predicate with gold",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n",
      "highlight": [
        [
          83,
          89
        ]
      ],
      "goal": "Compare the active-customer formula and predicate with gold",
      "mentor": [
        "A correct date rule must reproduce the earlier gold reference, not just look plausible. Execute the trusted active customer expression with the actual latest data date as a parameter."
      ],
      "check": "Which gold case provides a trailing period comparison?",
      "links": [
        21
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Reject duplicate normalized aliases across definitions",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n",
      "highlight": [
        [
          92,
          97
        ]
      ],
      "goal": "Reject duplicate normalized aliases across definitions",
      "mentor": [
        "Create an invalid test catalog by replacing one alias with an existing normalized phrase. The validator must reject the exact collision rather than allowing dictionary insertion order to decide."
      ],
      "check": "Why reject REVENUE as a new alias for another metric?",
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
      "title": "Reject unresolved references in clarification options",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n",
      "highlight": [
        [
          100,
          105
        ]
      ],
      "goal": "Reject unresolved references in clarification options",
      "mentor": [
        "A clarification cannot suggest a nonexistent measure. Change the sales options within a temporary test record and assert that catalog validation rejects the invented canonical identifier."
      ],
      "check": "What happens if an option references profit?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Reject an invented schema dependency",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n",
      "highlight": [
        [
          108,
          113
        ]
      ],
      "goal": "Reject an invented schema dependency",
      "mentor": [
        "Use an altered in-memory definition with a nonexistent column. The same schema validator used by the CLI should reject it against the actual official database."
      ],
      "check": "Why test against the real fixture instead of a hardcoded column list?",
      "links": [
        53
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Verify malformed version and top-level fields",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n",
      "highlight": [
        [
          116,
          120
        ]
      ],
      "goal": "Verify malformed version and top-level fields",
      "mentor": [
        "Test two invalid YAML documents to catch incompatible resource structure. The parser must reject unsupported versions and nonmapping input before attempting to instantiate typed business records."
      ],
      "check": "Why fail for schema_version 2?",
      "links": [
        49
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Prove the latest date is derived, not hardcoded",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n",
      "highlight": [
        [
          123,
          129
        ]
      ],
      "goal": "Prove the latest date is derived, not hardcoded",
      "mentor": [
        "Make a separate temporary database for a controlled date change and preserve the shared fixture. The lookup should return its new invoice date without changing any canonical definitions."
      ],
      "check": "Why change a date in a separate test-only database?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Check that lookup itself leaves the database untouched",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n\n\ndef test_read_only_and_unchanged(db):\n    before = db.read_bytes()\n    for question in (\"revenue\", \"sales\", \"profit\"):\n        lookup_database(db, question)\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n",
      "highlight": [
        [
          132,
          138
        ]
      ],
      "goal": "Check that lookup itself leaves the database untouched",
      "mentor": [
        "Read the exact database bytes before running several lookup paths. Also verify that the reused connection rejects a write, ensuring read only metadata queries do not mutate data."
      ],
      "check": "Which connection property protects the database?",
      "links": [
        55
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Reject a missing database without creating one",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n\n\ndef test_read_only_and_unchanged(db):\n    before = db.read_bytes()\n    for question in (\"revenue\", \"sales\", \"profit\"):\n        lookup_database(db, question)\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        lookup_database(path, \"revenue\")\n    assert not path.exists()\n",
      "highlight": [
        [
          141,
          145
        ]
      ],
      "goal": "Reject a missing database without creating one",
      "mentor": [
        "The command must not initialize an arbitrary database path during lookup. Exercise the missing-file behavior using a temporary path and verify that the file remains absent."
      ],
      "check": "What should happen if the database has not been prepared?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Reject empty questions before matching",
      "phase": "Verify the glossary",
      "path": "tests/test_glossary.py",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n\n\ndef test_read_only_and_unchanged(db):\n    before = db.read_bytes()\n    for question in (\"revenue\", \"sales\", \"profit\"):\n        lookup_database(db, question)\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        lookup_database(path, \"revenue\")\n    assert not path.exists()\n\n\ndef test_blank_question():\n    with pytest.raises(ValueError, match=\"nonempty\"):\n        lookup(load_catalog(), \"   \", \"2025-12-22\")\n",
      "highlight": [
        [
          148,
          150
        ]
      ],
      "goal": "Reject empty questions before matching",
      "mentor": [
        "An empty question has no meaningful metric context. Test the pure lookup with whitespace only so it fails explicitly rather than reporting an invented canonical business meaning."
      ],
      "check": "What should whitespace-only input produce?",
      "links": [
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Inspect the application layout",
      "phase": "Verify the glossary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the application layout",
      "mentor": [
        "Review the project root after authoring the application and tests. Source contains the authoritative glossary and lookup modules, while tests independently verify matching and reference formulas."
      ],
      "check": "Where are the glossary definitions stored?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking).",
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Inspect the new package metadata",
      "phase": "Verify the glossary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the new package metadata",
      "mentor": [
        "Read the package settings to confirm the actual local dependencies and installed command. The resource entry ensures the glossary is bundled rather than requiring a manual path."
      ],
      "check": "Which package-data setting supplies glossary.yaml?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nmetric-lookup = \"business_glossary.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nbusiness_glossary = [\"glossary.yaml\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Inspect the first glossary entry",
      "phase": "Verify the glossary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the first glossary entry",
      "mentor": [
        "Review the resource header and first definition before installing the package. The revenue expression is fixed configuration rather than something generated from the user's question."
      ],
      "check": "What is revenue measured in here?",
      "links": [],
      "command": "head -n 9 src/business_glossary/glossary.yaml",
      "output": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"",
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Find authored Python and YAML files",
      "phase": "Verify the glossary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find authored Python and YAML files",
      "mentor": [
        "Inspect the actual authored files recursively after completing the source and tests. Package resource data and Python logic have distinct responsibilities but are installed together."
      ],
      "check": "Which module performs deterministic question matching?",
      "links": [],
      "command": "find src tests -type f \\( -name '*.py' -o -name '*.yaml' \\) | sort",
      "output": "Expected:\nsrc/business_glossary/__init__.py\nsrc/business_glossary/catalog.py\nsrc/business_glossary/cli.py\nsrc/business_glossary/glossary.yaml\nsrc/business_glossary/lookup.py\ntests/test_glossary.py",
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Lock the direct and reused dependencies",
      "phase": "Verify the glossary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Lock the direct and reused dependencies",
      "mentor": [
        "Resolve the actual local packages and the pinned YAML parser in a reproducible environment. The generated lockfile is committed so later learners can repeat this installation."
      ],
      "check": "Is uv.lock authored line by line in this lesson?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock records the pinned PyYAML version and both local path dependencies.",
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Install the locked glossary environment",
      "phase": "Verify the glossary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked glossary environment",
      "mentor": [
        "Install the locked project and both real prior distributions. This creates the metric lookup command and makes the previous Chinook initialization command available in the same environment."
      ],
      "check": "How can metric-lookup access earlier Python packages?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed business-glossary, chinook-gold, store-sql, PyYAML and pytest in .venv.",
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Initialize the real prior Chinook fixture",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Initialize the real prior Chinook fixture",
      "mentor": [
        "Use the earlier explorer's installed init command to create an official fixture in this project workspace. The glossary only needs the resulting database for metadata checks."
      ],
      "check": "Is this a new copy of database initialization logic?",
      "links": [],
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0.",
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Retrieve revenue and registered customer country",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Retrieve revenue and registered customer country",
      "mentor": [
        "Issue the central business question against the newly initialized dataset. Inspect the returned canonical expressions, required column dependencies and source date rather than executing a generated SQL statement."
      ],
      "check": "Which country field should the later query use?",
      "links": [],
      "command": "uv run --locked metric-lookup chinook.db 'Revenue by country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Revenue by country\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Distinguish billing country from customer country",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Distinguish billing country from customer country",
      "mentor": [
        "Send a phrase with capitalization and punctuation, plus two overlapping aliases. The longest whole phrase selects units sold and the invoice billing location without extra matches."
      ],
      "check": "Why is billing country selected instead of customer country?",
      "links": [],
      "command": "uv run --locked metric-lookup chinook.db 'TRACKS SOLD by billing-country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"TRACKS SOLD by billing-country\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"tracks_sold\", \"kind\": \"metric\", \"aliases\": [\"tracks sold\", \"units sold\", \"quantity sold\"], \"description\": \"Total track units purchased on invoice lines.\", \"formula\": \"SUM(InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"billing_country\", \"kind\": \"dimension\", \"aliases\": [\"billing country\", \"billing countries\"], \"description\": \"Country on the invoice billing address, distinct from registered customer country.\", \"formula\": \"Invoice.BillingCountry\", \"dependencies\": [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"], \"date_rule\": \"Use billing country recorded on the invoice.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Retrieve active customers and the database date",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Retrieve active customers and the database date",
      "mentor": [
        "Inspect the active customer definition and its exact trailing twelve month rule. The response attaches the actual maximum invoice date from this database rather than the system clock."
      ],
      "check": "What date anchors this fixture's trailing period?",
      "links": [],
      "command": "uv run --locked metric-lookup chinook.db 'Active customers'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Active customers\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"active_customers\", \"kind\": \"metric\", \"aliases\": [\"active customers\", \"active customer count\"], \"description\": \"Distinct customers with an invoice in the trailing 12 dataset months.\", \"formula\": \"COUNT(DISTINCT Invoice.CustomerId)\", \"dependencies\": [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"], \"date_rule\": \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Request clarification for ambiguous sales",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Request clarification for ambiguous sales",
      "mentor": [
        "Sales is intentionally ambiguous between money, units and invoice counts. Inspect the clarification record and recognized country dimension without assuming one of the possible metric meanings."
      ],
      "check": "Which choices are offered for sales?",
      "links": [],
      "command": "uv run --locked metric-lookup chinook.db 'Sales by country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Sales by country\", \"status\": \"clarify\", \"latest_date\": \"2025-12-22\", \"message\": \"Resolve the listed ambiguities before selecting a metric.\", \"matches\": [{\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": [{\"id\": \"sales\", \"aliases\": [\"sales\", \"total sales\"], \"options\": [\"revenue\", \"tracks_sold\", \"invoice_count\"], \"question\": \"Do you mean line revenue, units sold, or number of invoices?\"}]}\nExit 0.",
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Preserve partial context for an unknown metric",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Preserve partial context for an unknown metric",
      "mentor": [
        "Request a metric the project has not defined. The lookup recognizes customer country but returns unknown, making it clear that the profit formula has not been approved."
      ],
      "check": "Does partial country context make profit supported?",
      "links": [],
      "command": "uv run --locked metric-lookup chinook.db 'Profit by country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Profit by country\", \"status\": \"unknown\", \"latest_date\": \"2025-12-22\", \"message\": \"No supported metric phrase recognized; specify a defined metric.\", \"matches\": [{\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Retrieve multiple recognized metrics exactly once",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Retrieve multiple recognized metrics exactly once",
      "mentor": [
        "Use synonyms for the same definition alongside another metric. The result preserves question order and returns one revenue record plus the distinct invoice count definition."
      ],
      "check": "How many definitions should this question return?",
      "links": [],
      "command": "uv run --locked metric-lookup chinook.db 'Revenue and line revenue and order count'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Revenue and line revenue and order count\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"invoice_count\", \"kind\": \"metric\", \"aliases\": [\"invoice count\", \"invoices\", \"order count\", \"orders\"], \"description\": \"Number of distinct invoices; invoices represent orders in this fixture.\", \"formula\": \"COUNT(DISTINCT Invoice.InvoiceId)\", \"dependencies\": [\"Invoice.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}], \"clarifications\": []}\nExit 0.",
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Reject a missing database path",
      "phase": "Verify the glossary",
      "path": "src/business_glossary/cli.py",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "highlight": [],
      "goal": "Reject a missing database path",
      "mentor": [
        "Inspect the missing database failure to confirm the glossary does not initialize new files during lookup. A controlled error is returned instead of a guessed date or schema."
      ],
      "check": "Does the error create a new database?",
      "links": [],
      "command": "uv run --locked metric-lookup missing.db revenue",
      "output": "Verified stderr:\nError: unable to open database file\nExit 1.",
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Run the actual glossary tests",
      "phase": "Verify the glossary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual glossary tests",
      "mentor": [
        "Execute the real tests against isolated Chinook fixtures. Verify all definitions load, dependencies exist, phrase matching is deterministic, unknown or ambiguous inputs are explicit, and formulas match gold answers."
      ],
      "check": "What do the real formula tests establish?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Verified: 22 passed.",
      "focus": null,
      "eventId": "step:102"
    }
  ],
  "result": {
    "id": 103,
    "title": "Your finished business glossary",
    "description": "These responses were captured from the actual installed CLI using the official Chinook database. Definitions, schema dependencies and date assumptions are returned before any SQL generation.",
    "examples": [
      {
        "step": 95,
        "title": "Retrieve revenue and registered customer country",
        "method": "CLI",
        "url": "uv run --locked metric-lookup chinook.db 'Revenue by country'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"schema_version\": 1, \"question\": \"Revenue by country\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}"
      },
      {
        "step": 96,
        "title": "Distinguish billing country from customer country",
        "method": "CLI",
        "url": "uv run --locked metric-lookup chinook.db 'TRACKS SOLD by billing-country'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"schema_version\": 1, \"question\": \"TRACKS SOLD by billing-country\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"tracks_sold\", \"kind\": \"metric\", \"aliases\": [\"tracks sold\", \"units sold\", \"quantity sold\"], \"description\": \"Total track units purchased on invoice lines.\", \"formula\": \"SUM(InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"billing_country\", \"kind\": \"dimension\", \"aliases\": [\"billing country\", \"billing countries\"], \"description\": \"Country on the invoice billing address, distinct from registered customer country.\", \"formula\": \"Invoice.BillingCountry\", \"dependencies\": [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"], \"date_rule\": \"Use billing country recorded on the invoice.\"}], \"clarifications\": []}"
      },
      {
        "step": 97,
        "title": "Retrieve active customers and the database date",
        "method": "CLI",
        "url": "uv run --locked metric-lookup chinook.db 'Active customers'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"schema_version\": 1, \"question\": \"Active customers\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"active_customers\", \"kind\": \"metric\", \"aliases\": [\"active customers\", \"active customer count\"], \"description\": \"Distinct customers with an invoice in the trailing 12 dataset months.\", \"formula\": \"COUNT(DISTINCT Invoice.CustomerId)\", \"dependencies\": [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"], \"date_rule\": \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"}], \"clarifications\": []}"
      },
      {
        "step": 98,
        "title": "Request clarification for ambiguous sales",
        "method": "CLI",
        "url": "uv run --locked metric-lookup chinook.db 'Sales by country'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"schema_version\": 1, \"question\": \"Sales by country\", \"status\": \"clarify\", \"latest_date\": \"2025-12-22\", \"message\": \"Resolve the listed ambiguities before selecting a metric.\", \"matches\": [{\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": [{\"id\": \"sales\", \"aliases\": [\"sales\", \"total sales\"], \"options\": [\"revenue\", \"tracks_sold\", \"invoice_count\"], \"question\": \"Do you mean line revenue, units sold, or number of invoices?\"}]}"
      },
      {
        "step": 99,
        "title": "Preserve partial context for an unknown metric",
        "method": "CLI",
        "url": "uv run --locked metric-lookup chinook.db 'Profit by country'",
        "status": "Exit 0",
        "type": "stdout · JSON",
        "body": "{\"schema_version\": 1, \"question\": \"Profit by country\", \"status\": \"unknown\", \"latest_date\": \"2025-12-22\", \"message\": \"No supported metric phrase recognized; specify a defined metric.\", \"matches\": [{\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}"
      },
      {
        "step": 101,
        "title": "Reject a missing database path",
        "method": "CLI",
        "url": "uv run --locked metric-lookup missing.db revenue",
        "status": "Exit 1",
        "type": "stderr",
        "body": "Error: unable to open database file"
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 22,
      "failures": 0,
      "errors": 0,
      "result": "22 passed",
      "step": 102
    },
    "note": "The fixture's latest invoice date is 2025-12-22. Matching is deterministic, English, lexicon-based and not semantic intent validation. Unknown means no supported metric phrase was found; matched does not certify the rest of a question. The runtime runs metadata queries only, never the returned metric expressions. The tests compare trusted authored formulas against prior reference rows."
  },
  "review": {
    "id": 104,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain and reproduce independently. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "reuse",
        "label": "I can install the previous Chinook and SQLite packages as actual local dependencies.",
        "step": 11
      },
      {
        "id": "yaml",
        "label": "I can write a versioned YAML metric definition with a formula and dependencies.",
        "step": 17
      },
      {
        "id": "revenue",
        "label": "I can define line revenue in integer cents without confusing it with billed invoice totals.",
        "step": 18
      },
      {
        "id": "country",
        "label": "I can distinguish customer country from invoice billing country.",
        "step": 20
      },
      {
        "id": "anchor",
        "label": "I can explain the exclusive start and inclusive end of the active-customer window.",
        "step": 21
      },
      {
        "id": "records",
        "label": "I can parse definitions into immutable typed records.",
        "step": 45
      },
      {
        "id": "validation",
        "label": "I can reject duplicate normalized aliases and invalid ambiguity options.",
        "step": 48
      },
      {
        "id": "schema",
        "label": "I can verify declared dependencies against the real Chinook table columns.",
        "step": 52
      },
      {
        "id": "matching",
        "label": "I can select the longest whole-word phrase deterministically.",
        "step": 58
      },
      {
        "id": "dedup",
        "label": "I can return a canonical definition only once when several aliases match.",
        "step": 57
      },
      {
        "id": "clarify",
        "label": "I can return clarification choices for an unresolved business metric.",
        "step": 98
      },
      {
        "id": "unknown",
        "label": "I can distinguish an unknown metric from a recognized grouping dimension.",
        "step": 99
      },
      {
        "id": "gold",
        "label": "I can compare trusted glossary formulas with earlier executed gold rows.",
        "step": 78
      },
      {
        "id": "date",
        "label": "I can prove the date anchor changes with the available invoice data.",
        "step": 84
      },
      {
        "id": "readonly",
        "label": "I can verify lookup leaves the database unchanged.",
        "step": 85
      },
      {
        "id": "tests",
        "label": "I can run the automated glossary tests locally.",
        "step": 102
      }
    ]
  }
};
