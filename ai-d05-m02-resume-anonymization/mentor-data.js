window.MINI_MENTOR={
  "step:1": {
    "title": "Locate your practice checkout",
    "overview": "Begin in the root of your practice Mini-Projects checkout. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "pwd",
        "explanation": "It prints your current working directory."
      }
    ],
    "interview": {
      "question": "What does pwd display?",
      "answer": "It prints your current working directory."
    }
  },
  "step:2": {
    "title": "Create the project folder",
    "overview": "Prepare a separate location for this mini-project. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "mkdir -p ai-d05-m02-resume-anonymization/project",
        "explanation": "It keeps the previous extractor and lesson unchanged."
      }
    ],
    "interview": {
      "question": "Why use a separate folder?",
      "answer": "It keeps the previous extractor and lesson unchanged."
    }
  },
  "step:3": {
    "title": "Enter the project folder",
    "overview": "Move into the new project while keeping sibling packages accessible. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "cd ai-d05-m02-resume-anonymization/project",
        "explanation": "It changes the shell working directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "It changes the shell working directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Confirm the interpreter matches the supported Python version. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "python --version",
        "explanation": "The package supports Python 3.12."
      }
    ],
    "interview": {
      "question": "Which Python series is required?",
      "answer": "The package supports Python 3.12."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Confirm the package manager is available before resolving dependencies. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "uv --version",
        "explanation": "It installs the exact dependency versions from a lockfile."
      }
    ],
    "interview": {
      "question": "Why use uv here?",
      "answer": "It installs the exact dependency versions from a lockfile."
    }
  },
  "step:6": {
    "title": "Inspect the empty workspace",
    "overview": "List the new directory before adding files. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "ls -a",
        "explanation": "It includes names beginning with a dot."
      }
    ],
    "interview": {
      "question": "What does ls -a include?",
      "answer": "It includes names beginning with a dot."
    }
  },
  "step:7": {
    "title": "Create pyproject.toml",
    "overview": "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "touch pyproject.toml",
        "explanation": "It shows the real empty file before code is added."
      }
    ],
    "interview": {
      "question": "Why create pyproject.toml before editing?",
      "answer": "It shows the real empty file before code is added."
    }
  },
  "step:8": {
    "title": "Select the package builder",
    "overview": "Pin the same build backend used by the earlier Python lesson. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Starts the build configuration."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects its package builder."
      }
    ],
    "interview": {
      "question": "What is a build backend?",
      "answer": "It turns source code into an installable package."
    }
  },
  "step:9": {
    "title": "Pin the reader dependency",
    "overview": "Name our package and depend on the actual prior resume reader. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Starts project metadata."
      },
      {
        "line": 6,
        "code": "name = \"resume-privacy\"",
        "explanation": "Names the installable package."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Sets our initial interface version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "line": 9,
        "code": "dependencies = [\"resume-extract==0.1.0\"]",
        "explanation": "Pins the real Day 05 reader."
      }
    ],
    "interview": {
      "question": "Why pin resume-extract?",
      "answer": "It preserves the 0.1.0 extraction contract we tested."
    }
  },
  "step:10": {
    "title": "Register a command",
    "overview": "Expose one local command for a privacy preview. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 11,
        "code": "[project.scripts]",
        "explanation": "Starts the entry-point table."
      },
      {
        "line": 12,
        "code": "resume-privacy = \"resume_privacy.cli:main\"",
        "explanation": "Maps the command name to a Python function."
      }
    ],
    "interview": {
      "question": "What happens when resume-privacy runs?",
      "answer": "The installed command invokes cli.main."
    }
  },
  "step:11": {
    "title": "Find packages under src",
    "overview": "Use the established modular Python source layout. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 14,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts the setuptools package search."
      },
      {
        "line": 15,
        "code": "where = [\"src\"]",
        "explanation": "Searches in the src directory."
      }
    ],
    "interview": {
      "question": "Why place packages under src?",
      "answer": "It separates importable code from tests and configuration."
    }
  },
  "step:12": {
    "title": "Resolve sibling packages",
    "overview": "Locate the existing editable packages without copying their code. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 17,
        "code": "[tool.uv.sources]",
        "explanation": "Starts uv source overrides."
      },
      {
        "line": 18,
        "code": "resume-extract = { path = \"../../ai-d05-m01-resume-dataset-extractor/project\", editable = true }",
        "explanation": "Points to D05-M01’s actual package."
      },
      {
        "line": 19,
        "code": "page-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }",
        "explanation": "Points to the original page reader."
      },
      {
        "line": 20,
        "code": "corpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }",
        "explanation": "Points to its corpus dependency."
      }
    ],
    "interview": {
      "question": "Why include the Day 02 paths?",
      "answer": "They resolve the resume reader’s transitive local dependencies."
    }
  },
  "step:13": {
    "title": "Pin the test dependency",
    "overview": "Add the test runner only to the development dependency group. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 22,
        "code": "[dependency-groups]",
        "explanation": "Starts dependency groups."
      },
      {
        "line": 23,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the test runner version."
      }
    ],
    "interview": {
      "question": "Why is pytest a development dependency?",
      "answer": "It verifies the implementation but is not needed to preview resumes."
    }
  },
  "step:14": {
    "title": "Create the Python package directory",
    "overview": "Prepare the importable local package named resume_privacy. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "mkdir -p src/resume_privacy",
        "explanation": "It creates missing directories including parents."
      }
    ],
    "interview": {
      "question": "What does mkdir -p do?",
      "answer": "It creates missing directories including parents."
    }
  },
  "step:15": {
    "title": "Create __init__.py",
    "overview": "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "touch src/resume_privacy/__init__.py",
        "explanation": "It shows the real empty file before code is added."
      }
    ],
    "interview": {
      "question": "Why create __init__.py before editing?",
      "answer": "It shows the real empty file before code is added."
    }
  },
  "step:16": {
    "title": "Record the package version",
    "overview": "Mark the small public contract with its initial version identifier. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Stores the public package version."
      }
    ],
    "interview": {
      "question": "What does __version__ communicate?",
      "answer": "It identifies the installed package release."
    }
  },
  "step:17": {
    "title": "Create models.py",
    "overview": "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "touch src/resume_privacy/models.py",
        "explanation": "It shows the real empty file before code is added."
      }
    ],
    "interview": {
      "question": "Why create models.py before editing?",
      "answer": "It shows the real empty file before code is added."
    }
  },
  "step:18": {
    "title": "Import dataclass",
    "overview": "Choose a standard-library way to group typed fields into records. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 1,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the record decorator."
      }
    ],
    "interview": {
      "question": "What is a dataclass?",
      "answer": "A class for named data fields with generated initialization."
    }
  },
  "step:19": {
    "title": "Define private contact fields",
    "overview": "Separate sensitive contact details from every future evidence object. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 4,
        "code": "@dataclass(frozen=True, repr=False)",
        "explanation": "Makes a frozen record without a generated field repr."
      },
      {
        "line": 5,
        "code": "class ContactInfo:",
        "explanation": "Declares the only private contact model."
      },
      {
        "line": 6,
        "code": "names: tuple[str, ...] = ()",
        "explanation": "Stores known names as a tuple."
      },
      {
        "line": 7,
        "code": "emails: tuple[str, ...] = ()",
        "explanation": "Stores email addresses separately."
      },
      {
        "line": 8,
        "code": "phones: tuple[str, ...] = ()",
        "explanation": "Stores phone numbers separately."
      },
      {
        "line": 9,
        "code": "addresses: tuple[str, ...] = ()",
        "explanation": "Stores street addresses separately."
      }
    ],
    "interview": {
      "question": "Why disable the generated repr?",
      "answer": "It avoids showing the contact fields in ordinary debug representations."
    }
  },
  "step:20": {
    "title": "Define redacted evidence",
    "overview": "Model each sanitized text unit separately from the original raw document. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 12,
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes evidence immutable."
      },
      {
        "line": 13,
        "code": "class RedactedEvidence:",
        "explanation": "Defines the public evidence record."
      },
      {
        "line": 14,
        "code": "locator: str",
        "explanation": "Stores a stable source location."
      },
      {
        "line": 15,
        "code": "text: str",
        "explanation": "Stores only the redacted text."
      }
    ],
    "interview": {
      "question": "Why retain a locator?",
      "answer": "A later quote checker can find the same source page or paragraph."
    }
  },
  "step:21": {
    "title": "Bundle the local result",
    "overview": "Keep private data and the restricted evidence view together only in memory. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 18,
        "code": "@dataclass(frozen=True, repr=False)",
        "explanation": "Prevents field dumps in ordinary repr."
      },
      {
        "line": 19,
        "code": "class Separation:",
        "explanation": "Defines the local separation result."
      },
      {
        "line": 20,
        "code": "contact: ContactInfo",
        "explanation": "Holds the private contact record."
      },
      {
        "line": 21,
        "code": "evidence: tuple[RedactedEvidence, ...]",
        "explanation": "Holds the independently redacted units."
      },
      {
        "line": 22,
        "code": "status: str",
        "explanation": "Records whether a local review is required or blocked."
      }
    ],
    "interview": {
      "question": "Should this entire object enter a model request?",
      "answer": "No; its contact field contains private information."
    }
  },
  "step:22": {
    "title": "Create redact.py",
    "overview": "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "touch src/resume_privacy/redact.py",
        "explanation": "It shows the real empty file before code is added."
      }
    ],
    "interview": {
      "question": "Why create redact.py before editing?",
      "answer": "It shows the real empty file before code is added."
    }
  },
  "step:23": {
    "title": "Import the upstream contract",
    "overview": "Use the earlier Extraction record and our separate local records. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 1,
        "code": "import re",
        "explanation": "Imports regular expression matching."
      },
      {
        "line": 2,
        "code": "import unicodedata",
        "explanation": "Imports Unicode normalization utilities."
      },
      {
        "line": 3,
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass conversion to dictionaries."
      },
      {
        "line": 5,
        "code": "from resume_extract.extract import Extraction",
        "explanation": "Imports the actual prior extraction type."
      },
      {
        "line": 6,
        "code": "from .models import ContactInfo, RedactedEvidence, Separation",
        "explanation": "Imports our private and public records."
      }
    ],
    "interview": {
      "question": "Why import Extraction rather than redefine it?",
      "answer": "It keeps the implementation compatible with D05-M01."
    }
  },
  "step:24": {
    "title": "Recognize labeled contact details",
    "overview": "Compile reusable text patterns for common contact fields and links. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 9,
        "code": "CONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)",
        "explanation": "Matches labeled contact lines and captures their values."
      },
      {
        "line": 10,
        "code": "EMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)",
        "explanation": "Recognizes a conventional email address."
      },
      {
        "line": 11,
        "code": "PHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")",
        "explanation": "Recognizes a possible telephone sequence."
      },
      {
        "line": 12,
        "code": "LINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)",
        "explanation": "Recognizes common web and profile URLs."
      }
    ],
    "interview": {
      "question": "What is a regular expression?",
      "answer": "A pattern for finding text that matches a defined shape."
    }
  },
  "step:25": {
    "title": "Recognize identity and education",
    "overview": "Identify gendered wording and education years without deleting role dates. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 13,
        "code": "IDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)",
        "explanation": "Matches common gendered pronouns and honorifics."
      },
      {
        "line": 14,
        "code": "DROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)",
        "explanation": "Recognizes private demographic, photo and graduation headings."
      },
      {
        "line": 15,
        "code": "EDUCATION = re.compile(r\"^education\\s*:\", re.I)",
        "explanation": "Recognizes a labelled education line."
      },
      {
        "line": 16,
        "code": "YEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")",
        "explanation": "Matches education years and optional month/day components."
      },
      {
        "line": 17,
        "code": "ISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")",
        "explanation": "Recognizes full ISO-style dates for the phone exception."
      }
    ],
    "interview": {
      "question": "Why use a separate education pattern?",
      "answer": "Graduation dates should be hidden while work dates remain useful."
    }
  },
  "step:26": {
    "title": "Allow only known source shapes",
    "overview": "Restrict evidence lines and source pointers to the supported document format. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 18,
        "code": "PUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)",
        "explanation": "Allows known career labels or bullet lines."
      },
      {
        "line": 19,
        "code": "LOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")",
        "explanation": "Allows numeric page, paragraph and table locators."
      },
      {
        "line": 20,
        "code": "SYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")",
        "explanation": "Recognizes the previous synthetic corpus header."
      }
    ],
    "interview": {
      "question": "What happens to an unknown line?",
      "answer": "The full preview is blocked rather than forwarding it."
    }
  },
  "step:27": {
    "title": "Distinguish phones from dates",
    "overview": "Filter broad phone patterns by digit count and exclude full role dates. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 23,
        "code": "def phone_matches(text: str) -> list[str]:",
        "explanation": "Defines the phone candidate helper."
      },
      {
        "line": 24,
        "code": "return [m.group() for m in PHONE.finditer(text)",
        "explanation": "Collects matches in the original text."
      },
      {
        "line": 25,
        "code": "if 7 <= sum(c.isdigit() for c in m.group()) <= 15",
        "explanation": "Accepts plausible telephone digit counts."
      },
      {
        "line": 26,
        "code": "and not ISO_DATE.fullmatch(m.group())]",
        "explanation": "Excludes date-shaped sequences."
      }
    ],
    "interview": {
      "question": "Why exclude ISO dates?",
      "answer": "A date like 2020-01-01 resembles a phone number but is relevant experience evidence."
    }
  },
  "step:28": {
    "title": "Normalize Unicode for matching",
    "overview": "Make equivalent compatibility characters consistent before applying local text rules. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 29,
        "code": "def canonical(text: str) -> str:",
        "explanation": "Defines the normalization helper."
      },
      {
        "line": 30,
        "code": "return unicodedata.normalize(\"NFKC\", text)",
        "explanation": "Returns compatibility-normalized text."
      }
    ],
    "interview": {
      "question": "What does NFKC normalize?",
      "answer": "It converts compatible Unicode forms to a consistent representation."
    }
  },
  "step:29": {
    "title": "Collect contact fields first",
    "overview": "Scan the whole input for labelled contacts before redacting any unit. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 33,
        "code": "def collect(lines: list[str]) -> ContactInfo:",
        "explanation": "Defines a function returning the private record."
      },
      {
        "line": 34,
        "code": "fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}",
        "explanation": "Creates a list for each contact category."
      },
      {
        "line": 35,
        "code": "for line in lines:",
        "explanation": "Visits each extracted text line."
      },
      {
        "line": 36,
        "code": "entry = CONTACT.fullmatch(line)",
        "explanation": "Checks whether the whole line is a labelled contact."
      },
      {
        "line": 37,
        "code": "if entry:",
        "explanation": "Branches when a contact label was recognized."
      },
      {
        "line": 38,
        "code": "label, value = entry.groups()",
        "explanation": "Unpacks the matched label and value."
      }
    ],
    "interview": {
      "question": "Why collect all private fields first?",
      "answer": "A name can appear on one page and recur on another."
    }
  },
  "step:30": {
    "title": "Deduplicate the contact record",
    "overview": "Map field labels to their categories and gather inline contacts. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 39,
        "code": "key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",",
        "explanation": "Maps common contact labels to stored categories."
      },
      {
        "line": 40,
        "code": "\"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]",
        "explanation": "Handles mobile and address aliases."
      },
      {
        "line": 41,
        "code": "fields[key].append(value)",
        "explanation": "Adds the detected labelled value."
      },
      {
        "line": 42,
        "code": "fields[\"emails\"].extend(EMAIL.findall(line))",
        "explanation": "Collects conventional inline emails."
      },
      {
        "line": 43,
        "code": "fields[\"phones\"].extend(phone_matches(line))",
        "explanation": "Collects phone candidates."
      },
      {
        "line": 44,
        "code": "return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})",
        "explanation": "Deduplicates each list and constructs ContactInfo."
      }
    ],
    "interview": {
      "question": "Why deduplicate contact values?",
      "answer": "A repeated email should not require multiple identical redaction rules."
    }
  },
  "step:31": {
    "title": "Mask repeated known values",
    "overview": "Use collected names and contact values to redact references in allowed text. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 47,
        "code": "def replace_known(text: str, contact: ContactInfo) -> str:",
        "explanation": "Defines the helper using the private record."
      },
      {
        "line": 48,
        "code": "values = list(contact.names + contact.emails + contact.phones + contact.addresses)",
        "explanation": "Combines all known private strings."
      },
      {
        "line": 49,
        "code": "values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)",
        "explanation": "Finds constituent name words."
      },
      {
        "line": 50,
        "code": "if len(part) > 1)",
        "explanation": "Ignores one-character name components."
      },
      {
        "line": 51,
        "code": "for value in sorted(set(values), key=len, reverse=True):",
        "explanation": "Processes unique strings longest first."
      },
      {
        "line": 52,
        "code": "text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)",
        "explanation": "Replaces complete case-insensitive matches with a placeholder."
      },
      {
        "line": 53,
        "code": "return text",
        "explanation": "Returns the updated text."
      }
    ],
    "interview": {
      "question": "Why escape values before matching?",
      "answer": "Contact text may contain characters that have special meaning in regex."
    }
  },
  "step:32": {
    "title": "Mask inline identity patterns",
    "overview": "Apply contact and pronoun patterns even if the text contains no label. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 56,
        "code": "def redact_line(line: str, contact: ContactInfo) -> str:",
        "explanation": "Defines the per-line transformation."
      },
      {
        "line": 57,
        "code": "line = replace_known(line, contact)",
        "explanation": "Masks recorded private values."
      },
      {
        "line": 58,
        "code": "line = EMAIL.sub(\"[redacted]\", line)",
        "explanation": "Masks remaining conventional emails."
      },
      {
        "line": 59,
        "code": "for phone in phone_matches(line):",
        "explanation": "Visits each possible telephone number."
      },
      {
        "line": 60,
        "code": "line = line.replace(phone, \"[redacted]\")",
        "explanation": "Masks that number."
      },
      {
        "line": 61,
        "code": "line = LINK.sub(\"[redacted]\", line)",
        "explanation": "Masks recognized web links."
      },
      {
        "line": 62,
        "code": "line = IDENTITY.sub(\"[redacted]\", line)",
        "explanation": "Masks gendered pronouns and honorifics."
      }
    ],
    "interview": {
      "question": "Why replace every recognized pronoun with one placeholder?",
      "answer": "It avoids forwarding gendered wording while retaining the surrounding evidence."
    }
  },
  "step:33": {
    "title": "Remove education years selectively",
    "overview": "Limit graduation-year removal to education lines instead of deleting every date. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 63,
        "code": "if EDUCATION.match(line):",
        "explanation": "Checks whether the line is educational evidence."
      },
      {
        "line": 64,
        "code": "line = YEAR.sub(\"[redacted]\", line)",
        "explanation": "Masks matching years in that line."
      },
      {
        "line": 65,
        "code": "return line",
        "explanation": "Returns the redacted line."
      }
    ],
    "interview": {
      "question": "Which dates stay in ordinary role history?",
      "answer": "Employment start and end dates remain unless another redaction rule applies."
    }
  },
  "step:34": {
    "title": "Begin the two-pass separation",
    "overview": "Build a normalized view while preserving the stable upstream source locations. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 68,
        "code": "def separate(extraction: Extraction) -> Separation:",
        "explanation": "Defines the main boundary function."
      },
      {
        "line": 69,
        "code": "units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]",
        "explanation": "Creates normalized text lines for each evidence location."
      },
      {
        "line": 70,
        "code": "lines = [line.strip() for _, group in units for line in group if line.strip()]",
        "explanation": "Flattens nonempty lines for contact collection."
      },
      {
        "line": 71,
        "code": "contact = collect(lines)",
        "explanation": "Collects private details before filtering."
      },
      {
        "line": 72,
        "code": "if extraction.status not in {\"ok\", \"review\"}:",
        "explanation": "Checks the upstream document status."
      },
      {
        "line": 73,
        "code": "return Separation(contact, (), \"blocked\")",
        "explanation": "Returns an empty blocked view for an invalid status."
      },
      {
        "line": 74,
        "code": "evidence = []",
        "explanation": "Starts the output evidence list."
      }
    ],
    "interview": {
      "question": "Why reject an invalid extraction?",
      "answer": "An unreadable document cannot supply trustworthy evidence."
    }
  },
  "step:35": {
    "title": "Validate locations and skip headers",
    "overview": "Validate source pointers before considering text for the public view. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 75,
        "code": "for locator, group in units:",
        "explanation": "Visits each location and its text lines."
      },
      {
        "line": 76,
        "code": "if not LOCATOR.fullmatch(locator):",
        "explanation": "Validates the structural locator format."
      },
      {
        "line": 77,
        "code": "return Separation(contact, (), \"blocked\")",
        "explanation": "Blocks the entire view if the locator is unrecognized."
      },
      {
        "line": 78,
        "code": "allowed = []",
        "explanation": "Starts a list for allowed lines."
      },
      {
        "line": 79,
        "code": "for line in map(str.strip, group):",
        "explanation": "Walks stripped text lines."
      },
      {
        "line": 80,
        "code": "if not line or SYNTHETIC.fullmatch(line):",
        "explanation": "Recognizes blanks and the synthetic corpus heading."
      },
      {
        "line": 81,
        "code": "continue",
        "explanation": "Skips those lines."
      }
    ],
    "interview": {
      "question": "Why validate locators rather than copy filenames?",
      "answer": "A locator must be a structural position, not a private document identifier."
    }
  },
  "step:36": {
    "title": "Reject unsupported lines",
    "overview": "Never turn an unknown header or hidden control character into model evidence. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 82,
        "code": "if CONTACT.fullmatch(line) or DROP.match(line):",
        "explanation": "Recognizes a labelled contact or identity heading."
      },
      {
        "line": 83,
        "code": "continue",
        "explanation": "Skips those private lines."
      },
      {
        "line": 84,
        "code": "if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):",
        "explanation": "Recognizes standalone email, telephone or link lines."
      },
      {
        "line": 85,
        "code": "continue",
        "explanation": "Skips standalone contact lines."
      },
      {
        "line": 86,
        "code": "if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):",
        "explanation": "Checks allowed labels and hidden control characters."
      },
      {
        "line": 87,
        "code": "return Separation(contact, (), \"blocked\")",
        "explanation": "Blocks all evidence if a check fails."
      },
      {
        "line": 88,
        "code": "if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):",
        "explanation": "Looks for inline identity-related wording."
      },
      {
        "line": 89,
        "code": "continue",
        "explanation": "Skips that sensitive line."
      }
    ],
    "interview": {
      "question": "What does fail closed mean here?",
      "answer": "If a line is outside the supported rules, the preview has no evidence."
    }
  },
  "step:37": {
    "title": "Create the redacted evidence view",
    "overview": "Store only transformed text and require review even when patterns succeed. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 90,
        "code": "clean = redact_line(line, contact)",
        "explanation": "Redacts the current line using the collected contacts."
      },
      {
        "line": 91,
        "code": "allowed.append(clean)",
        "explanation": "Retains the sanitized line locally."
      },
      {
        "line": 92,
        "code": "if allowed:",
        "explanation": "Checks that the unit contains allowed text."
      },
      {
        "line": 93,
        "code": "evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))",
        "explanation": "Keeps its locator and joins its sanitized lines."
      },
      {
        "line": 94,
        "code": "if not evidence:",
        "explanation": "Checks whether all units were empty."
      },
      {
        "line": 95,
        "code": "return Separation(contact, (), \"blocked\")",
        "explanation": "Returns blocked when no evidence remains."
      },
      {
        "line": 96,
        "code": "return Separation(contact, tuple(evidence), \"review_required\")",
        "explanation": "Returns a nonapproved local result with review required."
      }
    ],
    "interview": {
      "question": "Does review_required mean the text is safe to send?",
      "answer": "No, a person must inspect it for residual identifying details."
    }
  },
  "step:38": {
    "title": "Build a restricted preview",
    "overview": "Serialize only the status and redacted evidence, not the whole local record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 99,
        "code": "def preview(result: Separation) -> dict:",
        "explanation": "Defines the preview interface."
      },
      {
        "line": 100,
        "code": "return {\"status\": result.status, \"evidence\": [asdict(item) for item in result.evidence]}",
        "explanation": "Builds an explicit dictionary of permitted output fields."
      }
    ],
    "interview": {
      "question": "Why not call asdict on Separation?",
      "answer": "That would include its private contact fields."
    }
  },
  "step:39": {
    "title": "Require local review before export",
    "overview": "Expose a separate approval-gated payload for later model integration. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 103,
        "code": "def approved_payload(result: Separation, *, reviewed: bool = False) -> dict:",
        "explanation": "Defines the export with approval defaulting to false."
      },
      {
        "line": 104,
        "code": "if result.status != \"review_required\" or reviewed is not True:",
        "explanation": "Rejects blocked or unapproved input."
      },
      {
        "line": 105,
        "code": "raise ValueError(\"Local privacy review required.\")",
        "explanation": "Raises a fixed message that contains no private content."
      },
      {
        "line": 106,
        "code": "return {\"evidence\": [asdict(item) for item in result.evidence]}",
        "explanation": "Serializes only the evidence list."
      }
    ],
    "interview": {
      "question": "What happens if reviewed is omitted?",
      "answer": "A ValueError prevents creation of the downstream payload."
    }
  },
  "step:40": {
    "title": "Check a quote at its locator",
    "overview": "Validate a later claim against the exact sanitized evidence text. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 109,
        "code": "def quote_exists(payload: dict, locator: str, quote: str) -> bool:",
        "explanation": "Defines the evidence quote checker."
      },
      {
        "line": 110,
        "code": "return bool(quote.strip()) and any(",
        "explanation": "Rejects blank quotes and starts an any-match search."
      },
      {
        "line": 111,
        "code": "item[\"locator\"] == locator and quote in item[\"text\"]",
        "explanation": "Checks locator equality and exact text membership."
      },
      {
        "line": 112,
        "code": "for item in payload[\"evidence\"]",
        "explanation": "Visits the payload evidence items."
      },
      {
        "line": 113,
        "code": ")",
        "explanation": "Closes the expression."
      }
    ],
    "interview": {
      "question": "Why check both locator and substring?",
      "answer": "The quote must exist in the correct redacted source unit."
    }
  },
  "step:41": {
    "title": "Create demo.py",
    "overview": "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "touch src/resume_privacy/demo.py",
        "explanation": "It shows the real empty file before code is added."
      }
    ],
    "interview": {
      "question": "Why create demo.py before editing?",
      "answer": "It shows the real empty file before code is added."
    }
  },
  "step:42": {
    "title": "Reuse the real fixture writers",
    "overview": "Generate contact-bearing documents with the already tested fixture code. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 1,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path objects."
      },
      {
        "line": 3,
        "code": "from resume_extract.fixtures import write_docx, write_pdf",
        "explanation": "Imports the earlier PDF and DOCX writers."
      }
    ],
    "interview": {
      "question": "Why reuse the fixture writers?",
      "answer": "They create real readable PDF and DOCX documents without duplicating generation logic."
    }
  },
  "step:43": {
    "title": "Author fictional private data",
    "overview": "Use a fully fictional identity to demonstrate what stays local. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 6,
        "code": "LINES = [",
        "explanation": "Begins the example text lines."
      },
      {
        "line": 7,
        "code": "\"Name: Avery Example\",",
        "explanation": "Adds a fictional name."
      },
      {
        "line": 8,
        "code": "\"Email: avery@example.invalid\",",
        "explanation": "Adds a fictional email."
      },
      {
        "line": 9,
        "code": "\"Phone: +1 (512) 555-0100\",",
        "explanation": "Adds a fictional phone."
      },
      {
        "line": 10,
        "code": "\"Address: 42 Fiction Lane\",",
        "explanation": "Adds a fictional address."
      },
      {
        "line": 11,
        "code": "\"Pronouns: she/her\",",
        "explanation": "Adds gendered pronouns to remove."
      },
      {
        "line": 12,
        "code": "\"Photo: portrait of a woman\",",
        "explanation": "Adds a fictional photo description."
      },
      {
        "line": 13,
        "code": "\"Title: Python Developer\",",
        "explanation": "Adds job title evidence."
      }
    ],
    "interview": {
      "question": "Why use example.invalid for email?",
      "answer": "It identifies a non-real example address rather than a contactable person."
    }
  },
  "step:44": {
    "title": "Add career evidence",
    "overview": "Add ordinary role dates, skills and repeated identity references to test filtering. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 14,
        "code": "\"Company: Demo Studio\",",
        "explanation": "Adds a synthetic company."
      },
      {
        "line": 15,
        "code": "\"Dates: 2022-01 to 2025-06\",",
        "explanation": "Adds relevant employment dates."
      },
      {
        "line": 16,
        "code": "\"Skills: Python, SQL\",",
        "explanation": "Adds job-related skills."
      },
      {
        "line": 17,
        "code": "\"Education: Demo College, 2019\",",
        "explanation": "Adds education and a year to redact."
      },
      {
        "line": 18,
        "code": "\"- She built an inventory tool.\",",
        "explanation": "Adds pronoun-bearing career evidence."
      },
      {
        "line": 19,
        "code": "\"- Contact avery@example.invalid for details.\",",
        "explanation": "Adds a repeated email in a bullet."
      },
      {
        "line": 20,
        "code": "]",
        "explanation": "Closes the controlled fixture list."
      }
    ],
    "interview": {
      "question": "Which evidence should survive?",
      "answer": "Career dates, title, skills and the nonidentifying portion of bullets."
    }
  },
  "step:45": {
    "title": "Generate a real or blocked fixture",
    "overview": "Create an actual document in the requested format and optionally insert unknown text. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 23,
        "code": "def make_demo(path: Path, blocked: bool = False) -> None:",
        "explanation": "Defines the fixture generator."
      },
      {
        "line": 24,
        "code": "lines = LINES + ([\"Unrecognized private heading\"] if blocked else [])",
        "explanation": "Optionally adds an unknown private heading."
      },
      {
        "line": 25,
        "code": "if path.suffix == \".pdf\":",
        "explanation": "Checks for the PDF extension."
      },
      {
        "line": 26,
        "code": "write_pdf(path, lines)",
        "explanation": "Writes a PDF using upstream code."
      },
      {
        "line": 27,
        "code": "else:",
        "explanation": "Handles the other supported extension."
      },
      {
        "line": 28,
        "code": "write_docx(path, lines)",
        "explanation": "Writes a Word document using upstream code."
      }
    ],
    "interview": {
      "question": "How does the blocked demo differ?",
      "answer": "It includes an unsupported heading, triggering fail-closed behavior."
    }
  },
  "step:46": {
    "title": "Create cli.py",
    "overview": "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "touch src/resume_privacy/cli.py",
        "explanation": "It shows the real empty file before code is added."
      }
    ],
    "interview": {
      "question": "Why create cli.py before editing?",
      "answer": "It shows the real empty file before code is added."
    }
  },
  "step:47": {
    "title": "Import CLI and privacy utilities",
    "overview": "Prepare argument parsing, temporary files, JSON output and controlled diagnostics. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports command argument parsing."
      },
      {
        "line": 2,
        "code": "import contextlib",
        "explanation": "Imports context managers."
      },
      {
        "line": 3,
        "code": "import io",
        "explanation": "Imports in-memory text streams."
      },
      {
        "line": 4,
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "line": 5,
        "code": "import logging",
        "explanation": "Imports Python logging."
      },
      {
        "line": 6,
        "code": "from pathlib import Path",
        "explanation": "Imports path objects."
      },
      {
        "line": 7,
        "code": "from tempfile import TemporaryDirectory",
        "explanation": "Imports automatically cleaned temporary directories."
      }
    ],
    "interview": {
      "question": "Why use a temporary directory?",
      "answer": "Synthetic demonstration files can be removed automatically after reading."
    }
  },
  "step:48": {
    "title": "Connect the local pipeline",
    "overview": "Connect the previous extractor to the new privacy boundary. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 9,
        "code": "from resume_extract.extract import extract",
        "explanation": "Imports the actual reader."
      },
      {
        "line": 10,
        "code": "from .demo import make_demo",
        "explanation": "Imports the synthetic generator."
      },
      {
        "line": 11,
        "code": "from .redact import preview, separate",
        "explanation": "Imports the restricted preview functions."
      }
    ],
    "interview": {
      "question": "Where does text enter our CLI?",
      "answer": "The reused extract function reads the local fixture or supplied file."
    }
  },
  "step:49": {
    "title": "Avoid echoing invalid arguments",
    "overview": "Replace default parser errors with a fixed message to avoid echoing names. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 14,
        "code": "class PrivateParser(argparse.ArgumentParser):",
        "explanation": "Extends the standard parser class."
      },
      {
        "line": 15,
        "code": "def error(self, message):",
        "explanation": "Overrides its error behavior."
      },
      {
        "line": 16,
        "code": "self.exit(2, \"Invalid command. Use --help.\\n\")",
        "explanation": "Returns an exit code and fixed message."
      }
    ],
    "interview": {
      "question": "Why not display the parser’s original error?",
      "answer": "It can include a private filename or user-supplied argument."
    }
  },
  "step:50": {
    "title": "Read documents without raw diagnostics",
    "overview": "Prevent extractor messages from appearing in the single-process CLI output. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 19,
        "code": "def inspect(path: Path) -> dict:",
        "explanation": "Defines a local file inspection function."
      },
      {
        "line": 20,
        "code": "# Suppress extractor diagnostics that may include private paths or text.",
        "explanation": "Explains the sensitive diagnostics boundary."
      },
      {
        "line": 21,
        "code": "previous = logging.root.manager.disable",
        "explanation": "Remembers the previous logging level."
      },
      {
        "line": 22,
        "code": "try:",
        "explanation": "Begins the protected extraction attempt."
      },
      {
        "line": 23,
        "code": "logging.disable(logging.CRITICAL)",
        "explanation": "Temporarily disables logging."
      },
      {
        "line": 24,
        "code": "with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):",
        "explanation": "Redirects upstream stdout and stderr to memory."
      },
      {
        "line": 25,
        "code": "result = separate(extract(path))",
        "explanation": "Calls the earlier extractor and new separator."
      }
    ],
    "interview": {
      "question": "Why suppress extractor diagnostics during parsing?",
      "answer": "An error can contain original file paths or document fragments."
    }
  },
  "step:51": {
    "title": "Return only bounded errors",
    "overview": "Convert unexpected extraction errors to fixed status and restore logging afterward. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 26,
        "code": "except Exception:",
        "explanation": "Catches extraction or separation exceptions."
      },
      {
        "line": 27,
        "code": "return {\"status\": \"blocked\", \"evidence\": []}",
        "explanation": "Returns an empty blocked view."
      },
      {
        "line": 28,
        "code": "finally:",
        "explanation": "Runs cleanup after success or failure."
      },
      {
        "line": 29,
        "code": "logging.disable(previous)",
        "explanation": "Restores logging’s earlier state."
      },
      {
        "line": 30,
        "code": "return preview(result)",
        "explanation": "Returns the restricted preview."
      }
    ],
    "interview": {
      "question": "Why restore logging in finally?",
      "answer": "The original setting must return even when extraction raises an exception."
    }
  },
  "step:52": {
    "title": "Define local CLI subcommands",
    "overview": "Provide preview and synthetic demo commands without adding a model client. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 33,
        "code": "def main() -> int:",
        "explanation": "Defines the installed entry function."
      },
      {
        "line": 34,
        "code": "parser = PrivateParser(description=\"Local resume privacy preview; never sends data.\")",
        "explanation": "Creates the privacy-safe argument parser."
      },
      {
        "line": 35,
        "code": "sub = parser.add_subparsers(dest=\"command\", required=True)",
        "explanation": "Requires a subcommand."
      },
      {
        "line": 36,
        "code": "file = sub.add_parser(\"preview\")",
        "explanation": "Creates local file preview."
      },
      {
        "line": 37,
        "code": "file.add_argument(\"path\", type=Path)",
        "explanation": "Accepts its local path."
      },
      {
        "line": 38,
        "code": "demo = sub.add_parser(\"demo\")",
        "explanation": "Creates the synthetic demo command."
      },
      {
        "line": 39,
        "code": "demo.add_argument(\"format\", choices=[\"pdf\", \"docx\", \"blocked\"])",
        "explanation": "Restricts demo formats to known choices."
      },
      {
        "line": 40,
        "code": "args = parser.parse_args()",
        "explanation": "Parses command arguments."
      }
    ],
    "interview": {
      "question": "What does the demo subcommand accept?",
      "answer": "PDF, DOCX or a deliberately blocked synthetic document."
    }
  },
  "step:53": {
    "title": "Choose the source document",
    "overview": "Inspect an authorized supplied file or generate a temporary synthetic example. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 41,
        "code": "if args.command == \"preview\":",
        "explanation": "Checks for local preview mode."
      },
      {
        "line": 42,
        "code": "output = inspect(args.path)",
        "explanation": "Inspects the specified local path."
      },
      {
        "line": 43,
        "code": "else:",
        "explanation": "Handles synthetic demo mode."
      },
      {
        "line": 44,
        "code": "with TemporaryDirectory() as folder:",
        "explanation": "Creates a temporary directory."
      },
      {
        "line": 45,
        "code": "suffix = \"pdf\" if args.format == \"pdf\" else \"docx\"",
        "explanation": "Chooses PDF or DOCX extension."
      },
      {
        "line": 46,
        "code": "path = Path(folder) / f\"fixture.{suffix}\"",
        "explanation": "Constructs a generic filename."
      },
      {
        "line": 47,
        "code": "make_demo(path, blocked=args.format == \"blocked\")",
        "explanation": "Generates the fictional document."
      },
      {
        "line": 48,
        "code": "output = inspect(path)",
        "explanation": "Inspects it through the same pipeline."
      }
    ],
    "interview": {
      "question": "Why not save demos permanently?",
      "answer": "Temporary fixtures keep the workspace free of unintended document copies."
    }
  },
  "step:54": {
    "title": "Emit safe status and JSON",
    "overview": "Print the restricted view and a fixed diagnostic without exporting private records. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 49,
        "code": "print(json.dumps(output, indent=2, ensure_ascii=False))",
        "explanation": "Prints formatted JSON from the restricted output."
      },
      {
        "line": 50,
        "code": "logging.warning(\"Local preview status: %s\", output[\"status\"])",
        "explanation": "Logs only the fixed result status."
      },
      {
        "line": 51,
        "code": "return 1 if output[\"status\"] == \"blocked\" else 0",
        "explanation": "Returns a meaningful exit code."
      },
      {
        "line": 54,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether the module runs directly."
      },
      {
        "line": 55,
        "code": "raise SystemExit(main())",
        "explanation": "Exits with the main function’s code."
      }
    ],
    "interview": {
      "question": "What exit status indicates a blocked preview?",
      "answer": "Exit code 1 indicates that the view was withheld."
    }
  },
  "step:55": {
    "title": "Install the pinned package",
    "overview": "Install both this package and its versioned sibling dependencies. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "uv sync --locked --python 3.12",
        "explanation": "It refuses to silently change the supplied lockfile."
      }
    ],
    "interview": {
      "question": "What does --locked enforce?",
      "answer": "It refuses to silently change the supplied lockfile."
    }
  },
  "step:56": {
    "title": "Inspect the package configuration",
    "overview": "Read the actual local dependency and entry-point configuration. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "cat pyproject.toml",
        "explanation": "It prints the file’s contents to the terminal."
      }
    ],
    "interview": {
      "question": "What does cat do with a file?",
      "answer": "It prints the file’s contents to the terminal."
    }
  },
  "step:57": {
    "title": "Find the Python source files",
    "overview": "Inspect the real source hierarchy before running the examples. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "find src -name \"*.py\"",
        "explanation": "It searches beneath the specified directory for matching names."
      }
    ],
    "interview": {
      "question": "What does find search recursively?",
      "answer": "It searches beneath the specified directory for matching names."
    }
  },
  "step:58": {
    "title": "Preview a contact-bearing PDF",
    "overview": "Run the installed command against a real, generated fictional document. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "uv run --locked resume-privacy demo pdf",
        "explanation": "Only redacted evidence and review status."
      }
    ],
    "interview": {
      "question": "What does the pdf demo return?",
      "answer": "Only redacted evidence and review status."
    }
  },
  "step:59": {
    "title": "Preview contact-bearing Word paragraphs",
    "overview": "Run the installed command against a real, generated fictional document. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "uv run --locked resume-privacy demo docx",
        "explanation": "Only redacted evidence and review status."
      }
    ],
    "interview": {
      "question": "What does the docx demo return?",
      "answer": "Only redacted evidence and review status."
    }
  },
  "step:60": {
    "title": "Withhold an unsupported document",
    "overview": "Run the installed command against a real, generated fictional document. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "uv run --locked resume-privacy demo blocked",
        "explanation": "A blocked status and empty evidence."
      }
    ],
    "interview": {
      "question": "What does the blocked demo return?",
      "answer": "A blocked status and empty evidence."
    }
  },
  "step:61": {
    "title": "Create a tests directory",
    "overview": "Prepare a separate directory for the project’s automated checks. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "mkdir -p tests",
        "explanation": "Tests verify the package without becoming public application modules."
      }
    ],
    "interview": {
      "question": "Why keep tests outside src?",
      "answer": "Tests verify the package without becoming public application modules."
    }
  },
  "step:62": {
    "title": "Create test_privacy.py",
    "overview": "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "touch tests/test_privacy.py",
        "explanation": "It shows the real empty file before code is added."
      }
    ],
    "interview": {
      "question": "Why create test_privacy.py before editing?",
      "answer": "It shows the real empty file before code is added."
    }
  },
  "step:63": {
    "title": "Import testing and real contracts",
    "overview": "Use pytest together with actual upstream extraction and local separation functions. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 1,
        "code": "import json",
        "explanation": "Imports JSON for inspection."
      },
      {
        "line": 2,
        "code": "import subprocess",
        "explanation": "Imports subprocess to exercise the installed command."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "line": 5,
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "line": 6,
        "code": "from resume_extract.extract import Evidence, Extraction, extract",
        "explanation": "Imports the previous evidence and extraction classes."
      },
      {
        "line": 7,
        "code": "from resume_privacy.demo import LINES, make_demo",
        "explanation": "Imports our fixture and generator."
      },
      {
        "line": 8,
        "code": "from resume_privacy.redact import approved_payload, preview, quote_exists, separate",
        "explanation": "Imports the public boundary functions."
      }
    ],
    "interview": {
      "question": "Why test actual imports?",
      "answer": "They catch mismatches between the previous package and the current API."
    }
  },
  "step:64": {
    "title": "Define the protected fixture strings",
    "overview": "Point to the actual prior corpus and list sensitive fictional values for assertions. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 11,
        "code": "UPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"",
        "explanation": "Points to the previous committed corpus."
      },
      {
        "line": 12,
        "code": "PRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",",
        "explanation": "Lists sample private names, email, phone and address fragments."
      },
      {
        "line": 13,
        "code": "\"portrait of a woman\", \"2019\", \"she/her\")",
        "explanation": "Adds photo description, graduation year and pronoun strings."
      }
    ],
    "interview": {
      "question": "Why list forbidden strings explicitly?",
      "answer": "Tests can check that none of those known values leaks to output."
    }
  },
  "step:65": {
    "title": "Construct small typed fixtures",
    "overview": "Make in-memory extraction records for focused edge cases without creating new documents. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 16,
        "code": "def record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:",
        "explanation": "Defines a record-building helper."
      },
      {
        "line": 17,
        "code": "text = \"\\n\".join(lines)",
        "explanation": "Joins supplied lines into document text."
      },
      {
        "line": 18,
        "code": "return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))",
        "explanation": "Constructs an actual upstream Extraction with a private filename."
      }
    ],
    "interview": {
      "question": "What is a focused test fixture?",
      "answer": "A small reproducible input tailored to one behavior."
    }
  },
  "step:66": {
    "title": "Test actual contact-bearing files",
    "overview": "Run PDF and DOCX through the real reader and verify the private record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 21,
        "code": "@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])",
        "explanation": "Runs the test for both extensions."
      },
      {
        "line": 22,
        "code": "def test_real_documents(tmp_path, suffix):",
        "explanation": "Defines the real-document test."
      },
      {
        "line": 23,
        "code": "path = tmp_path / f\"Avery Example.{suffix}\"",
        "explanation": "Chooses a fictional personal filename."
      },
      {
        "line": 24,
        "code": "make_demo(path)",
        "explanation": "Creates an actual contact-bearing document."
      },
      {
        "line": 25,
        "code": "result = separate(extract(path))",
        "explanation": "Extracts then separates private data."
      },
      {
        "line": 26,
        "code": "assert result.contact.names == (\"Avery Example\",)",
        "explanation": "Checks the name field."
      }
    ],
    "interview": {
      "question": "Why test both file formats?",
      "answer": "Their text locations and parsing behavior differ."
    }
  },
  "step:67": {
    "title": "Verify the remaining private contact fields",
    "overview": "Check contact information is captured separately in the private typed record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 27,
        "code": "assert result.contact.addresses == (\"42 Fiction Lane\",)",
        "explanation": "Checks the address field."
      },
      {
        "line": 28,
        "code": "assert \"avery@example.invalid\" in result.contact.emails",
        "explanation": "Checks the email field."
      },
      {
        "line": 29,
        "code": "assert \"+1 (512) 555-0100\" in result.contact.phones",
        "explanation": "Checks the phone field."
      }
    ],
    "interview": {
      "question": "Where are the address, email and phone stored?",
      "answer": "In the local ContactInfo record, not downstream evidence."
    }
  },
  "step:68": {
    "title": "Assert the downstream shape",
    "overview": "Check that an approved payload excludes private strings but retains career evidence. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 30,
        "code": "data = approved_payload(result, reviewed=True)",
        "explanation": "Creates a payload after explicit test approval."
      },
      {
        "line": 31,
        "code": "assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)",
        "explanation": "Checks all prohibited fixture strings are absent."
      },
      {
        "line": 32,
        "code": "assert \"2022-01 to 2025-06\" in json.dumps(data)",
        "explanation": "Verifies relevant work dates survive."
      },
      {
        "line": 33,
        "code": "assert \"Python, SQL\" in json.dumps(data)",
        "explanation": "Verifies skills remain."
      },
      {
        "line": 34,
        "code": "assert set(data) == {\"evidence\"}",
        "explanation": "Checks the outer payload keys."
      },
      {
        "line": 35,
        "code": "assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])",
        "explanation": "Checks every evidence entry’s exact shape."
      }
    ],
    "interview": {
      "question": "Which output keys are permitted?",
      "answer": "Only evidence, whose items contain locator and text."
    }
  },
  "step:69": {
    "title": "Reuse all previous resumes",
    "overview": "Run the current privacy layer against every existing synthetic resume file. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 38,
        "code": "@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))",
        "explanation": "Parametrizes over previous resume files."
      },
      {
        "line": 39,
        "code": "def test_existing_corpus(path):",
        "explanation": "Defines the integration test."
      },
      {
        "line": 40,
        "code": "result = separate(extract(path))",
        "explanation": "Runs real extraction and separation."
      },
      {
        "line": 41,
        "code": "assert result.status == \"review_required\"",
        "explanation": "Requires review for supported records."
      },
      {
        "line": 42,
        "code": "payload = approved_payload(result, reviewed=True)",
        "explanation": "Builds an explicitly approved test payload."
      },
      {
        "line": 43,
        "code": "assert \"Dates:\" in json.dumps(payload)",
        "explanation": "Checks dates are retained."
      },
      {
        "line": 44,
        "code": "assert \"SYNTHETIC RESUME\" not in json.dumps(payload)",
        "explanation": "Checks the corpus identity header is removed."
      }
    ],
    "interview": {
      "question": "Why reuse the previous corpus?",
      "answer": "It detects interface and layout regressions across familiar documents."
    }
  },
  "step:70": {
    "title": "Block previous invalid documents",
    "overview": "Exercise the same blank, scanned and corrupt samples as the first lesson. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 47,
        "code": "@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])",
        "explanation": "Runs the test for all five invalid fixture names."
      },
      {
        "line": 48,
        "code": "def test_existing_invalid(name):",
        "explanation": "Defines the invalid-document test."
      },
      {
        "line": 49,
        "code": "assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}",
        "explanation": "Verifies the restricted blocked result."
      }
    ],
    "interview": {
      "question": "What should an invalid document produce?",
      "answer": "An empty evidence list and blocked status."
    }
  },
  "step:71": {
    "title": "Test repeated personal references",
    "overview": "Prove that contact values repeated inside bullets are masked in fixture output. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 52,
        "code": "def test_inline_references_removed():",
        "explanation": "Defines the repeated-reference test."
      },
      {
        "line": 53,
        "code": "result = separate(record(*LINES, \"- Avery assisted her team.\",",
        "explanation": "Adds a known name and pronoun inside a bullet."
      },
      {
        "line": 54,
        "code": "\"- See https://example.invalid/avery and 512-555-0100.\"))",
        "explanation": "Adds a website and alternate telephone format."
      },
      {
        "line": 55,
        "code": "payload = json.dumps(approved_payload(result, reviewed=True))",
        "explanation": "Serializes approved test evidence."
      },
      {
        "line": 56,
        "code": "assert \"Avery\" not in payload and \"avery\" not in payload",
        "explanation": "Checks the name is absent."
      },
      {
        "line": 57,
        "code": "assert \"512-555-0100\" not in payload and \" her \" not in payload",
        "explanation": "Checks the telephone and pronoun are absent."
      }
    ],
    "interview": {
      "question": "Why test a name inside a bullet?",
      "answer": "Dropping just the header would leave repetitions in public evidence."
    }
  },
  "step:72": {
    "title": "Distinguish dates in tests",
    "overview": "Check full employment dates and remove education years in the same record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 60,
        "code": "def test_dates_remain_and_education_years_removed():",
        "explanation": "Defines the date test."
      },
      {
        "line": 61,
        "code": "result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",",
        "explanation": "Constructs a full role date interval."
      },
      {
        "line": 62,
        "code": "\"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))",
        "explanation": "Adds educational dates and graduation heading."
      },
      {
        "line": 63,
        "code": "text = json.dumps(preview(result))",
        "explanation": "Serializes the local preview."
      },
      {
        "line": 64,
        "code": "assert \"2020-01-01 to 2025-06-30\" in text",
        "explanation": "Checks the role interval stays intact."
      },
      {
        "line": 65,
        "code": "assert \"2018\" not in text",
        "explanation": "Checks the graduation year is removed."
      }
    ],
    "interview": {
      "question": "Why test full dates instead of only years?",
      "answer": "The phone pattern must not erase date-shaped work evidence."
    }
  },
  "step:73": {
    "title": "Compare identity-only variants",
    "overview": "Verify a narrow controlled identity change does not alter redacted preview evidence. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 68,
        "code": "def test_identity_only_variants():",
        "explanation": "Defines the identity-only test."
      },
      {
        "line": 69,
        "code": "first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))",
        "explanation": "Creates one name/pronoun variant."
      },
      {
        "line": 70,
        "code": "second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))",
        "explanation": "Creates another otherwise identical variant."
      },
      {
        "line": 71,
        "code": "assert preview(first) == preview(second)",
        "explanation": "Compares their complete restricted previews."
      }
    ],
    "interview": {
      "question": "Does this prove overall fairness?",
      "answer": "No; it checks two controlled variants, not actual scoring or general bias."
    }
  },
  "step:74": {
    "title": "Test the fail-closed policy",
    "overview": "Use unsupported headings, malformed labels and hidden controls to verify withholding. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 74,
        "code": "@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",",
        "explanation": "Parametrizes over unknown and malformed lines."
      },
      {
        "line": 75,
        "code": "\"Skills: Python\\u200b\", \"No recognized section\"])",
        "explanation": "Includes a hidden control character and unsupported section."
      },
      {
        "line": 76,
        "code": "def test_unknown_lines_block_entire_view(line):",
        "explanation": "Defines the fail-closed test."
      },
      {
        "line": 77,
        "code": "result = separate(record(\"Skills: SQL\", line))",
        "explanation": "Adds the suspicious line after legitimate skills."
      },
      {
        "line": 78,
        "code": "assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}",
        "explanation": "Checks the entire preview is empty."
      },
      {
        "line": 79,
        "code": "with pytest.raises(ValueError, match=\"privacy review\"):",
        "explanation": "Expects a fixed privacy error."
      },
      {
        "line": 80,
        "code": "approved_payload(result, reviewed=True)",
        "explanation": "Attempts to approve the blocked result."
      }
    ],
    "interview": {
      "question": "Can a blocked result be approved?",
      "answer": "No; the approval function rejects blocked records."
    }
  },
  "step:75": {
    "title": "Test approval and provenance",
    "overview": "Test the separate review gate and exact quote validation at a real locator. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 83,
        "code": "def test_approval_gate_and_quote():",
        "explanation": "Defines the approval and quote test."
      },
      {
        "line": 84,
        "code": "result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))",
        "explanation": "Creates one identity-bearing bullet."
      },
      {
        "line": 85,
        "code": "with pytest.raises(ValueError, match=\"privacy review\"):",
        "explanation": "Expects an error without approval."
      },
      {
        "line": 86,
        "code": "approved_payload(result)",
        "explanation": "Attempts default unapproved export."
      },
      {
        "line": 87,
        "code": "payload = approved_payload(result, reviewed=True)",
        "explanation": "Creates an explicitly approved test payload."
      }
    ],
    "interview": {
      "question": "Why reject a quote containing the original pronoun?",
      "answer": "The quote does not exist in the redacted evidence supplied downstream."
    }
  },
  "step:76": {
    "title": "Validate exact evidence quotes",
    "overview": "Use the approved test payload to check both authentic and invalid quotes. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 88,
        "code": "assert quote_exists(payload, \"page:1\", \"built SQL tools.\")",
        "explanation": "Accepts the true sanitized quote."
      },
      {
        "line": 89,
        "code": "assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")",
        "explanation": "Rejects a mismatched page."
      },
      {
        "line": 90,
        "code": "assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")",
        "explanation": "Rejects the original unredacted wording."
      },
      {
        "line": 91,
        "code": "assert not quote_exists(payload, \"page:1\", \" \")",
        "explanation": "Rejects a blank quote."
      }
    ],
    "interview": {
      "question": "Can an empty string count as valid evidence?",
      "answer": "No, the quote checker rejects blank or whitespace-only quotes."
    }
  },
  "step:77": {
    "title": "Test private debug representations",
    "overview": "Check that ordinary record repr does not accidentally expose known values. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 94,
        "code": "def test_private_record_repr():",
        "explanation": "Defines the debug representation test."
      },
      {
        "line": 95,
        "code": "result = separate(record(*LINES))",
        "explanation": "Creates a local record containing private data."
      },
      {
        "line": 96,
        "code": "assert \"Avery\" not in repr(result)",
        "explanation": "Checks the overall repr omits the name."
      },
      {
        "line": 97,
        "code": "assert \"Avery\" not in repr(result.contact)",
        "explanation": "Checks the contact repr omits the name."
      }
    ],
    "interview": {
      "question": "What does repr=False protect against?",
      "answer": "It prevents the generated dataclass representation from displaying its field contents."
    }
  },
  "step:78": {
    "title": "Test structural locator validation",
    "overview": "Reject an identifying string that has been placed into an evidence locator. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 100,
        "code": "def test_untrusted_locator_blocked():",
        "explanation": "Defines the untrusted-locator test."
      },
      {
        "line": 101,
        "code": "result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))",
        "explanation": "Creates an invalid personal-name locator."
      },
      {
        "line": 102,
        "code": "assert result.status == \"blocked\"",
        "explanation": "Checks the record is blocked."
      }
    ],
    "interview": {
      "question": "Why validate a locator from upstream?",
      "answer": "It could otherwise smuggle identifying text into a public output field."
    }
  },
  "step:79": {
    "title": "Test invalid-file CLI diagnostics",
    "overview": "Run the actual installed command with a corrupt document containing private details. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 105,
        "code": "def test_cli_no_private_diagnostics(tmp_path):",
        "explanation": "Defines the CLI error privacy test."
      },
      {
        "line": 106,
        "code": "path = tmp_path / \"Avery Example.pdf\"",
        "explanation": "Creates a fictional personal filename."
      },
      {
        "line": 107,
        "code": "path.write_bytes(b\"Not a PDF; Avery Example, avery@example.invalid\")",
        "explanation": "Writes corrupt bytes containing synthetic identity."
      },
      {
        "line": 108,
        "code": "process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],",
        "explanation": "Starts the real installed command."
      },
      {
        "line": 109,
        "code": "capture_output=True, text=True, check=False)",
        "explanation": "Captures its output without raising on nonzero exit."
      },
      {
        "line": 110,
        "code": "assert process.returncode == 1",
        "explanation": "Checks the blocked exit status."
      },
      {
        "line": 111,
        "code": "assert json.loads(process.stdout) == {\"status\": \"blocked\", \"evidence\": []}",
        "explanation": "Checks the exact restricted JSON."
      },
      {
        "line": 112,
        "code": "assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)",
        "explanation": "Checks neither output stream exposes forbidden fixture strings."
      }
    ],
    "interview": {
      "question": "Why capture stderr as well as stdout?",
      "answer": "Sensitive data can leak through errors and logging, not just JSON."
    }
  },
  "step:80": {
    "title": "Test successful CLI output",
    "overview": "Verify the CLI sends only the intended preview and constant status diagnostic. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 115,
        "code": "def test_cli_only_allowlisted_output(tmp_path):",
        "explanation": "Defines the CLI success test."
      },
      {
        "line": 116,
        "code": "path = tmp_path / \"Avery Example.docx\"",
        "explanation": "Creates a fictional filename."
      },
      {
        "line": 117,
        "code": "make_demo(path)",
        "explanation": "Generates the real DOCX."
      },
      {
        "line": 118,
        "code": "process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],",
        "explanation": "Runs the installed command."
      },
      {
        "line": 119,
        "code": "capture_output=True, text=True, check=True)",
        "explanation": "Captures standard streams and requires success."
      },
      {
        "line": 120,
        "code": "assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)",
        "explanation": "Checks protected values in both output streams."
      },
      {
        "line": 121,
        "code": "assert \"Local preview status: review_required\" in process.stderr",
        "explanation": "Checks the status-only diagnostic."
      },
      {
        "line": 122,
        "code": "assert set(json.loads(process.stdout)) == {\"status\", \"evidence\"}",
        "explanation": "Checks the exact preview keys."
      }
    ],
    "interview": {
      "question": "What should successful stderr contain?",
      "answer": "The fixed local preview status, not the document or contact data."
    }
  },
  "step:81": {
    "title": "Test malformed command arguments",
    "overview": "Verify invalid command arguments cannot be echoed through parser diagnostics. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part.",
    "lines": [
      {
        "line": 125,
        "code": "def test_cli_invalid_argument_never_echoed():",
        "explanation": "Defines the argument privacy test."
      },
      {
        "line": 126,
        "code": "process = subprocess.run([\"resume-privacy\", \"Avery Example\"], capture_output=True, text=True)",
        "explanation": "Runs the command with an invalid fictional name."
      },
      {
        "line": 127,
        "code": "assert process.returncode == 2",
        "explanation": "Checks its argument-error exit code."
      },
      {
        "line": 128,
        "code": "assert \"Avery\" not in process.stderr",
        "explanation": "Checks the error does not echo the name."
      }
    ],
    "interview": {
      "question": "What is CLI exit code 2 here?",
      "answer": "It means the command arguments are invalid."
    }
  },
  "step:82": {
    "title": "Run the complete privacy test suite",
    "overview": "Run all real file, contract, privacy and CLI tests together. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell.",
    "lines": [
      {
        "line": 0,
        "code": "uv run --locked pytest -q",
        "explanation": "The specified fixtures pass; universal anonymization and real-world fairness are not established."
      }
    ],
    "interview": {
      "question": "What did these 41 passing tests establish?",
      "answer": "The specified fixtures pass; universal anonymization and real-world fairness are not established."
    }
  },
  "intro": {
    "title": "Introduction — build a privacy boundary before extraction",
    "intro": "Before sending a resume to a future model, separate private contact details from job-relevant evidence locally. This lesson reuses the previous real PDF/DOCX extractor, removes supported identity text and requires a human review before constructing a downstream payload.",
    "sections": [
      {
        "title": "What we build",
        "text": "A local two-pass separator with one private ContactInfo record, restricted redacted evidence and an explicit review gate."
      },
      {
        "title": "Why separate these fields?",
        "text": "Email, name, address and phone are not needed to check skills against job requirements. A preview is not a guarantee of anonymity."
      },
      {
        "title": "Prerequisites and execution",
        "text": "Python 3.12, uv 0.13.15, Bash or Git Bash. Clone the whole Mini-Projects repository to resolve D05-M01 resume-extract 0.1.0 and its Day 02 sibling dependencies. Use only fictional or authorized local documents. Initial dependency installation needs the package registry; processing needs no network or model. The browser is a static coding replay. Rules are limited to supported labeled English fixtures; review is always required."
      },
      {
        "title": "Learning roadmap",
        "text": "Install a locked package that depends on the actual prior reader. → Define separate private contact and evidence records. → Collect contacts first, mask repeated values and preserve role dates. → Require explicit review and verify sanitized evidence quotes. → Run local demo commands and real integration/privacy tests."
      }
    ],
    "interview": {
      "question": "How does a redacted preview differ from approval to send?",
      "answer": "A preview is a local draft. A separate trusted reviewer must check residual identity and explicitly approve downstream use."
    }
  },
  "step:83": {
    "title": "Your finished local resume privacy boundary",
    "overview": "Review the observed result and its limits before continuing; the model boundary depends on understanding what the local privacy layer actually guarantees.",
    "lines": [],
    "interview": {
      "question": "Why does the result include review_required instead of safe?",
      "answer": "Rules cannot guarantee anonymity; the local evidence must be inspected."
    },
    "result": true
  },
  "step:84": {
    "title": "Learning and confidence checklist",
    "overview": "Review the observed result and its limits before continuing; the model boundary depends on understanding what the local privacy layer actually guarantees.",
    "lines": [],
    "interview": {
      "question": "What should the next extraction project receive?",
      "answer": "Only reviewed redacted evidence, never the private ContactInfo record."
    },
    "review": true
  }
};
