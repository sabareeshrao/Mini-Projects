window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the root of your cloned Mini Projects repository. Keeping the same directory structure lets uv locate the already implemented HTTP client and typed source packages.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the working directory."
      }
    ],
    "interview": {
      "question": "What does pwd report?",
      "answer": "The absolute path of the current working directory."
    }
  },
  "step:2": {
    "title": "Create a separate project",
    "overview": "With the repository root located, make a directory for the new lesson. Keep its source separate so the earlier projects remain intact and independently usable.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m24-bounded-async-concurrency/project",
        "explanation": "Creates the project directory and missing parent directories."
      }
    ],
    "interview": {
      "question": "Why use a separate project directory?",
      "answer": "It isolates the new application and keeps existing source unchanged."
    }
  },
  "step:3": {
    "title": "Enter the source directory",
    "overview": "The new directory now exists. Move into its project subdirectory so all subsequent relative paths, package commands and source edits affect only this mini-project.",
    "lines": [
      {
        "code": "cd ai-d01-m24-bounded-async-concurrency/project",
        "explanation": "Changes the current directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The current working directory used by later commands."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Before authoring any code, confirm that the Python interpreter matches the earlier modular Python lesson. The package declares Python 3.12 so the environment is reproducible.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the installed Python version."
      }
    ],
    "interview": {
      "question": "Which Python series is required here?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "The interpreter is ready. Next confirm uv is present because it resolves the dependency graph, creates an isolated environment and installs our previously verified local package.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What does uv manage?",
      "answer": "Python environments, dependencies, lockfiles and commands."
    }
  },
  "step:6": {
    "title": "Create the package folder",
    "overview": "Reuse the src layout from D01-M21 instead of writing another packaging tutorial. This directory will hold the new typed batch runner, asynchronous fixture and command entry point.",
    "lines": [
      {
        "code": "mkdir -p src/async_lookup",
        "explanation": "Creates the nested application package directory."
      }
    ],
    "interview": {
      "question": "What belongs in the src directory?",
      "answer": "The importable application package."
    }
  },
  "step:7": {
    "title": "Create the test folder",
    "overview": "Keep tests separate from application code, as in the earlier Python projects. These files will verify both concurrency limits, cancellation and isolated failure cases.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the tests directory."
      }
    ],
    "interview": {
      "question": "Why keep test files separate?",
      "answer": "It makes production code and behavioral checks easy to find independently."
    }
  },
  "step:8": {
    "title": "Inspect the starting folders",
    "overview": "The package and test directories are ready. List their names to confirm you are at the source root before adding the package metadata and source files.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists directory entries."
      }
    ],
    "interview": {
      "question": "What does ls display?",
      "answer": "The names of entries in the current directory."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "Create the package metadata in the separate project directory. Reuse the earlier locked Python setup and actual HTTP and source record packages without changing them.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create pyproject.toml before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:10": {
    "title": "Pin the package build backend",
    "overview": "Reuse the earlier setuptools backend and explicitly pin its version. This makes the source installable through uv without introducing an unrelated asynchronous framework or service.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Begins build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      }
    ],
    "interview": {
      "question": "Why pin the build backend?",
      "answer": "It keeps packaging behavior reproducible."
    }
  },
  "step:11": {
    "title": "Declare the package and prior contracts",
    "overview": "Give the project its own package identity and Python version range. Depend on the existing HTTP error and typed source record contracts rather than duplicating them.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Begins package metadata."
      },
      {
        "code": "name = \"bounded-async-lookup\"",
        "explanation": "Names the new package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]",
        "explanation": "Pins the prior local packages."
      }
    ],
    "interview": {
      "question": "Which earlier contracts are reused?",
      "answer": "D01-M23 ClientError and D01-M22 SourceRecord."
    }
  },
  "step:12": {
    "title": "Register the command and source layout",
    "overview": "Register an installed command to launch the eventual asynchronous fixture. As in the modular Python project, package discovery starts under src instead of the repository root.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Begins console script configuration."
      },
      {
        "code": "async-lookup = \"async_lookup.cli:main\"",
        "explanation": "Registers the command."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Begins package discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Searches the src directory."
      }
    ],
    "interview": {
      "question": "What function is called by async-lookup?",
      "answer": "async_lookup.cli:main."
    }
  },
  "step:13": {
    "title": "Resolve local packages and pin pytest",
    "overview": "Map both previous dependencies to their real adjacent source directories and pin pytest. No extra concurrency dependency is needed because asyncio is included in Python.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Begins local dependency mappings."
      },
      {
        "code": "http-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }",
        "explanation": "Locates actual HTTP client."
      },
      {
        "code": "source-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }",
        "explanation": "Locates actual source catalog."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Begins development dependencies."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "Why is asyncio not listed as a dependency?",
      "answer": "It is included in the Python standard library."
    }
  },
  "step:14": {
    "title": "Inspect package metadata",
    "overview": "Read the saved configuration before implementation. Check the installed entry point, Python version, source package paths and test tool so subsequent commands target the right project.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the saved configuration."
      }
    ],
    "interview": {
      "question": "What does cat show here?",
      "answer": "The package metadata file."
    }
  },
  "file:src/async_lookup/__init__.py": {
    "title": "Create src/async_lookup/__init__.py",
    "overview": "Create the package initializer to identify the importable Python package. This file will expose its version without creating an event loop or scheduling any asynchronous work.",
    "lines": [
      {
        "code": "touch src/async_lookup/__init__.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create __init__.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:16": {
    "title": "Expose the package version",
    "overview": "Set the release version to match the package metadata. Importing only the initializer has no side effects, so consumers may identify the interface without running anything.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Declares the package version."
      }
    ],
    "interview": {
      "question": "Does importing this initializer start a lookup?",
      "answer": "No."
    }
  },
  "file:src/async_lookup/batch.py": {
    "title": "Create src/async_lookup/batch.py",
    "overview": "Create a module for validated requests, results and the batch runner. It will coordinate cooperative asynchronous I/O while every lookup retains its own stable input ID.",
    "lines": [
      {
        "code": "touch src/async_lookup/batch.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create batch.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:18": {
    "title": "Import concurrency and previous typed contracts",
    "overview": "Import Python asyncio for cooperative waiting and scheduling, type annotations for the injected operation, and the actual previous source record and HTTP client error contracts.",
    "lines": [
      {
        "code": "import asyncio",
        "explanation": "Imports asynchronous scheduling tools."
      },
      {
        "code": "from collections.abc import Awaitable, Callable, Sequence",
        "explanation": "Imports callable and awaitable typing."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports dataclass helper."
      },
      {
        "code": "from math import isfinite",
        "explanation": "Imports finite number check."
      },
      {
        "code": "from typing import Literal",
        "explanation": "Imports allowed-value typing."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Imports the prior HTTP error type."
      },
      {
        "code": "from source_catalog.records import SourceRecord",
        "explanation": "Imports the prior source record."
      }
    ],
    "interview": {
      "question": "What is cooperative asynchronous I/O?",
      "answer": "Tasks yield control when awaiting unfinished I/O, allowing the event loop to run other tasks."
    }
  },
  "step:19": {
    "title": "Define one typed lookup request",
    "overview": "Define a frozen dataclass with a stable input ID, simulated delay, timeout and fixture scenario. Frozen records prevent accidental changes to identity while tasks are waiting.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the record frozen."
      },
      {
        "code": "class Lookup:",
        "explanation": "Defines a lookup request."
      },
      {
        "code": "id: str",
        "explanation": "Identifies the request."
      },
      {
        "code": "delay: float",
        "explanation": "Stores simulated delay in seconds."
      },
      {
        "code": "timeout: float",
        "explanation": "Stores time budget in seconds."
      },
      {
        "code": "scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"",
        "explanation": "Declares allowed fixture scenarios."
      }
    ],
    "interview": {
      "question": "Why identify each lookup with an ID?",
      "answer": "Completion timing must not decide which input owns an output."
    }
  },
  "step:20": {
    "title": "Define one typed outcome",
    "overview": "Represent each finished lookup as a result, whether successful, failed or timed out. Retain the original ID, measured attempt count and either a record or error.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Freezes the result record."
      },
      {
        "code": "class Result:",
        "explanation": "Defines one result."
      },
      {
        "code": "id: str",
        "explanation": "Retains input identity."
      },
      {
        "code": "status: Literal[\"success\", \"error\", \"timeout\"]",
        "explanation": "Declares outcome status values."
      },
      {
        "code": "attempts: int",
        "explanation": "Stores attempts started."
      },
      {
        "code": "value: SourceRecord | None = None",
        "explanation": "Stores an optional source record."
      },
      {
        "code": "error: str | None = None",
        "explanation": "Stores an optional error code."
      }
    ],
    "interview": {
      "question": "Can a failed lookup still produce an outcome?",
      "answer": "Yes. It produces a typed error or timeout result with its own ID."
    }
  },
  "step:21": {
    "title": "Define the batch report and injected operation",
    "overview": "Group ID-keyed results, completion order and peak active worker count into one report. An injected awaitable callable separates scheduling from the particular simulated I/O implementation.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Freezes the report container."
      },
      {
        "code": "class BatchReport:",
        "explanation": "Defines the batch report."
      },
      {
        "code": "results: dict[str, Result]",
        "explanation": "Indexes results by IDs."
      },
      {
        "code": "completion_order: tuple[str, ...]",
        "explanation": "Records actual finishing order."
      },
      {
        "code": "peak_active: int",
        "explanation": "Records largest active worker count."
      },
      {
        "code": "LookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]",
        "explanation": "Describes the injected asynchronous lookup callable."
      }
    ],
    "interview": {
      "question": "What does Awaitable mean here?",
      "answer": "The operation returns a value that can be awaited to obtain a SourceRecord."
    }
  },
  "step:22": {
    "title": "Validate concurrency and retry bounds",
    "overview": "Check scheduling options before scheduling any task. Reject booleans and out-of-range integer limits, restrict total attempts to two, and keep the fixed retry delay finite and bounded.",
    "lines": [
      {
        "code": "def validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,",
        "explanation": "Defines the validation function."
      },
      {
        "code": "backoff: float) -> None:",
        "explanation": "Receives retry delay."
      },
      {
        "code": "if type(limit) is not int or not 1 <= limit <= 32:",
        "explanation": "Checks integer capacity bounds."
      },
      {
        "code": "raise ValueError(\"limit must be an integer from 1 to 32\")",
        "explanation": "Rejects invalid capacity."
      },
      {
        "code": "if type(max_attempts) is not int or not 1 <= max_attempts <= 2:",
        "explanation": "Checks exact integer attempt count."
      },
      {
        "code": "raise ValueError(\"max_attempts must be 1 or 2\")",
        "explanation": "Rejects invalid attempt count."
      },
      {
        "code": "if not isfinite(backoff) or not 0 <= backoff <= 1:",
        "explanation": "Checks finite bounded backoff."
      },
      {
        "code": "raise ValueError(\"backoff must be between 0 and 1 seconds\")",
        "explanation": "Rejects invalid delay."
      }
    ],
    "interview": {
      "question": "How many attempts can one lookup make?",
      "answer": "At most two total, including the first attempt."
    }
  },
  "step:23": {
    "title": "Reject ambiguous and duplicate identities",
    "overview": "With execution settings checked, validate every input ID. A nonempty string without surrounding whitespace is required, and a set tracks IDs that must not appear twice.",
    "lines": [
      {
        "code": "seen: set[str] = set()",
        "explanation": "Creates a set of seen IDs."
      },
      {
        "code": "for job in jobs:",
        "explanation": "Visits each input."
      },
      {
        "code": "if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():",
        "explanation": "Checks canonical nonempty ID."
      },
      {
        "code": "raise ValueError(\"IDs must be nonempty canonical strings\")",
        "explanation": "Rejects invalid identity."
      },
      {
        "code": "if job.id in seen:",
        "explanation": "Detects prior occurrence."
      },
      {
        "code": "raise ValueError(\"duplicate lookup ID\")",
        "explanation": "Rejects duplicate ID."
      },
      {
        "code": "seen.add(job.id)",
        "explanation": "Records accepted ID."
      }
    ],
    "interview": {
      "question": "Why reject duplicate IDs before I/O?",
      "answer": "A dictionary cannot preserve two independent results under the same key."
    }
  },
  "step:24": {
    "title": "Require finite delay and positive timeout",
    "overview": "Finish input validation by ensuring simulated delays are nonnegative and timeout values are positive. Finite values prevent invalid or endlessly delayed timers in the fixture operation.",
    "lines": [
      {
        "code": "if not isfinite(job.delay) or job.delay < 0:",
        "explanation": "Checks finite nonnegative delay."
      },
      {
        "code": "raise ValueError(\"delay must be finite and nonnegative\")",
        "explanation": "Rejects invalid simulated delay."
      },
      {
        "code": "if not isfinite(job.timeout) or job.timeout <= 0:",
        "explanation": "Checks finite positive timeout."
      },
      {
        "code": "raise ValueError(\"timeout must be finite and positive\")",
        "explanation": "Rejects invalid timeout."
      }
    ],
    "interview": {
      "question": "Why reject an infinite timeout?",
      "answer": "It would remove the intended bound on each admitted task."
    }
  },
  "step:25": {
    "title": "Start the asynchronous batch and semaphore",
    "overview": "Define the async batch entry point, snapshot the inputs, validate them, and create a semaphore. Its permits limit how many workers may enter the active section together.",
    "lines": [
      {
        "code": "async def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,",
        "explanation": "Defines async batch entry."
      },
      {
        "code": "limit: int = 2, max_attempts: int = 2,",
        "explanation": "Sets default capacity and attempts."
      },
      {
        "code": "backoff: float = 0.01) -> BatchReport:",
        "explanation": "Sets default retry pause."
      },
      {
        "code": "jobs = tuple(jobs)",
        "explanation": "Snapshots the input sequence."
      },
      {
        "code": "validate(jobs, limit, max_attempts, backoff)",
        "explanation": "Validates before scheduling."
      },
      {
        "code": "slots = asyncio.Semaphore(limit)",
        "explanation": "Creates a gate with limited permits."
      },
      {
        "code": "active = peak = 0",
        "explanation": "Initializes active and peak counters."
      },
      {
        "code": "completed: list[str] = []",
        "explanation": "Initializes completion history."
      }
    ],
    "interview": {
      "question": "What is a semaphore?",
      "answer": "A gate that allows at most a specified number of concurrent holders."
    }
  },
  "step:26": {
    "title": "Admit a worker and start its deadline",
    "overview": "Create an asynchronous worker that waits for a semaphore permit before measuring active work. Start its per-task timeout only after admission so queue wait does not consume it.",
    "lines": [
      {
        "code": "async def worker(job: Lookup) -> Result:",
        "explanation": "Defines the per-job coroutine."
      },
      {
        "code": "nonlocal active, peak",
        "explanation": "Accesses enclosing counters."
      },
      {
        "code": "async with slots:",
        "explanation": "Awaits one semaphore permit."
      },
      {
        "code": "active += 1",
        "explanation": "Counts the admitted worker."
      },
      {
        "code": "peak = max(peak, active)",
        "explanation": "Measures new peak."
      },
      {
        "code": "attempts = 0",
        "explanation": "Starts attempt count at zero."
      },
      {
        "code": "try:",
        "explanation": "Begins protected execution."
      },
      {
        "code": "async with asyncio.timeout(job.timeout):",
        "explanation": "Starts the cooperative timeout context."
      }
    ],
    "interview": {
      "question": "When does the individual timeout begin?",
      "answer": "When the worker acquires a semaphore permit."
    }
  },
  "step:27": {
    "title": "Await an attempt and preserve the correct identity",
    "overview": "Inside the deadline, run at most the configured attempts and await the operation rather than blocking the event loop. Validate the actual returned source record identity before accepting it.",
    "lines": [
      {
        "code": "for attempts in range(1, max_attempts + 1):",
        "explanation": "Iterates over bounded attempts."
      },
      {
        "code": "try:",
        "explanation": "Begins error handling for one attempt."
      },
      {
        "code": "value = await lookup(job, attempts)",
        "explanation": "Awaits the injected operation."
      },
      {
        "code": "if not isinstance(value, SourceRecord) or value.id != job.id:",
        "explanation": "Checks typed record and matching ID."
      },
      {
        "code": "return Result(job.id, \"error\", attempts, error=\"invalid_record\")",
        "explanation": "Returns a controlled identity error."
      },
      {
        "code": "return Result(job.id, \"success\", attempts, value)",
        "explanation": "Returns successful result with the original ID."
      }
    ],
    "interview": {
      "question": "Why await the lookup instead of calling time.sleep?",
      "answer": "Awaiting a cooperative operation lets other ready tasks run while this one waits."
    }
  },
  "step:28": {
    "title": "Retry only a transient error",
    "overview": "Reuse the earlier HTTP error category to distinguish a retryable temporary failure from a permanent failure. A short asynchronous pause separates attempts without blocking other admitted work.",
    "lines": [
      {
        "code": "except ClientError as exc:",
        "explanation": "Handles the prior typed client error."
      },
      {
        "code": "if exc.category != \"transient_http\" or attempts == max_attempts:",
        "explanation": "Checks retry category and remaining attempts."
      },
      {
        "code": "return Result(job.id, \"error\", attempts, error=exc.category)",
        "explanation": "Returns permanent or exhausted error."
      },
      {
        "code": "await asyncio.sleep(backoff)",
        "explanation": "Awaits bounded backoff before retrying."
      }
    ],
    "interview": {
      "question": "When is a retry allowed?",
      "answer": "Only for transient_http, if another attempt remains."
    }
  },
  "step:29": {
    "title": "Isolate failure and release capacity",
    "overview": "Translate a cooperative timeout or unexpected ordinary exception into its own controlled result. The finally block decreases the active counter even during cancellation and the context releases the permit.",
    "lines": [
      {
        "code": "except TimeoutError:",
        "explanation": "Catches deadline timeout."
      },
      {
        "code": "return Result(job.id, \"timeout\", attempts, error=\"timeout\")",
        "explanation": "Returns a distinct timeout result."
      },
      {
        "code": "except Exception:",
        "explanation": "Catches ordinary unexpected exceptions, not cancellation."
      },
      {
        "code": "return Result(job.id, \"error\", attempts, error=\"lookup_failed\")",
        "explanation": "Returns a sanitized error."
      },
      {
        "code": "finally:",
        "explanation": "Begins unconditional cleanup."
      },
      {
        "code": "active -= 1",
        "explanation": "Decrements the admitted worker count."
      },
      {
        "code": "raise AssertionError(\"bounded attempt loop unexpectedly ended\")",
        "explanation": "Flags an impossible fall-through."
      }
    ],
    "interview": {
      "question": "Why put the active decrement in finally?",
      "answer": "It runs even when an exception or cancellation interrupts the worker."
    }
  },
  "step:30": {
    "title": "Record actual completion order",
    "overview": "Wrap each worker to append its ID after it settles normally. Keeping this list separate from the result map makes arrival order visible without misattributing outcomes.",
    "lines": [
      {
        "code": "async def tracked(job: Lookup) -> Result:",
        "explanation": "Declares the tracking wrapper."
      },
      {
        "code": "result = await worker(job)",
        "explanation": "Await the worker result."
      },
      {
        "code": "completed.append(job.id)",
        "explanation": "Appends the finished job ID."
      },
      {
        "code": "return result",
        "explanation": "Returns the same typed result."
      }
    ],
    "interview": {
      "question": "Does the completion list preserve input order?",
      "answer": "Not necessarily; it records the order in which workers return."
    }
  },
  "step:31": {
    "title": "Schedule independent coroutines and gather outcomes",
    "overview": "Create one asyncio task for each input and let the event loop switch among ready coroutines. Gather awaits all results in the original task list order.",
    "lines": [
      {
        "code": "tasks = [asyncio.create_task(tracked(job)) for job in jobs]",
        "explanation": "Schedules one task per input."
      },
      {
        "code": "try:",
        "explanation": "Begins protected await."
      },
      {
        "code": "ordered = await asyncio.gather(*tasks)",
        "explanation": "Waits for outcomes in task-list order."
      }
    ],
    "interview": {
      "question": "How does gather order its successful return values?",
      "answer": "In the order of the supplied awaitables, regardless of finishing order."
    }
  },
  "step:32": {
    "title": "Cancel unfinished tasks and build the report",
    "overview": "If waiting ends, inspect all tasks and cancel anything unfinished. Await their cleanup, then construct the input-ordered result dictionary together with observed completion order and peak capacity.",
    "lines": [
      {
        "code": "finally:",
        "explanation": "Begins unconditional batch cleanup."
      },
      {
        "code": "for task in tasks:",
        "explanation": "Visits every scheduled task."
      },
      {
        "code": "if not task.done():",
        "explanation": "Checks whether the task is unfinished."
      },
      {
        "code": "task.cancel()",
        "explanation": "Requests cancellation."
      },
      {
        "code": "await asyncio.gather(*tasks, return_exceptions=True)",
        "explanation": "Awaits all children, collecting exceptions during cleanup."
      },
      {
        "code": "return BatchReport({result.id: result for result in ordered},",
        "explanation": "Builds a dictionary keyed by original result ID."
      },
      {
        "code": "tuple(completed), peak)",
        "explanation": "Returns completion order and measured peak."
      }
    ],
    "interview": {
      "question": "Why await tasks again after cancelling them?",
      "answer": "Cancellation is cooperative; awaiting completion ensures cancelled children finish cleanup before returning or propagating cancellation."
    }
  },
  "file:src/async_lookup/fixture.py": {
    "title": "Create src/async_lookup/fixture.py",
    "overview": "Create an asynchronous simulated I/O adapter to exercise different delays, failure categories and retry paths. It will call no actual HTTP endpoint or external service.",
    "lines": [
      {
        "code": "touch src/async_lookup/fixture.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create fixture.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:34": {
    "title": "Reuse the actual record and error types",
    "overview": "Import asyncio for cooperative sleeping, the earlier client errors, and the typed source record. The fixture implements the same typed operation boundary as the asynchronous runner.",
    "lines": [
      {
        "code": "import asyncio",
        "explanation": "Imports async waiting."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Imports earlier HTTP error contract."
      },
      {
        "code": "from source_catalog.records import SourceRecord",
        "explanation": "Imports earlier source record type."
      },
      {
        "code": "from .batch import Lookup",
        "explanation": "Imports the typed lookup request."
      }
    ],
    "interview": {
      "question": "Does this fixture need an HTTP connection?",
      "answer": "No. It imports the prior contract but simulates all I/O locally."
    }
  },
  "step:35": {
    "title": "Simulate asynchronous lookups and errors",
    "overview": "Use asyncio sleep to represent waiting on external I/O, then return a record or raise a scripted error. The retry scenario fails only on its first attempt.",
    "lines": [
      {
        "code": "async def fixture_lookup(job: Lookup, attempt: int) -> SourceRecord:",
        "explanation": "Defines the injected coroutine."
      },
      {
        "code": "await asyncio.sleep(job.delay)",
        "explanation": "Yields to the event loop during simulated I/O."
      },
      {
        "code": "if job.scenario == \"fail\":",
        "explanation": "Checks permanent failure scenario."
      },
      {
        "code": "raise ClientError(\"client_http\", [])",
        "explanation": "Raises a prior permanent client error."
      },
      {
        "code": "if job.scenario == \"always_retry\" or (job.scenario == \"retry\" and attempt == 1):",
        "explanation": "Checks transient-failure scenarios."
      },
      {
        "code": "raise ClientError(\"transient_http\", [])",
        "explanation": "Raises the prior transient error."
      },
      {
        "code": "return SourceRecord(job.id, f\"Local source {job.id}\", (\"fixture\",))",
        "explanation": "Returns a local typed record."
      }
    ],
    "interview": {
      "question": "Why does the first retry scenario eventually succeed?",
      "answer": "The fixture raises its transient error only on attempt one."
    }
  },
  "step:36": {
    "title": "Create five different fixture jobs",
    "overview": "Define a representative batch with two ordinary successes, one permanent failure, one delay exceeding its deadline, and one recovery after a transient error. All have unique IDs.",
    "lines": [
      {
        "code": "def example_jobs() -> list[Lookup]:",
        "explanation": "Defines the fixture list factory."
      },
      {
        "code": "return [",
        "explanation": "Starts the list."
      },
      {
        "code": "Lookup(\"a\", 0.08, 0.5),",
        "explanation": "Creates slower successful job a."
      },
      {
        "code": "Lookup(\"b\", 0.01, 0.5),",
        "explanation": "Creates fast successful job b."
      },
      {
        "code": "Lookup(\"c\", 0.01, 0.5, \"fail\"),",
        "explanation": "Creates permanent failure c."
      },
      {
        "code": "Lookup(\"d\", 0.5, 0.04),",
        "explanation": "Creates deadline-exceeding job d."
      },
      {
        "code": "Lookup(\"e\", 0.01, 0.5, \"retry\"),",
        "explanation": "Creates transient retry job e."
      },
      {
        "code": "]",
        "explanation": "Closes the list."
      }
    ],
    "interview": {
      "question": "Which fixture must time out?",
      "answer": "Job d has a 0.5-second delay and a 0.04-second admitted timeout."
    }
  },
  "file:src/async_lookup/cli.py": {
    "title": "Create src/async_lookup/cli.py",
    "overview": "Create a command-line adapter that runs the five local jobs and displays their typed outcomes as JSON. It will let learners compare capacity settings without editing code.",
    "lines": [
      {
        "code": "touch src/async_lookup/cli.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create cli.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:38": {
    "title": "Import command, event loop and serializer",
    "overview": "Import argument parsing, asyncio, JSON and the actual earlier source-record serializer. Connect the command to the newly built batch runner and five simulated I/O jobs.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports argument parsing."
      },
      {
        "code": "import asyncio",
        "explanation": "Imports asyncio."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "from source_catalog.records import to_json",
        "explanation": "Imports previous source JSON conversion."
      },
      {
        "code": "from .batch import BatchReport, run_batch",
        "explanation": "Imports report and runner."
      },
      {
        "code": "from .fixture import example_jobs, fixture_lookup",
        "explanation": "Imports local job factory and lookup."
      }
    ],
    "interview": {
      "question": "Which function serializes an earlier source record?",
      "answer": "source_catalog.records.to_json."
    }
  },
  "step:39": {
    "title": "Serialize each outcome by input ID",
    "overview": "Build a plain JSON-compatible mapping from the typed report, visibly labeling simulated I/O. Each input key retains its status, number of attempts, optional record and error.",
    "lines": [
      {
        "code": "def as_json(report: BatchReport) -> dict:",
        "explanation": "Defines report serialization."
      },
      {
        "code": "return {",
        "explanation": "Starts the response dictionary."
      },
      {
        "code": "\"mode\": \"LOCAL SIMULATED I/O\",",
        "explanation": "Labels the execution mode."
      },
      {
        "code": "\"results\": {",
        "explanation": "Opens the result mapping."
      },
      {
        "code": "key: {\"id\": result.id, \"status\": result.status,",
        "explanation": "Includes key, input ID and status."
      },
      {
        "code": "\"attempts\": result.attempts,",
        "explanation": "Includes attempts."
      },
      {
        "code": "\"value\": to_json(result.value) if result.value else None,",
        "explanation": "Serializes optional source record."
      }
    ],
    "interview": {
      "question": "Why label this output simulated I/O?",
      "answer": "The program genuinely runs asyncio, but it does not make real network requests."
    }
  },
  "step:40": {
    "title": "Expose error, completion order and peak",
    "overview": "Finish the JSON result mapping with error codes and include the actual recorded completion order and peak active workers. These fields let the learner inspect the capacity guarantee.",
    "lines": [
      {
        "code": "\"error\": result.error}",
        "explanation": "Includes the error field."
      },
      {
        "code": "for key, result in report.results.items()",
        "explanation": "Iterates the input-keyed outcomes."
      },
      {
        "code": "},",
        "explanation": "Closes the result mapping."
      },
      {
        "code": "\"completion_order\": list(report.completion_order),",
        "explanation": "Converts completion order to a JSON list."
      },
      {
        "code": "\"peak_active\": report.peak_active,",
        "explanation": "Includes observed active peak."
      },
      {
        "code": "}",
        "explanation": "Closes the report."
      }
    ],
    "interview": {
      "question": "Which report field shows observed scheduling order?",
      "answer": "completion_order."
    }
  },
  "step:41": {
    "title": "Parse the concurrency setting",
    "overview": "Create the command entry point and argument parser with a default capacity of two. Read an optional integer limit before running any asynchronous fixture lookup.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the command function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Run five local asynchronous lookups.\")",
        "explanation": "Creates the parser and help description."
      },
      {
        "code": "parser.add_argument(\"--limit\", type=int, default=2)",
        "explanation": "Declares the optional capacity argument."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Reads command arguments."
      }
    ],
    "interview": {
      "question": "What is the default concurrency limit?",
      "answer": "Two."
    }
  },
  "step:42": {
    "title": "Run the event loop and print the report",
    "overview": "Start an event loop with asyncio.run to execute the complete batch, reporting invalid settings through the argument parser. Print the actual JSON report after all work settles.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Begins validation error boundary."
      },
      {
        "code": "report = asyncio.run(run_batch(example_jobs(), fixture_lookup, limit=args.limit))",
        "explanation": "Runs the batch within its event loop."
      },
      {
        "code": "except ValueError as exc:",
        "explanation": "Handles invalid bounds."
      },
      {
        "code": "parser.error(str(exc))",
        "explanation": "Reports invalid settings."
      },
      {
        "code": "print(json.dumps(as_json(report)))",
        "explanation": "Prints serialized result."
      },
      {
        "code": "return 0",
        "explanation": "Returns successful batch exit status."
      },
      {
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks direct script invocation."
      },
      {
        "code": "raise SystemExit(main())",
        "explanation": "Exits with the command status."
      }
    ],
    "interview": {
      "question": "What is asyncio.run responsible for?",
      "answer": "It runs the top-level coroutine in an event loop and closes the loop when it finishes."
    }
  },
  "file:tests/test_batch.py": {
    "title": "Create tests/test_batch.py",
    "overview": "Create executable pytest cases that exercise actual coroutine execution, not just static expected JSON. Tests will verify identity, bounds, retries, timeout, cancellation, and validation behavior.",
    "lines": [
      {
        "code": "touch tests/test_batch.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create test_batch.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:44": {
    "title": "Import the runnable test dependencies",
    "overview": "Import asyncio and pytest, the earlier record and error contracts, and the new runner, fixture and serializer. Tests will exercise the real installed source rather than duplicate it.",
    "lines": [
      {
        "code": "import asyncio",
        "explanation": "Imports event loop tools."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Imports the earlier client error contract."
      },
      {
        "code": "from source_catalog.records import SourceRecord",
        "explanation": "Imports source record type."
      },
      {
        "code": "from async_lookup.batch import Lookup, run_batch",
        "explanation": "Imports request and runner."
      },
      {
        "code": "from async_lookup.cli import as_json",
        "explanation": "Imports serialization function."
      },
      {
        "code": "from async_lookup.fixture import example_jobs, fixture_lookup",
        "explanation": "Imports the actual fixtures."
      }
    ],
    "interview": {
      "question": "Why import run_batch in the tests?",
      "answer": "It exercises the same public function used by the application."
    }
  },
  "step:45": {
    "title": "Check the five distinct outcomes",
    "overview": "Run the five lookup fixture with default concurrency, then verify that every ID remains in input order and that success, permanent failure, timeout and retry classifications are correct.",
    "lines": [
      {
        "code": "def test_five_results():",
        "explanation": "Declares the main fixture test."
      },
      {
        "code": "report = asyncio.run(run_batch(example_jobs(), fixture_lookup))",
        "explanation": "Runs the real asynchronous batch."
      },
      {
        "code": "assert list(report.results) == list(\"abcde\")",
        "explanation": "Checks original order of keys."
      },
      {
        "code": "assert {k: v.status for k, v in report.results.items()} == {",
        "explanation": "Checks ID-to-status mapping."
      },
      {
        "code": "\"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}",
        "explanation": "Specifies all five expected outcomes."
      },
      {
        "code": "assert report.results[\"e\"].attempts == 2",
        "explanation": "Checks recovery on attempt two."
      },
      {
        "code": "assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1",
        "explanation": "Checks failure and timeout attempt counts."
      }
    ],
    "interview": {
      "question": "How many fixture results must survive?",
      "answer": "All five, even though two do not succeed."
    }
  },
  "step:46": {
    "title": "Check peak, completion IDs and serialization",
    "overview": "Complete the fixture test by checking the maximum active count, that each original ID appears in the completion history, and that serialized identity remains attached to the result.",
    "lines": [
      {
        "code": "assert report.peak_active == 2",
        "explanation": "Asserts observed peak equals two."
      },
      {
        "code": "assert set(report.completion_order) == set(\"abcde\")",
        "explanation": "Checks all five completed IDs."
      },
      {
        "code": "assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"",
        "explanation": "Checks serialized record identity."
      }
    ],
    "interview": {
      "question": "How does the test distinguish IDs from completion order?",
      "answer": "It checks all completion IDs separately from the ordered results mapping."
    }
  },
  "step:47": {
    "title": "Prepare event-controlled ordering test",
    "overview": "Start a separate test using two asyncio Events as signals. The test can force one job to wait for another without relying on approximate real-time delay ordering.",
    "lines": [
      {
        "code": "def test_completion_order_is_not_input_order():",
        "explanation": "Declares the ordering test."
      },
      {
        "code": "async def demo():",
        "explanation": "Defines its async demonstration."
      },
      {
        "code": "first_started = asyncio.Event()",
        "explanation": "Creates a started signal."
      },
      {
        "code": "release_first = asyncio.Event()",
        "explanation": "Creates a release signal."
      },
      {
        "code": "async def controlled(job, attempt):",
        "explanation": "Defines an injected controlled lookup."
      }
    ],
    "interview": {
      "question": "What is an asyncio Event?",
      "answer": "A synchronization signal that waiting tasks can await until another task sets it."
    }
  },
  "step:48": {
    "title": "Force the second job to finish first",
    "overview": "When the first job starts, signal that it is ready and wait for release. The second job waits for that signal, then releases the first and returns immediately.",
    "lines": [
      {
        "code": "if job.id == \"a\":",
        "explanation": "Checks whether this is job a."
      },
      {
        "code": "first_started.set()",
        "explanation": "Signals the first job has started."
      },
      {
        "code": "await release_first.wait()",
        "explanation": "Waits for release."
      },
      {
        "code": "else:",
        "explanation": "Handles the other job."
      },
      {
        "code": "await first_started.wait()",
        "explanation": "Waits for the first signal."
      },
      {
        "code": "release_first.set()",
        "explanation": "Releases the first job."
      },
      {
        "code": "return SourceRecord(job.id, job.id, ())",
        "explanation": "Returns a typed source record."
      }
    ],
    "interview": {
      "question": "Why use signals instead of a race between sleeps?",
      "answer": "Signals make the desired ordering deterministic under ordinary cooperative scheduling."
    }
  },
  "step:49": {
    "title": "Prove gather order differs from completion order",
    "overview": "Run the controlled jobs and assert their returned mapping follows the submitted order while the separately recorded finishing order follows the signaling arrangement. Both IDs remain present.",
    "lines": [
      {
        "code": "jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]",
        "explanation": "Creates two typed jobs."
      },
      {
        "code": "return await run_batch(jobs, controlled)",
        "explanation": "Runs the batch with the controlled operation."
      },
      {
        "code": "report = asyncio.run(demo())",
        "explanation": "Executes the async test."
      },
      {
        "code": "assert list(report.results) == [\"a\", \"b\"]",
        "explanation": "Asserts ordered mapping."
      },
      {
        "code": "assert report.completion_order == (\"b\", \"a\")",
        "explanation": "Asserts actual completion history."
      }
    ],
    "interview": {
      "question": "Which order does the controlled test prove?",
      "answer": "Results are a then b; completion history is b then a."
    }
  },
  "step:50": {
    "title": "Measure concurrency independently for three limits",
    "overview": "Parameterize capacity values one, two and three. Use a separate injected lookup counter to independently measure how many operations are active, rather than trusting only the runner counter.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"limit\", [1, 2, 3])",
        "explanation": "Parameterizes three capacities."
      },
      {
        "code": "def test_measured_limit(limit):",
        "explanation": "Defines the limit test."
      },
      {
        "code": "async def demo():",
        "explanation": "Defines async demonstration."
      },
      {
        "code": "active = peak = 0",
        "explanation": "Initializes independent counters."
      },
      {
        "code": "async def measured(job, attempt):",
        "explanation": "Defines measured operation."
      },
      {
        "code": "nonlocal active, peak",
        "explanation": "Accesses enclosing counters."
      },
      {
        "code": "active += 1",
        "explanation": "Increments active count."
      },
      {
        "code": "peak = max(peak, active)",
        "explanation": "Updates independent peak."
      }
    ],
    "interview": {
      "question": "What does parametrization do?",
      "answer": "It runs the same test separately with each supplied limit."
    }
  },
  "step:51": {
    "title": "Inspect measured concurrency and all results",
    "overview": "Suspend each measured operation briefly and always decrement its independent counter in cleanup. Schedule nine jobs and compare the independently observed peak with the batch report and configured limit.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Begins cleanup-protected I/O."
      },
      {
        "code": "await asyncio.sleep(0.01)",
        "explanation": "Awaits a simulated delay."
      },
      {
        "code": "return SourceRecord(job.id, job.id, ())",
        "explanation": "Returns the matching record."
      },
      {
        "code": "finally:",
        "explanation": "Begins unconditional cleanup."
      },
      {
        "code": "active -= 1",
        "explanation": "Releases the independent counter."
      }
    ],
    "interview": {
      "question": "Why check an independent active counter?",
      "answer": "It verifies the runner actually respects the capacity rather than merely reporting a desired number."
    }
  },
  "step:52": {
    "title": "Compare independent peak against configured limits",
    "overview": "Run nine tasks for each capacity case and check that all work has settled. The measured maximum must match the configured gate, and every job returns.",
    "lines": [
      {
        "code": "jobs = [Lookup(str(i), 0, 1) for i in range(9)]",
        "explanation": "Creates nine jobs."
      },
      {
        "code": "report = await run_batch(jobs, measured, limit=limit)",
        "explanation": "Runs at the chosen limit."
      },
      {
        "code": "assert active == 0 and peak == report.peak_active == limit",
        "explanation": "Asserts independent and reported peaks agree."
      },
      {
        "code": "assert len(report.results) == 9",
        "explanation": "Checks all nine results."
      },
      {
        "code": "asyncio.run(demo())",
        "explanation": "Executes async demonstration."
      }
    ],
    "interview": {
      "question": "How many independent capacity settings are checked?",
      "answer": "Three: one, two and three."
    }
  },
  "step:53": {
    "title": "Test exhausted retries",
    "overview": "Provide a job that always raises the earlier transient error. The batch must stop at two attempts and return that controlled error instead of retrying indefinitely.",
    "lines": [
      {
        "code": "def test_exhausted_retry():",
        "explanation": "Defines exhausted retry test."
      },
      {
        "code": "job = Lookup(\"x\", 0, 1, \"always_retry\")",
        "explanation": "Creates repeated transient failure job."
      },
      {
        "code": "result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]",
        "explanation": "Runs the fixture."
      },
      {
        "code": "assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")",
        "explanation": "Checks error and two attempts."
      }
    ],
    "interview": {
      "question": "What happens after the last temporary failure?",
      "answer": "The task returns a transient_http error, not another retry."
    }
  },
  "step:54": {
    "title": "Test disabled retry",
    "overview": "Set the maximum attempts to one for a job that otherwise would recover on its second attempt. The test verifies the configuration truly disables additional calls.",
    "lines": [
      {
        "code": "def test_no_retry_policy():",
        "explanation": "Defines single attempt test."
      },
      {
        "code": "job = Lookup(\"x\", 0, 1, \"retry\")",
        "explanation": "Creates recoverable transient job."
      },
      {
        "code": "result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]",
        "explanation": "Runs with one permitted attempt."
      },
      {
        "code": "assert (result.status, result.attempts) == (\"error\", 1)",
        "explanation": "Checks failure after one attempt."
      }
    ],
    "interview": {
      "question": "Does max_attempts equal the retry count?",
      "answer": "No. It includes the first attempt."
    }
  },
  "step:55": {
    "title": "Verify the deadline includes backoff",
    "overview": "Use a permanently transient job with a retry delay longer than its admitted deadline. The worker should time out during the backoff without reaching attempt two.",
    "lines": [
      {
        "code": "def test_timeout_includes_backoff():",
        "explanation": "Defines backoff timeout test."
      },
      {
        "code": "job = Lookup(\"x\", 0, 0.02, \"always_retry\")",
        "explanation": "Creates short-budget job."
      },
      {
        "code": "result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]",
        "explanation": "Runs with long backoff."
      },
      {
        "code": "assert (result.status, result.attempts) == (\"timeout\", 1)",
        "explanation": "Requires timeout on attempt one."
      }
    ],
    "interview": {
      "question": "Does retry backoff consume the task deadline?",
      "answer": "Yes, the timeout context surrounds both attempts and backoff."
    }
  },
  "step:56": {
    "title": "Verify queue time is excluded",
    "overview": "Run two successful jobs with one concurrency permit. The first holds the permit longer than the second job’s timeout, yet the second succeeds because its budget begins upon admission.",
    "lines": [
      {
        "code": "def test_queue_wait_does_not_spend_budget():",
        "explanation": "Defines queue wait test."
      },
      {
        "code": "jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]",
        "explanation": "Creates slow and short-budget jobs."
      },
      {
        "code": "report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))",
        "explanation": "Runs with a single slot."
      },
      {
        "code": "assert all(result.status == \"success\" for result in report.results.values())",
        "explanation": "Checks both outcomes succeed."
      }
    ],
    "interview": {
      "question": "Is queue wait included in this timeout policy?",
      "answer": "No. The timeout begins only when the job takes a slot."
    }
  },
  "step:57": {
    "title": "Create a blocked lookup with cleanup",
    "overview": "Create a coroutine that waits on an unset event until cancellation arrives. Its finally block sets a cleanup signal so the test can verify that the underlying wait finished.",
    "lines": [
      {
        "code": "def test_timeout_cleans_up_io():",
        "explanation": "Defines timeout cleanup test."
      },
      {
        "code": "async def demo():",
        "explanation": "Defines async demonstration."
      },
      {
        "code": "cleaned = asyncio.Event()",
        "explanation": "Creates cleanup signal."
      },
      {
        "code": "async def blocked(job, attempt):",
        "explanation": "Defines blocked lookup."
      },
      {
        "code": "try:",
        "explanation": "Begins protected wait."
      },
      {
        "code": "await asyncio.Event().wait()",
        "explanation": "Waits on unset event."
      },
      {
        "code": "finally:",
        "explanation": "Begins cleanup."
      },
      {
        "code": "cleaned.set()",
        "explanation": "Signals cleanup finished."
      }
    ],
    "interview": {
      "question": "Why wait on an event that is never set?",
      "answer": "It provides a deliberately blocked cooperative operation to test timeout cleanup."
    }
  },
  "step:58": {
    "title": "Assert timeouts leave no pending tasks",
    "overview": "Run the blocked lookup with a short deadline, assert the timeout result and cleanup signal, and inspect the event loop for leftover tasks. Only this test task should remain.",
    "lines": [
      {
        "code": "report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)",
        "explanation": "Runs with short deadline."
      },
      {
        "code": "assert report.results[\"x\"].status == \"timeout\"",
        "explanation": "Checks timeout result."
      },
      {
        "code": "assert cleaned.is_set()",
        "explanation": "Checks cleanup signal."
      },
      {
        "code": "assert asyncio.all_tasks() == {asyncio.current_task()}",
        "explanation": "Checks only current test runs."
      },
      {
        "code": "asyncio.run(demo())",
        "explanation": "Executes the async test."
      }
    ],
    "interview": {
      "question": "What is expected after timeout cleanup?",
      "answer": "The blocked coroutine has finished cleanup, and no batch child task remains pending."
    }
  },
  "step:59": {
    "title": "Track cancellation of running workers",
    "overview": "Prepare started and cleaned ID sets and a signal that two concurrent jobs have been admitted. Each blocked lookup records its start before attempting its cooperative wait.",
    "lines": [
      {
        "code": "def test_parent_cancellation_cleans_running_and_queued():",
        "explanation": "Defines cancellation test."
      },
      {
        "code": "async def demo():",
        "explanation": "Defines async demonstration."
      },
      {
        "code": "started = set()",
        "explanation": "Creates started ID set."
      },
      {
        "code": "cleaned = set()",
        "explanation": "Creates cleaned ID set."
      },
      {
        "code": "two_started = asyncio.Event()",
        "explanation": "Creates two-start signal."
      },
      {
        "code": "async def blocked(job, attempt):",
        "explanation": "Defines blocked job."
      },
      {
        "code": "started.add(job.id)",
        "explanation": "Records start ID."
      },
      {
        "code": "if len(started) == 2:",
        "explanation": "Checks two starts."
      }
    ],
    "interview": {
      "question": "Why wait for two starts before cancelling?",
      "answer": "It proves both active and queued jobs exist when parent cancellation is requested."
    }
  },
  "step:60": {
    "title": "Guarantee cancellation cleanup is observable",
    "overview": "Set the signal when both slots are occupied, then block the active tasks until cancellation. Each finally block records its ID so cleanup can be compared with starts.",
    "lines": [
      {
        "code": "two_started.set()",
        "explanation": "Signals two jobs started."
      },
      {
        "code": "try:",
        "explanation": "Begins cleanup-protected wait."
      },
      {
        "code": "await asyncio.Event().wait()",
        "explanation": "Waits indefinitely until cancellation."
      },
      {
        "code": "finally:",
        "explanation": "Begins cleanup."
      },
      {
        "code": "cleaned.add(job.id)",
        "explanation": "Records cleaned ID."
      }
    ],
    "interview": {
      "question": "How is worker cleanup observed?",
      "answer": "Each admitted worker adds its ID to the cleaned set in finally."
    }
  },
  "step:61": {
    "title": "Cancel the parent with queued jobs",
    "overview": "Schedule five jobs at the default capacity of two, wait for the admission signal, and cancel the parent. The test requires CancelledError to propagate rather than report success.",
    "lines": [
      {
        "code": "jobs = [Lookup(str(i), 0, 10) for i in range(5)]",
        "explanation": "Creates five jobs."
      },
      {
        "code": "batch = asyncio.create_task(run_batch(jobs, blocked))",
        "explanation": "Schedules the parent batch."
      },
      {
        "code": "await asyncio.wait_for(two_started.wait(), 1)",
        "explanation": "Waits for two starts, bounded by one second."
      },
      {
        "code": "batch.cancel()",
        "explanation": "Requests parent cancellation."
      },
      {
        "code": "with pytest.raises(asyncio.CancelledError):",
        "explanation": "Expects cancellation exception."
      },
      {
        "code": "await asyncio.wait_for(batch, 1)",
        "explanation": "Waits for parent termination."
      }
    ],
    "interview": {
      "question": "Should parent cancellation become a normal successful report?",
      "answer": "No. Cancellation propagates and children are cleaned up."
    }
  },
  "step:62": {
    "title": "Prove running and queued tasks are gone",
    "overview": "After parent cancellation, verify only two jobs actually entered the operation and both cleaned up. Check the loop has no remaining runner tasks, including those previously queued.",
    "lines": [
      {
        "code": "assert len(started) == 2 and cleaned == started",
        "explanation": "Checks exactly two started and both cleaned."
      },
      {
        "code": "assert asyncio.all_tasks() == {asyncio.current_task()}",
        "explanation": "Checks only current test task remains."
      },
      {
        "code": "asyncio.run(demo())",
        "explanation": "Executes cancellation test."
      }
    ],
    "interview": {
      "question": "What happens to the three queued workers?",
      "answer": "They are cancelled before entering the lookup and awaited during batch cleanup."
    }
  },
  "step:63": {
    "title": "Verify an ordinary unexpected failure stays isolated",
    "overview": "Inject a lookup that raises an unexpected exception for one ID and returns a typed record for another. Verify the failing job cannot remove the successful sibling result.",
    "lines": [
      {
        "code": "def test_unexpected_failure_isolated():",
        "explanation": "Declares isolated error test."
      },
      {
        "code": "async def lookup(job, attempt):",
        "explanation": "Defines injected lookup."
      },
      {
        "code": "if job.id == \"bad\":",
        "explanation": "Checks failing ID."
      },
      {
        "code": "raise RuntimeError(\"private detail\")",
        "explanation": "Raises an unexpected exception."
      },
      {
        "code": "return SourceRecord(job.id, job.id, ())",
        "explanation": "Returns successful sibling record."
      },
      {
        "code": "report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))",
        "explanation": "Runs both jobs."
      },
      {
        "code": "assert report.results[\"bad\"].error == \"lookup_failed\"",
        "explanation": "Checks sanitized error."
      },
      {
        "code": "assert report.results[\"good\"].status == \"success\"",
        "explanation": "Checks sibling success."
      }
    ],
    "interview": {
      "question": "Why not expose exception details in the error record?",
      "answer": "They may contain private or misleading implementation details; a stable error code is safer."
    }
  },
  "step:64": {
    "title": "Test rejection of a mismatched record ID",
    "overview": "Inject a lookup returning a valid record with the wrong ID. The scheduler must reject the value rather than associate a different input’s source with this job.",
    "lines": [
      {
        "code": "def test_wrong_record_id_rejected():",
        "explanation": "Defines identity mismatch test."
      },
      {
        "code": "async def wrong(job, attempt):",
        "explanation": "Defines wrong-ID lookup."
      },
      {
        "code": "return SourceRecord(\"wrong\", \"Wrong\", ())",
        "explanation": "Returns a different ID."
      },
      {
        "code": "result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]",
        "explanation": "Runs one lookup."
      },
      {
        "code": "assert result.error == \"invalid_record\" and result.value is None",
        "explanation": "Checks error and absence of accepted value."
      }
    ],
    "interview": {
      "question": "Can a record of the correct type still be invalid?",
      "answer": "Yes. Its ID must match the original lookup ID."
    }
  },
  "step:65": {
    "title": "Test an empty batch",
    "overview": "Run the batch with no submitted jobs. A well-defined empty result has no records, no completion history, and no active work instead of raising an unnecessary exception.",
    "lines": [
      {
        "code": "def test_empty_batch():",
        "explanation": "Defines empty batch test."
      },
      {
        "code": "report = asyncio.run(run_batch([], fixture_lookup))",
        "explanation": "Runs with no inputs."
      },
      {
        "code": "assert report.results == {} and report.completion_order == () and report.peak_active == 0",
        "explanation": "Checks empty report and zero peak."
      }
    ],
    "interview": {
      "question": "What peak is expected for an empty batch?",
      "answer": "Zero."
    }
  },
  "step:66": {
    "title": "Parameterize invalid IDs and timers",
    "overview": "Construct malformed input cases covering duplicate, empty and whitespace-padded IDs and invalid delay or timeout values. All should be rejected before any coroutine begins simulated I/O.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"jobs,options\", [",
        "explanation": "Starts parameterized cases."
      },
      {
        "code": "([Lookup(\"x\", 0, 1), Lookup(\"x\", 0, 1)], {}),",
        "explanation": "Creates duplicate IDs."
      },
      {
        "code": "([Lookup(\"\", 0, 1)], {}),",
        "explanation": "Creates empty ID."
      },
      {
        "code": "([Lookup(\" x\", 0, 1)], {}),",
        "explanation": "Creates padded ID."
      },
      {
        "code": "([Lookup(\"x\", -1, 1)], {}),",
        "explanation": "Creates negative delay."
      },
      {
        "code": "([Lookup(\"x\", 0, float(\"inf\"))], {}),",
        "explanation": "Creates infinite timeout."
      },
      {
        "code": "([Lookup(\"x\", 0, 0)], {}),",
        "explanation": "Creates zero timeout."
      }
    ],
    "interview": {
      "question": "Which invalid timer values are covered here?",
      "answer": "Negative delay, infinite timeout and zero timeout."
    }
  },
  "step:67": {
    "title": "Parameterize invalid execution settings",
    "overview": "Continue the invalid input cases with zero, boolean and excessive capacity, excessive attempts and negative backoff. This checks the bounds protecting the scheduler from invalid configuration.",
    "lines": [
      {
        "code": "([Lookup(\"x\", 0, 1)], {\"limit\": 0}),",
        "explanation": "Tests zero capacity."
      },
      {
        "code": "([Lookup(\"x\", 0, 1)], {\"limit\": True}),",
        "explanation": "Tests boolean capacity."
      },
      {
        "code": "([Lookup(\"x\", 0, 1)], {\"limit\": 33}),",
        "explanation": "Tests excessive capacity."
      },
      {
        "code": "([Lookup(\"x\", 0, 1)], {\"max_attempts\": 3}),",
        "explanation": "Tests excessive attempts."
      },
      {
        "code": "([Lookup(\"x\", 0, 1)], {\"backoff\": -1}),",
        "explanation": "Tests negative backoff."
      },
      {
        "code": "])",
        "explanation": "Closes invalid case list."
      }
    ],
    "interview": {
      "question": "Why reject a boolean concurrency limit?",
      "answer": "Python bool is an integer subtype, but capacity is explicitly required to be an integer value."
    }
  },
  "step:68": {
    "title": "Prove invalid inputs start no I/O",
    "overview": "Inject a coroutine that immediately fails the test if called, then expect the batch validation to reject every malformed case. This proves the validation occurs before scheduling.",
    "lines": [
      {
        "code": "def test_invalid_configuration_starts_no_io(jobs, options):",
        "explanation": "Defines invalid-config test."
      },
      {
        "code": "async def forbidden(job, attempt):",
        "explanation": "Defines forbidden operation."
      },
      {
        "code": "pytest.fail(\"invalid input started I/O\")",
        "explanation": "Fails if operation starts."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects input validation error."
      },
      {
        "code": "asyncio.run(run_batch(jobs, forbidden, **options))",
        "explanation": "Runs batch with invalid arguments."
      }
    ],
    "interview": {
      "question": "How do we prove validation precedes I/O?",
      "answer": "The injected operation fails the test if it is ever called."
    }
  },
  "step:69": {
    "title": "Install the locked source and tests",
    "overview": "Install the completed project and its pinned dependencies into an isolated environment. The existing HTTP client and source catalog are installed from their real adjacent project directories.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the exact locked environment."
      }
    ],
    "interview": {
      "question": "What does locked installation prevent?",
      "answer": "Silently changing the resolved dependency versions."
    }
  },
  "step:70": {
    "title": "Run two concurrent workers",
    "overview": "Execute the actual five-job fixture with two slots and inspect the returned JSON. Five IDs are accounted for even though completion order differs and some lookups fail.",
    "lines": [
      {
        "code": "uv run --locked async-lookup --limit 2",
        "explanation": "Executes the actual fixture command and prints observed outcomes."
      }
    ],
    "interview": {
      "question": "What is the observed peak with two permits?",
      "answer": "Two."
    }
  },
  "step:71": {
    "title": "Run with a single worker",
    "overview": "Repeat the same fixture with only one permit to contrast sequential admission with overlapping I/O. All input IDs and statuses survive while observed active capacity drops to one.",
    "lines": [
      {
        "code": "uv run --locked async-lookup --limit 1",
        "explanation": "Executes the actual fixture command and prints observed outcomes."
      }
    ],
    "interview": {
      "question": "What happens to the observed peak at capacity one?",
      "answer": "It becomes one."
    }
  },
  "step:72": {
    "title": "Run with three concurrent workers",
    "overview": "Repeat the same local batch at capacity three and compare observed peak and completion history. This is a scheduling demonstration, not a benchmark of real network throughput.",
    "lines": [
      {
        "code": "uv run --locked async-lookup --limit 3",
        "explanation": "Executes the actual fixture command and prints observed outcomes."
      }
    ],
    "interview": {
      "question": "Does a higher concurrency limit guarantee faster real network responses?",
      "answer": "No. Service behavior, rate limits and other constraints also affect throughput."
    }
  },
  "step:73": {
    "title": "Reject invalid capacity at the command line",
    "overview": "Now run the command with zero permits. The parser reports a controlled validation error before any tasks start, which avoids a batch waiting forever for unavailable capacity.",
    "lines": [
      {
        "code": "uv run --locked async-lookup --limit 0",
        "explanation": "Runs an invalid CLI setting and displays the actual diagnostic."
      }
    ],
    "interview": {
      "question": "What exit status does invalid capacity produce?",
      "answer": "Two."
    }
  },
  "step:74": {
    "title": "Run the complete asynchronous test suite",
    "overview": "Verify actual runtime behavior across all five outcomes, independently measured concurrency levels, bounded retries, deadline cleanup, parent cancellation, record identity, and invalid inputs that never start I/O.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs all locked pytest cases."
      }
    ],
    "interview": {
      "question": "How many tests passed?",
      "answer": "Twenty-five."
    }
  },
  "step:75": {
    "title": "Inspect finished source files",
    "overview": "List the authored application modules now that implementation and tests are complete. Confirm the scheduler, local fixture, command adapter and package initializer are separate files.",
    "lines": [
      {
        "code": "find src/async_lookup -maxdepth 1 -type f",
        "explanation": "Lists authored regular files."
      }
    ],
    "interview": {
      "question": "Which module defines the reusable scheduling helper?",
      "answer": "src/async_lookup/batch.py."
    }
  },
  "step:76": {
    "title": "Your finished asynchronous lookup batch",
    "overview": "The finished batch reports every ID despite successful, failed, delayed and retried jobs. Compare measured capacity settings and inspect how observed completion order differs from input order.",
    "lines": [],
    "interview": {
      "question": "What is the primary guarantee of this batch?",
      "answer": "Every valid input gets its own result on normal completion, while active workers never exceed the configured semaphore limit."
    }
  },
  "step:77": {
    "title": "Learning and confidence checklist",
    "overview": "Review the event loop, awaiting operations, semaphore admission, bounded retries, per-task deadlines, identity mapping and cooperative cancellation. Revisit any steps you cannot yet reproduce independently.",
    "lines": [],
    "interview": {
      "question": "What must a real I/O adapter preserve?",
      "answer": "The async callable contract, input identity, cooperative cancellation, bounded deadlines and stable error categories."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — bounded asynchronous lookups",
    "intro": "Run five independent simulated I/O lookups using Python asyncio. An event loop switches among tasks when they await I/O, a semaphore caps active workers, and each result keeps its original ID even when completion order differs. A deadline covers all admitted attempts and backoff, and cancellation cleans up pending work.",
    "sections": [
      {
        "title": "Overlapping I/O",
        "text": "Independent operations often wait for data. Await yields control to the asyncio event loop, which advances other ready coroutines. Concurrency is not CPU parallelism: a blocking operation can still stall the entire loop."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M21 Modular Python Project, D01-M22 Python Typed Records, and D01-M23 HTTP and JSON API Client Fundamentals. Reuse their actual source packages and locked Python 3.12 tooling. The default five local lookup fixture runs real asyncio scheduling but no network or provider calls. The browser is an authored replay, not Python execution. Timeout excludes queue wait; backoff holds a slot. A task is created per job; this educational implementation is not an unbounded production queue or real throughput benchmark."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the prior typed record and HTTP error interfaces. → Define unique input IDs, typed outcomes and validated limits. → Build asyncio workers with semaphore, deadline, bounded retry and cleanup. → Simulate five outcomes and compare input order to completion order. → Verify capacity, timeout, cancellation and failure isolation with actual tests."
      }
    ],
    "interview": {
      "question": "Why do asynchronous tasks overlap?",
      "answer": "While one coroutine awaits a cooperative I/O operation, the event loop can run another ready coroutine."
    }
  }
};
