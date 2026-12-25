window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your workspace",
    "overview": "Start in the practice checkout of Mini-Projects with the Day 02 sibling packages available. Check your current directory before constructing this project in a separate folder.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Displays the absolute working directory."
      }
    ],
    "interview": {
      "question": "What does pwd print?",
      "answer": "The current working directory."
    }
  },
  "step:2": {
    "title": "Create the project directory",
    "overview": "Now isolate the resume extractor from earlier exercises. A separate folder allows its dependencies, source, generated synthetic documents and tests to stay independent.",
    "lines": [
      {
        "code": "mkdir -p ai-d05-m01-resume-dataset-extractor/project",
        "explanation": "Creates a separate folder for this project."
      }
    ],
    "interview": {
      "question": "Why isolate this project?",
      "answer": "Its dependencies and document fixtures should not interfere with other lessons."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "The directory exists but your shell still points to its parent. Move into the project before defining relative paths for data and source files.",
    "lines": [
      {
        "code": "cd ai-d05-m01-resume-dataset-extractor/project",
        "explanation": "Moves the shell into the project folder."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "It changes the shell working directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Before writing any Python files, check the interpreter version. This exercise targets Python 3.12 so environment resolution and typed data behavior remain consistent.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python interpreter version."
      }
    ],
    "interview": {
      "question": "Why check Python first?",
      "answer": "The supported interpreter must be available before installing or running the package."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Python is ready. Check uv, the package environment manager that installs exact locked versions so the same document libraries and tests can be reproduced.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the installed uv version."
      }
    ],
    "interview": {
      "question": "What does uv manage?",
      "answer": "Virtual environments, dependency resolution, lockfiles and command execution."
    }
  },
  "step:6": {
    "title": "Open an editor (optional)",
    "overview": "We have the required terminal tools. Optionally open the folder in a code editor so you can save each source change as the lesson progresses.",
    "lines": [
      {
        "code": "code .",
        "explanation": "Opens the current folder in VS Code when installed."
      }
    ],
    "interview": {
      "question": "What does the dot in code . mean?",
      "answer": "The current directory."
    }
  },
  "file:pyproject.toml": {
    "title": "Create empty pyproject.toml",
    "overview": "The parent directory is ready for pyproject.toml. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at pyproject.toml?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:8": {
    "title": "Choose a build backend",
    "overview": "Begin the package metadata with the same pinned setuptools build backend used in the earlier Python foundation. This enables installing our own local command.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts the package build settings."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the setuptools build dependency."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects setuptools as the backend."
      }
    ],
    "interview": {
      "question": "Why specify a build backend?",
      "answer": "It describes how to construct and install the Python package."
    }
  },
  "step:9": {
    "title": "Name the Python package",
    "overview": "The build backend is selected. Declare the distribution name, version and supported interpreter before installing anything, so the environment can enforce compatibility.",
    "lines": [
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Starts the project metadata."
      },
      {
        "line": 6,
        "code": "name = \"resume-extract\"",
        "explanation": "Names the distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Assigns its initial version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Allows Python 3.12 only."
      }
    ],
    "interview": {
      "question": "What is a package version?",
      "answer": "An identifier for a specific published package interface and implementation."
    }
  },
  "step:10": {
    "title": "Pin document libraries",
    "overview": "Now add the document-specific dependencies. PDF and Word libraries read real files, while ReportLab creates controlled synthetic PDFs without sourcing anyone’s personal resume.",
    "lines": [
      {
        "line": 9,
        "code": "dependencies = [",
        "explanation": "Starts the runtime dependency list."
      },
      {
        "line": 10,
        "code": "\"pypdf==6.21.4\",",
        "explanation": "Pins the PDF reader."
      },
      {
        "line": 11,
        "code": "\"python-docx==1.2.0\",",
        "explanation": "Pins the Word document reader/writer."
      },
      {
        "line": 12,
        "code": "\"reportlab==4.4.10\",",
        "explanation": "Pins the synthetic PDF generator."
      }
    ],
    "interview": {
      "question": "Why use separate reading and writing libraries?",
      "answer": "Reading extracts existing content; writing produces test documents with known contents."
    }
  },
  "step:11": {
    "title": "Pin image, XML and earlier ingestion dependencies",
    "overview": "The generator embeds raster images and handles Word XML failures. Pin those dependencies and explicitly reuse the previously implemented Day 02 page-ingestion package instead of rewriting it.",
    "lines": [
      {
        "line": 13,
        "code": "\"pillow==13.0.0\",",
        "explanation": "Pins the raster image library."
      },
      {
        "line": 14,
        "code": "\"lxml==6.2.1\",",
        "explanation": "Pins the XML parser used by Word error handling."
      },
      {
        "line": 15,
        "code": "\"page-aware-ingestion==0.1.0\",",
        "explanation": "Pins the prior page-aware ingestion package."
      },
      {
        "line": 16,
        "code": "]",
        "explanation": "Closes the dependency list."
      }
    ],
    "interview": {
      "question": "Why pin Pillow directly?",
      "answer": "The code imports it to create the image-only PDF fixture."
    }
  },
  "step:12": {
    "title": "Register the console command",
    "overview": "With dependencies listed, expose a console entry point. Installing the package will make resume-extract available independently of the source directory or a modified import path.",
    "lines": [
      {
        "line": 18,
        "code": "[project.scripts]",
        "explanation": "Declares installed console scripts."
      },
      {
        "line": 19,
        "code": "resume-extract = \"resume_extract.cli:main\"",
        "explanation": "Maps the command to its Python entry point."
      }
    ],
    "interview": {
      "question": "Where does resume-extract dispatch?",
      "answer": "It invokes the main function in resume_extract.cli."
    }
  },
  "step:13": {
    "title": "Configure source discovery",
    "overview": "Tell setuptools where importable modules live using the src layout. This keeps installation predictable and ensures tests use the installed package rather than an accidental source import.",
    "lines": [
      {
        "line": 21,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts setuptools package discovery."
      },
      {
        "line": 22,
        "code": "where = [\"src\"]",
        "explanation": "Searches under the src directory."
      }
    ],
    "interview": {
      "question": "Why use the src layout?",
      "answer": "It helps test the installed package instead of accidental imports from the repository root."
    }
  },
  "step:14": {
    "title": "Reuse the actual Day 02 packages",
    "overview": "The local dependency has a pinned version, and its source is already available in this repository. Point uv to the existing packages without copying their implementations.",
    "lines": [
      {
        "line": 24,
        "code": "[tool.uv.sources]",
        "explanation": "Begins uv local source overrides."
      },
      {
        "line": 25,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Installs the actual Day 02 ingestion package from its sibling path."
      },
      {
        "line": 26,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Resolves the ingestion package’s corpus-benchmark dependency."
      }
    ],
    "interview": {
      "question": "How does uv find the earlier package code?",
      "answer": "The path entries refer to the sibling projects in this repository, installing their versioned source."
    }
  },
  "step:15": {
    "title": "Pin the test runner",
    "overview": "With the real upstream packages wired into the environment, declare pytest in the development group. The learner can now run repeatable verification alongside the application.",
    "lines": [
      {
        "line": 28,
        "code": "[dependency-groups]",
        "explanation": "Begins development dependency groups."
      },
      {
        "line": 29,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the pytest development dependency."
      }
    ],
    "interview": {
      "question": "Why separate pytest from runtime dependencies?",
      "answer": "The application does not need the test runner when extracting documents."
    }
  },
  "step:16": {
    "title": "Create src/resume_extract",
    "overview": "Prepare the src/resume_extract directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test.",
    "lines": [
      {
        "code": "mkdir -p src/resume_extract",
        "explanation": "Creates the named directory and any missing parent directories."
      }
    ],
    "interview": {
      "question": "Why create src/resume_extract before its files?",
      "answer": "The parent folder must exist before creating a file inside it."
    }
  },
  "file:src/resume_extract/__init__.py": {
    "title": "Create empty src/resume_extract/__init__.py",
    "overview": "The parent directory is ready for __init__.py. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch src/resume_extract/__init__.py",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at src/resume_extract/__init__.py?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:18": {
    "title": "Expose the package version",
    "overview": "The package layout is configured. Add the version marker in its initializer so callers and tests can confirm which installed interface they are using.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes version 0.1.0 for the installed package."
      }
    ],
    "interview": {
      "question": "What happens when a package initializer is imported?",
      "answer": "Python executes the initializer and exposes its defined attributes."
    }
  },
  "step:19": {
    "title": "Create data",
    "overview": "Prepare the data directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test.",
    "lines": [
      {
        "code": "mkdir -p data",
        "explanation": "Creates the named directory and any missing parent directories."
      }
    ],
    "interview": {
      "question": "Why create data before its files?",
      "answer": "The parent folder must exist before creating a file inside it."
    }
  },
  "file:data/profiles.tsv": {
    "title": "Create empty data/profiles.tsv",
    "overview": "The parent directory is ready for profiles.tsv. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch data/profiles.tsv",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at data/profiles.tsv?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:21": {
    "title": "Define synthetic profiles columns",
    "overview": "Prepare the tab-separated synthetic profiles schema before entering records. Named columns make the dataset easy to read by hand and parse consistently in Python.",
    "lines": [
      {
        "line": 1,
        "code": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet",
        "explanation": "Defines ID, level, role, employer, dates, skills, file type, layout and example bullet."
      }
    ],
    "interview": {
      "question": "Why use named columns for synthetic profiles?",
      "answer": "A fixed schema keeps each field identifiable while preserving human readability."
    }
  },
  "step:22": {
    "title": "Author synthetic profiles R01–R05",
    "overview": "Add reference rows R01 through R05 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 2,
        "code": "R01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.",
        "explanation": "Defines R01, a junior Python Developer in PDF single layout."
      },
      {
        "line": 3,
        "code": "R02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.",
        "explanation": "Defines R02, a mid Data Engineer in DOCX single layout."
      },
      {
        "line": 4,
        "code": "R03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.",
        "explanation": "Defines R03, a senior Backend Engineer in PDF multipage layout."
      },
      {
        "line": 5,
        "code": "R04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.",
        "explanation": "Defines R04, a junior Web Developer in DOCX single layout."
      },
      {
        "line": 6,
        "code": "R05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.",
        "explanation": "Defines R05, a mid Analytics Engineer in PDF columns layout."
      }
    ],
    "interview": {
      "question": "What identifies synthetic profiles entries R01 through R05?",
      "answer": "The stable fictional IDs R01 through R05 link these rows to the appropriate resume documents."
    }
  },
  "step:23": {
    "title": "Author synthetic profiles R06–R10",
    "overview": "Add reference rows R06 through R10 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 7,
        "code": "R06\tSenior\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\tdocx\ttable\tAutomated local service deployment.",
        "explanation": "Defines R06, a senior Platform Engineer in DOCX table layout."
      },
      {
        "line": 8,
        "code": "R07\tJunior\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\tpdf\tsingle\tChecked monthly data quality.",
        "explanation": "Defines R07, a junior Data Analyst in PDF single layout."
      },
      {
        "line": 9,
        "code": "R08\tMid\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\tdocx\tsingle\tImplemented validation and endpoints.",
        "explanation": "Defines R08, a mid Backend Developer in DOCX single layout."
      },
      {
        "line": 10,
        "code": "R09\tSenior\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\tpdf\tcolumns\tDesigned reliable import pipelines.",
        "explanation": "Defines R09, a senior Data Engineer in PDF columns layout."
      },
      {
        "line": 11,
        "code": "R10\tJunior\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\tdocx\tsingle\tWrote regression tests.",
        "explanation": "Defines R10, a junior Test Engineer in DOCX single layout."
      }
    ],
    "interview": {
      "question": "What identifies synthetic profiles entries R06 through R10?",
      "answer": "The stable fictional IDs R06 through R10 link these rows to the appropriate resume documents."
    }
  },
  "step:24": {
    "title": "Author synthetic profiles R11–R15",
    "overview": "Add reference rows R11 through R15 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 12,
        "code": "R11\tMid\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST\tpdf\tsingle\tMaintained REST clients.",
        "explanation": "Defines R11, a mid Software Engineer in PDF single layout."
      },
      {
        "line": 13,
        "code": "R12\tSenior\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL\tdocx\ttable\tReproduced experiment reports.",
        "explanation": "Defines R12, a senior Research Engineer in DOCX table layout."
      },
      {
        "line": 14,
        "code": "R13\tJunior\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python\tpdf\tsingle\tCreated local diagnostic scripts.",
        "explanation": "Defines R13, a junior Support Developer in PDF single layout."
      },
      {
        "line": 15,
        "code": "R14\tMid\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS\tdocx\tsingle\tBuilt accessible web forms.",
        "explanation": "Defines R14, a mid Frontend Engineer in DOCX single layout."
      },
      {
        "line": 16,
        "code": "R15\tSenior\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash\tpdf\tsingle\tMaintained migration scripts.",
        "explanation": "Defines R15, a senior Database Engineer in PDF single layout."
      }
    ],
    "interview": {
      "question": "What identifies synthetic profiles entries R11 through R15?",
      "answer": "The stable fictional IDs R11 through R15 link these rows to the appropriate resume documents."
    }
  },
  "step:25": {
    "title": "Author synthetic profiles R16–R20",
    "overview": "Add reference rows R16 through R20 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 17,
        "code": "R16\tJunior\tResearch Assistant\tExample Lab\t2024-08\t2025-12\tPython;Pandas\tdocx\tsingle\tCleaned synthetic experiment data.",
        "explanation": "Defines R16, a junior Research Assistant in DOCX single layout."
      },
      {
        "line": 18,
        "code": "R17\tMid\tIntegration Engineer\tDemo Connect\t2021-02\t2025-10\tPython;REST;Docker\tpdf\tcolumns\tConnected internal services.",
        "explanation": "Defines R17, a mid Integration Engineer in PDF columns layout."
      },
      {
        "line": 19,
        "code": "R18\tSenior\tSRE\tSample Reliability\t2016-03\t2025-07\tDocker;Bash;Kubernetes\tdocx\ttable\tImproved service runbooks.",
        "explanation": "Defines R18, a senior SRE in DOCX table layout."
      },
      {
        "line": 20,
        "code": "R19\tJunior\tSQL Developer\tExample Queries\t2024-03\t2025-08\tSQL;Git\tpdf\tsingle\tReviewed query examples.",
        "explanation": "Defines R19, a junior SQL Developer in PDF single layout."
      },
      {
        "line": 21,
        "code": "R20\tMid\tML Engineer\tDemo Models\t2020-11\t2025-12\tPython;Pandas;Docker\tdocx\tsingle\tTested local model workflows.",
        "explanation": "Defines R20, a mid ML Engineer in DOCX single layout."
      }
    ],
    "interview": {
      "question": "What identifies synthetic profiles entries R16 through R20?",
      "answer": "The stable fictional IDs R16 through R20 link these rows to the appropriate resume documents."
    }
  },
  "file:data/jd-data-engineer.txt": {
    "title": "Create empty data/jd-data-engineer.txt",
    "overview": "The parent directory is ready for jd-data-engineer.txt. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch data/jd-data-engineer.txt",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at data/jd-data-engineer.txt?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:27": {
    "title": "Author the Data Engineer JD",
    "overview": "Create a fictional Data Engineer posting with explicit requirements and preferences. These documents are benchmark inputs for later matching, not live job advertisements or inferred qualifications.",
    "lines": [
      {
        "line": 1,
        "code": "SYNTHETIC JOB DESCRIPTION — Data Engineer",
        "explanation": "Labels this posting as synthetic."
      },
      {
        "line": 2,
        "code": "Required: Python and SQL.",
        "explanation": "States required skills without inference."
      },
      {
        "line": 3,
        "code": "Preferred: Docker and Pandas.",
        "explanation": "Separates preferences from requirements."
      },
      {
        "line": 4,
        "code": "Responsibilities: Maintain reliable batch data pipelines and document data quality.",
        "explanation": "Records example responsibilities."
      },
      {
        "line": 5,
        "code": "No minimum years specified. Practice fixture only; not a real vacancy.",
        "explanation": "Leaves unspecified minimum experience unknown."
      }
    ],
    "interview": {
      "question": "Which skills does the Data Engineer fixture require?",
      "answer": "Python and SQL."
    }
  },
  "file:data/jd-backend-developer.txt": {
    "title": "Create empty data/jd-backend-developer.txt",
    "overview": "The parent directory is ready for jd-backend-developer.txt. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch data/jd-backend-developer.txt",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at data/jd-backend-developer.txt?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:29": {
    "title": "Author the Backend Developer JD",
    "overview": "Create a fictional Backend Developer posting with explicit requirements and preferences. These documents are benchmark inputs for later matching, not live job advertisements or inferred qualifications.",
    "lines": [
      {
        "line": 1,
        "code": "SYNTHETIC JOB DESCRIPTION — Backend Developer",
        "explanation": "Labels this posting as synthetic."
      },
      {
        "line": 2,
        "code": "Required: Python and REST.",
        "explanation": "States required skills without inference."
      },
      {
        "line": 3,
        "code": "Preferred: SQL and Docker.",
        "explanation": "Separates preferences from requirements."
      },
      {
        "line": 4,
        "code": "Responsibilities: Implement and document HTTP services and validate inputs.",
        "explanation": "Records example responsibilities."
      },
      {
        "line": 5,
        "code": "No minimum years specified. Practice fixture only; not a real vacancy.",
        "explanation": "Leaves unspecified minimum experience unknown."
      }
    ],
    "interview": {
      "question": "Which skills does the Backend Developer fixture require?",
      "answer": "Python and REST."
    }
  },
  "step:30": {
    "title": "Create evals",
    "overview": "Prepare the evals directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test.",
    "lines": [
      {
        "code": "mkdir -p evals",
        "explanation": "Creates the named directory and any missing parent directories."
      }
    ],
    "interview": {
      "question": "Why create evals before its files?",
      "answer": "The parent folder must exist before creating a file inside it."
    }
  },
  "file:evals/gold.tsv": {
    "title": "Create empty evals/gold.tsv",
    "overview": "The parent directory is ready for gold.tsv. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch evals/gold.tsv",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at evals/gold.tsv?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:32": {
    "title": "Define gold labels columns",
    "overview": "Prepare the tab-separated gold labels schema before entering records. Named columns make the dataset easy to read by hand and parse consistently in Python.",
    "lines": [
      {
        "line": 1,
        "code": "id\ttitle\tcompany\tstart\tend\tskills",
        "explanation": "Defines the manually authored ID, job title, employer, dates and skill labels."
      }
    ],
    "interview": {
      "question": "Why use named columns for gold labels?",
      "answer": "A fixed schema keeps each field identifiable while preserving human readability."
    }
  },
  "step:33": {
    "title": "Author gold labels R01–R05",
    "overview": "Add reference rows R01 through R05 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 2,
        "code": "R01\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL",
        "explanation": "Records expected Python Developer, role dates and listed skills for R01."
      },
      {
        "line": 3,
        "code": "R02\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker",
        "explanation": "Records expected Data Engineer, role dates and listed skills for R02."
      },
      {
        "line": 4,
        "code": "R03\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker",
        "explanation": "Records expected Backend Engineer, role dates and listed skills for R03."
      },
      {
        "line": 5,
        "code": "R04\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML",
        "explanation": "Records expected Web Developer, role dates and listed skills for R04."
      },
      {
        "line": 6,
        "code": "R05\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas",
        "explanation": "Records expected Analytics Engineer, role dates and listed skills for R05."
      }
    ],
    "interview": {
      "question": "What identifies gold labels entries R01 through R05?",
      "answer": "The stable fictional IDs R01 through R05 link these rows to the appropriate resume documents."
    }
  },
  "step:34": {
    "title": "Author gold labels R06–R10",
    "overview": "Add reference rows R06 through R10 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 7,
        "code": "R06\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python",
        "explanation": "Records expected Platform Engineer, role dates and listed skills for R06."
      },
      {
        "line": 8,
        "code": "R07\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL",
        "explanation": "Records expected Data Analyst, role dates and listed skills for R07."
      },
      {
        "line": 9,
        "code": "R08\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL",
        "explanation": "Records expected Backend Developer, role dates and listed skills for R08."
      },
      {
        "line": 10,
        "code": "R09\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas",
        "explanation": "Records expected Data Engineer, role dates and listed skills for R09."
      },
      {
        "line": 11,
        "code": "R10\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest",
        "explanation": "Records expected Test Engineer, role dates and listed skills for R10."
      }
    ],
    "interview": {
      "question": "What identifies gold labels entries R06 through R10?",
      "answer": "The stable fictional IDs R06 through R10 link these rows to the appropriate resume documents."
    }
  },
  "step:35": {
    "title": "Author gold labels R11–R15",
    "overview": "Add reference rows R11 through R15 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 12,
        "code": "R11\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST",
        "explanation": "Records expected Software Engineer, role dates and listed skills for R11."
      },
      {
        "line": 13,
        "code": "R12\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL",
        "explanation": "Records expected Research Engineer, role dates and listed skills for R12."
      },
      {
        "line": 14,
        "code": "R13\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python",
        "explanation": "Records expected Support Developer, role dates and listed skills for R13."
      },
      {
        "line": 15,
        "code": "R14\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS",
        "explanation": "Records expected Frontend Engineer, role dates and listed skills for R14."
      },
      {
        "line": 16,
        "code": "R15\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash",
        "explanation": "Records expected Database Engineer, role dates and listed skills for R15."
      }
    ],
    "interview": {
      "question": "What identifies gold labels entries R11 through R15?",
      "answer": "The stable fictional IDs R11 through R15 link these rows to the appropriate resume documents."
    }
  },
  "file:evals/manual-fit.tsv": {
    "title": "Create empty evals/manual-fit.tsv",
    "overview": "The parent directory is ready for manual-fit.tsv. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch evals/manual-fit.tsv",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at evals/manual-fit.tsv?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:37": {
    "title": "Define document-fit order columns",
    "overview": "Prepare the tab-separated document-fit order schema before entering records. Named columns make the dataset easy to read by hand and parse consistently in Python.",
    "lines": [
      {
        "line": 1,
        "code": "position\tid\trationale",
        "explanation": "Defines reference position, source ID and explanation for the ordering."
      }
    ],
    "interview": {
      "question": "Why use named columns for document-fit order?",
      "answer": "A fixed schema keeps each field identifiable while preserving human readability."
    }
  },
  "step:38": {
    "title": "Author document-fit order R09–R08",
    "overview": "Add reference rows R09 through R08 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 2,
        "code": "1\tR09\tBoth required and both preferred skills; documented import pipelines.",
        "explanation": "Records position 1 for R09 with its manual document-fit rationale."
      },
      {
        "line": 3,
        "code": "2\tR02\tBoth required plus Docker; specifically maintained batch data pipelines.",
        "explanation": "Records position 2 for R02 with its manual document-fit rationale."
      },
      {
        "line": 4,
        "code": "3\tR05\tBoth required plus Pandas; reproducible reporting.",
        "explanation": "Records position 3 for R05 with its manual document-fit rationale."
      },
      {
        "line": 5,
        "code": "4\tR12\tBoth required plus Pandas; reproducible experiment reporting.",
        "explanation": "Records position 4 for R12 with its manual document-fit rationale."
      },
      {
        "line": 6,
        "code": "5\tR08\tBoth required; backend validation rather than batch pipelines.",
        "explanation": "Records position 5 for R08 with its manual document-fit rationale."
      }
    ],
    "interview": {
      "question": "What identifies document-fit order entries R09 through R08?",
      "answer": "The stable fictional IDs R09 through R08 link these rows to the appropriate resume documents."
    }
  },
  "step:39": {
    "title": "Author document-fit order R01–R04",
    "overview": "Add reference rows R01 through R04 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification.",
    "lines": [
      {
        "line": 7,
        "code": "6\tR01\tBoth required; small inventory query tool.",
        "explanation": "Records position 6 for R01 with its manual document-fit rationale."
      },
      {
        "line": 8,
        "code": "7\tR20\tPython plus both preferred skills; SQL not evidenced.",
        "explanation": "Records position 7 for R20 with its manual document-fit rationale."
      },
      {
        "line": 9,
        "code": "8\tR15\tSQL plus Docker; Python not evidenced.",
        "explanation": "Records position 8 for R15 with its manual document-fit rationale."
      },
      {
        "line": 10,
        "code": "9\tR07\tSQL only among JD skills; monthly data quality.",
        "explanation": "Records position 9 for R07 with its manual document-fit rationale."
      },
      {
        "line": 11,
        "code": "10\tR04\tNeither required skill evidenced.",
        "explanation": "Records position 10 for R04 with its manual document-fit rationale."
      }
    ],
    "interview": {
      "question": "What identifies document-fit order entries R01 through R04?",
      "answer": "The stable fictional IDs R01 through R04 link these rows to the appropriate resume documents."
    }
  },
  "step:40": {
    "title": "Inspect fixture files",
    "overview": "The fixture records and manual references are authored before implementing the extractor. List their directories to confirm the input and benchmark files are separate.",
    "lines": [
      {
        "code": "ls data evals",
        "explanation": "Lists authored data and benchmark files."
      }
    ],
    "interview": {
      "question": "Why keep gold labels outside the extractor?",
      "answer": "They remain reference data for checking extraction, rather than inputs used to fabricate extracted values."
    }
  },
  "step:41": {
    "title": "Read the benchmark requirements",
    "overview": "The dataset is ready. Read the first practice job description directly to see the required skills, preferences and responsibility wording used by the reference ordering.",
    "lines": [
      {
        "code": "cat data/jd-data-engineer.txt",
        "explanation": "Displays the exact synthetic Data Engineer posting."
      }
    ],
    "interview": {
      "question": "Does the sample JD specify a minimum number of years?",
      "answer": "No. The minimum is unspecified and must remain unknown."
    }
  },
  "file:src/resume_extract/fixtures.py": {
    "title": "Create empty src/resume_extract/fixtures.py",
    "overview": "The parent directory is ready for fixtures.py. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch src/resume_extract/fixtures.py",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at src/resume_extract/fixtures.py?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:43": {
    "title": "Import fixture writing tools",
    "overview": "With our dataset defined, bring in the small set of libraries needed to read tabular records and generate PDF, DOCX and raster fixtures.",
    "lines": [
      {
        "line": 1,
        "code": "import csv",
        "explanation": "Reads tab-separated profile data."
      },
      {
        "line": 2,
        "code": "import re",
        "explanation": "Validates IDs with regular expressions."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Represents paths safely."
      },
      {
        "line": 5,
        "code": "from docx import Document",
        "explanation": "Creates Word documents."
      },
      {
        "line": 6,
        "code": "from PIL import Image, ImageDraw",
        "explanation": "Creates a raster image and draws text."
      },
      {
        "line": 7,
        "code": "from reportlab.pdfgen import canvas",
        "explanation": "Draws PDF pages."
      },
      {
        "line": 8,
        "code": "from reportlab.lib.utils import ImageReader",
        "explanation": "Converts the raster image for embedding."
      }
    ],
    "interview": {
      "question": "Why use a reproducible fixture generator?",
      "answer": "It creates controlled document variants from known synthetic input without scraping."
    }
  },
  "step:44": {
    "title": "Read authored profile rows",
    "overview": "Now turn the TSV into dictionaries using its header row. The source records retain their field names and can drive both PDF and DOCX generation.",
    "lines": [
      {
        "line": 11,
        "code": "def read_profiles(path: Path) -> list[dict[str, str]]:",
        "explanation": "Accepts the path to a TSV file."
      },
      {
        "line": 12,
        "code": "with path.open(encoding=\"utf-8\", newline=\"\") as handle:",
        "explanation": "Opens the UTF-8 file with CSV-compatible newline handling."
      },
      {
        "line": 13,
        "code": "return list(csv.DictReader(handle, delimiter=\"\\t\"))",
        "explanation": "Parses tab-separated rows into dictionaries."
      }
    ],
    "interview": {
      "question": "How does DictReader identify columns?",
      "answer": "It reads column names from the first row and uses them as dictionary keys."
    }
  },
  "step:45": {
    "title": "Render resume identity and dates",
    "overview": "Each profile dictionary contains the expected facts. Format those values as human-readable lines with an explicitly synthetic identifier, keeping dates and skills unchanged.",
    "lines": [
      {
        "line": 16,
        "code": "def resume_lines(row: dict[str, str]) -> list[str]:",
        "explanation": "Accepts one profile dictionary."
      },
      {
        "line": 17,
        "code": "return [",
        "explanation": "Begins the ordered text lines."
      },
      {
        "line": 18,
        "code": "f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",",
        "explanation": "Shows the fictional identifier and experience level."
      },
      {
        "line": 19,
        "code": "f\"Title: {row['title']}\",",
        "explanation": "Writes the role title."
      },
      {
        "line": 20,
        "code": "f\"Company: {row['company']}\",",
        "explanation": "Writes the fictional company."
      },
      {
        "line": 21,
        "code": "f\"Dates: {row['start']} to {row['end']}\",",
        "explanation": "Shows the explicitly provided date interval."
      }
    ],
    "interview": {
      "question": "Why label each document synthetic?",
      "answer": "It prevents fabricated training profiles from being confused with real people."
    }
  },
  "step:46": {
    "title": "Render skills and accomplishments",
    "overview": "The first lines identify the fictional role and dates. Add its exact listed skills and authored bullet so the reference text remains recoverable by the extractor.",
    "lines": [
      {
        "line": 22,
        "code": "\"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),",
        "explanation": "Converts the skills list into readable commas."
      },
      {
        "line": 23,
        "code": "\"• \" + row[\"bullet\"],",
        "explanation": "Adds the synthetic accomplishment bullet."
      },
      {
        "line": 24,
        "code": "]",
        "explanation": "Closes the list of resume lines."
      }
    ],
    "interview": {
      "question": "How are semicolon-separated skills shown in the document?",
      "answer": "The generator splits them at semicolons and joins them with comma-space separators."
    }
  },
  "step:47": {
    "title": "Create PDF canvas and page breaks",
    "overview": "With readable lines available, start the PDF writer. Iterate through them and switch to a second page for the designated multi-page fixture when appropriate.",
    "lines": [
      {
        "line": 27,
        "code": "def write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:",
        "explanation": "Accepts the destination, text lines and layout."
      },
      {
        "line": 28,
        "code": "pdf = canvas.Canvas(str(path), invariant=1)",
        "explanation": "Creates a PDF canvas with stable metadata."
      },
      {
        "line": 29,
        "code": "for index, line in enumerate(lines):",
        "explanation": "Walks the source lines in order."
      },
      {
        "line": 30,
        "code": "if layout == \"multipage\" and index == 4:",
        "explanation": "Detects the multi-page boundary."
      },
      {
        "line": 31,
        "code": "pdf.showPage()",
        "explanation": "Finishes the first page."
      }
    ],
    "interview": {
      "question": "What does showPage do?",
      "answer": "It finishes the current PDF page; drawing continues on a new page."
    }
  },
  "step:48": {
    "title": "Place and save PDF text",
    "overview": "The writer can create multiple pages. Place the last two lines in a second column when requested, otherwise use the left margin, then save.",
    "lines": [
      {
        "line": 32,
        "code": "if layout == \"columns\" and index >= 4:",
        "explanation": "Detects lines assigned to the right column."
      },
      {
        "line": 33,
        "code": "x, y = 310, 750 - (index - 4) * 40",
        "explanation": "Positions them at the right margin."
      },
      {
        "line": 34,
        "code": "else:",
        "explanation": "Handles single-column lines."
      },
      {
        "line": 35,
        "code": "x, y = 42, 790 - index * 40",
        "explanation": "Computes the left-column coordinates."
      },
      {
        "line": 36,
        "code": "pdf.drawString(x, y, line.replace(\"•\", \"-\"))",
        "explanation": "Draws a PDF-safe bullet or text line."
      },
      {
        "line": 37,
        "code": "pdf.showPage()",
        "explanation": "Finishes the last page."
      },
      {
        "line": 38,
        "code": "pdf.save()",
        "explanation": "Writes the finished PDF."
      }
    ],
    "interview": {
      "question": "Why test two-column PDFs explicitly?",
      "answer": "PDF text placement may differ from natural reading order, so extracted order needs review."
    }
  },
  "step:49": {
    "title": "Create Word paragraphs",
    "overview": "PDFs are generated from positioned text. Word documents instead contain ordered paragraphs, which provide a natural text unit that can later receive a stable locator.",
    "lines": [
      {
        "line": 41,
        "code": "def write_docx(path: Path, lines: list[str], table: bool = False) -> None:",
        "explanation": "Accepts destination, lines and optional table layout."
      },
      {
        "line": 42,
        "code": "doc = Document()",
        "explanation": "Creates a new Word document."
      },
      {
        "line": 43,
        "code": "for line in lines[:4] if table else lines:",
        "explanation": "Chooses initial paragraphs or all lines."
      },
      {
        "line": 44,
        "code": "doc.add_paragraph(line)",
        "explanation": "Adds each selected paragraph."
      }
    ],
    "interview": {
      "question": "What is a DOCX paragraph?",
      "answer": "An ordered text block in a Word document."
    }
  },
  "step:50": {
    "title": "Generate a table layout",
    "overview": "Word paragraphs are ready. For a table fixture, place the last two lines into separate cells so the extractor must handle text within table structures.",
    "lines": [
      {
        "line": 45,
        "code": "if table:",
        "explanation": "Checks whether table layout is requested."
      },
      {
        "line": 46,
        "code": "cells = doc.add_table(rows=1, cols=2).rows[0].cells",
        "explanation": "Creates one row with two cells."
      },
      {
        "line": 47,
        "code": "for cell, line in zip(cells, lines[4:]):",
        "explanation": "Pairs cells with the final resume lines."
      },
      {
        "line": 48,
        "code": "cell.text = line",
        "explanation": "Writes the text into each cell."
      },
      {
        "line": 49,
        "code": "doc.save(path)",
        "explanation": "Saves the DOCX."
      }
    ],
    "interview": {
      "question": "Why include Word tables?",
      "answer": "Real document layouts can put relevant text inside cells rather than ordinary paragraphs."
    }
  },
  "step:51": {
    "title": "Prepare empty and scanned fixtures",
    "overview": "Normal documents are not enough to test the ingestion boundary. Create intentionally empty examples and draw a small raster image carrying text without a selectable text layer.",
    "lines": [
      {
        "line": 52,
        "code": "def write_edge_cases(folder: Path) -> None:",
        "explanation": "Defines the edge-case writer."
      },
      {
        "line": 53,
        "code": "write_pdf(folder / \"blank.pdf\", [])",
        "explanation": "Writes a blank PDF."
      },
      {
        "line": 54,
        "code": "write_docx(folder / \"empty.docx\", [])",
        "explanation": "Writes an empty DOCX."
      },
      {
        "line": 55,
        "code": "image = Image.new(\"RGB\", (320, 80), \"white\")",
        "explanation": "Creates a small white raster image."
      },
      {
        "line": 56,
        "code": "ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")",
        "explanation": "Draws fictional text onto the image."
      }
    ],
    "interview": {
      "question": "Why create a real image-only fixture?",
      "answer": "It lets us verify scan detection without falsely treating an image as extracted text."
    }
  },
  "step:52": {
    "title": "Finish scan and corrupt documents",
    "overview": "The raster image is ready. Embed it in a PDF without drawing selectable text, then create deliberately invalid bytes for the two corrupt-file test cases.",
    "lines": [
      {
        "line": 57,
        "code": "pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)",
        "explanation": "Creates the scan PDF canvas."
      },
      {
        "line": 58,
        "code": "pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)",
        "explanation": "Embeds the image into the page."
      },
      {
        "line": 59,
        "code": "pdf.showPage()",
        "explanation": "Finishes the scan page."
      },
      {
        "line": 60,
        "code": "pdf.save()",
        "explanation": "Saves the image-only PDF."
      },
      {
        "line": 61,
        "code": "(folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")",
        "explanation": "Writes invalid bytes for a PDF."
      },
      {
        "line": 62,
        "code": "(folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")",
        "explanation": "Writes invalid bytes for a DOCX."
      }
    ],
    "interview": {
      "question": "What makes the scanned PDF different from a normal PDF?",
      "answer": "Its text is represented as pixels in an embedded image, not selectable characters."
    }
  },
  "step:53": {
    "title": "Validate the dataset IDs",
    "overview": "Before creating files, validate every row against the expected fields and reject duplicate or unsafe identifiers. This prevents missing fields or unexpected path components.",
    "lines": [
      {
        "line": 65,
        "code": "def generate(profiles: Path, folder: Path) -> int:",
        "explanation": "Defines the generator entry point."
      },
      {
        "line": 66,
        "code": "rows = read_profiles(profiles)",
        "explanation": "Reads the authored profiles."
      },
      {
        "line": 67,
        "code": "required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}",
        "explanation": "Lists the required columns."
      },
      {
        "line": 68,
        "code": "seen = set()",
        "explanation": "Tracks identifiers already observed."
      },
      {
        "line": 69,
        "code": "for row in rows:",
        "explanation": "Iterates through each profile."
      },
      {
        "line": 70,
        "code": "if set(row) != required or not all(row.values()):",
        "explanation": "Rejects missing, extra or empty fields."
      },
      {
        "line": 71,
        "code": "raise ValueError(\"invalid synthetic profile\")",
        "explanation": "Raises a controlled validation error."
      },
      {
        "line": 72,
        "code": "if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:",
        "explanation": "Checks the ID pattern and duplication."
      }
    ],
    "interview": {
      "question": "Why reject unsafe profile identifiers?",
      "answer": "An ID becomes part of a filename; limiting its pattern prevents path traversal and duplicates."
    }
  },
  "step:54": {
    "title": "Validate formats and create the output folder",
    "overview": "After checking the identifier, verify the requested document format and its permitted layouts. Create a new output directory only after all profile rows are valid.",
    "lines": [
      {
        "line": 73,
        "code": "raise ValueError(\"invalid or duplicate profile ID\")",
        "explanation": "Rejects an invalid or repeated ID."
      },
      {
        "line": 74,
        "code": "seen.add(row[\"id\"])",
        "explanation": "Records the verified identifier."
      },
      {
        "line": 75,
        "code": "layouts = {\"pdf\": {\"single\", \"columns\", \"multipage\"}, \"docx\": {\"single\", \"table\"}}",
        "explanation": "Defines allowed layouts per document format."
      },
      {
        "line": 76,
        "code": "if row[\"layout\"] not in layouts.get(row[\"format\"], set()):",
        "explanation": "Checks the requested layout against its format."
      },
      {
        "line": 77,
        "code": "raise ValueError(\"invalid format or layout\")",
        "explanation": "Rejects inconsistent format or layout."
      },
      {
        "line": 78,
        "code": "folder.mkdir(parents=True, exist_ok=False)",
        "explanation": "Creates a fresh output directory without overwriting."
      }
    ],
    "interview": {
      "question": "Why require a new output directory?",
      "answer": "It avoids overwriting an existing dataset or unrelated files."
    }
  },
  "step:55": {
    "title": "Generate the complete corpus",
    "overview": "All records passed validation. Use the requested extension and layout to render each synthetic profile, then add the five edge cases and return the resume count.",
    "lines": [
      {
        "line": 79,
        "code": "for row in rows:",
        "explanation": "Loops over verified records."
      },
      {
        "line": 80,
        "code": "path = folder / f\"{row['id']}.{row['format']}\"",
        "explanation": "Builds each safe local output path."
      },
      {
        "line": 81,
        "code": "lines = resume_lines(row)",
        "explanation": "Renders the profile text lines."
      },
      {
        "line": 82,
        "code": "if row[\"format\"] == \"pdf\":",
        "explanation": "Selects the PDF generator."
      },
      {
        "line": 83,
        "code": "write_pdf(path, lines, row[\"layout\"])",
        "explanation": "Writes the requested PDF layout."
      },
      {
        "line": 84,
        "code": "else:",
        "explanation": "Otherwise selects Word output."
      },
      {
        "line": 85,
        "code": "write_docx(path, lines, row[\"layout\"] == \"table\")",
        "explanation": "Writes the requested Word layout."
      },
      {
        "line": 86,
        "code": "write_edge_cases(folder)",
        "explanation": "Creates the separate edge-case files."
      }
    ],
    "interview": {
      "question": "Why keep edge cases separate from the resume count?",
      "answer": "The 20 useful profiles form the benchmark, while five invalid fixtures test failure handling."
    }
  },
  "step:56": {
    "title": "Return the synthetic resume count",
    "overview": "The document files and edge cases are written. Return the count of ordinary synthetic profiles so the command interface can give an honest summary.",
    "lines": [
      {
        "line": 87,
        "code": "return len(rows)",
        "explanation": "Returns the number of resumes generated."
      }
    ],
    "interview": {
      "question": "What does generate return?",
      "answer": "The number of authored resume rows, excluding the extra failure fixtures."
    }
  },
  "file:src/resume_extract/extract.py": {
    "title": "Create empty src/resume_extract/extract.py",
    "overview": "The parent directory is ready for extract.py. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch src/resume_extract/extract.py",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at src/resume_extract/extract.py?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:58": {
    "title": "Import text and Word reading tools",
    "overview": "The fixtures now exist in two document formats. Import building blocks for immutable evidence, paths, whitespace cleanup and Word document structures before implementing reading.",
    "lines": [
      {
        "line": 1,
        "code": "import re",
        "explanation": "Provides regular expressions for whitespace cleanup."
      },
      {
        "line": 2,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the dataclass decorator."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Represents local filesystem paths."
      },
      {
        "line": 5,
        "code": "from docx import Document",
        "explanation": "Opens DOCX documents."
      },
      {
        "line": 6,
        "code": "from docx.table import Table",
        "explanation": "Identifies Word table blocks."
      },
      {
        "line": 7,
        "code": "from docx.text.paragraph import Paragraph",
        "explanation": "Identifies ordinary Word paragraph blocks."
      },
      {
        "line": 8,
        "code": "from docx.opc.exceptions import PackageNotFoundError",
        "explanation": "Imports the Word package error."
      }
    ],
    "interview": {
      "question": "Why distinguish Word paragraphs and tables?",
      "answer": "They are different document structures with different evidence locations."
    }
  },
  "step:59": {
    "title": "Import reusable PDF ingestion and document errors",
    "overview": "Word documents have their own errors. Import the PDF reader, known package exceptions and the existing Day 02 page reader so its real implementation is reused.",
    "lines": [
      {
        "line": 9,
        "code": "from pypdf import PdfReader",
        "explanation": "Imports the PDF parser."
      },
      {
        "line": 10,
        "code": "from pypdf.errors import PdfReadError",
        "explanation": "Imports the PDF parser error."
      },
      {
        "line": 11,
        "code": "from zipfile import BadZipFile",
        "explanation": "Imports the corrupt ZIP container error."
      },
      {
        "line": 12,
        "code": "from lxml.etree import XMLSyntaxError",
        "explanation": "Imports the malformed XML error."
      },
      {
        "line": 13,
        "code": "from page_ingest.extract import extract_pages",
        "explanation": "Imports the real Day 02 page extraction function."
      }
    ],
    "interview": {
      "question": "Why handle document parsing errors explicitly?",
      "answer": "A bad document should produce a clear invalid status instead of crashing or guessing its contents."
    }
  },
  "step:60": {
    "title": "Define immutable evidence units",
    "overview": "Before reading a document, define a single evidence record. A locator points to where the content was found, and separate raw and normalized text preserve provenance.",
    "lines": [
      {
        "line": 16,
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes evidence records immutable."
      },
      {
        "line": 17,
        "code": "class Evidence:",
        "explanation": "Defines a named evidence record."
      },
      {
        "line": 18,
        "code": "locator: str",
        "explanation": "Stores the source location within the file."
      },
      {
        "line": 19,
        "code": "raw: str",
        "explanation": "Preserves exact extracted text."
      },
      {
        "line": 20,
        "code": "text: str",
        "explanation": "Stores the normalized text."
      },
      {
        "line": 21,
        "code": "flags: tuple[str, ...] = ()",
        "explanation": "Records optional evidence-level warnings."
      }
    ],
    "interview": {
      "question": "Why preserve both raw and normalized text?",
      "answer": "Normalization makes text convenient to use while raw extraction remains available for verification."
    }
  },
  "step:61": {
    "title": "Define the file-level result",
    "overview": "Evidence identifies one page or paragraph. Wrap those units inside a file result with its basename and explicit status, allowing callers to distinguish usable and invalid documents.",
    "lines": [
      {
        "line": 24,
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the extraction result immutable."
      },
      {
        "line": 25,
        "code": "class Extraction:",
        "explanation": "Defines the file-level record."
      },
      {
        "line": 26,
        "code": "file: str",
        "explanation": "Stores the document basename."
      },
      {
        "line": 27,
        "code": "status: str",
        "explanation": "Stores the overall extraction status."
      },
      {
        "line": 28,
        "code": "units: tuple[Evidence, ...]",
        "explanation": "Keeps ordered evidence units as a tuple."
      },
      {
        "line": 29,
        "code": "flags: tuple[str, ...] = ()",
        "explanation": "Keeps file-wide warning flags."
      }
    ],
    "interview": {
      "question": "What does the status field represent?",
      "answer": "Whether the document is extractable, requires review, or is invalid."
    }
  },
  "step:62": {
    "title": "Normalize without rewriting evidence",
    "overview": "Now define a text cleanup function used by both readers. Normalize spacing and bullet symbols while keeping line boundaries and never replacing the stored original text.",
    "lines": [
      {
        "line": 32,
        "code": "def normalize(raw: str) -> str:",
        "explanation": "Accepts extracted text and returns text."
      },
      {
        "line": 33,
        "code": "raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")",
        "explanation": "Standardizes nonbreaking spaces and common bullets."
      },
      {
        "line": 34,
        "code": "lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]",
        "explanation": "Collapses horizontal whitespace and trims each line."
      },
      {
        "line": 35,
        "code": "return \"\\n\".join(line for line in lines if line)",
        "explanation": "Joins nonempty lines without changing raw evidence."
      }
    ],
    "interview": {
      "question": "Does normalize perform OCR or infer missing text?",
      "answer": "No. It only adjusts the spacing and bullet characters of existing extracted text."
    }
  },
  "step:63": {
    "title": "Open PDF and number its pages",
    "overview": "The evidence schema is ready. Open the PDF strictly, reject encrypted files, then delegate page extraction and numbering to the pinned Day 02 ingestion package.",
    "lines": [
      {
        "line": 38,
        "code": "def pdf_units(path: Path) -> tuple[Evidence, ...]:",
        "explanation": "Defines the page-reader function."
      },
      {
        "line": 39,
        "code": "reader = PdfReader(path, strict=True)",
        "explanation": "Opens the PDF parser in strict mode."
      },
      {
        "line": 40,
        "code": "if reader.is_encrypted:",
        "explanation": "Checks for password protection."
      },
      {
        "line": 41,
        "code": "raise ValueError(\"encrypted PDF\")",
        "explanation": "Rejects encrypted documents without guessing."
      },
      {
        "line": 42,
        "code": "units = []",
        "explanation": "Creates the evidence collection."
      },
      {
        "line": 43,
        "code": "for record in extract_pages(path.name, reader):",
        "explanation": "Calls the prior page-ingestion reader on the real PDF."
      },
      {
        "line": 44,
        "code": "locator = f\"page:{record.page}\"",
        "explanation": "Creates a locator from the upstream physical page number."
      }
    ],
    "interview": {
      "question": "Why start page numbering at one?",
      "answer": "It matches the common reader-facing page number rather than Python’s zero-based sequence index."
    }
  },
  "step:64": {
    "title": "Adapt the upstream page record",
    "overview": "The upstream reader provides each original page record and its extraction status. Convert it into our resume evidence format, preserving raw text and mapping explicit warnings.",
    "lines": [
      {
        "line": 45,
        "code": "raw = record.raw_text or \"\"",
        "explanation": "Preserves upstream raw text or an empty string."
      },
      {
        "line": 46,
        "code": "text = normalize(raw)",
        "explanation": "Normalizes the same text separately."
      },
      {
        "line": 47,
        "code": "flags = ()",
        "explanation": "Starts with no resume-specific flags."
      },
      {
        "line": 48,
        "code": "if record.status != \"text\":",
        "explanation": "Checks upstream extraction status."
      },
      {
        "line": 49,
        "code": "names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}",
        "explanation": "Maps upstream nontext statuses into the resume warning vocabulary."
      },
      {
        "line": 50,
        "code": "flags = (names[record.status],)",
        "explanation": "Records the matching warning."
      }
    ],
    "interview": {
      "question": "Which upstream field provides original extracted text?",
      "answer": "PageRecord.raw_text contains the actual text returned by pypdf, or null when unavailable."
    }
  },
  "step:65": {
    "title": "Flag sparse text and potential columns",
    "overview": "Usable upstream text still needs resume-specific layout checks. Flag sparse content, then inspect layout-mode spacing as a conservative indication that multiple columns may require review.",
    "lines": [
      {
        "line": 51,
        "code": "elif len(text) < 20:",
        "explanation": "Checks for fewer than twenty characters."
      },
      {
        "line": 52,
        "code": "flags = (\"sparse_text_review\",)",
        "explanation": "Marks sparse text for inspection."
      },
      {
        "line": 53,
        "code": "else:",
        "explanation": "Handles ordinary text pages."
      },
      {
        "line": 54,
        "code": "try:",
        "explanation": "Starts a guarded layout-only check."
      },
      {
        "line": 55,
        "code": "layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")",
        "explanation": "Reads layout mode from the same physical PDF page."
      },
      {
        "line": 56,
        "code": "if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):",
        "explanation": "Tests layout lines for large horizontal gaps."
      },
      {
        "line": 57,
        "code": "flags = (\"possible_columns_review\",)",
        "explanation": "Flags a possible multi-column concern."
      }
    ],
    "interview": {
      "question": "Does a large layout gap guarantee two columns?",
      "answer": "No. It is a conservative review heuristic; the original PDF remains the authority."
    }
  },
  "step:66": {
    "title": "Preserve evidence even when layout checks fail",
    "overview": "Layout analysis may fail independently from the initial page read. Keep already extracted raw text, record a layout warning and return the ordered evidence tuple.",
    "lines": [
      {
        "line": 58,
        "code": "except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):",
        "explanation": "Catches known layout extraction errors."
      },
      {
        "line": 59,
        "code": "flags = (\"layout_unreadable\",)",
        "explanation": "Records a layout-specific review flag without discarding text."
      },
      {
        "line": 60,
        "code": "units.append(Evidence(locator, raw, text, flags))",
        "explanation": "Adds the evidence with locator and warnings."
      },
      {
        "line": 61,
        "code": "return tuple(units)",
        "explanation": "Returns the immutable ordered tuple."
      }
    ],
    "interview": {
      "question": "Why retain raw text when layout analysis fails?",
      "answer": "The upstream extraction is still evidence, while only the extra layout check needs review."
    }
  },
  "step:67": {
    "title": "Read ordered Word paragraphs",
    "overview": "Use the same evidence contract for DOCX. Walk top-level document blocks in order and extract paragraph text with its block ordinal, retaining both text versions.",
    "lines": [
      {
        "line": 64,
        "code": "def docx_units(path: Path) -> tuple[Evidence, ...]:",
        "explanation": "Defines the DOCX reader."
      },
      {
        "line": 65,
        "code": "document = Document(path)",
        "explanation": "Opens the local Word document."
      },
      {
        "line": 66,
        "code": "units = []",
        "explanation": "Starts an empty evidence list."
      },
      {
        "line": 67,
        "code": "for number, block in enumerate(document.iter_inner_content(), 1):",
        "explanation": "Enumerates top-level blocks in document order."
      },
      {
        "line": 68,
        "code": "if isinstance(block, Paragraph):",
        "explanation": "Identifies ordinary paragraphs."
      },
      {
        "line": 69,
        "code": "raw = block.text",
        "explanation": "Reads the paragraph text."
      },
      {
        "line": 70,
        "code": "units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))",
        "explanation": "Stores the paragraph locator, raw text and normalized text."
      }
    ],
    "interview": {
      "question": "What does paragraph:2 identify?",
      "answer": "The paragraph appearing as the second top-level block in the Word document."
    }
  },
  "step:68": {
    "title": "Preserve Word table cell evidence",
    "overview": "A Word document can place skills and accomplishments in tables. Traverse rows, cells and paragraphs, create a precise locator, and mark that layout for review.",
    "lines": [
      {
        "line": 71,
        "code": "elif isinstance(block, Table):",
        "explanation": "Detects a table block."
      },
      {
        "line": 72,
        "code": "for row, cells in enumerate(block.rows, 1):",
        "explanation": "Walks table rows starting from one."
      },
      {
        "line": 73,
        "code": "for col, cell in enumerate(cells.cells, 1):",
        "explanation": "Enumerates cells within each row."
      },
      {
        "line": 74,
        "code": "for paragraph, item in enumerate(cell.paragraphs, 1):",
        "explanation": "Enumerates paragraphs in each cell."
      },
      {
        "line": 75,
        "code": "locator = f\"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}\"",
        "explanation": "Constructs a detailed nested locator."
      },
      {
        "line": 76,
        "code": "raw = item.text",
        "explanation": "Reads the paragraph from the cell."
      },
      {
        "line": 77,
        "code": "units.append(Evidence(locator, raw, normalize(raw), (\"table_order_review\",)))",
        "explanation": "Adds evidence with a table-order warning."
      },
      {
        "line": 78,
        "code": "return tuple(units)",
        "explanation": "Returns the ordered evidence tuple."
      }
    ],
    "interview": {
      "question": "Why flag table order for review?",
      "answer": "Table cell order may not represent the intended visual reading order in complex documents."
    }
  },
  "step:69": {
    "title": "Dispatch by format and catch unreadable files",
    "overview": "Now combine the two readers behind one public function. Accept only supported extensions and convert expected parser failures into explicit invalid document results with no invented content.",
    "lines": [
      {
        "line": 81,
        "code": "def extract(path: Path) -> Extraction:",
        "explanation": "Defines the public extraction interface."
      },
      {
        "line": 82,
        "code": "path = Path(path)",
        "explanation": "Converts input to a Path."
      },
      {
        "line": 83,
        "code": "if path.suffix.lower() not in {\".pdf\", \".docx\"}:",
        "explanation": "Checks supported filename extensions."
      },
      {
        "line": 84,
        "code": "return Extraction(path.name, \"invalid\", (), (\"unsupported_format\",))",
        "explanation": "Returns an unsupported-format result."
      },
      {
        "line": 85,
        "code": "try:",
        "explanation": "Starts a guarded parsing operation."
      },
      {
        "line": 86,
        "code": "units = pdf_units(path) if path.suffix.lower() == \".pdf\" else docx_units(path)",
        "explanation": "Dispatches to the PDF or DOCX reader."
      },
      {
        "line": 87,
        "code": "except (OSError, ValueError, KeyError, TypeError, PdfReadError, PackageNotFoundError, BadZipFile, XMLSyntaxError):",
        "explanation": "Catches known filesystem and document parsing errors."
      },
      {
        "line": 88,
        "code": "return Extraction(path.name, \"invalid\", (), (\"unreadable_or_encrypted\",))",
        "explanation": "Returns an unreadable-or-encrypted result."
      }
    ],
    "interview": {
      "question": "What happens when the file extension is unsupported?",
      "answer": "The function returns invalid with unsupported_format and no extracted evidence."
    }
  },
  "step:70": {
    "title": "Aggregate warnings and decide status",
    "overview": "The reader returned evidence units. Collect distinct warnings in encounter order and use the presence of text plus flags to determine the overall file status.",
    "lines": [
      {
        "line": 89,
        "code": "flags = tuple(dict.fromkeys(flag for unit in units for flag in unit.flags))",
        "explanation": "Collects unique unit warnings without changing order."
      },
      {
        "line": 90,
        "code": "if not any(unit.text for unit in units):",
        "explanation": "Checks whether every unit lacks usable text."
      },
      {
        "line": 91,
        "code": "return Extraction(path.name, \"invalid\", units, flags or (\"no_text\",))",
        "explanation": "Returns invalid with the available warnings."
      },
      {
        "line": 92,
        "code": "status = \"review\" if flags else \"ok\"",
        "explanation": "Selects review when warnings exist, otherwise ok."
      },
      {
        "line": 93,
        "code": "return Extraction(path.name, status, units, flags)",
        "explanation": "Returns the final immutable file result."
      }
    ],
    "interview": {
      "question": "When is a result review rather than invalid?",
      "answer": "At least one unit contains text, but one or more warnings require manual inspection."
    }
  },
  "file:src/resume_extract/cli.py": {
    "title": "Create empty src/resume_extract/cli.py",
    "overview": "The parent directory is ready for cli.py. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch src/resume_extract/cli.py",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at src/resume_extract/cli.py?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:72": {
    "title": "Import CLI and serialization tools",
    "overview": "The document generation and extraction functions are ready. Bring in the Python command-line parser and JSON conversion tools so a learner can exercise them outside the editor.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports command-line argument parsing."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Imports the JSON encoder."
      },
      {
        "line": 3,
        "code": "import sys",
        "explanation": "Provides standard error output."
      },
      {
        "line": 4,
        "code": "from dataclasses import asdict",
        "explanation": "Converts dataclasses into serializable dictionaries."
      },
      {
        "line": 5,
        "code": "from pathlib import Path",
        "explanation": "Represents requested file paths."
      },
      {
        "line": 7,
        "code": "from .extract import extract",
        "explanation": "Imports the document extractor."
      },
      {
        "line": 8,
        "code": "from .fixtures import generate",
        "explanation": "Imports the fixture generator."
      }
    ],
    "interview": {
      "question": "Why serialize the dataclass as JSON?",
      "answer": "JSON helps downstream tools consume the file identity, status, flags and evidence in a predictable format."
    }
  },
  "step:73": {
    "title": "Define the generator subcommand",
    "overview": "Start the CLI with two separate operations. The first command accepts an authored TSV path and a new output directory to generate the controlled dataset.",
    "lines": [
      {
        "line": 11,
        "code": "def main() -> int:",
        "explanation": "Defines the installed CLI entry point."
      },
      {
        "line": 12,
        "code": "parser = argparse.ArgumentParser(description=\"Extract local resume evidence.\")",
        "explanation": "Creates the descriptive command parser."
      },
      {
        "line": 13,
        "code": "commands = parser.add_subparsers(dest=\"command\", required=True)",
        "explanation": "Requires one named subcommand."
      },
      {
        "line": 14,
        "code": "fixtures = commands.add_parser(\"generate\")",
        "explanation": "Adds the generate operation."
      },
      {
        "line": 15,
        "code": "fixtures.add_argument(\"profiles\", type=Path)",
        "explanation": "Reads the profile TSV path."
      },
      {
        "line": 16,
        "code": "fixtures.add_argument(\"folder\", type=Path)",
        "explanation": "Reads the new destination directory."
      }
    ],
    "interview": {
      "question": "Why require both profile and folder arguments?",
      "answer": "The input data and output destination must be explicit to keep generation reproducible and non-destructive."
    }
  },
  "step:74": {
    "title": "Accept inspection and generate fixtures",
    "overview": "Add the inspection operation for one local document. Parse the selected operation, then use the generator with its validated arguments and report the actual number created.",
    "lines": [
      {
        "line": 17,
        "code": "inspect = commands.add_parser(\"inspect\")",
        "explanation": "Adds the inspect subcommand."
      },
      {
        "line": 18,
        "code": "inspect.add_argument(\"file\", type=Path)",
        "explanation": "Accepts one local file path."
      },
      {
        "line": 19,
        "code": "args = parser.parse_args()",
        "explanation": "Parses the command-line arguments."
      },
      {
        "line": 20,
        "code": "try:",
        "explanation": "Starts controlled command execution."
      },
      {
        "line": 21,
        "code": "if args.command == \"generate\":",
        "explanation": "Selects generation mode."
      },
      {
        "line": 22,
        "code": "count = generate(args.profiles, args.folder)",
        "explanation": "Runs the generator and receives its count."
      },
      {
        "line": 23,
        "code": "print(f\"Generated {count} synthetic resumes and 5 edge cases.\")",
        "explanation": "Prints the actual generated profile count."
      },
      {
        "line": 24,
        "code": "return 0",
        "explanation": "Returns a success exit code."
      }
    ],
    "interview": {
      "question": "What does the generate command print?",
      "answer": "The number of synthetic resumes created plus the separate five edge cases."
    }
  },
  "step:75": {
    "title": "Print extracted evidence and exit codes",
    "overview": "When inspection is selected, execute the real reader and serialize the evidence object into formatted JSON. Use explicit exit statuses and keep generator failures controlled.",
    "lines": [
      {
        "line": 25,
        "code": "result = extract(args.file)",
        "explanation": "Runs the extraction function."
      },
      {
        "line": 26,
        "code": "print(json.dumps(asdict(result), ensure_ascii=False, indent=2))",
        "explanation": "Prints the structured result as readable JSON."
      },
      {
        "line": 27,
        "code": "return 1 if result.status == \"invalid\" else 0",
        "explanation": "Returns failure for invalid, success otherwise."
      },
      {
        "line": 28,
        "code": "except (OSError, ValueError):",
        "explanation": "Handles filesystem or validation errors."
      },
      {
        "line": 29,
        "code": "print(\"Error: Cannot generate local fixtures.\", file=sys.stderr)",
        "explanation": "Prints a concise generator failure to stderr."
      },
      {
        "line": 30,
        "code": "return 1",
        "explanation": "Returns a failure exit status."
      }
    ],
    "interview": {
      "question": "What exit code means extraction was invalid?",
      "answer": "Exit code 1; inspect the JSON status and flags for the reason."
    }
  },
  "step:76": {
    "title": "Lock project dependencies",
    "overview": "The package code and metadata are present. Resolve the exact dependency graph now, rather than allowing the document readers and test runner to change between executions.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Creates the reproducible dependency lockfile."
      }
    ],
    "interview": {
      "question": "Why commit uv.lock?",
      "answer": "It records exact resolved versions and hashes for a reproducible installation."
    }
  },
  "step:77": {
    "title": "Install the locked package",
    "overview": "Use the resolved lockfile to install the package and its development dependencies. This creates the isolated environment needed by the real command and automated tests.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the project and exact locked dependencies."
      }
    ],
    "interview": {
      "question": "What does --locked prevent?",
      "answer": "It rejects changes that would require updating the recorded dependency graph."
    }
  },
  "step:78": {
    "title": "Check the installed version",
    "overview": "The dependency environment is installed. Import the package through the locked environment to ensure the module can be located and its published version is accessible.",
    "lines": [
      {
        "code": "uv run --locked python -c \"import resume_extract; print(resume_extract.__version__)\"",
        "explanation": "Imports the package and prints its version."
      }
    ],
    "interview": {
      "question": "What does successful package import verify?",
      "answer": "The installed environment can locate the package and execute its initializer."
    }
  },
  "step:79": {
    "title": "Generate real PDF and DOCX fixtures",
    "overview": "Now invoke the installed command with the authored dataset. It creates real local PDFs and DOCX documents, including controlled invalid examples, in a fresh folder.",
    "lines": [
      {
        "code": "uv run --locked resume-extract generate data/profiles.tsv generated/resumes",
        "explanation": "Generates the corpus into a new local directory."
      }
    ],
    "interview": {
      "question": "How many valid synthetic profiles are generated?",
      "answer": "Twenty; five additional files intentionally exercise invalid input handling."
    }
  },
  "step:80": {
    "title": "Inspect the generated file hierarchy",
    "overview": "The generation command has written the corpus. List its files with find to confirm that the binary fixtures really exist and are separate from source files.",
    "lines": [
      {
        "code": "find generated/resumes -maxdepth 1 -type f | sort",
        "explanation": "Lists generated files in sorted order."
      }
    ],
    "interview": {
      "question": "What does -maxdepth 1 do?",
      "answer": "It limits find to the immediate directory entries."
    }
  },
  "step:81": {
    "title": "Inspect a single-page PDF",
    "overview": "Start with a simple PDF and inspect its evidence JSON. Notice that the result includes the page number, raw characters, normalized lines and an explicit status.",
    "lines": [
      {
        "code": "uv run --locked resume-extract inspect generated/resumes/R01.pdf",
        "explanation": "Runs the installed reader and prints JSON status and evidence."
      }
    ],
    "interview": {
      "question": "What is the evidence locator for this PDF?",
      "answer": "page:1, because all extracted text belongs to the first page."
    }
  },
  "step:82": {
    "title": "Inspect a two-column PDF",
    "overview": "Compare a two-column resume with the first output. Both contain selectable characters, but the second layout produces a warning requiring manual review before downstream use.",
    "lines": [
      {
        "code": "uv run --locked resume-extract inspect generated/resumes/R05.pdf",
        "explanation": "Runs the installed reader and prints JSON status and evidence."
      }
    ],
    "interview": {
      "question": "Why is this file marked review?",
      "answer": "Layout gaps suggest multiple columns; reading order needs inspection."
    }
  },
  "step:83": {
    "title": "Inspect Word paragraph evidence",
    "overview": "Next run the same installed reader for a Word document. Each paragraph is returned as its own evidence unit rather than collapsing the entire document into one string.",
    "lines": [
      {
        "code": "uv run --locked resume-extract inspect generated/resumes/R02.docx",
        "explanation": "Runs the installed reader and prints JSON status and evidence."
      }
    ],
    "interview": {
      "question": "What is preserved when reading Word text?",
      "answer": "The top-level paragraph location, raw text, normalized text and any applicable warnings."
    }
  },
  "step:84": {
    "title": "Flag an image-only scanned PDF",
    "overview": "Finally inspect the real embedded image fixture. The parser cannot extract selectable text, so it reports an invalid file with an explicit no-text scan warning.",
    "lines": [
      {
        "code": "uv run --locked resume-extract inspect generated/resumes/scanned.pdf",
        "explanation": "Runs the installed reader and prints JSON status and evidence."
      }
    ],
    "interview": {
      "question": "Why does the scanned file return exit 1?",
      "answer": "It has no extractable text, and OCR is not implemented."
    }
  },
  "step:85": {
    "title": "Create tests",
    "overview": "Prepare the tests directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the named directory and any missing parent directories."
      }
    ],
    "interview": {
      "question": "Why create tests before its files?",
      "answer": "The parent folder must exist before creating a file inside it."
    }
  },
  "file:tests/test_extract.py": {
    "title": "Create empty tests/test_extract.py",
    "overview": "The parent directory is ready for test_extract.py. Create the empty file first so the replay separates the filesystem action from its actual source content.",
    "lines": [
      {
        "code": "touch tests/test_extract.py",
        "explanation": "Creates an empty file when it does not yet exist."
      }
    ],
    "interview": {
      "question": "What does touch create at tests/test_extract.py?",
      "answer": "An empty file before any source code or fixture data is written."
    }
  },
  "step:87": {
    "title": "Import the automated test interface",
    "overview": "The installed program has produced genuine local outputs. Add tests that import the public package functions, use controlled filesystem fixtures and reference the authored dataset.",
    "lines": [
      {
        "line": 1,
        "code": "import csv",
        "explanation": "Reads authored benchmark tables."
      },
      {
        "line": 2,
        "code": "from pathlib import Path",
        "explanation": "Represents filesystem paths."
      },
      {
        "line": 4,
        "code": "import pytest",
        "explanation": "Imports pytest and fixtures."
      },
      {
        "line": 6,
        "code": "from resume_extract.extract import extract, normalize",
        "explanation": "Imports the actual extraction and normalization functions."
      },
      {
        "line": 7,
        "code": "from resume_extract.fixtures import generate, read_profiles",
        "explanation": "Imports generation and TSV reading."
      },
      {
        "line": 9,
        "code": "ROOT = Path(__file__).resolve().parents[1]",
        "explanation": "Locates the project from the test file."
      }
    ],
    "interview": {
      "question": "Why import public functions in tests?",
      "answer": "Tests exercise the same interfaces that downstream code and the learner will use."
    }
  },
  "step:88": {
    "title": "Generate a fresh test corpus",
    "overview": "Use a module-scoped pytest fixture to build real documents once in an isolated temporary directory. All tests can inspect them without altering the committed sample files.",
    "lines": [
      {
        "line": 12,
        "code": "@pytest.fixture(scope=\"module\")",
        "explanation": "Reuses the fixture for this test module."
      },
      {
        "line": 13,
        "code": "def corpus(tmp_path_factory):",
        "explanation": "Defines the temporary corpus fixture."
      },
      {
        "line": 14,
        "code": "folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"",
        "explanation": "Chooses a fresh output directory."
      },
      {
        "line": 15,
        "code": "assert generate(ROOT / \"data/profiles.tsv\", folder) == 20",
        "explanation": "Generates and checks twenty profiles."
      },
      {
        "line": 16,
        "code": "return folder",
        "explanation": "Returns the generated folder."
      }
    ],
    "interview": {
      "question": "Why generate the corpus in a temporary directory?",
      "answer": "It keeps tests isolated and avoids overwriting or depending on preexisting generated files."
    }
  },
  "step:89": {
    "title": "Test normalization independently",
    "overview": "Before testing full document parsing, verify the shared normalization function with one small string containing tabs, unusual spaces, blank lines and a Unicode bullet character.",
    "lines": [
      {
        "line": 19,
        "code": "def test_normalize():",
        "explanation": "Defines the normalization test."
      },
      {
        "line": 20,
        "code": "assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"",
        "explanation": "Checks the exact expected normalized string."
      }
    ],
    "interview": {
      "question": "Which text changes does the normalization test expect?",
      "answer": "It expects collapsed whitespace, no empty line, and a standard hyphen bullet."
    }
  },
  "step:90": {
    "title": "Check dataset diversity and counts",
    "overview": "The normalization behavior is covered. Verify that the corpus has unique IDs, three experience levels, all four required layouts and equal PDF and DOCX counts.",
    "lines": [
      {
        "line": 23,
        "code": "def test_corpus_and_labels(corpus):",
        "explanation": "Defines the corpus verification test."
      },
      {
        "line": 24,
        "code": "rows = read_profiles(ROOT / \"data/profiles.tsv\")",
        "explanation": "Reads the authored profiles."
      },
      {
        "line": 25,
        "code": "assert len(rows) == len({row[\"id\"] for row in rows}) == 20",
        "explanation": "Checks twenty unique IDs."
      },
      {
        "line": 26,
        "code": "assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}",
        "explanation": "Checks junior, mid and senior examples."
      },
      {
        "line": 27,
        "code": "assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}",
        "explanation": "Checks all four layout variants."
      },
      {
        "line": 28,
        "code": "assert len(list(corpus.glob(\"R*.pdf\"))) == 10",
        "explanation": "Counts ten actual PDF files."
      },
      {
        "line": 29,
        "code": "assert len(list(corpus.glob(\"R*.docx\"))) == 10",
        "explanation": "Counts ten actual DOCX files."
      }
    ],
    "interview": {
      "question": "Why verify counts and layouts separately?",
      "answer": "A correct total alone would not prove that both formats and all intended layout variations exist."
    }
  },
  "step:91": {
    "title": "Extract every generated resume",
    "overview": "Now inspect every ordinary generated file rather than trusting its extension. Check that each has usable evidence, stable locators and normalized text derived from raw extraction.",
    "lines": [
      {
        "line": 30,
        "code": "for row in rows:",
        "explanation": "Iterates through all authored rows."
      },
      {
        "line": 31,
        "code": "result = extract(corpus / f\"{row['id']}.{row['format']}\")",
        "explanation": "Runs the reader on each generated file."
      },
      {
        "line": 32,
        "code": "assert result.status in {\"ok\", \"review\"}",
        "explanation": "Requires a usable or review status."
      },
      {
        "line": 33,
        "code": "assert result.units and all(unit.locator for unit in result.units)",
        "explanation": "Checks evidence units and their locators."
      },
      {
        "line": 34,
        "code": "assert all(unit.text == normalize(unit.raw) for unit in result.units)",
        "explanation": "Checks normalization against raw text."
      }
    ],
    "interview": {
      "question": "What should each ordinary synthetic profile produce?",
      "answer": "An ok or review result with nonempty evidence and correct normalized text."
    }
  },
  "step:92": {
    "title": "Load gold evidence and extracted text",
    "overview": "Dataset coverage is established. Read the separate gold labels and verify each title, employer, date interval and skill against the actual extracted text from its corresponding document.",
    "lines": [
      {
        "line": 35,
        "code": "with (ROOT / \"evals/gold.tsv\").open() as handle:",
        "explanation": "Opens the gold label file."
      },
      {
        "line": 36,
        "code": "gold = list(csv.DictReader(handle, delimiter=\"\\t\"))",
        "explanation": "Parses its tab-separated reference rows."
      },
      {
        "line": 37,
        "code": "assert len(gold) == len({row[\"id\"] for row in gold}) == 15",
        "explanation": "Checks fifteen unique gold IDs."
      },
      {
        "line": 38,
        "code": "for record in gold:",
        "explanation": "Iterates over the authored gold records."
      },
      {
        "line": 39,
        "code": "path = next(corpus.glob(record[\"id\"] + \".*\"))",
        "explanation": "Finds the associated actual document."
      },
      {
        "line": 40,
        "code": "text = \"\\n\".join(unit.text for unit in extract(path).units)",
        "explanation": "Joins normalized evidence for verification."
      }
    ],
    "interview": {
      "question": "Do these checks establish model extraction accuracy?",
      "answer": "No. They verify that authored reference fields occur in real extracted text; no model is used."
    }
  },
  "step:93": {
    "title": "Check gold evidence against extracted text",
    "overview": "The gold fixture is loaded and the corresponding document text has been extracted. Confirm each expected field is actually present in the evidence before relying on it.",
    "lines": [
      {
        "line": 41,
        "code": "for field in (\"title\", \"company\", \"start\", \"end\"):",
        "explanation": "Iterates through the four named gold fields."
      },
      {
        "line": 42,
        "code": "assert record[field] in text",
        "explanation": "Checks each named field is present."
      },
      {
        "line": 43,
        "code": "assert all(skill in text for skill in record[\"skills\"].split(\";\"))",
        "explanation": "Checks each expected skill occurs."
      }
    ],
    "interview": {
      "question": "Why verify fields against evidence rather than trusting an output record?",
      "answer": "The source text establishes whether the recorded field actually appears."
    }
  },
  "step:94": {
    "title": "Verify reference order and job descriptions",
    "overview": "The gold fields are checked. Validate the separate document-fit benchmark for ten unique IDs, explicit reasons and both JD fixtures without calculating any automated ranking.",
    "lines": [
      {
        "line": 46,
        "code": "def test_manual_order_and_jds():",
        "explanation": "Defines the manual-reference test."
      },
      {
        "line": 47,
        "code": "with (ROOT / \"evals/manual-fit.tsv\").open() as handle:",
        "explanation": "Opens the order fixture."
      },
      {
        "line": 48,
        "code": "order = list(csv.DictReader(handle, delimiter=\"\\t\"))",
        "explanation": "Parses its reference records."
      },
      {
        "line": 49,
        "code": "ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}",
        "explanation": "Collects known profile IDs."
      },
      {
        "line": 50,
        "code": "assert [int(row[\"position\"]) for row in order] == list(range(1, 11))",
        "explanation": "Checks positions one through ten."
      },
      {
        "line": 51,
        "code": "assert len({row[\"id\"] for row in order}) == 10",
        "explanation": "Checks ten distinct IDs."
      },
      {
        "line": 52,
        "code": "assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)",
        "explanation": "Requires each ID and rationale."
      },
      {
        "line": 53,
        "code": "assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2",
        "explanation": "Checks that both JD fixtures exist."
      }
    ],
    "interview": {
      "question": "Why is manual order stored before model scoring?",
      "answer": "It avoids moving the benchmark to fit a later model’s results."
    }
  },
  "step:95": {
    "title": "Verify normal PDF evidence",
    "overview": "Now test the simplest PDF case in isolation. Confirm that one page yields ok status, a correctly numbered locator and the specific role title in raw text.",
    "lines": [
      {
        "line": 56,
        "code": "def test_pdf_page_evidence(corpus):",
        "explanation": "Defines the PDF evidence test."
      },
      {
        "line": 57,
        "code": "result = extract(corpus / \"R01.pdf\")",
        "explanation": "Extracts the single-page fixture."
      },
      {
        "line": 58,
        "code": "assert result.status == \"ok\"",
        "explanation": "Requires status ok."
      },
      {
        "line": 59,
        "code": "assert result.units[0].locator == \"page:1\"",
        "explanation": "Checks the first page locator."
      },
      {
        "line": 60,
        "code": "assert \"Python Developer\" in result.units[0].raw",
        "explanation": "Checks actual role text in raw evidence."
      }
    ],
    "interview": {
      "question": "Which property proves the PDF role text is preserved?",
      "answer": "The raw text contains Python Developer and is associated with page:1."
    }
  },
  "step:96": {
    "title": "Verify page boundaries",
    "overview": "The first PDF test establishes one-page behavior. Inspect the intentionally multi-page document and check that role facts and skills stay attached to their original pages.",
    "lines": [
      {
        "line": 63,
        "code": "def test_multipage(corpus):",
        "explanation": "Defines the multi-page test."
      },
      {
        "line": 64,
        "code": "result = extract(corpus / \"R03.pdf\")",
        "explanation": "Extracts the two-page fixture."
      },
      {
        "line": 65,
        "code": "assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]",
        "explanation": "Checks both page locators in order."
      },
      {
        "line": 66,
        "code": "assert \"Backend Engineer\" in result.units[0].text",
        "explanation": "Checks the first page role."
      },
      {
        "line": 67,
        "code": "assert \"Skills: Python, REST, Docker\" in result.units[1].text",
        "explanation": "Checks the second page skills."
      }
    ],
    "interview": {
      "question": "What prevents a page-two skill from being attributed to page one?",
      "answer": "The reader creates separate ordered Evidence records with page-specific locators."
    }
  },
  "step:97": {
    "title": "Verify two-column review flags",
    "overview": "Next inspect the fixture where skills sit in a second column. Require a review warning while verifying that extraction has not discarded the separate role and skills.",
    "lines": [
      {
        "line": 70,
        "code": "def test_two_columns(corpus):",
        "explanation": "Defines the two-column test."
      },
      {
        "line": 71,
        "code": "result = extract(corpus / \"R05.pdf\")",
        "explanation": "Extracts the column fixture."
      },
      {
        "line": 72,
        "code": "assert result.status == \"review\"",
        "explanation": "Requires review status."
      },
      {
        "line": 73,
        "code": "assert \"possible_columns_review\" in result.flags",
        "explanation": "Checks the layout-gap review flag."
      },
      {
        "line": 74,
        "code": "assert \"Analytics Engineer\" in result.units[0].text",
        "explanation": "Checks that the role remains present."
      },
      {
        "line": 75,
        "code": "assert \"SQL, Python, Pandas\" in result.units[0].text",
        "explanation": "Checks that the skills remain present."
      }
    ],
    "interview": {
      "question": "Does the test promise natural reading order for every PDF?",
      "answer": "No. It checks text retention and the expected layout warning for the controlled fixture."
    }
  },
  "step:98": {
    "title": "Verify Word paragraph and bullet behavior",
    "overview": "PDF evidence checks now pass for the selected layouts. Test a normal Word document and confirm that paragraph positions are correct and bullet normalization retains original evidence.",
    "lines": [
      {
        "line": 78,
        "code": "def test_docx_paragraphs(corpus):",
        "explanation": "Defines the Word paragraph test."
      },
      {
        "line": 79,
        "code": "result = extract(corpus / \"R02.docx\")",
        "explanation": "Extracts a normal DOCX."
      },
      {
        "line": 80,
        "code": "assert result.status == \"ok\"",
        "explanation": "Requires successful extraction."
      },
      {
        "line": 81,
        "code": "assert result.units[1].locator == \"paragraph:2\"",
        "explanation": "Checks the second top-level paragraph locator."
      },
      {
        "line": 82,
        "code": "assert result.units[1].text == \"Title: Data Engineer\"",
        "explanation": "Checks the exact role text."
      },
      {
        "line": 83,
        "code": "assert \"•\" in result.units[-1].raw",
        "explanation": "Checks raw text retains the original bullet."
      },
      {
        "line": 84,
        "code": "assert result.units[-1].text.startswith(\"- \")",
        "explanation": "Checks normalized text uses a hyphen."
      }
    ],
    "interview": {
      "question": "Why check both the raw and normalized bullet?",
      "answer": "The normalization should standardize display text without erasing the original extracted character."
    }
  },
  "step:99": {
    "title": "Verify Word table cell references",
    "overview": "Word paragraph behavior is covered. Inspect the table fixture, verify its review warning and confirm the skill text is traceable to the expected specific table cell.",
    "lines": [
      {
        "line": 87,
        "code": "def test_docx_table(corpus):",
        "explanation": "Defines the Word table test."
      },
      {
        "line": 88,
        "code": "result = extract(corpus / \"R06.docx\")",
        "explanation": "Extracts the table fixture."
      },
      {
        "line": 89,
        "code": "assert \"table_order_review\" in result.flags",
        "explanation": "Checks table-order review warning."
      },
      {
        "line": 90,
        "code": "assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"",
        "explanation": "Checks the exact cell paragraph locator."
      },
      {
        "line": 91,
        "code": "assert \"Kubernetes\" in result.units[4].text",
        "explanation": "Checks the expected skill text."
      }
    ],
    "interview": {
      "question": "What does the nested table locator communicate?",
      "answer": "Top-level table block, row, cell and paragraph indices identify the text location."
    }
  },
  "step:100": {
    "title": "Define invalid and unavailable examples",
    "overview": "Valid layouts have focused tests, but invalid inputs need their own cases. Parameterize a single verification over empty, scanned, corrupt and missing documents with explicit expected warnings.",
    "lines": [
      {
        "line": 94,
        "code": "@pytest.mark.parametrize(\"name, flag\", [",
        "explanation": "Declares named parameterized cases."
      },
      {
        "line": 95,
        "code": "(\"blank.pdf\", \"no_text\"),",
        "explanation": "Adds the blank PDF case."
      },
      {
        "line": 96,
        "code": "(\"empty.docx\", \"no_text\"),",
        "explanation": "Adds the empty DOCX case."
      },
      {
        "line": 97,
        "code": "(\"scanned.pdf\", \"image_only_or_scanned\"),",
        "explanation": "Adds the scanned PDF case."
      },
      {
        "line": 98,
        "code": "(\"corrupt.pdf\", \"unreadable_or_encrypted\"),",
        "explanation": "Adds the corrupt PDF case."
      },
      {
        "line": 99,
        "code": "(\"corrupt.docx\", \"unreadable_or_encrypted\"),",
        "explanation": "Adds the corrupt DOCX case."
      },
      {
        "line": 100,
        "code": "(\"missing.pdf\", \"unreadable_or_encrypted\"),",
        "explanation": "Adds the missing PDF case."
      }
    ],
    "interview": {
      "question": "Why parameterize these input cases?",
      "answer": "Each scenario runs the same assertions independently, while retaining its expected failure flag."
    }
  },
  "step:101": {
    "title": "Assert invalid results without guessed text",
    "overview": "Finish the failure-case table and verify each result. A malformed, absent or unextractable document must be marked invalid and must not yield invented evidence.",
    "lines": [
      {
        "line": 101,
        "code": "(\"file.txt\", \"unsupported_format\"),",
        "explanation": "Adds unsupported file format."
      },
      {
        "line": 102,
        "code": "])",
        "explanation": "Closes the parameter list."
      },
      {
        "line": 103,
        "code": "def test_invalid(corpus, name, flag):",
        "explanation": "Defines one test for each case."
      },
      {
        "line": 104,
        "code": "result = extract(corpus / name)",
        "explanation": "Extracts the selected file."
      },
      {
        "line": 105,
        "code": "assert result.status == \"invalid\"",
        "explanation": "Requires invalid status."
      },
      {
        "line": 106,
        "code": "assert flag in result.flags",
        "explanation": "Checks the expected failure flag."
      },
      {
        "line": 107,
        "code": "assert not any(unit.text for unit in result.units)",
        "explanation": "Ensures no usable text was fabricated."
      }
    ],
    "interview": {
      "question": "What does the invalid-case test forbid?",
      "answer": "Any nonempty extracted evidence for these controlled invalid fixtures."
    }
  },
  "step:102": {
    "title": "Prevent corpus overwrite",
    "overview": "Failure handling covers existing files and invalid documents. Verify that trying to generate into an existing corpus folder fails rather than overwriting previously generated resume files.",
    "lines": [
      {
        "line": 110,
        "code": "def test_generate_no_overwrite(corpus):",
        "explanation": "Defines the overwrite protection test."
      },
      {
        "line": 111,
        "code": "with pytest.raises(FileExistsError):",
        "explanation": "Expects the existing-directory exception."
      },
      {
        "line": 112,
        "code": "generate(ROOT / \"data/profiles.tsv\", corpus)",
        "explanation": "Attempts generation into the existing corpus."
      }
    ],
    "interview": {
      "question": "What exception should repeated corpus generation raise?",
      "answer": "FileExistsError because the generator insists on an unused output directory."
    }
  },
  "step:103": {
    "title": "Reject untrusted filename identifiers",
    "overview": "One final safety test changes a synthetic profile identifier into a parent-directory path. Verify that input validation stops the generator before it creates an output folder.",
    "lines": [
      {
        "line": 115,
        "code": "def test_reject_unsafe_id(tmp_path):",
        "explanation": "Defines the unsafe identifier test."
      },
      {
        "line": 116,
        "code": "source = tmp_path / \"bad.tsv\"",
        "explanation": "Creates a temporary input path."
      },
      {
        "line": 117,
        "code": "text = (ROOT / \"data/profiles.tsv\").read_text()",
        "explanation": "Reads the original fixture."
      },
      {
        "line": 118,
        "code": "source.write_text(text.replace(\"R01\", \"../escape\"))",
        "explanation": "Replaces one ID with a traversal-like value."
      },
      {
        "line": 119,
        "code": "output = tmp_path / \"safe\"",
        "explanation": "Defines a safe destination."
      },
      {
        "line": 120,
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects input validation failure."
      },
      {
        "line": 121,
        "code": "generate(source, output)",
        "explanation": "Calls the generator with the bad record."
      },
      {
        "line": 122,
        "code": "assert not output.exists()",
        "explanation": "Verifies no output directory was created."
      }
    ],
    "interview": {
      "question": "Why test an identifier containing ../?",
      "answer": "It could escape the intended destination if directly inserted into an output path."
    }
  },
  "step:104": {
    "title": "Import and prepare the real upstream contract test",
    "overview": "The extractor relies on the earlier page reader rather than a mock or copied implementation. Import that public function and prepare a real PDF for comparison.",
    "lines": [
      {
        "line": 125,
        "code": "def test_upstream_page_contract(corpus):",
        "explanation": "Defines the upstream contract test."
      },
      {
        "line": 126,
        "code": "from page_ingest.extract import extract_pages",
        "explanation": "Imports the real prior page extraction function."
      },
      {
        "line": 127,
        "code": "from pypdf import PdfReader",
        "explanation": "Imports PdfReader for the same fixture."
      }
    ],
    "interview": {
      "question": "What does this integration test import?",
      "answer": "The actual installed page_ingest.extract.extract_pages function from the Day 02 package."
    }
  },
  "step:105": {
    "title": "Verify upstream raw evidence and physical page IDs",
    "overview": "Call the upstream reader and our resume adapter on the identical multi-page file. Verify that both raw strings and physical page identities agree without any fabricated text.",
    "lines": [
      {
        "line": 129,
        "code": "path = corpus / \"R03.pdf\"",
        "explanation": "Selects the multi-page synthetic PDF."
      },
      {
        "line": 130,
        "code": "upstream = extract_pages(path.name, PdfReader(path, strict=True))",
        "explanation": "Calls the real prior package on that PDF."
      },
      {
        "line": 131,
        "code": "result = extract(path)",
        "explanation": "Reads the same PDF through our adapter."
      },
      {
        "line": 132,
        "code": "assert [unit.raw for unit in result.units] == [row.raw_text for row in upstream]",
        "explanation": "Compares every original raw string."
      },
      {
        "line": 133,
        "code": "assert [unit.locator for unit in result.units] == [f\"page:{row.page}\" for row in upstream]",
        "explanation": "Compares physical page locators against upstream records."
      }
    ],
    "interview": {
      "question": "How do we verify the adapter preserves upstream provenance?",
      "answer": "Compare every raw string and physical page number against the actual upstream records."
    }
  },
  "step:106": {
    "title": "Run the real automated tests",
    "overview": "All fixture and failure checks are in place. Run pytest in the locked environment to verify text extraction, corpus counts, evidence provenance and safe generation together.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the actual automated Python test cases."
      }
    ],
    "interview": {
      "question": "What does a passing test suite establish here?",
      "answer": "It verifies the tested synthetic document behaviors, not all real-world layouts or downstream model performance."
    }
  },
  "intro": {
    "title": "Introduction — turn local resumes into evidence",
    "intro": "Build a local Python tool that generates 20 fictional resumes and extracts PDF and DOCX text with traceable page, paragraph and table evidence. Flag scanned, blank, corrupt and layout-sensitive documents instead of guessing text.",
    "sections": [
      {
        "title": "What we build",
        "text": "A reproducible synthetic resume corpus, two fictional JDs, separate reference labels and a CLI that emits evidence-bearing JSON."
      },
      {
        "title": "Why provenance matters",
        "text": "Preserve the original extracted text beside its cleaned version and location. Later structured extractors can verify their evidence rather than guessing facts."
      },
      {
        "title": "Prerequisites and limitations",
        "text": "Python 3.12, uv, Bash or Git Bash. Reuse D01-M21 package and D01-M22 typed-record concepts. Clone the full repository; D02-M02 page-aware ingestion 0.1.0 is now available and reused via uv sibling dependencies (commit a8e581c). Initial installation uses the package registry; extraction stays local. No API keys or OCR. The browser is a static source replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Create a locked Python package. → Author synthetic profiles, job descriptions and independent reference labels. → Generate normal PDF/DOCX and failure fixtures. → Extract and normalize text with stable evidence locators. → Run installed CLI and verify the real files and automated tests."
      },
      {
        "title": "Quick check",
        "text": "Why keep the raw evidence as well as normalized text?"
      }
    ],
    "interview": {
      "question": "Why extract text before extracting structured profile fields?",
      "answer": "The document text supplies evidence for later structured validation; images and unreadable files cannot be treated as verified text."
    }
  },
  "step:107": {
    "title": "Your finished local resume extractor",
    "overview": "You have built the real local corpus and extracted evidence from PDF and Word fixtures. The recorded outputs show which documents need review or cannot be read.",
    "lines": [],
    "interview": {
      "question": "What does the completed extractor not do?",
      "answer": "It does not perform OCR, send data to a model, or score candidates."
    }
  },
  "step:108": {
    "title": "Learning and confidence checklist",
    "overview": "Review the specific skills independently before starting local contact separation in the next lesson. Return to the linked step whenever you cannot reproduce the concept.",
    "lines": [],
    "interview": {
      "question": "What must happen before sending any authorized resume text to a model?",
      "answer": "Separate identifying contact information and verify the anonymized scoring view in the next project."
    },
    "review": true
  }
};
