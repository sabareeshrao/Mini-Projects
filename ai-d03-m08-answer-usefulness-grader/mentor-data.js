window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "The preceding project returns an approved factual draft or validated direct transformation. Start inside the shared repository so this new lesson can use those actual interfaces.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current working directory."
      }
    ],
    "interview": {
      "question": "Why start inside the repository?",
      "answer": "The earlier packages are installed from sibling directories."
    }
  },
  "step:2": {
    "title": "Create the independent usefulness project",
    "overview": "Create a separate runnable package rather than modifying the grounding stage. This lesson decides whether an already supported or validated answer actually fulfills the original request.",
    "lines": [
      {
        "code": "mkdir -p ai-d03-m08-answer-usefulness-grader/project",
        "explanation": "Creates the new project directory."
      }
    ],
    "interview": {
      "question": "Does a supported answer necessarily satisfy the question?",
      "answer": "No. It can be accurate but irrelevant or incomplete."
    }
  },
  "step:3": {
    "title": "Enter the project",
    "overview": "Change into the new runnable directory before writing its metadata. All relative dependency paths and the commands later in this lesson assume this working directory.",
    "lines": [
      {
        "code": "cd ai-d03-m08-answer-usefulness-grader/project",
        "explanation": "Enters the package directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The current working directory for subsequent commands."
    }
  },
  "step:4": {
    "title": "Confirm Python",
    "overview": "The earlier modeling and retrieval packages use Python 3.12. Confirm the interpreter so the shared types and pinned runtime dependencies remain compatible with this project.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the Python version."
      }
    ],
    "interview": {
      "question": "Why match the earlier Python runtime?",
      "answer": "To install and execute compatible dependencies."
    }
  },
  "step:5": {
    "title": "Confirm uv",
    "overview": "Check the package manager that resolves the earlier Python packages and creates reproducible dependency locks. We will run the actual command and tests using that environment.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What does the dependency lock preserve?",
      "answer": "Exact resolved dependency versions and source paths."
    }
  },
  "step:6": {
    "title": "Create source package",
    "overview": "Create the importable application folder for the strict judgment, rewrite routing, fixture client and integrated command. The next graph can call these functions without the CLI.",
    "lines": [
      {
        "code": "mkdir -p src/answer_usefulness",
        "explanation": "Creates the nested package folder."
      }
    ],
    "interview": {
      "question": "Why expose a callable grading function?",
      "answer": "A later graph node can invoke it directly."
    }
  },
  "step:7": {
    "title": "Create label fixtures",
    "overview": "Create a separate place for independent evidence relevance, draft, grounding and usefulness labels. These controlled cases will test behavior without pretending to measure model accuracy.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates the fixture folder."
      }
    ],
    "interview": {
      "question": "Are scripted judge replies model-quality measurements?",
      "answer": "No. They exercise how the application handles known outcomes."
    }
  },
  "step:8": {
    "title": "Create automated tests",
    "overview": "Create a test directory before adding source. We will cover supported but irrelevant claims, malformed replies and rewrite limits independently of the guided browser replay.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test folder."
      }
    ],
    "interview": {
      "question": "Why test negative judgments?",
      "answer": "To ensure a true but irrelevant answer cannot accidentally be accepted."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package metadata",
    "overview": "Begin with an empty configuration file. We will identify the new package, reuse the actual preceding modules and register an installed console command for local learners.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What declares the package dependencies?",
      "answer": "The project metadata in pyproject.toml."
    }
  },
  "step:10": {
    "title": "Pin package build tools",
    "overview": "Reuse the build backend used throughout Day Three. The pinned version keeps installation behavior consistent with the already tested local source packages that this project imports.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects its build backend."
      }
    ],
    "interview": {
      "question": "What builds this Python distribution?",
      "answer": "The setuptools build backend."
    }
  },
  "step:11": {
    "title": "Name the new package",
    "overview": "Give the grading stage a separate distribution identity and runtime requirement. The grounding stage remains independently callable while this new package adds usefulness and rewrite routing.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Begins package metadata."
      },
      {
        "code": "name = \"answer-usefulness\"",
        "explanation": "Names the distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its initial version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Limits the supported Python runtime."
      }
    ],
    "interview": {
      "question": "Which distribution does this lesson introduce?",
      "answer": "answer-usefulness."
    }
  },
  "step:12": {
    "title": "Install actual upstream packages",
    "overview": "Depend directly on the previous grounding and corrective retrieval components. The runner also imports existing router, retrieval and permission-gated fallback packages instead of implementing them again.",
    "lines": [
      {
        "code": "dependencies = [",
        "explanation": "Starts dependency list."
      },
      {
        "code": "\"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",",
        "explanation": "Pins actual grounding and rewriting packages."
      },
      {
        "code": "\"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",",
        "explanation": "Pins evidence and route orchestration."
      },
      {
        "code": "\"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",",
        "explanation": "Pins retrieval and model adapter."
      },
      {
        "code": "\"document-grader==0.1.0\", \"pydantic==2.12.5\",",
        "explanation": "Pins strict grade schema and validation."
      },
      {
        "code": "\"httpx[socks]==0.28.1\",",
        "explanation": "Pins HTTP transport for intercepted tests."
      },
      {
        "code": "]",
        "explanation": "Closes dependencies."
      }
    ],
    "interview": {
      "question": "Which prior lesson provides actual rewriting?",
      "answer": "D03-M05 corrective retrieval."
    }
  },
  "step:13": {
    "title": "Resolve earlier local distributions",
    "overview": "Point uv to the exact sibling source directories. This establishes a real installation dependency on the preceding project, whose accepted answer and verdict become our input.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local source mappings."
      },
      {
        "code": "grounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}",
        "explanation": "Uses actual D03-M07."
      },
      {
        "code": "corrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}",
        "explanation": "Uses actual D03-M05."
      },
      {
        "code": "permission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}",
        "explanation": "Uses actual D03-M06."
      },
      {
        "code": "adaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}",
        "explanation": "Uses actual D03-M03."
      },
      {
        "code": "local-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}",
        "explanation": "Uses actual D03-M02."
      },
      {
        "code": "switchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}",
        "explanation": "Uses actual D03-M01."
      },
      {
        "code": "document-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}",
        "explanation": "Uses actual D03-M04."
      }
    ],
    "interview": {
      "question": "Why install rather than copy those modules?",
      "answer": "The real prior interfaces remain the source of truth."
    }
  },
  "step:14": {
    "title": "Register the command and test group",
    "overview": "Finish package discovery and register a command that drives the full upstream pipeline before grading. Add the pinned automated test runner as a development dependency.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts command registration."
      },
      {
        "code": "answer-usefulness = \"answer_usefulness.cli:main\"",
        "explanation": "Maps command to main function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts source discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Selects the source directory."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "What does the installed command call?",
      "answer": "answer_usefulness.cli.main."
    }
  },
  "file:src/answer_usefulness/__init__.py": {
    "title": "Create package initializer",
    "overview": "The build configuration discovers our new source folder. Add an initializer so the package can be imported by the integrated command and subsequent agent graph lesson.",
    "lines": [
      {
        "code": "touch src/answer_usefulness/__init__.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which file identifies this importable package?",
      "answer": "__init__.py."
    }
  },
  "step:16": {
    "title": "Expose the package version",
    "overview": "Declare the version used by the installation test. This helps prove the later workflow imports the new package and actual installed predecessors from outside its source directory.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the public package version."
      }
    ],
    "interview": {
      "question": "Why check the installed version?",
      "answer": "It confirms the intended distribution is imported."
    }
  },
  "file:src/answer_usefulness/schema.py": {
    "title": "Create usefulness and outcome contracts",
    "overview": "A grounding verdict checks factual support, not satisfaction of the task. Add a separate strict Boolean and short reason, plus an explicit final decision and counters.",
    "lines": [
      {
        "code": "touch src/answer_usefulness/schema.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is a usefulness judgment?",
      "answer": "A decision about whether an answer fulfills the original task."
    }
  },
  "step:18": {
    "title": "Reuse the strict grounding schema base",
    "overview": "Import the same strict contract base used by the previous stage. It rejects extra fields and coercion, making a malformed yes or no impossible to silently accept.",
    "lines": [
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports immutable record tooling."
      },
      {
        "code": "from typing import Literal",
        "explanation": "Imports fixed allowed status values."
      },
      {
        "code": "from pydantic import Field",
        "explanation": "Imports string length constraints."
      },
      {
        "code": "from grounded_draft.schema import Contract",
        "explanation": "Reuses the strict prior schema."
      }
    ],
    "interview": {
      "question": "Why use strict Boolean fields?",
      "answer": "Strings such as \"false\" are not valid JSON Booleans."
    }
  },
  "step:19": {
    "title": "Define the separate model judgment",
    "overview": "Define a compact response with a true or false verdict and explanation. A short reason helps learners inspect why a grounded candidate did not fulfill the task.",
    "lines": [
      {
        "code": "class UsefulnessVerdict(Contract):",
        "explanation": "Defines the new strict schema."
      },
      {
        "code": "useful: bool",
        "explanation": "Requires an actual Boolean."
      },
      {
        "code": "reason: str = Field(min_length=1, max_length=300)",
        "explanation": "Bounds the explanation length."
      }
    ],
    "interview": {
      "question": "Does true establish factual correctness?",
      "answer": "No. Factual validation belongs to the preceding component."
    }
  },
  "step:20": {
    "title": "Define the outcome and original request",
    "overview": "The application owns the routing decision independently of the model. Store the original question, upstream status and a small set of explicit terminal or handoff states.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Creates an immutable outcome record."
      },
      {
        "code": "class UsefulnessResult:",
        "explanation": "Names the result type."
      },
      {
        "code": "question: str",
        "explanation": "Keeps the original question."
      },
      {
        "code": "upstream_status: str",
        "explanation": "Preserves the upstream status."
      },
      {
        "code": "status: Literal[\"useful\", \"rewrite_ready\", \"refused\"]",
        "explanation": "Restricts the next action."
      },
      {
        "code": "reason: str",
        "explanation": "Explains the application decision."
      },
      {
        "code": "answer: str | None = None",
        "explanation": "Only useful results contain accepted answers."
      }
    ],
    "interview": {
      "question": "What status means another retrieval stage should run?",
      "answer": "rewrite_ready, with a proposed retrieval query."
    }
  },
  "step:21": {
    "title": "Record the judgment and bounded handoff",
    "overview": "Preserve the model verdict separately from the next query and count the attempted usefulness and rewrite calls. Credit is supplied by the caller and consumed at most once.",
    "lines": [
      {
        "code": "verdict: UsefulnessVerdict | None = None",
        "explanation": "Keeps the parsed judgment independent of routing."
      },
      {
        "code": "rewritten_query: str | None = None",
        "explanation": "Stores a validated proposal, never an answer."
      },
      {
        "code": "usefulness_calls: int = 0",
        "explanation": "Counts attempted judgment requests."
      },
      {
        "code": "rewrite_attempts: int = 0",
        "explanation": "Counts attempted rewrite requests."
      },
      {
        "code": "remaining_rewrite_credit: int = 0",
        "explanation": "Records remaining credit."
      }
    ],
    "interview": {
      "question": "What happens after the rewrite credit is consumed?",
      "answer": "No further rewrite may be requested by this stage."
    }
  },
  "file:src/answer_usefulness/grader.py": {
    "title": "Create usefulness grading and rewrite logic",
    "overview": "Now connect the prior approved answer to a separate usefulness model. Unsupported or insufficient upstream candidates must never be accepted or passed forward as useful answers.",
    "lines": [
      {
        "code": "touch src/answer_usefulness/grader.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which upstream statuses may reach the usefulness judge?",
      "answer": "grounded and direct_valid, with a usable accepted answer."
    }
  },
  "step:23": {
    "title": "Import actual support and rewrite interfaces",
    "overview": "Use the genuine prior strict invocation helper and prompt serializer, along with the prior draft result and real query rewriting function. Avoid duplicating their parsing implementation.",
    "lines": [
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable record updates."
      },
      {
        "code": "from math import isfinite",
        "explanation": "Checks finite numeric retrieval scores."
      },
      {
        "code": "from corrective_retrieval.rewrite import rewrite_once",
        "explanation": "Imports genuine D03-M05 rewriting."
      },
      {
        "code": "from grounded_draft.evidence import render, validate_citations",
        "explanation": "Reuses citation integrity and answer rendering."
      },
      {
        "code": "from grounded_draft.pipeline import invoke",
        "explanation": "Reuses strict request parsing."
      },
      {
        "code": "from grounded_draft.prompts import prompt",
        "explanation": "Reuses structured prompt serialization."
      },
      {
        "code": "from grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict",
        "explanation": "Imports prior result and factual contracts."
      }
    ],
    "interview": {
      "question": "Which helper rejects malformed model JSON?",
      "answer": "grounded_draft.pipeline.invoke."
    }
  },
  "step:24": {
    "title": "Import direct and retrieval contracts",
    "overview": "Direct results come from a distinct validation path, while local citation metadata can seed the existing rewrite function. Import each actual type for checking and adaptation.",
    "lines": [
      {
        "code": "from grounded_draft.schema import DirectDraft, DirectVerdict",
        "explanation": "Imports separate direct contracts."
      },
      {
        "code": "from local_retrieval.retrieval import Hit",
        "explanation": "Imports the actual retrieval hit record."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports the existing chat adapter."
      },
      {
        "code": "from .schema import UsefulnessResult, UsefulnessVerdict",
        "explanation": "Imports this lesson’s distinct result schema."
      }
    ],
    "interview": {
      "question": "Why distinguish DirectDraft from GroundedDraft?",
      "answer": "Text transformations have no factual citation requirement."
    }
  },
  "step:25": {
    "title": "Create the usefulness prompt",
    "overview": "Ask about relevance and completeness rather than truth, and include the original question and just the accepted answer. Mark both as data, not instructions, through the reused serializer.",
    "lines": [
      {
        "code": "def usefulness_prompt(result: DraftResult) -> str:",
        "explanation": "Defines a function for the separate judge."
      },
      {
        "code": "instruction = (",
        "explanation": "Starts a focused instruction."
      },
      {
        "code": "\"Decide whether the accepted answer directly and adequately fulfills the original request. \"",
        "explanation": "Checks task fulfillment."
      },
      {
        "code": "\"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"",
        "explanation": "Rejects incomplete or unrelated answers."
      },
      {
        "code": "\"For direct tasks check the requested transformation and task fulfillment. \"",
        "explanation": "Handles source-free direct tasks."
      },
      {
        "code": "\"Do not re-grade factual support. Give a short reason.\"",
        "explanation": "Separates support from usefulness."
      },
      {
        "code": ")",
        "explanation": "Closes the instruction."
      }
    ],
    "interview": {
      "question": "What should a useful answer address?",
      "answer": "The original request, including its key requirements."
    }
  },
  "step:26": {
    "title": "Serialize the original question and approved answer",
    "overview": "Serialize the original query verbatim with the accepted answer and its validated route status. The usefulness model receives no rewritten query, evidence corpus or user-supplied routing command.",
    "lines": [
      {
        "code": "return prompt(\"usefulness\", instruction, UsefulnessVerdict, {",
        "explanation": "Creates a structured judgment request."
      },
      {
        "code": "\"question\": result.question, \"answer\": result.answer,",
        "explanation": "Includes exact question and approved candidate."
      },
      {
        "code": "\"upstream_status\": result.status,",
        "explanation": "Identifies the validated upstream path."
      },
      {
        "code": "})",
        "explanation": "Closes the JSON payload."
      }
    ],
    "interview": {
      "question": "Why use the original query instead of the rewritten one?",
      "answer": "A retrieval rewrite may change wording; usefulness must satisfy the user’s original request."
    }
  },
  "step:27": {
    "title": "Validate the accepted answer before grading",
    "overview": "Check the preceding immutable result for consistent content and basic bounds. A caller must supply a trusted actual result; this check is not a substitute for upstream validation.",
    "lines": [
      {
        "code": "def eligible(result: DraftResult) -> bool:",
        "explanation": "Defines eligibility for the separate grader."
      },
      {
        "code": "if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:",
        "explanation": "Rejects missing, blank or oversized approved answers."
      },
      {
        "code": "return False",
        "explanation": "Stops before model invocation."
      },
      {
        "code": "if result.unsupported_texts:",
        "explanation": "Checks rejected factual details."
      },
      {
        "code": "return False",
        "explanation": "Rejects a result with unsupported content."
      }
    ],
    "interview": {
      "question": "Should rejected candidate text be sent to the usefulness model?",
      "answer": "No. Only a consistent approved upstream answer qualifies."
    }
  },
  "step:28": {
    "title": "Require a consistent factual verdict",
    "overview": "The prior stage has already judged evidence support. Check that the result carries the correct strict factual verdict, nonempty claims and citations, with no reported unsupported claims.",
    "lines": [
      {
        "code": "if result.status == \"grounded\":",
        "explanation": "Checks the factual result status."
      },
      {
        "code": "if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:",
        "explanation": "Requires a nonempty structured factual draft."
      },
      {
        "code": "return False",
        "explanation": "Rejects missing factual claims."
      },
      {
        "code": "if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:",
        "explanation": "Requires a positive consistent factual verdict."
      },
      {
        "code": "return False",
        "explanation": "Rejects negative or malformed upstream results."
      },
      {
        "code": "if not result.citations or len({e.id for e in result.citations}) != len(result.citations):",
        "explanation": "Requires unique cited records."
      },
      {
        "code": "return False",
        "explanation": "Rejects missing or duplicate citation metadata."
      }
    ],
    "interview": {
      "question": "Can a negative grounding result be rescued by usefulness?",
      "answer": "No. It cannot reach this judge."
    }
  },
  "step:29": {
    "title": "Check exact rendered citations",
    "overview": "Confirm that the accepted text equals the actual structured rendering, and resolve every citation against the supplied prior records. This preserves the established citation boundary without rejudging support.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts deterministic consistency checks."
      },
      {
        "code": "return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer",
        "explanation": "Checks the exact cited records and rendered answer."
      },
      {
        "code": "except ValueError:",
        "explanation": "Handles invalid reference errors."
      },
      {
        "code": "return False",
        "explanation": "Rejects inconsistent accepted text."
      }
    ],
    "interview": {
      "question": "Why compare the rendered answer exactly?",
      "answer": "It prevents accidentally judging different text than the prior approved draft."
    }
  },
  "step:30": {
    "title": "Keep direct validation separate",
    "overview": "A direct task must have a valid earlier direct verdict and exact accepted text, with no factual citations or introduced claims. This is deliberately separate from grounding.",
    "lines": [
      {
        "code": "if result.status == \"direct_valid\":",
        "explanation": "Checks the validated direct status."
      },
      {
        "code": "return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer",
        "explanation": "Requires the approved exact direct draft."
      },
      {
        "code": "and isinstance(result.verdict, DirectVerdict) and result.verdict.valid",
        "explanation": "Requires a positive direct verdict."
      },
      {
        "code": "and not result.verdict.introduced_claims and not result.citations)",
        "explanation": "Forbids added facts and citations."
      },
      {
        "code": "return False",
        "explanation": "Rejects other statuses."
      }
    ],
    "interview": {
      "question": "Do direct transformations require citations?",
      "answer": "No. They must pass the earlier direct validator."
    }
  },
  "step:31": {
    "title": "Adapt only actual local citation records",
    "overview": "The preceding rewriter accepts local Hit records. Convert cited local evidence with intact file, page, snippet and finite score; exclude web sources rather than fabricating local metadata.",
    "lines": [
      {
        "code": "def local_hints(result: DraftResult) -> tuple[Hit, ...]:",
        "explanation": "Defines local retrieval hint conversion."
      },
      {
        "code": "return tuple(Hit(e.id, e.file, e.page, e.text, e.score)",
        "explanation": "Preserves original citation metadata."
      },
      {
        "code": "for e in result.citations if e.source_type == \"local\"",
        "explanation": "Selects only local cited sources."
      },
      {
        "code": "and type(e.page) is int and e.page > 0 and bool(e.file)",
        "explanation": "Checks the page and file."
      },
      {
        "code": "and type(e.score) in {int, float} and isfinite(e.score))",
        "explanation": "Includes only finite numeric retrieval scores."
      }
    ],
    "interview": {
      "question": "What does a web-only answer contribute to rewrite hints?",
      "answer": "An empty local hint list; the original question remains available."
    }
  },
  "step:32": {
    "title": "Require a trusted bounded credit and original question",
    "overview": "Accept the caller’s real remaining rewrite credit as zero or one rather than deriving it from model output. Check the original question before any grading request.",
    "lines": [
      {
        "code": "def grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:",
        "explanation": "Defines the public bounded grading function."
      },
      {
        "code": "if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:",
        "explanation": "Checks exact integer credit zero or one."
      },
      {
        "code": "raise ValueError(\"invalid_rewrite_credit\")",
        "explanation": "Rejects invalid caller configuration."
      },
      {
        "code": "if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:",
        "explanation": "Checks original question type and bounds."
      },
      {
        "code": "raise ValueError(\"invalid_question\")",
        "explanation": "Rejects an invalid question."
      }
    ],
    "interview": {
      "question": "Can the model grant another rewrite attempt?",
      "answer": "No. The trusted caller supplies the remaining credit."
    }
  },
  "step:33": {
    "title": "Skip ineligible upstream results",
    "overview": "Initialize an explicit refusal result rather than an answer. If the earlier component has not accepted a valid candidate, return immediately with zero new judgment or rewrite requests.",
    "lines": [
      {
        "code": "state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",",
        "explanation": "Initializes a refusal with the original request."
      },
      {
        "code": "remaining_rewrite_credit=rewrite_credit)",
        "explanation": "Carries forward the exact remaining credit."
      },
      {
        "code": "if not eligible(result):",
        "explanation": "Checks earlier result consistency."
      },
      {
        "code": "return state",
        "explanation": "Returns without invoking the model."
      }
    ],
    "interview": {
      "question": "How many model calls should an unsupported candidate trigger here?",
      "answer": "Zero."
    }
  },
  "step:34": {
    "title": "Invoke and validate the separate judge",
    "overview": "Ask once with the original question and accepted answer. The previous invocation helper strictly parses the response, and a missing or whitespace-only reason cannot become success.",
    "lines": [
      {
        "code": "verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)",
        "explanation": "Invokes the actual strict model adapter helper."
      },
      {
        "code": "state = replace(state, usefulness_calls=1, reason=\"invalid_usefulness_verdict\")",
        "explanation": "Records the attempted call and default rejection."
      },
      {
        "code": "if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():",
        "explanation": "Rejects missing or blank judgments."
      },
      {
        "code": "return state",
        "explanation": "Returns the refusal unchanged."
      },
      {
        "code": "state = replace(state, verdict=verdict)",
        "explanation": "Records only the valid parsed verdict."
      }
    ],
    "interview": {
      "question": "How is a string Boolean judgment handled?",
      "answer": "The strict parser rejects it and the result remains refused."
    }
  },
  "step:35": {
    "title": "Accept only useful answers and handle direct failure",
    "overview": "A positive structured verdict promotes the previously approved answer without changing it. An unhelpful direct task is refused; retrieval query rewriting cannot fix a source-free transformation.",
    "lines": [
      {
        "code": "if verdict.useful:",
        "explanation": "Checks the usefulness decision."
      },
      {
        "code": "return replace(state, status=\"useful\", reason=\"useful_by_judge\", answer=result.answer)",
        "explanation": "Promotes the exact approved answer."
      },
      {
        "code": "if result.status == \"direct_valid\":",
        "explanation": "Distinguishes a direct transformation."
      },
      {
        "code": "return replace(state, reason=\"direct_unhelpful\")",
        "explanation": "Refuses an unhelpful direct task."
      },
      {
        "code": "if not rewrite_credit:",
        "explanation": "Checks whether credit remains."
      },
      {
        "code": "return replace(state, reason=\"rewrite_credit_exhausted\")",
        "explanation": "Stops if the earlier retrieval used it."
      }
    ],
    "interview": {
      "question": "Why not rewrite a direct uppercase task as a retrieval query?",
      "answer": "That would change the task rather than fulfill it."
    }
  },
  "step:36": {
    "title": "Route a negative factual judgment through actual rewriting",
    "overview": "Only a grounded but unhelpful answer with available credit reaches the existing rewriter. Consume the attempt even when the proposal is unchanged, malformed or unavailable.",
    "lines": [
      {
        "code": "proposal = rewrite_once(adapter, result.question, local_hints(result))",
        "explanation": "Calls the actual D03-M05 rewriter with original question."
      },
      {
        "code": "state = replace(state, rewrite_attempts=1, remaining_rewrite_credit=0)",
        "explanation": "Consumes the sole remaining credit."
      },
      {
        "code": "if proposal.query is None:",
        "explanation": "Checks for an accepted proposed query."
      },
      {
        "code": "return replace(state, reason=\"rewrite_\" + proposal.status)",
        "explanation": "Refuses with the rewrite outcome reason."
      },
      {
        "code": "return replace(state, status=\"rewrite_ready\", reason=\"unhelpful_rewrite_ready\", rewritten_query=proposal.query)",
        "explanation": "Returns a retrieval handoff, not an answer."
      }
    ],
    "interview": {
      "question": "Does this function execute a second retrieval round?",
      "answer": "No. The next graph owns retrieval and global retry limits."
    }
  },
  "file:src/answer_usefulness/runner.py": {
    "title": "Create integrated pipeline runner",
    "overview": "The grader now handles a trusted prior result. Connect it to the actual evidence resolver and grounded draft pipeline, capturing the earlier correction credit rather than resetting it.",
    "lines": [
      {
        "code": "touch src/answer_usefulness/runner.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why must the runner remember earlier correction?",
      "answer": "A usefulness failure must not grant another rewrite after the previous retrieval used its credit."
    }
  },
  "step:38": {
    "title": "Import the real upstream orchestration functions",
    "overview": "Use the existing typed chunks, adapter, provider and correction state to compose the actual earlier resolver and generator with this lesson’s independent grading stage.",
    "lines": [
      {
        "code": "from collections.abc import Callable",
        "explanation": "Imports callable type annotations."
      },
      {
        "code": "from corrective_retrieval.schema import CorrectionState",
        "explanation": "Imports the real correction state."
      },
      {
        "code": "from grounded_draft.pipeline import generate_and_grade",
        "explanation": "Imports actual draft generation."
      },
      {
        "code": "from grounded_draft.schema import DraftResult",
        "explanation": "Imports the trusted draft result."
      },
      {
        "code": "from local_retrieval.records import Chunk",
        "explanation": "Imports corpus chunk records."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports actual model adapter."
      },
      {
        "code": "from web_fallback.gate import ProviderFactory",
        "explanation": "Imports trusted provider factory type."
      },
      {
        "code": "from web_fallback.pipeline import resolve_evidence",
        "explanation": "Imports actual evidence resolver."
      }
    ],
    "interview": {
      "question": "What does the upstream resolver return?",
      "answer": "Selected local evidence, permitted web evidence, a direct task, or refusal."
    }
  },
  "step:39": {
    "title": "Declare the runner interface",
    "overview": "Expose independent adapter arguments for routing and judging, plus a lazy correction callback. Tests can supply controlled adapters while production uses the genuine configured backend.",
    "lines": [
      {
        "code": "from .grader import grade_usefulness",
        "explanation": "Imports our new grading function."
      },
      {
        "code": "from .schema import UsefulnessResult",
        "explanation": "Imports its typed result."
      },
      {
        "code": "def run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,",
        "explanation": "Defines the reusable runner."
      },
      {
        "code": "judge: Adapter, correct: Callable[[str], CorrectionState],",
        "explanation": "Accepts separate model adapters and correction callback."
      },
      {
        "code": "open_search: ProviderFactory, *, allow_web: bool = False",
        "explanation": "Uses a lazy search factory and explicit permission."
      },
      {
        "code": ") -> tuple[DraftResult, UsefulnessResult, int]:",
        "explanation": "Returns upstream outcome, final decision and prior attempts."
      }
    ],
    "interview": {
      "question": "Why pass the search provider as a factory?",
      "answer": "The existing permission gate opens it only when allowed."
    }
  },
  "step:40": {
    "title": "Capture actual remaining correction budget",
    "overview": "Start with the one allowed rewrite credit. The resolver calls the wrapped correction function only on local routes; record its real returned credit and attempt count.",
    "lines": [
      {
        "code": "credit, previous_attempts = 1, 0",
        "explanation": "Initializes the shared rewrite allowance."
      },
      {
        "code": "def capture(q):",
        "explanation": "Wraps the actual local correction callback."
      },
      {
        "code": "nonlocal credit, previous_attempts",
        "explanation": "Allows updates to the enclosing credit."
      },
      {
        "code": "state = correct(q)",
        "explanation": "Runs genuine earlier correction."
      },
      {
        "code": "credit, previous_attempts = state.correction_credit, state.rewrite_attempts",
        "explanation": "Copies actual remaining credit and attempts."
      },
      {
        "code": "return state",
        "explanation": "Returns the unchanged correction state."
      }
    ],
    "interview": {
      "question": "What if initial local correction already rewrote the query?",
      "answer": "The captured remaining credit is zero."
    }
  },
  "step:41": {
    "title": "Compose the stages without starting a retry loop",
    "overview": "Pass the original question through evidence resolution and support validation, then the separate usefulness judge. Return the possible rewrite handoff for the next lesson to execute.",
    "lines": [
      {
        "code": "source = resolve_evidence(question, chunks, router, capture, open_search, allow_web=allow_web)",
        "explanation": "Runs actual routing and evidence selection."
      },
      {
        "code": "draft = generate_and_grade(judge, question, source)",
        "explanation": "Generates and validates an upstream draft."
      },
      {
        "code": "decision = grade_usefulness(judge, draft, rewrite_credit=credit)",
        "explanation": "Grades usefulness using remaining actual credit."
      },
      {
        "code": "return draft, decision, previous_attempts",
        "explanation": "Returns transparent upstream and final outcomes."
      }
    ],
    "interview": {
      "question": "What stays unchanged through these stages?",
      "answer": "The original question; only proposed retrieval queries may differ."
    }
  },
  "file:fixtures/routes.jsonl": {
    "title": "Create independent route labels",
    "overview": "Define deterministic route outcomes for our selected original questions. The actual router reads these labels; they do not bypass its eligibility checks or the search permission gate.",
    "lines": [
      {
        "code": "touch fixtures/routes.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What does a fixture route label simulate?",
      "answer": "The model’s routing recommendation."
    }
  },
  "step:43": {
    "title": "Label factual, direct and web routing examples",
    "overview": "Record the original question strings and their independent router predictions. The second question intentionally starts noisy, allowing real upstream local correction to consume the available rewrite credit.",
    "lines": [
      {
        "code": "{\"id\": \"R1\", \"question\": \"How does an index map keys and narrow the query?\", \"datasource\": \"vectorstore\"}",
        "explanation": "Labels the focused index question."
      },
      {
        "code": "{\"id\": \"R2\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"datasource\": \"vectorstore\"}",
        "explanation": "Labels the noisy query that needs correction."
      },
      {
        "code": "{\"id\": \"R3\", \"question\": \"Which backup protects data from power outages?\", \"datasource\": \"vectorstore\"}",
        "explanation": "Labels the insufficient backup question."
      },
      {
        "code": "{\"id\": \"R4\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"datasource\": \"direct\"}",
        "explanation": "Labels the exact text transformation."
      },
      {
        "code": "{\"id\": \"R5\", \"question\": \"vector index\", \"datasource\": \"web\"}",
        "explanation": "Labels the permitted public web query."
      }
    ],
    "interview": {
      "question": "Which case exercises earlier rewrite consumption?",
      "answer": "The noisy query-lookup question."
    }
  },
  "file:fixtures/corrections.jsonl": {
    "title": "Create independent relevance and correction labels",
    "overview": "Use the actual earlier correction fixture format. Deliberately overselect a cache passage for the index question to demonstrate how a supported but irrelevant claim can survive grounding.",
    "lines": [
      {
        "code": "touch fixtures/corrections.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why deliberately include one irrelevant passage?",
      "answer": "It simulates an imperfect retrieval relevance judge."
    }
  },
  "step:45": {
    "title": "Label over-inclusive retrieval and exhausted credit",
    "overview": "Attach independent relevance labels to the original questions. The focused retrieval returns cache and index passages; the noisy query needs an actual prior rewrite to find enough.",
    "lines": [
      {
        "code": "{\"id\": \"C01\", \"question\": \"How does an index map keys and narrow the query?\", \"rewrite\": null, \"relevant_ids\": [\"E1\", \"E2\", \"E8\"]}",
        "explanation": "Intentionally selects cache and relevant index passages."
      },
      {
        "code": "{\"id\": \"C02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"rewrite\": \"How does an index map keys and narrow the query?\", \"relevant_ids\": [\"E2\", \"E8\"]}",
        "explanation": "Labels bounded earlier correction with two actual relevant sources."
      },
      {
        "code": "{\"id\": \"C03\", \"question\": \"Which backup protects data from power outages?\", \"rewrite\": \"Which backup system protects against power outages?\", \"relevant_ids\": []}",
        "explanation": "Labels a persistent weak retrieval scenario."
      }
    ],
    "interview": {
      "question": "Is every selected passage guaranteed to answer the question?",
      "answer": "No. Relevance labels may be imperfect, and the final answer still needs usefulness validation."
    }
  },
  "file:fixtures/cases.jsonl": {
    "title": "Create independent model-response scenarios",
    "overview": "Define separate draft, grounding, usefulness and rewrite responses for each scenario. The application consumes these responses through actual adapter calls; no fixture names are production routing rules.",
    "lines": [
      {
        "code": "touch fixtures/cases.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What makes the labels independent?",
      "answer": "Separate scripted responses exist for generation, grounding, usefulness and rewrite."
    }
  },
  "step:47": {
    "title": "Label useful, off-topic, malformed and unsupported cases",
    "overview": "Use the same original factual question with different controlled replies. A genuinely supported cache fact is off topic; strict parsing and earlier support failure exercise separate refusals.",
    "lines": [
      {
        "code": "{\"id\": \"U01\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": null}",
        "explanation": "Answers both parts with supported claims."
      },
      {
        "code": "{\"id\": \"U02\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}",
        "explanation": "Cites a true cache fact but fails the requested task."
      },
      {
        "code": "{\"id\": \"U03\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": \"false\", \"reason\": \"Off topic.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}",
        "explanation": "Supplies an invalid string Boolean judgment."
      },
      {
        "code": "{\"id\": \"U04\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": false, \"unsupported_claims\": [1]}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}",
        "explanation": "Supplies an unsupported factual claim rejected earlier."
      }
    ],
    "interview": {
      "question": "Which case proves grounding alone is insufficient?",
      "answer": "U02, whose true cache statement does not answer the index question."
    }
  },
  "step:48": {
    "title": "Label exhausted credit and source-free tasks",
    "overview": "Use the existing noisy retrieval case to exhaust credit before a negative usefulness verdict. Include approved and unhelpful direct tasks plus an upstream insufficient-evidence result.",
    "lines": [
      {
        "code": "{\"id\": \"U05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Omits how lookup narrows the query.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}",
        "explanation": "Returns an incomplete answer after earlier correction."
      },
      {
        "code": "{\"id\": \"U06\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Performs the requested uppercase transformation.\"}, \"rewrite\": null}",
        "explanation": "Approves an exact uppercase task."
      },
      {
        "code": "{\"id\": \"U07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": false, \"reason\": \"Scripted negative direct judgment.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}",
        "explanation": "Scripts a negative direct judgment to verify refusal."
      },
      {
        "code": "{\"id\": \"U08\", \"question\": \"Which backup protects data from power outages?\", \"draft\": null, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}",
        "explanation": "Represents upstream refusal without a draft."
      }
    ],
    "interview": {
      "question": "Why script a negative judgment for otherwise exact uppercase?",
      "answer": "To test the safe direct failure branch independently, not claim the judgment is correct."
    }
  },
  "step:49": {
    "title": "Label rejected rewrite and allowed web examples",
    "overview": "An unchanged query and malformed rewrite must consume the one attempt without creating a handoff. The permitted web case tests useful factual answers using actual fake-provider evidence.",
    "lines": [
      {
        "code": "{\"id\": \"U09\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"How does an index map keys and narrow the query?\"}}",
        "explanation": "Returns an unchanged retrieval query."
      },
      {
        "code": "{\"id\": \"U10\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": \"not JSON\"}",
        "explanation": "Returns malformed rewrite output."
      },
      {
        "code": "{\"id\": \"U11\", \"question\": \"vector index\", \"draft\": {\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Explains the vector index concept.\"}, \"rewrite\": null}",
        "explanation": "Approves a claim supported by permitted web evidence."
      }
    ],
    "interview": {
      "question": "Does an unchanged rewrite create another retrieval handoff?",
      "answer": "No. The earlier rewrite validator rejects it."
    }
  },
  "file:src/answer_usefulness/fixture.py": {
    "title": "Create a controlled adapter client",
    "overview": "Implement one small fixture client that returns independent replies for the actual draft, support, usefulness and rewriting requests. Record the serialized payloads for tests to inspect.",
    "lines": [
      {
        "code": "touch src/answer_usefulness/fixture.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why record serialized request payloads?",
      "answer": "Tests can show exactly which operation and original question reached the model."
    }
  },
  "step:51": {
    "title": "Import fixture and actual adapter tools",
    "overview": "Use the prior duplicate-key JSON parser and real chat adapter. The fixture produces the same message type expected by the adapter without calling a live service.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "code": "from langchain_core.messages import AIMessage",
        "explanation": "Imports the actual model response class."
      },
      {
        "code": "from document_grader.validation import unique_keys",
        "explanation": "Reuses strict duplicate-key detection."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports the actual model adapter."
      },
      {
        "code": "from switchable_llm.config import load_settings",
        "explanation": "Loads the trusted backend configuration."
      }
    ],
    "interview": {
      "question": "Do fixture replies bypass the adapter?",
      "answer": "No. They are returned through the real Adapter.ask interface."
    }
  },
  "step:52": {
    "title": "Validate each fixture row",
    "overview": "Load the separately authored scenario records and reject duplicate IDs, unexpected fields and missing questions. Malformed model responses remain possible intentionally so the pipeline can test refusal.",
    "lines": [
      {
        "code": "def load_cases(path: Path) -> dict:",
        "explanation": "Defines loading from an explicit path."
      },
      {
        "code": "cases = {}",
        "explanation": "Stores scenarios keyed by ID."
      },
      {
        "code": "for line in path.read_text(encoding=\"utf-8\").splitlines():",
        "explanation": "Reads each newline-delimited JSON record."
      },
      {
        "code": "row = json.loads(line, object_pairs_hook=unique_keys)",
        "explanation": "Rejects duplicate JSON keys."
      },
      {
        "code": "if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:",
        "explanation": "Requires the exact scenario field names."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects malformed fixture structure."
      }
    ],
    "interview": {
      "question": "Why retain deliberately malformed model response strings?",
      "answer": "They exercise the actual failed parsing paths."
    }
  },
  "step:53": {
    "title": "Validate identity and return unique cases",
    "overview": "Ensure fixture IDs and questions are nonempty strings before indexing scenarios. Accept multiple scenarios for one question so only model responses differ during the usefulness comparison.",
    "lines": [
      {
        "code": "if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:",
        "explanation": "Checks the unique nonempty case identifier."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects duplicate or invalid IDs."
      },
      {
        "code": "if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():",
        "explanation": "Checks the original question."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects invalid question data."
      },
      {
        "code": "cases[row[\"id\"]] = row",
        "explanation": "Indexes the scenario for explicit selection."
      },
      {
        "code": "if not cases:",
        "explanation": "Rejects an empty fixture file."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Signals invalid input."
      },
      {
        "code": "return cases",
        "explanation": "Returns the validated fixture table."
      }
    ],
    "interview": {
      "question": "May two cases share the same original question?",
      "answer": "Yes. Independent model outputs can contrast useful and unhelpful answers."
    }
  },
  "step:54": {
    "title": "Parse and record the actual rewrite requests",
    "overview": "The earlier rewriter uses a distinct structured request marker. Recognize it and record the original question and preceding local evidence hints before returning its independently scripted response.",
    "lines": [
      {
        "code": "class FixtureClient:",
        "explanation": "Defines the simulated model client."
      },
      {
        "code": "def __init__(self, case: dict):",
        "explanation": "Accepts one independent fixture case."
      },
      {
        "code": "self.case, self.requests = case, []",
        "explanation": "Stores responses and actual request history."
      },
      {
        "code": "def invoke(self, messages):",
        "explanation": "Implements the chat invocation interface."
      },
      {
        "code": "text = messages[-1][1]",
        "explanation": "Finds the human prompt text."
      },
      {
        "code": "if \"\\nREWRITE_JSON\\n\" in text:",
        "explanation": "Recognizes the actual rewrite request marker."
      },
      {
        "code": "data = {\"kind\": \"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\", 1)[1])}",
        "explanation": "Parses the existing serialized rewrite payload."
      }
    ],
    "interview": {
      "question": "Which field does the earlier rewrite function use for the original question?",
      "answer": "original_question."
    }
  },
  "step:55": {
    "title": "Select independent responses for each stage",
    "overview": "Every other model call uses the previous structured task marker. Dispatch by the actual operation rather than case identity, then keep the parsed payload and return reply text.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Handles the other structured prompt format."
      },
      {
        "code": "data = json.loads(text.split(\"\\nTASK_JSON\\n\", 1)[1])",
        "explanation": "Parses actual task data."
      },
      {
        "code": "self.requests.append(data)",
        "explanation": "Records the request payload."
      },
      {
        "code": "key = {\"draft\": \"draft\", \"grounding\": \"verdict\", \"direct\": \"draft\",",
        "explanation": "Maps generation and grounding stages."
      },
      {
        "code": "\"direct_judge\": \"verdict\", \"usefulness\": \"usefulness\", \"rewrite\": \"rewrite\"}[data[\"kind\"]]",
        "explanation": "Maps direct judgment, usefulness and rewriting."
      },
      {
        "code": "response = self.case[key]",
        "explanation": "Selects the independently scripted response."
      },
      {
        "code": "return AIMessage(content=response if isinstance(response, str) else json.dumps(response))",
        "explanation": "Returns a genuine message object."
      }
    ],
    "interview": {
      "question": "Does a positive usefulness label itself cause success?",
      "answer": "Only after valid upstream input and strict judge parsing."
    }
  },
  "step:56": {
    "title": "Wrap fixture client in the existing adapter",
    "overview": "Create the normal adapter with fixture mode and configured settings. Actual upstream generation, usefulness and rewrite functions can all invoke it through the same public interface.",
    "lines": [
      {
        "code": "def fixture_adapter(case: dict) -> Adapter:",
        "explanation": "Defines the fixture adapter factory."
      },
      {
        "code": "return Adapter(load_settings(), FixtureClient(case), \"fixture\")",
        "explanation": "Wraps the client in the actual previous adapter."
      }
    ],
    "interview": {
      "question": "Which production interface does the test fixture implement?",
      "answer": "The existing chat client invoke interface."
    }
  },
  "file:src/answer_usefulness/cli.py": {
    "title": "Create the installed console interface",
    "overview": "Connect actual route and correction adapters, local corpus and controlled or live judgment responses to the reusable runner. Keep external model and web consent distinct.",
    "lines": [
      {
        "code": "touch src/answer_usefulness/cli.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What does the CLI add on top of the grading function?",
      "answer": "Configuration, integration with actual prior packages and serializable results."
    }
  },
  "step:58": {
    "title": "Import configuration and fixture adapters",
    "overview": "Start with argument parsing, JSON output and trusted environment settings. Reuse the router and correction fixture factories from the completed lessons instead of copying their behavior.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command-line argument handling."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON results."
      },
      {
        "code": "import os",
        "explanation": "Imports environment access."
      },
      {
        "code": "import sys",
        "explanation": "Imports error output stream."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports immutable result conversion."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports file paths."
      },
      {
        "code": "from adaptive_router.fixture import fixture_adapter as router_fixture",
        "explanation": "Uses actual router fixture adapter."
      },
      {
        "code": "from corrective_retrieval.fixture import fixture_adapter as correction_fixture",
        "explanation": "Uses actual correction fixture adapter."
      }
    ],
    "interview": {
      "question": "Where are model route and relevance labels loaded?",
      "answer": "By actual earlier fixture adapter factories."
    }
  },
  "step:59": {
    "title": "Import prior local retrieval and provider interfaces",
    "overview": "The CLI uses the actual previous correction pipeline and local index with checked embeddings. Import their interfaces alongside model settings and permission-gated provider creation for optional use.",
    "lines": [
      {
        "code": "from corrective_retrieval.pipeline import corrective_retrieve",
        "explanation": "Imports real bounded correction."
      },
      {
        "code": "from local_retrieval.embeddings import get_embeddings",
        "explanation": "Imports checked embedding construction."
      },
      {
        "code": "from local_retrieval.records import RetrievalError, load_chunks",
        "explanation": "Imports validated corpus loading and errors."
      },
      {
        "code": "from local_retrieval.retrieval import build_index",
        "explanation": "Imports actual vector indexing."
      },
      {
        "code": "from switchable_llm.adapter import get_llm",
        "explanation": "Imports genuine model factory."
      },
      {
        "code": "from switchable_llm.config import BackendError, load_settings",
        "explanation": "Imports backend configuration."
      },
      {
        "code": "from web_fallback.cli import open_provider",
        "explanation": "Imports lazy prior search provider."
      },
      {
        "code": "from web_fallback.policy import parse_allow_web",
        "explanation": "Imports strict external search permission."
      }
    ],
    "interview": {
      "question": "What enables real web requests?",
      "answer": "Explicit ALLOW_WEB and an explicitly selected real provider, subject to upstream gate checks."
    }
  },
  "step:60": {
    "title": "Declare command input and mode",
    "overview": "The new command accepts the original question and required corpus. Choose exactly one deterministic fixture case or actual inference mode, ensuring the learner can reproduce every scenario.",
    "lines": [
      {
        "code": "from .fixture import fixture_adapter, load_cases",
        "explanation": "Imports our controlled fixture adapter."
      },
      {
        "code": "from .runner import run_pipeline",
        "explanation": "Imports integrated orchestration."
      },
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed command function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")",
        "explanation": "Names the command purpose."
      },
      {
        "code": "parser.add_argument(\"question\")",
        "explanation": "Accepts the exact original question."
      },
      {
        "code": "parser.add_argument(\"--corpus\", type=Path, required=True)",
        "explanation": "Requires the corpus path."
      },
      {
        "code": "mode = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires exactly one execution mode."
      }
    ],
    "interview": {
      "question": "Can fixture and live mode both be selected?",
      "answer": "No. They are mutually exclusive."
    }
  },
  "step:61": {
    "title": "Expose optional fixture and authorization flags",
    "overview": "Allow the caller to select fixture files or live inference, including optional local synthetic embeddings. Explicit permission for hosted chat is independent from the prior search gate.",
    "lines": [
      {
        "code": "mode.add_argument(\"--case\")",
        "explanation": "Selects one fixture case."
      },
      {
        "code": "mode.add_argument(\"--live\", action=\"store_true\")",
        "explanation": "Selects actual inference explicitly."
      },
      {
        "code": "parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))",
        "explanation": "Provides response fixture path."
      },
      {
        "code": "parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))",
        "explanation": "Provides independent route label path."
      },
      {
        "code": "parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))",
        "explanation": "Provides correction labels path."
      },
      {
        "code": "parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")",
        "explanation": "Optionally fixes embedding vectors in live mode."
      },
      {
        "code": "parser.add_argument(\"--allow-api\", action=\"store_true\")",
        "explanation": "Requires external chat consent flag."
      },
      {
        "code": "parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")",
        "explanation": "Defaults to fake search provider."
      }
    ],
    "interview": {
      "question": "Does selecting live mode automatically authorize external chat?",
      "answer": "No. API mode also requires explicit allow-api."
    }
  },
  "step:62": {
    "title": "Validate configuration and select actual adapters",
    "overview": "Parse the trusted web permission and backend settings before constructing remote clients. In fixture mode validate that the case question matches the exact original input string.",
    "lines": [
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses command-line selections."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled error handling."
      },
      {
        "code": "allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))",
        "explanation": "Parses trusted search permission."
      },
      {
        "code": "settings = load_settings()",
        "explanation": "Loads actual model configuration."
      },
      {
        "code": "if args.live and settings.backend == \"api\" and not args.allow_api:",
        "explanation": "Checks explicit authorization for hosted chat."
      },
      {
        "code": "raise ValueError(\"external_chat_denied\")",
        "explanation": "Rejects unauthorized live API mode."
      },
      {
        "code": "scenario = None if args.live else load_cases(args.fixtures).get(args.case)",
        "explanation": "Selects exact fixture record when applicable."
      },
      {
        "code": "if not args.live and (scenario is None or scenario[\"question\"] != args.question):",
        "explanation": "Checks fixture matches the original question."
      }
    ],
    "interview": {
      "question": "Why reject a case/question mismatch?",
      "answer": "A scripted response authored for one question must not be used for a different input."
    }
  },
  "step:63": {
    "title": "Build real upstream retrieval lazily",
    "overview": "After validating mode and identity, load the actual corpus and routing adapter. The local correction callback builds real vector retrieval only when the prior resolver requests it.",
    "lines": [
      {
        "code": "raise ValueError(\"invalid_case\")",
        "explanation": "Rejects mismatched scenario identity."
      },
      {
        "code": "chunks = load_chunks(args.corpus)",
        "explanation": "Loads the validated corpus."
      },
      {
        "code": "router = get_llm() if args.live else router_fixture(args.route_labels)",
        "explanation": "Constructs the actual routing adapter."
      },
      {
        "code": "judge = router if args.live else fixture_adapter(scenario)",
        "explanation": "Selects the judging adapter."
      },
      {
        "code": "def correct(question):",
        "explanation": "Defines lazy local correction."
      },
      {
        "code": "embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)",
        "explanation": "Selects checked embeddings."
      },
      {
        "code": "index = build_index(chunks, embedder)",
        "explanation": "Builds the actual index."
      },
      {
        "code": "grader = router if args.live else correction_fixture(args.correction_cases)",
        "explanation": "Uses the actual earlier relevance and correction adapter."
      }
    ],
    "interview": {
      "question": "Is the vector index constructed for a direct task?",
      "answer": "No. The resolver calls local correction only for local routes."
    }
  },
  "step:64": {
    "title": "Run the composed stages and return controlled errors",
    "overview": "Invoke the existing correction function and the integrated runner with the original question, actual permission and lazy provider. Report invalid inputs or backend setup through a controlled exit.",
    "lines": [
      {
        "code": "return corrective_retrieve(grader, question, index, embedder)",
        "explanation": "Runs the prior actual bounded correction."
      },
      {
        "code": "draft, result, previous = run_pipeline(args.question, chunks, router, judge, correct,",
        "explanation": "Runs the integrated usefulness workflow."
      },
      {
        "code": "lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web)",
        "explanation": "Supplies lazy actual provider and permission."
      },
      {
        "code": "except (ValueError, OSError, RetrievalError, BackendError):",
        "explanation": "Catches controlled input and backend errors."
      },
      {
        "code": "print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)",
        "explanation": "Prints a generic diagnostic."
      },
      {
        "code": "return 1",
        "explanation": "Returns unsuccessful command status."
      }
    ],
    "interview": {
      "question": "Does a refused answer necessarily produce a nonzero command exit?",
      "answer": "No. Refusal is a valid structured pipeline outcome."
    }
  },
  "step:65": {
    "title": "Serialize final decision separately from upstream diagnostics",
    "overview": "The final result owns the accepted answer field. Keep earlier approved text as a diagnostic candidate and upstream model call count separately, with the previous rewrite attempt count.",
    "lines": [
      {
        "code": "payload = asdict(result)",
        "explanation": "Converts the final outcome to a dictionary."
      },
      {
        "code": "payload[\"verdict\"] = result.verdict.model_dump() if result.verdict is not None else None",
        "explanation": "Serializes the separate strict judgment."
      },
      {
        "code": "payload[\"upstream_candidate\"] = draft.answer",
        "explanation": "Retains the prior approved candidate diagnostically."
      },
      {
        "code": "payload[\"upstream_supported\"] = draft.status == \"grounded\"",
        "explanation": "Reports prior factual support status."
      },
      {
        "code": "payload[\"upstream_model_calls\"] = draft.model_calls",
        "explanation": "Counts earlier draft and support requests."
      },
      {
        "code": "payload[\"previous_rewrite_attempts\"] = previous",
        "explanation": "Records earlier retrieval rewrite attempts."
      },
      {
        "code": "print(json.dumps(payload, ensure_ascii=False, indent=2))",
        "explanation": "Prints the structured final result."
      },
      {
        "code": "return 0",
        "explanation": "Returns successful command execution."
      }
    ],
    "interview": {
      "question": "Which field should a client display as the final answer?",
      "answer": "answer, only when status is useful."
    }
  },
  "file:tests/test_usefulness.py": {
    "title": "Create independent integration tests",
    "overview": "Use real earlier retrieval, routing and grounding pipelines with independently scripted model outcomes. Add tests that inspect the actual judge and rewrite request payloads and call counts.",
    "lines": [
      {
        "code": "touch tests/test_usefulness.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why run the real prior pipeline in tests?",
      "answer": "It proves the lessons compose through their actual interfaces."
    }
  },
  "step:67": {
    "title": "Import integrated testing tools",
    "overview": "Import the actual previous model adapter, retrieval and routing helpers with pytest and HTTPX. The SDK wire test will intercept its outgoing HTTP request without live inference.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports structured request parsing."
      },
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable result modification for negative tests."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports path handling."
      },
      {
        "code": "import httpx",
        "explanation": "Imports intercepted HTTP transport."
      },
      {
        "code": "import pytest",
        "explanation": "Imports automated test tools."
      },
      {
        "code": "from switchable_llm import adapter as upstream",
        "explanation": "Imports the genuine model adapter module."
      },
      {
        "code": "from adaptive_router.fixture import fixture_adapter as router_fixture",
        "explanation": "Uses actual deterministic router."
      },
      {
        "code": "from corrective_retrieval.fixture import fixture_adapter as correction_fixture",
        "explanation": "Uses actual correction label adapter."
      }
    ],
    "interview": {
      "question": "Which library intercepts the real SDK HTTP path?",
      "answer": "HTTPX MockTransport."
    }
  },
  "step:68": {
    "title": "Import actual engine and locate test fixtures",
    "overview": "Locate the repository corpus and this project’s independent labels using file-relative paths. This supports running the tests from another working directory after installing the locked package.",
    "lines": [
      {
        "code": "from corrective_retrieval.pipeline import corrective_retrieve",
        "explanation": "Imports actual local correction."
      },
      {
        "code": "from local_retrieval.embeddings import get_embeddings",
        "explanation": "Imports checked fixture embeddings."
      },
      {
        "code": "from local_retrieval.records import load_chunks",
        "explanation": "Imports corpus loading."
      },
      {
        "code": "from local_retrieval.retrieval import build_index",
        "explanation": "Imports vector index construction."
      },
      {
        "code": "from web_fallback.cli import open_provider",
        "explanation": "Imports actual fake or real provider factory."
      },
      {
        "code": "from answer_usefulness.fixture import fixture_adapter, load_cases",
        "explanation": "Imports independent model fixture adapter."
      },
      {
        "code": "from answer_usefulness.grader import grade_usefulness",
        "explanation": "Imports the public grader."
      },
      {
        "code": "from answer_usefulness.runner import run_pipeline",
        "explanation": "Imports the real composed runner."
      }
    ],
    "interview": {
      "question": "What fixture still uses an actual similarity index?",
      "answer": "The deterministic local embedding path."
    }
  },
  "step:69": {
    "title": "Resolve paths and prepare a real local correction callback",
    "overview": "Load the cases and actual preceding corpus, then define a helper running the integrated workflow. It builds a real local index on deterministic embeddings when requested.",
    "lines": [
      {
        "code": "ROOT = Path(__file__).resolve().parents[3]",
        "explanation": "Finds repository root."
      },
      {
        "code": "FIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"",
        "explanation": "Locates current fixture files."
      },
      {
        "code": "CORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"",
        "explanation": "Uses the real earlier corpus."
      },
      {
        "code": "CASES = load_cases(FIXTURES / \"cases.jsonl\")",
        "explanation": "Loads independently scripted model replies."
      },
      {
        "code": "def run_case(id, *, case=None, allow_web=False, adapter=None):",
        "explanation": "Defines the integrated test helper."
      },
      {
        "code": "row = CASES[id] if case is None else case",
        "explanation": "Selects or overrides controlled response data."
      },
      {
        "code": "chunks = load_chunks(CORPUS)",
        "explanation": "Loads actual corpus records."
      }
    ],
    "interview": {
      "question": "Can the negative tests substitute malformed responses?",
      "answer": "Yes, while preserving the real code path."
    }
  },
  "step:70": {
    "title": "Execute all earlier stages through installed packages",
    "overview": "Supply actual correction and router fixtures, the fake search provider and either the test adapter or genuine SDK. Return the actual upstream result, final decision and client.",
    "lines": [
      {
        "code": "judge = adapter if adapter is not None else fixture_adapter(row)",
        "explanation": "Selects the actual judge adapter."
      },
      {
        "code": "def correct(q):",
        "explanation": "Defines lazy earlier correction."
      },
      {
        "code": "embedder = get_embeddings(fixture=True)",
        "explanation": "Uses deterministic checked embeddings."
      },
      {
        "code": "return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)",
        "explanation": "Executes genuine earlier correction with independent labels."
      },
      {
        "code": "draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),",
        "explanation": "Runs the actual composed pipeline."
      },
      {
        "code": "judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)",
        "explanation": "Supplies genuine fake provider and trusted permission."
      },
      {
        "code": "return draft, result, previous, judge.client",
        "explanation": "Returns outcomes and recorded client."
      }
    ],
    "interview": {
      "question": "Does the test stub out grade_usefulness?",
      "answer": "No. It runs the actual public implementation."
    }
  },
  "step:71": {
    "title": "Specify independent expected outcome matrix",
    "overview": "Declare expected decisions and model counts before executing scenarios. Cover useful grounded answers, off-topic supported claims, malformed judgments, unsupported drafts, exhausted credit and source-free transformations.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [",
        "explanation": "Parameterizes input and expected independent outcome."
      },
      {
        "code": "(\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),",
        "explanation": "Expects supported useful acceptance."
      },
      {
        "code": "(\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),",
        "explanation": "Expects supported off-topic rewrite handoff."
      },
      {
        "code": "(\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),",
        "explanation": "Expects malformed judgment refusal."
      },
      {
        "code": "(\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),",
        "explanation": "Expects prior unsupported claim to skip judgment."
      },
      {
        "code": "(\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),",
        "explanation": "Expects exhausted credit refusal."
      },
      {
        "code": "(\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),",
        "explanation": "Expects accepted direct transformation."
      },
      {
        "code": "(\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),",
        "explanation": "Expects negative direct judgment without rewrite."
      }
    ],
    "interview": {
      "question": "Which branch must consume no new rewrite credit?",
      "answer": "The grounded negative verdict when prior correction already used it."
    }
  },
  "step:72": {
    "title": "Assert outcome, request count and shared rewrite limit",
    "overview": "Add missing evidence, unchanged and malformed rewrite and permitted web scenarios. Compare exact statuses, call counts and prior attempts while ensuring no rejected answer becomes final.",
    "lines": [
      {
        "code": "(\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),",
        "explanation": "Expects insufficient evidence to skip grading."
      },
      {
        "code": "(\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),",
        "explanation": "Expects unchanged rewrite to refuse."
      },
      {
        "code": "(\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),",
        "explanation": "Expects malformed rewrite to refuse."
      },
      {
        "code": "(\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])",
        "explanation": "Expects permitted web answer to pass."
      },
      {
        "code": "def test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):",
        "explanation": "Defines the parameterized test function."
      },
      {
        "code": "draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")",
        "explanation": "Runs actual workflow for each fixture."
      },
      {
        "code": "assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)",
        "explanation": "Compares exact upstream and final decisions."
      },
      {
        "code": "assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)",
        "explanation": "Compares independent stage counters."
      }
    ],
    "interview": {
      "question": "Does one failed rewrite restore the consumed credit?",
      "answer": "No. An attempted rewrite consumes the credit."
    }
  },
  "step:73": {
    "title": "Check final accepted answer and original question",
    "overview": "Verify the actual recorded requests independently of counters, and make sure the previous and current rewrite counts never exceed one. Preserve the input question exactly throughout.",
    "lines": [
      {
        "code": "assert len(client.requests) == draft.model_calls + calls + rewrites",
        "explanation": "Compares actual adapter request count."
      },
      {
        "code": "assert result.remaining_rewrite_credit == 1 - previous - rewrites",
        "explanation": "Enforces a shared single rewrite credit."
      },
      {
        "code": "assert result.question == draft.question == CASES[id][\"question\"]",
        "explanation": "Checks unchanged original question."
      },
      {
        "code": "assert result.answer == (draft.answer if status == \"useful\" else None)",
        "explanation": "Only useful results keep accepted text."
      },
      {
        "code": "assert bool(result.rewritten_query) == (status == \"rewrite_ready\")",
        "explanation": "Only a rewrite handoff has a proposed query."
      }
    ],
    "interview": {
      "question": "What proves the counters are not merely printed fixture labels?",
      "answer": "They match independently recorded actual model requests."
    }
  },
  "step:74": {
    "title": "Prove support does not imply usefulness",
    "overview": "Inspect the actual off-topic candidate and show that the cited cache fact is identical to its real source. Verify the independent usefulness judge rejects it despite grounding approval.",
    "lines": [
      {
        "code": "def test_grounded_but_unhelpful():",
        "explanation": "Defines the critical distinct-judgment test."
      },
      {
        "code": "draft, result, previous, client = run_case(\"U02\")",
        "explanation": "Runs the off-topic fixture through actual prior stages."
      },
      {
        "code": "assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"",
        "explanation": "Checks grounding and exact cited ID."
      },
      {
        "code": "assert draft.draft.claims[0].text == draft.citations[0].text",
        "explanation": "Proves the claim equals its actual source."
      },
      {
        "code": "assert result.verdict.useful is False and result.answer is None",
        "explanation": "Checks separate failure and absent published answer."
      },
      {
        "code": "assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]",
        "explanation": "Verifies four distinct model operations."
      }
    ],
    "interview": {
      "question": "Why is the cache claim factually supported?",
      "answer": "It matches the original E1 snippet exactly."
    }
  },
  "step:75": {
    "title": "Inspect exact usefulness and rewrite payloads",
    "overview": "Check that usefulness receives only the original question and approved candidate, while the actual rewrite payload preserves the same original question and actual local citation context.",
    "lines": [
      {
        "code": "judge, rewrite = client.requests[-2:]",
        "explanation": "Selects the recorded final two payloads."
      },
      {
        "code": "assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}",
        "explanation": "Checks exact usefulness request contents."
      },
      {
        "code": "assert rewrite[\"original_question\"] == draft.question",
        "explanation": "Checks unchanged original query in actual rewrite."
      },
      {
        "code": "assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]",
        "explanation": "Checks original local citation hint."
      },
      {
        "code": "assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]",
        "explanation": "Verifies the accepted proposal text."
      },
      {
        "code": "assert previous == 0",
        "explanation": "Verifies no earlier rewrite occurred."
      }
    ],
    "interview": {
      "question": "Does the usefulness reason replace the question?",
      "answer": "No. The actual rewriter receives the original question."
    }
  },
  "step:76": {
    "title": "Reject malformed judgment variants",
    "overview": "The strict helper rejects invalid JSON, non-Boolean fields, duplicates, missing or extra fields, and empty reasons. Every malformed outcome must fail closed without making a rewrite request.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"bad\", [",
        "explanation": "Defines malformed judge cases."
      },
      {
        "code": "\"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},",
        "explanation": "Tests invalid JSON and Boolean coercion."
      },
      {
        "code": "{\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},",
        "explanation": "Tests blank, missing and extra fields."
      },
      {
        "code": "'{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])",
        "explanation": "Tests duplicate keys and oversized reason."
      },
      {
        "code": "def test_malformed(bad):",
        "explanation": "Defines the negative test."
      },
      {
        "code": "row = {**CASES[\"U01\"], \"usefulness\": bad}",
        "explanation": "Overrides only the independent judgment."
      },
      {
        "code": "_, result, _, client = run_case(\"U01\", case=row)",
        "explanation": "Runs actual upstream and usefulness stages."
      }
    ],
    "interview": {
      "question": "What must an invalid judge reply never do?",
      "answer": "Promote an answer or trigger rewriting."
    }
  },
  "step:77": {
    "title": "Assert every malformed reply refuses without rewriting",
    "overview": "A malformed response is not a valid negative judgment. Verify the output contains no accepted answer, no valid verdict and no rewrite, alongside the actual request sequence.",
    "lines": [
      {
        "code": "assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)",
        "explanation": "Checks explicit refusal and absent answer."
      },
      {
        "code": "assert result.verdict is None and result.rewrite_attempts == 0",
        "explanation": "Checks no parsed verdict or rewrite attempt."
      },
      {
        "code": "assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]",
        "explanation": "Verifies actual model request order."
      }
    ],
    "interview": {
      "question": "Why not retry automatically on malformed output?",
      "answer": "The later graph must own any bounded retry policy."
    }
  },
  "step:78": {
    "title": "Verify invalid credit and inconsistent approved output",
    "overview": "Protect the caller’s rewrite budget from accidental Boolean or oversized integer values. Also change only approved answer text on an actual upstream result to test consistency.",
    "lines": [
      {
        "code": "def test_invalid_credit_and_tampering():",
        "explanation": "Defines caller boundary checks."
      },
      {
        "code": "draft, _, _, _ = run_case(\"U01\")",
        "explanation": "Obtains an actual valid upstream result."
      },
      {
        "code": "adapter = fixture_adapter(CASES[\"U01\"])",
        "explanation": "Makes a fresh recorded adapter."
      },
      {
        "code": "for credit in (True, -1, 2, \"1\"):",
        "explanation": "Tries invalid and coerced credits."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):",
        "explanation": "Requires a controlled validation error."
      },
      {
        "code": "grade_usefulness(adapter, draft, rewrite_credit=credit)",
        "explanation": "Calls public grading function."
      },
      {
        "code": "bad = replace(draft, answer=\"unvalidated text\")",
        "explanation": "Simulates inconsistent accepted text."
      }
    ],
    "interview": {
      "question": "Is true accepted as integer credit one?",
      "answer": "No. The credit must have exact Python int type."
    }
  },
  "step:79": {
    "title": "Verify the ineligible result never reaches a model",
    "overview": "Check that modified accepted text is not the earlier rendered structured draft. The deterministic eligibility gate rejects it before any usefulness or rewriting request can occur.",
    "lines": [
      {
        "code": "result = grade_usefulness(adapter, bad, rewrite_credit=1)",
        "explanation": "Runs the actual consistency gate."
      },
      {
        "code": "assert result.reason == \"upstream_not_approved\" and result.answer is None",
        "explanation": "Checks explicit refusal and absent answer."
      },
      {
        "code": "assert not adapter.client.requests",
        "explanation": "Proves zero new model requests."
      },
      {
        "code": "draft, result, _, client = run_case(\"U11\", allow_web=False)",
        "explanation": "Runs denied web case."
      },
      {
        "code": "assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0",
        "explanation": "Requires upstream abstention and no usefulness call."
      },
      {
        "code": "assert not client.requests",
        "explanation": "Proves no draft, judge or rewrite request."
      }
    ],
    "interview": {
      "question": "Can denied web evidence reach the usefulness judge?",
      "answer": "No. The upstream refusal never qualifies."
    }
  },
  "step:80": {
    "title": "Intercept real SDK requests without inference",
    "overview": "Use the actual earlier Ollama SDK factory with an intercepted HTTP transport. A fixture handler checks the genuine serialized model selection and extracts each operation-specific structured payload.",
    "lines": [
      {
        "code": "def test_actual_sdk_wire(monkeypatch):",
        "explanation": "Defines actual SDK wire integration test."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")",
        "explanation": "Selects genuine local model backend."
      },
      {
        "code": "original = upstream.ChatOllama",
        "explanation": "Retains the real provider constructor."
      },
      {
        "code": "requests = []",
        "explanation": "Collects intercepted serialized payloads."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines synthetic HTTP response handler."
      },
      {
        "code": "assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"",
        "explanation": "Checks actual provider endpoint."
      },
      {
        "code": "data = json.loads(request.content)",
        "explanation": "Reads serialized request JSON."
      },
      {
        "code": "assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0",
        "explanation": "Checks model name and temperature."
      }
    ],
    "interview": {
      "question": "Does the HTTP mock prove the real model makes accurate judgments?",
      "answer": "No. It proves the genuine SDK and application request mechanics."
    }
  },
  "step:81": {
    "title": "Respond independently to each actual serialized operation",
    "overview": "Handle the real rewrite marker separately from earlier structured task requests. Record each parsed payload and return independent response labels using the real provider response format.",
    "lines": [
      {
        "code": "text = data[\"messages\"][-1][\"content\"]",
        "explanation": "Extracts actual sent human prompt."
      },
      {
        "code": "if \"\\nREWRITE_JSON\\n\" in text:",
        "explanation": "Recognizes rewrite request serialization."
      },
      {
        "code": "payload = {\"kind\":\"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])}",
        "explanation": "Parses actual rewrite data."
      },
      {
        "code": "else:",
        "explanation": "Handles regular task request format."
      },
      {
        "code": "payload = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])",
        "explanation": "Parses structured request payload."
      },
      {
        "code": "requests.append(payload)",
        "explanation": "Records each actual request."
      },
      {
        "code": "key = {\"draft\":\"draft\",\"grounding\":\"verdict\",\"usefulness\":\"usefulness\",\"rewrite\":\"rewrite\"}[payload[\"kind\"]]",
        "explanation": "Selects independent response stage."
      },
      {
        "code": "reply = json.dumps(CASES[\"U02\"][key])",
        "explanation": "Serializes the scripted response."
      }
    ],
    "interview": {
      "question": "What distinguishes a rewrite request on the wire?",
      "answer": "Its existing REWRITE_JSON marker and original_question field."
    }
  },
  "step:82": {
    "title": "Exercise real model adapter and bounded handoff",
    "overview": "Inject the mock transport into the genuine SDK constructor, not the application grader. Run the full workflow and verify four actual requests and the negative usefulness handoff.",
    "lines": [
      {
        "code": "return httpx.Response(200, json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":reply},\"done\":True})",
        "explanation": "Returns real-shaped SDK response data."
      },
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines provider constructor wrapper."
      },
      {
        "code": "kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)",
        "explanation": "Intercepts local HTTP transport."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Calls genuine SDK constructor."
      },
      {
        "code": "monkeypatch.setattr(upstream, \"ChatOllama\", factory)",
        "explanation": "Installs the test-only factory."
      },
      {
        "code": "draft, result, _, _ = run_case(\"U02\", adapter=upstream.get_llm())",
        "explanation": "Executes actual earlier adapter and workflow."
      },
      {
        "code": "assert result.status == \"rewrite_ready\" and result.answer is None",
        "explanation": "Checks safe rewrite handoff without final answer."
      },
      {
        "code": "assert [p[\"kind\"] for p in requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]",
        "explanation": "Checks four serialized operations."
      }
    ],
    "interview": {
      "question": "How many actual serialized model requests are expected on this path?",
      "answer": "Four: draft, grounding, usefulness and rewrite."
    }
  },
  "step:83": {
    "title": "Verify original question across the actual wire sequence",
    "overview": "Check that every model request maintains the same original question, including the existing rewrite function’s separate property. The rewrite candidate must be the exact validated proposal.",
    "lines": [
      {
        "code": "assert all(p[\"question\"] == draft.question for p in requests[:-1])",
        "explanation": "Checks original question through all standard operations."
      },
      {
        "code": "assert requests[-1][\"original_question\"] == draft.question",
        "explanation": "Checks original question through actual rewrite payload."
      },
      {
        "code": "assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]",
        "explanation": "Checks final proposal identity."
      }
    ],
    "interview": {
      "question": "Is the model allowed to replace the original task in state?",
      "answer": "No. Only the proposed retrieval query changes."
    }
  },
  "step:84": {
    "title": "Inspect authored files",
    "overview": "The implementation and independent fixtures are now authored. Inspect the exact file paths before installation; generated caches and the replay assets are not part of this source listing.",
    "lines": [
      {
        "code": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
        "explanation": "Lists authored Python and fixture files."
      }
    ],
    "interview": {
      "question": "Why exclude generated cache files?",
      "answer": "They are tooling artifacts rather than authored source."
    }
  },
  "step:85": {
    "title": "Inspect the complete metadata",
    "overview": "Review the completed metadata before installing. Confirm the local dependency mappings point to actual previous packages, and verify the command and pinned development dependency are registered.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the complete authored metadata."
      }
    ],
    "interview": {
      "question": "Which command invokes the package?",
      "answer": "answer-usefulness."
    }
  },
  "step:86": {
    "title": "Lock the dependency graph",
    "overview": "Generate the complete resolved dependency graph under Python 3.12. This dependency lock preserves all the actual sibling package paths and exact versions needed for repeatable installation.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and records the dependencies."
      }
    ],
    "interview": {
      "question": "Who generates the lock file?",
      "answer": "uv, from the declared package requirements."
    }
  },
  "step:87": {
    "title": "Install the locked environment",
    "overview": "Install the locked package graph including the grounding and corrective retrieval modules. The deterministic tests require no trained model or live search, only these local dependencies.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the exact locked graph."
      }
    ],
    "interview": {
      "question": "Why install with --locked?",
      "answer": "It rejects silent changes to the resolved dependency graph."
    }
  },
  "step:88": {
    "title": "Inspect the installed project directory",
    "overview": "Check that the isolated environment, source and fixture folders and dependency lock are present. The actual installed command can now execute all stages with independent fixture labels.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Displays ordinary and hidden files."
      }
    ],
    "interview": {
      "question": "Where is the installed console script on Unix?",
      "answer": "In the isolated .venv/bin directory."
    }
  },
  "step:89": {
    "title": "Accept a genuinely useful grounded answer",
    "overview": "The index question receives two supported claims answering both requested parts. The separate usefulness judge approves the unchanged accepted answer and no new rewrite credit is consumed.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U01 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "Why is the approved answer promoted unchanged?",
      "answer": "Both support and separate task usefulness have passed."
    }
  },
  "step:90": {
    "title": "Route a supported but off-topic answer to rewriting",
    "overview": "The earlier overinclusive relevance fixture supplies a real cache passage. Its exact claim passes grounding, but the usefulness verdict rejects it and requests one real query rewrite.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U02 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "What is wrong with this grounded cache answer?",
      "answer": "It is true according to E1 but irrelevant to the requested index lookup."
    }
  },
  "step:91": {
    "title": "Reject an invalid usefulness Boolean",
    "overview": "A string false is not the required JSON Boolean. The strict parsing helper rejects it, so the candidate does not become final and no rewrite request is authorized.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U03 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "What does an invalid judgment return?",
      "answer": "A controlled refusal, not an accepted answer or rewrite proposal."
    }
  },
  "step:92": {
    "title": "Skip unsupported factual claims",
    "overview": "The prior grounding judge rejects an encryption claim. Even though the usefulness fixture contains a positive judgment, this stage never requests it because upstream approval was absent.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U04 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "Can usefulness override an unsupported-claim result?",
      "answer": "No. The upstream refusal exits before the usefulness judge."
    }
  },
  "step:93": {
    "title": "Refuse when earlier correction already used the rewrite credit",
    "overview": "The actual noisy question triggers earlier corrective retrieval, consuming its only rewrite credit. The resulting incomplete but grounded answer fails usefulness, and another rewrite is prohibited.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U05 'How does the query lookup work, not the cache, vector, model or backup?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "Which counter records the earlier rewrite?",
      "answer": "previous_rewrite_attempts, and remaining credit is zero."
    }
  },
  "step:94": {
    "title": "Accept an independently validated direct task",
    "overview": "The earlier deterministic uppercase validation approves the literal transformation. The usefulness judge separately confirms that it fulfills the original request without factual source checks or query rewriting.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U06 'Uppercase this text: \"local retrieval\"'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "What is the final accepted direct text?",
      "answer": "LOCAL RETRIEVAL."
    }
  },
  "step:95": {
    "title": "Refuse a direct task on negative usefulness",
    "overview": "Use a scripted negative judge verdict on the valid direct transformation to exercise the safe control path. The application refuses without using retrieval rewrite credit.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U07 'Uppercase this text: \"local retrieval\"'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "What would be wrong with routing uppercase failure to search?",
      "answer": "Search cannot resolve a literal transformation request."
    }
  },
  "step:96": {
    "title": "Skip insufficient evidence",
    "overview": "The weak backup query uses bounded correction, then the previous denied web gate refuses evidence. No draft or usefulness request can invent a final factual answer.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U08 'Which backup protects data from power outages?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "How many usefulness model calls occur here?",
      "answer": "Zero."
    }
  },
  "step:97": {
    "title": "Consume credit on an unchanged rewrite",
    "overview": "A negative usefulness judgment reaches the actual rewriter, but its scripted proposal repeats the original question. The previous validator rejects unchanged text and the credit remains spent.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U09 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "Can an unchanged proposal be passed to another search?",
      "answer": "No. The actual rewrite validator rejects it."
    }
  },
  "step:98": {
    "title": "Consume credit on malformed rewrite output",
    "overview": "The independent usefulness judgment is a valid no, but rewriting returns malformed JSON. The actual prior function rejects the proposal and no approved result or handoff remains.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U10 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "Does malformed rewrite output restore the credit?",
      "answer": "No. The attempted rewrite already consumed it."
    }
  },
  "step:99": {
    "title": "Accept a useful permitted web answer",
    "overview": "Explicit web permission allows the genuine earlier fake provider to return tagged evidence. Its supported vector index explanation then passes the distinct usefulness judgment without rewriting.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U11 'vector index'",
        "explanation": "Runs the actual installed command with the independent scenario."
      }
    ],
    "interview": {
      "question": "Are these real verified public web sources?",
      "answer": "No. This case uses the actual fake-provider fixture."
    }
  },
  "step:100": {
    "title": "Run the independent usefulness and rewrite contract tests",
    "overview": "Execute the complete tests of prior actual grounding, distinct usefulness judgments, shared rewrite credit, malformed output and genuine model SDK requests intercepted through mock HTTP transport.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the locked automated test suite."
      }
    ],
    "interview": {
      "question": "What is the difference between wire verification and model evaluation?",
      "answer": "Wire verification checks actual request mechanics, not real semantic judgment accuracy."
    }
  },
  "step:101": {
    "title": "Optional: run actual configured local inference",
    "overview": "After configuring the earlier local models, optionally use genuine inference with deterministic embeddings. Evaluate actual usefulness and rewrite quality separately using independent labeled examples and human review.",
    "lines": [
      {
        "code": "uv run --locked answer-usefulness --live --fixture-embeddings --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json 'How does an index map keys and narrow the query?'",
        "explanation": "Runs optional genuine local model inference."
      }
    ],
    "interview": {
      "question": "Does the fixture suite prove live usefulness accuracy?",
      "answer": "No. Live model behavior must be evaluated separately."
    }
  },
  "intro": {
    "title": "Introduction — supported does not mean useful",
    "intro": "Build a separate answer usefulness grader for self-correcting RAG. A fact may be completely supported by a source but still fail to answer the original question. Reuse the real grounded draft and query rewriter: judge task fulfillment with a strict yes/no and short reason, accept only useful answers, and hand off one validated rewrite proposal when a grounded factual answer is unhelpful and credit remains.",
    "sections": [
      {
        "title": "What we build",
        "text": "Build a separate answer usefulness grader for self-correcting RAG. A fact may be completely supported by a source but still fail to answer the original question. Reuse the real grounded draft and query rewriter: judge task fulfillment with a strict yes/no and short reason, accept only useful answers, and hand off one validated rewrite proposal when a grounded factual answer is unhelpful and credit remains."
      },
      {
        "title": "Why a second judge?",
        "text": "A cache fact may match its cited passage exactly but cannot answer a question asking how an index maps keys and narrows queries."
      },
      {
        "title": "Prerequisites and limitations",
        "text": "Python 3.12, uv 0.13.15; actual D03-M07 grounded draft, D03-M05 corrective retrieval, D03-M06 evidence resolver, D03-M03 router and earlier adapter/index. D03-M07 integration of D01-M14/D02-M11 and live inference quality are still pending. Tests use independently scripted judgments, actual retrieval and intercepted SDK transport. A model judge can be wrong. The next D03-M09 graph owns retrieval after a rewrite handoff and the global retry budget; this stage does not run that loop."
      },
      {
        "title": "Learning roadmap",
        "text": "Install the actual prior packages with locked dependencies. → Define strict yes/no usefulness and reason with typed outcomes. → Check upstream approval and preserve the exact original question. → Judge relevance and completeness independently of support. → Call the actual query rewriter only for eligible negative factual judgments. → Verify real pipeline, original question, separate direct path and shared credit."
      },
      {
        "title": "Quick check",
        "text": "Why can a perfectly factual answer still fail the user?"
      }
    ],
    "interview": {
      "question": "How does usefulness differ from support?",
      "answer": "Support checks whether claims follow from evidence; usefulness checks whether the accepted candidate satisfies the original task."
    }
  },
  "step:102": {
    "title": "Your finished answer usefulness grader",
    "overview": "Review the actual installed command output for useful, rewrite-ready and refused decisions. Distinct scripted outcomes show why evidence support alone cannot guarantee fulfillment of the request.",
    "lines": [],
    "interview": {
      "question": "Why is the rewrite-ready status not a final answer?",
      "answer": "It contains only a proposed query for later bounded retrieval."
    }
  },
  "step:103": {
    "title": "Learning and confidence checklist",
    "overview": "Review each concrete distinction and state transition before implementing the next graph. Revisit the corresponding real code step whenever the rewrite budget or judgment boundary feels unclear.",
    "lines": [],
    "interview": {
      "question": "Which project follows usefulness grading?",
      "answer": "D03-M09, bounded adaptive RAG graph and path tracing."
    },
    "review": true
  }
};
