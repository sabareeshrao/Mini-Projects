window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the checkout",
    "overview": "Start from the repository containing the earlier Python and HTTP client foundations. We will add a separate local service that later Qdrant projects can use conceptually.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints your current working directory."
      }
    ],
    "interview": {
      "question": "Why start from the repository root?",
      "answer": "Relative paths for the new project resolve from this known directory."
    }
  },
  "step:2": {
    "title": "Create the Docker project",
    "overview": "Create a new directory just for this service and the Docker lesson. Keep earlier document ingestion, chunking and embedding projects untouched so each component remains independently reusable.",
    "lines": [
      {
        "code": "mkdir -p ai-d02-m19-docker-service-lifecycle/project",
        "explanation": "Creates the project directory and missing parents."
      }
    ],
    "interview": {
      "question": "Why separate the container lifecycle lesson from Qdrant?",
      "answer": "It teaches reusable infrastructure concepts before introducing a particular vector database."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "Move into the new directory before creating the service and Docker configuration. The build context and all later relative file paths now refer to this location.",
    "lines": [
      {
        "code": "cd ai-d02-m19-docker-service-lifecycle/project",
        "explanation": "Sets the current shell directory."
      }
    ],
    "interview": {
      "question": "What does a relative path start from?",
      "answer": "The current working directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "The service uses only the Python standard library. Confirm that Python 3.12 is available so we can verify real HTTP behavior without needing Docker or additional packages.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the installed interpreter version."
      }
    ],
    "interview": {
      "question": "Do we need to install Flask for this fixture?",
      "answer": "No. Python standard library http.server is sufficient for this small teaching fixture."
    }
  },
  "step:5": {
    "title": "Check Docker and its daemon",
    "overview": "Docker has a command line client and a background engine that manages containers. Check both sections before attempting to build because the client alone cannot execute containers.",
    "lines": [
      {
        "code": "docker version",
        "explanation": "Prints client and connected Docker server versions."
      }
    ],
    "interview": {
      "question": "What if docker version only shows Client?",
      "answer": "The CLI exists but cannot access a running engine; start the local engine or fix its connection."
    }
  },
  "step:6": {
    "title": "Check the HTTP client",
    "overview": "We already studied HTTP request and response basics. Use curl to send requests to the service through a host port and inspect actual HTTP response bodies.",
    "lines": [
      {
        "code": "curl --version",
        "explanation": "Prints curl version and protocol support."
      }
    ],
    "interview": {
      "question": "Why use curl instead of the browser alone?",
      "answer": "It can send JSON POST requests and report HTTP status codes directly."
    }
  },
  "step:7": {
    "title": "Create tests",
    "overview": "Create tests for native HTTP regression tests. Each source file appears separately before the first edit so the visible explorer follows the actual sequence of local changes.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates tests and any missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in tests?",
      "answer": "Native http regression tests."
    }
  },
  "step:8": {
    "title": "Create scripts",
    "overview": "Create scripts for the repeatable Docker lifecycle verification script. Each source file appears separately before the first edit so the visible explorer follows the actual sequence of local changes.",
    "lines": [
      {
        "code": "mkdir -p scripts",
        "explanation": "Creates scripts and any missing parents."
      }
    ],
    "interview": {
      "question": "What belongs in scripts?",
      "answer": "The repeatable docker lifecycle verification script."
    }
  },
  "file:.gitignore": {
    "title": "Create .gitignore",
    "overview": "Create the empty .gitignore file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch .gitignore",
        "explanation": "Creates an empty .gitignore file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create .gitignore before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:10": {
    "title": "Exclude generated Python and local data",
    "overview": "Before writing the application, keep generated Python caches and local records out of version control. The source will be shared but learner data belongs to the local runtime.",
    "lines": [
      {
        "line": 1,
        "code": "__pycache__/",
        "explanation": "Excludes generated Python bytecode caches."
      },
      {
        "line": 2,
        "code": "data/",
        "explanation": "Excludes the local native service storage directory."
      }
    ],
    "interview": {
      "question": "Why ignore the native data directory?",
      "answer": "The fixture creates local data at runtime; it should not be committed as source."
    }
  },
  "file:service.py": {
    "title": "Create service.py",
    "overview": "Create the empty service.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch service.py",
        "explanation": "Creates an empty service.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create service.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:12": {
    "title": "Import the standard library HTTP tools",
    "overview": "The empty service file now exists. Import tools for JSON serialization, environment configuration, an HTTP server and file paths so the lesson needs no web framework dependency.",
    "lines": [
      {
        "line": 1,
        "code": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"",
        "explanation": "Documents the deliberately small fixture."
      },
      {
        "line": 2,
        "code": "import json",
        "explanation": "Converts Python values to and from JSON."
      },
      {
        "line": 3,
        "code": "import os",
        "explanation": "Reads process environment configuration."
      },
      {
        "line": 4,
        "code": "from http.server import BaseHTTPRequestHandler, HTTPServer",
        "explanation": "Imports the HTTP server and request handler."
      },
      {
        "line": 5,
        "code": "from pathlib import Path",
        "explanation": "Provides filesystem paths."
      }
    ],
    "interview": {
      "question": "What does HTTPServer do?",
      "answer": "It listens on a configured address and dispatches HTTP requests to a handler."
    }
  },
  "step:13": {
    "title": "Define the server and its data location",
    "overview": "The service needs a place to store one persistent record. Accept a directory and readiness switch at construction, then bind a host address and port for requests.",
    "lines": [
      {
        "line": 8,
        "code": "class FixtureServer(HTTPServer):",
        "explanation": "Extends the standard HTTP server."
      },
      {
        "line": 9,
        "code": "def __init__(self, host, port, data_dir, ready=True):",
        "explanation": "Accepts host, port, storage and readiness settings."
      },
      {
        "line": 10,
        "code": "self.record = Path(data_dir) / \"record.json\"",
        "explanation": "Builds the record file path inside the configured directory."
      },
      {
        "line": 11,
        "code": "self.ready = ready",
        "explanation": "Stores the health switch."
      },
      {
        "line": 12,
        "code": "super().__init__((host, port), Handler)",
        "explanation": "Starts server setup with the chosen handler."
      }
    ],
    "interview": {
      "question": "Why pass the storage directory into the server?",
      "answer": "Tests can use temporary directories while Docker can use the mounted /data directory."
    }
  },
  "step:14": {
    "title": "Send a consistently formatted JSON response",
    "overview": "The server can now accept connections. Define a shared response helper that encodes an object as UTF eight JSON and sends the status and required HTTP headers.",
    "lines": [
      {
        "line": 15,
        "code": "class Handler(BaseHTTPRequestHandler):",
        "explanation": "Defines the request handler type."
      },
      {
        "line": 16,
        "code": "def respond(self, status, payload):",
        "explanation": "Defines the common response helper."
      },
      {
        "line": 17,
        "code": "body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")",
        "explanation": "Encodes compact JSON as UTF-8 bytes."
      },
      {
        "line": 18,
        "code": "self.send_response(status)",
        "explanation": "Sends the numerical HTTP status."
      },
      {
        "line": 19,
        "code": "self.send_header(\"Content-Type\", \"application/json\")",
        "explanation": "Describes the response body as JSON."
      },
      {
        "line": 20,
        "code": "self.send_header(\"Content-Length\", str(len(body)))",
        "explanation": "Reports its exact byte length."
      },
      {
        "line": 21,
        "code": "self.end_headers()",
        "explanation": "Finishes the HTTP headers."
      },
      {
        "line": 22,
        "code": "self.wfile.write(body)",
        "explanation": "Writes response bytes to the client."
      }
    ],
    "interview": {
      "question": "Why include Content-Length?",
      "answer": "It tells the receiving client the number of bytes in the response body."
    }
  },
  "step:15": {
    "title": "Add a health route and reject unknown reads",
    "overview": "A container must expose a simple way to check its readiness. Route GET health requests to a status response, leaving only one other supported read path.",
    "lines": [
      {
        "line": 24,
        "code": "def do_GET(self):",
        "explanation": "Handles HTTP GET requests."
      },
      {
        "line": 25,
        "code": "if self.path == \"/health\":",
        "explanation": "Recognizes the health endpoint."
      },
      {
        "line": 26,
        "code": "ready = self.server.ready",
        "explanation": "Reads the configured readiness switch."
      },
      {
        "line": 27,
        "code": "return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})",
        "explanation": "Returns JSON with 200 or 503 according to readiness."
      },
      {
        "line": 28,
        "code": "if self.path != \"/record\":",
        "explanation": "Rejects paths other than the record endpoint."
      },
      {
        "line": 29,
        "code": "return self.respond(404, {\"error\": \"unknown route\"})",
        "explanation": "Returns a clear 404 error for unknown routes."
      }
    ],
    "interview": {
      "question": "What does HTTP 503 mean in this fixture?",
      "answer": "The service reports itself unavailable through the readiness endpoint."
    }
  },
  "step:16": {
    "title": "Read the record and handle missing or unreadable state",
    "overview": "Health is independent of stored data. Read the single JSON file if it exists, return a clear missing response otherwise, and report genuine storage errors separately.",
    "lines": [
      {
        "line": 30,
        "code": "try:",
        "explanation": "Begins filesystem and JSON error handling."
      },
      {
        "line": 31,
        "code": "record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))",
        "explanation": "Reads and decodes the saved JSON file."
      },
      {
        "line": 32,
        "code": "except FileNotFoundError:",
        "explanation": "Catches the missing-file condition."
      },
      {
        "line": 33,
        "code": "return self.respond(404, {\"error\": \"record not found\"})",
        "explanation": "Returns HTTP 404 for an empty store."
      },
      {
        "line": 34,
        "code": "except (OSError, ValueError):",
        "explanation": "Catches unreadable or invalid stored JSON."
      },
      {
        "line": 35,
        "code": "return self.respond(500, {\"error\": \"record unreadable\"})",
        "explanation": "Returns HTTP 500 for server-side storage failure."
      },
      {
        "line": 36,
        "code": "self.respond(200, record)",
        "explanation": "Returns the decoded record with HTTP 200."
      }
    ],
    "interview": {
      "question": "Why return 404 before any record has been saved?",
      "answer": "No record exists yet; returning success would misrepresent the stored state."
    }
  },
  "step:17": {
    "title": "Restrict writes to the JSON record route",
    "overview": "Reading works, so add the entry point for creating or replacing the sample record. Reject other paths and incorrect content types before interpreting the incoming request body.",
    "lines": [
      {
        "line": 38,
        "code": "def do_POST(self):",
        "explanation": "Handles HTTP POST requests."
      },
      {
        "line": 39,
        "code": "if self.path != \"/record\":",
        "explanation": "Checks that the requested route is supported."
      },
      {
        "line": 40,
        "code": "return self.respond(404, {\"error\": \"unknown route\"})",
        "explanation": "Returns 404 for another path."
      },
      {
        "line": 41,
        "code": "if self.headers.get_content_type() != \"application/json\":",
        "explanation": "Requires an application/json request body."
      },
      {
        "line": 42,
        "code": "return self.respond(415, {\"error\": \"expected application/json\"})",
        "explanation": "Returns 415 for another content type."
      }
    ],
    "interview": {
      "question": "What does HTTP 415 indicate?",
      "answer": "The request uses a media type the endpoint does not accept."
    }
  },
  "step:18": {
    "title": "Read a bounded request and validate its JSON structure",
    "overview": "A valid route still needs safe input handling. Bound the number of incoming bytes before reading the body, parse JSON, and accept only objects with the expected key.",
    "lines": [
      {
        "line": 43,
        "code": "try:",
        "explanation": "Begins parsing and validation error handling."
      },
      {
        "line": 44,
        "code": "length = int(self.headers.get(\"Content-Length\", \"0\"))",
        "explanation": "Converts the provided content length into an integer."
      },
      {
        "line": 45,
        "code": "if not 1 <= length <= 4096:",
        "explanation": "Rejects empty or oversized request bodies."
      },
      {
        "line": 46,
        "code": "raise ValueError(\"invalid length\")",
        "explanation": "Raises a validation failure for invalid length."
      },
      {
        "line": 47,
        "code": "payload = json.loads(self.rfile.read(length))",
        "explanation": "Reads the specified bytes and parses JSON."
      },
      {
        "line": 48,
        "code": "if not isinstance(payload, dict) or set(payload) != {\"text\"}:",
        "explanation": "Requires exactly one key in a JSON object."
      },
      {
        "line": 49,
        "code": "raise ValueError(\"invalid keys\")",
        "explanation": "Raises a validation failure for incorrect structure."
      }
    ],
    "interview": {
      "question": "Why limit Content-Length before reading?",
      "answer": "It bounds the request size this small service attempts to consume."
    }
  },
  "step:19": {
    "title": "Validate the text and return client errors",
    "overview": "The JSON object has the right shape, but its value may still be invalid. Require a nonblank string within the length limit and return a useful client error.",
    "lines": [
      {
        "line": 50,
        "code": "text = payload[\"text\"]",
        "explanation": "Reads the text field from the validated object."
      },
      {
        "line": 51,
        "code": "if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:",
        "explanation": "Requires a trimmed nonblank string within 120 characters."
      },
      {
        "line": 52,
        "code": "raise ValueError(\"invalid text\")",
        "explanation": "Raises a validation failure when the rule is broken."
      },
      {
        "line": 53,
        "code": "except (ValueError, UnicodeError):",
        "explanation": "Catches malformed input and decoding errors."
      },
      {
        "line": 54,
        "code": "return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})",
        "explanation": "Returns HTTP 400 without changing stored data."
      }
    ],
    "interview": {
      "question": "Why reject blank or non-string text?",
      "answer": "The record contract requires meaningful text of at most 120 characters."
    }
  },
  "step:20": {
    "title": "Write through a temporary file and return the saved record",
    "overview": "Validated input can now become a disk record. Write it beside the destination and replace the old file only after writing succeeds, then report whether storage succeeded.",
    "lines": [
      {
        "line": 55,
        "code": "record = {\"text\": text.strip()}",
        "explanation": "Builds the sanitized record."
      },
      {
        "line": 56,
        "code": "target = self.server.record",
        "explanation": "Reads the configured destination path."
      },
      {
        "line": 57,
        "code": "temporary = target.with_suffix(\".tmp\")",
        "explanation": "Creates a temporary filename beside the record."
      },
      {
        "line": 58,
        "code": "try:",
        "explanation": "Begins handling filesystem errors."
      },
      {
        "line": 59,
        "code": "temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")",
        "explanation": "Writes compact JSON to the temporary file."
      },
      {
        "line": 60,
        "code": "temporary.replace(target)",
        "explanation": "Replaces the destination with the completed file."
      },
      {
        "line": 61,
        "code": "except OSError:",
        "explanation": "Catches disk or permission failures."
      },
      {
        "line": 62,
        "code": "return self.respond(500, {\"error\": \"record unwritable\"})",
        "explanation": "Returns HTTP 500 if the write failed."
      }
    ],
    "interview": {
      "question": "Why write a temporary file on the same volume?",
      "answer": "Replacing within the same filesystem avoids exposing a partially written final file; this is not crash-proof durability."
    }
  },
  "step:21": {
    "title": "Confirm a successful stored record",
    "overview": "The file replacement completed without a filesystem exception. Send the finalized record with HTTP 201 so the client can confirm exactly what the service has written.",
    "lines": [
      {
        "line": 63,
        "code": "self.respond(201, record)",
        "explanation": "Sends the created or replaced record as JSON."
      }
    ],
    "interview": {
      "question": "When is HTTP 201 returned?",
      "answer": "Only after the validated record has been written and installed at the destination successfully."
    }
  },
  "step:22": {
    "title": "Configure the storage path, address, port and readiness",
    "overview": "The request handlers are complete. Read runtime settings from environment variables, with safe localhost defaults for native execution and configurable values for the isolated container later on.",
    "lines": [
      {
        "line": 66,
        "code": "def main():",
        "explanation": "Defines the executable entry function."
      },
      {
        "line": 67,
        "code": "data_dir = Path(os.environ.get(\"DATA_DIR\", \"./data\"))",
        "explanation": "Reads the data directory with a native default."
      },
      {
        "line": 68,
        "code": "data_dir.mkdir(parents=True, exist_ok=True)",
        "explanation": "Creates the directory if necessary."
      },
      {
        "line": 69,
        "code": "host = os.environ.get(\"HOST\", \"127.0.0.1\")",
        "explanation": "Defaults native execution to the loopback address."
      },
      {
        "line": 70,
        "code": "port = int(os.environ.get(\"PORT\", \"8080\"))",
        "explanation": "Converts the configured port to an integer."
      },
      {
        "line": 71,
        "code": "ready = os.environ.get(\"FIXTURE_READY\", \"1\") == \"1\"",
        "explanation": "Enables readiness unless the value differs from 1."
      }
    ],
    "interview": {
      "question": "What is an environment variable?",
      "answer": "A named configuration value supplied to a process without editing its source code."
    }
  },
  "step:23": {
    "title": "Run the server from the Python entry point",
    "overview": "The addresses and storage location are now configured. Start the HTTP server inside a managed context, log its listening address, and handle requests until the process stops.",
    "lines": [
      {
        "line": 72,
        "code": "with FixtureServer(host, port, data_dir, ready) as server:",
        "explanation": "Constructs the server and manages its lifetime."
      },
      {
        "line": 73,
        "code": "print(f\"Fixture listening on {host}:{server.server_port}\", flush=True)",
        "explanation": "Prints the actual listening address immediately."
      },
      {
        "line": 74,
        "code": "server.serve_forever()",
        "explanation": "Processes incoming requests in a loop."
      },
      {
        "line": 77,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether the file is being executed directly."
      },
      {
        "line": 78,
        "code": "main()",
        "explanation": "Calls the application entry function."
      }
    ],
    "interview": {
      "question": "Why check __name__ before calling main?",
      "answer": "It starts the server when the file is executed without starting it when the tests import its classes."
    }
  },
  "step:24": {
    "title": "Inspect the written service",
    "overview": "Review the file we have just built before packaging it. Printing the actual source helps connect the health endpoint and record persistence to the upcoming Docker image.",
    "lines": [
      {
        "code": "cat service.py",
        "explanation": "Prints the saved service.py content."
      }
    ],
    "interview": {
      "question": "Does cat execute a Python file?",
      "answer": "No. It prints file content without running the program."
    }
  },
  "file:.dockerignore": {
    "title": "Create .dockerignore",
    "overview": "Create the empty .dockerignore file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch .dockerignore",
        "explanation": "Creates an empty .dockerignore file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create .dockerignore before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:26": {
    "title": "Limit the Docker build context to the service",
    "overview": "Docker receives a build context containing files available during image assembly. Exclude everything by default and explicitly include only the Dockerfile and the service source code.",
    "lines": [
      {
        "line": 1,
        "code": "**",
        "explanation": "Excludes all files by default."
      },
      {
        "line": 2,
        "code": "!Dockerfile",
        "explanation": "Allows the Dockerfile into the context."
      },
      {
        "line": 3,
        "code": "!service.py",
        "explanation": "Allows the only runtime source file."
      }
    ],
    "interview": {
      "question": "Why limit what enters the build context?",
      "answer": "It avoids sending unrelated data, local caches, credentials or tests to the image builder."
    }
  },
  "file:Dockerfile": {
    "title": "Create Dockerfile",
    "overview": "Create the empty Dockerfile file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch Dockerfile",
        "explanation": "Creates an empty Dockerfile file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create Dockerfile before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:28": {
    "title": "Select the pinned Python base image and working directory",
    "overview": "An image is a packaged filesystem and runtime recipe. Start from the official pinned Python slim image, establish the application directory and make container logging predictable.",
    "lines": [
      {
        "line": 1,
        "code": "FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2",
        "explanation": "Selects the verified public Python 3.12 image by digest."
      },
      {
        "line": 2,
        "code": "WORKDIR /app",
        "explanation": "Sets the default working directory inside the image."
      },
      {
        "line": 3,
        "code": "ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1",
        "explanation": "Disables bytecode writes and enables unbuffered output."
      }
    ],
    "interview": {
      "question": "What is the difference between a tag and a digest?",
      "answer": "A tag can move to another image version; a content digest identifies exact immutable registry content."
    }
  },
  "step:29": {
    "title": "Copy the source and create an unprivileged data directory",
    "overview": "Configure the internal service address and mounted storage location. Copy the actual Python source, prepare the writable directory for its dedicated user, and cease running as root.",
    "lines": [
      {
        "line": 4,
        "code": "ENV HOST=0.0.0.0 PORT=8080 DATA_DIR=/data FIXTURE_READY=1",
        "explanation": "Configures host, port, data path and health defaults."
      },
      {
        "line": 5,
        "code": "COPY service.py /app/service.py",
        "explanation": "Copies only the service source into the image."
      },
      {
        "line": 6,
        "code": "RUN mkdir /data && chown 10001:10001 /data",
        "explanation": "Creates /data and assigns ownership to UID and GID 10001."
      },
      {
        "line": 7,
        "code": "USER 10001:10001",
        "explanation": "Runs subsequent commands and the service as that user."
      }
    ],
    "interview": {
      "question": "Why set a numeric non-root USER?",
      "answer": "The application does not need root, so a dedicated UID and GID reduce container privileges."
    }
  },
  "step:30": {
    "title": "Declare the internal port, health probe and normal command",
    "overview": "The filesystem and user are prepared. Declare the service port, configure periodic loopback health requests inside the container, and specify the command executed when a container starts.",
    "lines": [
      {
        "line": 8,
        "code": "EXPOSE 8080",
        "explanation": "Documents the internal TCP service port."
      },
      {
        "line": 9,
        "code": "HEALTHCHECK --interval=2s --timeout=2s --start-period=2s --retries=3 CMD [\"python\", \"-c\", \"import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/health', timeout=1).close()\"]",
        "explanation": "Periodically checks health using Python and a one-second HTTP timeout."
      },
      {
        "line": 10,
        "code": "CMD [\"python\", \"/app/service.py\"]",
        "explanation": "Starts the Python service when a container runs."
      }
    ],
    "interview": {
      "question": "Does EXPOSE publish the port onto the host?",
      "answer": "No. It documents the container port; docker run --publish creates an actual host mapping."
    }
  },
  "step:31": {
    "title": "List the project files",
    "overview": "The required image recipe and source have been saved. List the project directory including hidden files to verify the intended build context before contacting the Docker engine.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Lists visible and hidden directory entries."
      }
    ],
    "interview": {
      "question": "Why use ls -a for Docker configuration?",
      "answer": "It reveals dotfiles such as .dockerignore that ordinary ls omits."
    }
  },
  "step:32": {
    "title": "Choose unique disposable object names",
    "overview": "Instead of using a shared fixed name, create a random project prefix so the upcoming Docker resources are separate from other services and safe to clean up.",
    "lines": [
      {
        "code": "prefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"; image=\"$prefix:fixture\"; volume=\"$prefix-data\"; container=\"$prefix-service\"",
        "explanation": "Creates identifiers for this single disposable practice run."
      }
    ],
    "interview": {
      "question": "Why use unique object names?",
      "answer": "It avoids collisions with existing containers, volumes and image tags."
    }
  },
  "step:33": {
    "title": "Build the image",
    "overview": "The Dockerfile defines the recipe, not a running process. Ask the Docker engine to build the recipe from the current directory and give the resulting image a name.",
    "lines": [
      {
        "code": "docker build --pull -t \"$image\" .",
        "explanation": "Builds and tags the image using the current context."
      }
    ],
    "interview": {
      "question": "What does docker build create?",
      "answer": "An image that can be instantiated into one or more containers."
    }
  },
  "step:34": {
    "title": "Inspect the built image",
    "overview": "Before running the image, inspect its metadata to confirm the configured user and image identity. This demonstrates how image properties can be verified rather than assumed.",
    "lines": [
      {
        "code": "docker image inspect --format \"{{.Config.User}} {{.Id}}\" \"$image\"",
        "explanation": "Prints the image user and unique content identifier."
      }
    ],
    "interview": {
      "question": "What is the image ID used for?",
      "answer": "It identifies the locally built image independently of a friendly tag."
    }
  },
  "step:35": {
    "title": "Create a named persistent volume",
    "overview": "A container may be replaced, but its stored record must remain available. Create an explicitly named Docker-managed volume that can be mounted into multiple successive service instances.",
    "lines": [
      {
        "code": "docker volume create \"$volume\"",
        "explanation": "Creates a named Docker-managed data volume."
      }
    ],
    "interview": {
      "question": "How does a named volume differ from a container writable layer?",
      "answer": "Its lifecycle is independent; deleting a container does not delete the named volume."
    }
  },
  "step:36": {
    "title": "Start the local container",
    "overview": "Run a detached instance using the image and the named volume. Publish only on host loopback, remove unnecessary capabilities, and leave the mounted data directory writable.",
    "lines": [
      {
        "code": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=1 \"$image\"",
        "explanation": "Starts the isolated service with a loopback mapping and named volume."
      }
    ],
    "interview": {
      "question": "Why bind the published port to 127.0.0.1?",
      "answer": "It limits the published port to host loopback on supported Docker versions rather than all host addresses."
    }
  },
  "step:37": {
    "title": "Wait for the Docker health status",
    "overview": "Container startup and readiness are different events. Poll the health status reported by Docker for a bounded time before making requests, and require the healthy state.",
    "lines": [
      {
        "code": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\"",
        "explanation": "Polls Docker health status up to 45 times and checks readiness."
      }
    ],
    "interview": {
      "question": "Why not rely only on a running container status?",
      "answer": "A running process can still be starting or unable to serve requests."
    }
  },
  "step:38": {
    "title": "Find the actual exposed host port",
    "overview": "The empty host port field let Docker choose a free port. Inspect the mapping rather than assuming a fixed port, so the next client uses the real address.",
    "lines": [
      {
        "code": "docker port \"$container\" 8080/tcp",
        "explanation": "Prints the loopback host binding for the internal TCP port."
      }
    ],
    "interview": {
      "question": "Why might the host port differ from 8080?",
      "answer": "Docker assigns an available host port and forwards it to the fixed internal container port."
    }
  },
  "step:39": {
    "title": "Inspect the mount and security settings",
    "overview": "A running service is not proof that its configuration is safe. Inspect its runtime user, privileged flag, root filesystem mode and mounted volume before storing example data.",
    "lines": [
      {
        "code": "docker inspect -f '{{.Config.User}} {{.HostConfig.Privileged}} {{.HostConfig.ReadonlyRootfs}} {{json .Mounts}}' \"$container\"",
        "explanation": "Shows user, privilege, filesystem and actual mount details."
      }
    ],
    "interview": {
      "question": "Which path must remain writable with a read-only root filesystem?",
      "answer": "The separate named volume mounted at /data."
    }
  },
  "step:40": {
    "title": "Capture the loopback service URL",
    "overview": "Build the HTTP base URL from the port mapping that Docker really assigned. Keep it in a shell variable so later health and storage requests use one address.",
    "lines": [
      {
        "code": "base=\"http://$(docker port \"$container\" 8080/tcp)\"; echo \"$base\"",
        "explanation": "Saves and prints the dynamic local service address."
      }
    ],
    "interview": {
      "question": "Why avoid hardcoding the assigned host port?",
      "answer": "A subsequent container may receive a different available port."
    }
  },
  "step:41": {
    "title": "Request service readiness",
    "overview": "The Docker health probe reports healthy internally. Now send a normal HTTP request through the loopback host mapping to confirm a client can receive the readiness response.",
    "lines": [
      {
        "code": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/health\"",
        "explanation": "Requests the health endpoint and prints body and status."
      }
    ],
    "interview": {
      "question": "What does HTTP 200 on /health prove?",
      "answer": "This request succeeded and the readiness handler reported ready."
    }
  },
  "step:42": {
    "title": "Read the empty record",
    "overview": "The volume is fresh and contains no application record. Request the storage endpoint before writing anything to demonstrate that readiness does not imply that data already exists.",
    "lines": [
      {
        "code": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
        "explanation": "Checks the initial record state through HTTP."
      }
    ],
    "interview": {
      "question": "Why can /health return 200 while /record returns 404?",
      "answer": "The service is ready, but the requested record has not been created."
    }
  },
  "step:43": {
    "title": "Write a sample JSON record",
    "overview": "The empty store is confirmed. Send one JSON record to the same service; the handler writes it into /data, which is backed by our named Docker volume.",
    "lines": [
      {
        "code": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" -H 'Content-Type: application/json' -d '{\"text\":\"vector index ready\"}' \"$base/record\"",
        "explanation": "Posts the sample text and displays the write response."
      }
    ],
    "interview": {
      "question": "Where does the service persist the record?",
      "answer": "In /data/record.json inside the mounted named volume."
    }
  },
  "step:44": {
    "title": "Read the saved record",
    "overview": "The POST returned success, but we also need to prove that the record is readable. Request it independently and compare the returned text with the submitted value.",
    "lines": [
      {
        "code": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
        "explanation": "Reads the existing record from the service."
      }
    ],
    "interview": {
      "question": "Why check GET after POST?",
      "answer": "It independently verifies that the record was actually stored and can be read."
    }
  },
  "step:45": {
    "title": "Inspect the running container logs",
    "overview": "Read the service standard output and request logs through Docker. They help diagnose startup failures and show that the service handled the write instead of merely returning metadata.",
    "lines": [
      {
        "code": "docker logs \"$container\"",
        "explanation": "Displays captured stdout and stderr from the container."
      }
    ],
    "interview": {
      "question": "Do Docker logs replace HTTP response checks?",
      "answer": "No. Logs aid diagnosis; the client response still proves what the caller received."
    }
  },
  "step:46": {
    "title": "Restart the same container",
    "overview": "Restarting stops and starts the same container, unlike removing it and creating another one. Its configured volume remains attached, so the sample should still be readable afterward.",
    "lines": [
      {
        "code": "docker restart \"$container\"",
        "explanation": "Restarts the named container with its existing configuration."
      }
    ],
    "interview": {
      "question": "Does restart create a new container identity?",
      "answer": "No. It stops and starts the same container."
    }
  },
  "step:47": {
    "title": "Wait and refresh the address after restart",
    "overview": "After the restart, repeat the readiness check and resolve the current host binding again. This avoids reading before the process is ready or using an outdated address.",
    "lines": [
      {
        "code": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\" && base=\"http://$(docker port \"$container\" 8080/tcp)\"",
        "explanation": "Checks health and obtains the current HTTP base URL."
      }
    ],
    "interview": {
      "question": "Why verify readiness again after restart?",
      "answer": "A process restart can temporarily make a previously healthy service unavailable."
    }
  },
  "step:48": {
    "title": "Read after restarting the same container",
    "overview": "The same container is healthy again. Read the record without posting a new copy to check that a process restart did not erase the saved JSON data.",
    "lines": [
      {
        "code": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
        "explanation": "Reads the unchanged record after restarting."
      }
    ],
    "interview": {
      "question": "Does surviving restart prove survival after container deletion?",
      "answer": "Not alone. Restart preserves container identity; removal and recreation are a stronger separate check."
    }
  },
  "step:49": {
    "title": "Save the original container identity",
    "overview": "To distinguish restarting from recreating, record the current container identifier before removing it. Later we can compare identifiers without relying on a reused human-readable container name.",
    "lines": [
      {
        "code": "before=$(docker inspect -f '{{.Id}}' \"$container\"); echo \"$before\"",
        "explanation": "Stores and prints the original container ID."
      }
    ],
    "interview": {
      "question": "Can two successive containers share a friendly name?",
      "answer": "Yes, after the first container is removed; their underlying IDs differ."
    }
  },
  "step:50": {
    "title": "Stop the service",
    "overview": "Stop the service before removing its container. This ends the running process while leaving the container metadata and the independently managed named volume available to Docker.",
    "lines": [
      {
        "code": "docker stop \"$container\"",
        "explanation": "Stops the container process without deleting the named volume."
      }
    ],
    "interview": {
      "question": "Does docker stop remove a container?",
      "answer": "No. It stops the process while retaining the container object."
    }
  },
  "step:51": {
    "title": "Remove the stopped container",
    "overview": "The stopped instance is no longer needed. Remove only this named container, without deleting the separately named volume that contains the original example record we saved earlier.",
    "lines": [
      {
        "code": "docker rm \"$container\"",
        "explanation": "Deletes the stopped container object, not the named volume."
      }
    ],
    "interview": {
      "question": "What must survive docker rm for persistence?",
      "answer": "The independently created named volume."
    }
  },
  "step:52": {
    "title": "Inspect the surviving named volume",
    "overview": "The original container has been deleted, but the data volume has its own lifecycle. Inspect that volume before starting the replacement to verify it remains allocated.",
    "lines": [
      {
        "code": "docker volume inspect \"$volume\"",
        "explanation": "Displays metadata for the named storage volume."
      }
    ],
    "interview": {
      "question": "Does volume inspect itself verify the JSON record contents?",
      "answer": "No. It confirms the volume exists; a new container must read the stored record."
    }
  },
  "step:53": {
    "title": "Recreate the service using the same volume",
    "overview": "Start a new instance from the same image and mount the same named volume. Although the container name is reused, this instance has an independent object identity.",
    "lines": [
      {
        "code": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=1 \"$image\"",
        "explanation": "Creates a new container using the existing volume."
      }
    ],
    "interview": {
      "question": "What happens if you mount a different empty volume instead?",
      "answer": "The new service sees an empty storage directory rather than the original record."
    }
  },
  "step:54": {
    "title": "Verify the replacement is healthy and has a new ID",
    "overview": "Wait for the new process and compare its actual identifier with the saved original one. A different ID proves recreation rather than a restart of the old container.",
    "lines": [
      {
        "code": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\" && test \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" && base=\"http://$(docker port \"$container\" 8080/tcp)\"",
        "explanation": "Checks readiness, different container identity and the current endpoint."
      }
    ],
    "interview": {
      "question": "Why compare Docker container IDs instead of names?",
      "answer": "Names may be reused, whereas a newly created container has a different ID."
    }
  },
  "step:55": {
    "title": "Read the original record from the recreated service",
    "overview": "The replacement is a different container and no new POST was sent. Read the sample again to demonstrate how a named volume retains data across container recreation.",
    "lines": [
      {
        "code": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
        "explanation": "Reads the original JSON through the replacement container."
      }
    ],
    "interview": {
      "question": "What retained the record across recreation?",
      "answer": "The same named /data volume, not the removed container writable layer."
    }
  },
  "step:56": {
    "title": "Stop and remove the replacement",
    "overview": "We have shown that the record persists across replacement. Stop and remove this healthy instance so we can deliberately start another configured to fail its health checks.",
    "lines": [
      {
        "code": "docker stop \"$container\" && docker rm \"$container\"",
        "explanation": "Stops then removes only the current practice container."
      }
    ],
    "interview": {
      "question": "Why combine the commands with &&?",
      "answer": "Removal runs only when stopping succeeds."
    }
  },
  "step:57": {
    "title": "Start an intentionally unhealthy container",
    "overview": "Use the same isolated service but override its readiness environment variable to zero. This provides a controlled health failure without crashing or corrupting the saved example data.",
    "lines": [
      {
        "code": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=0 \"$image\"",
        "explanation": "Starts the fixture with its readiness switch disabled."
      }
    ],
    "interview": {
      "question": "What does FIXTURE_READY=0 change?",
      "answer": "Only the /health response in this fixture; it intentionally reports unavailable."
    }
  },
  "step:58": {
    "title": "Wait for unhealthy status",
    "overview": "Docker marks a container unhealthy after its configured consecutive health probe failures. Wait for that state rather than assuming one failed HTTP request immediately changes the health status.",
    "lines": [
      {
        "code": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == unhealthy ]] && break; sleep 1; done; test \"$state\" = unhealthy && echo \"$state\"",
        "explanation": "Polls for Docker to mark the container unhealthy."
      }
    ],
    "interview": {
      "question": "Does an unhealthy status automatically restart this container?",
      "answer": "No. A health status reports failure; automatic replacement needs an orchestrator or separate policy."
    }
  },
  "step:59": {
    "title": "Refresh the unhealthy container endpoint",
    "overview": "The unhealthy instance still runs its HTTP process. Obtain its own host binding because the port may have changed again, then use that address for the failure request.",
    "lines": [
      {
        "code": "base=\"http://$(docker port \"$container\" 8080/tcp)\"; echo \"$base\"",
        "explanation": "Finds the current unhealthy instance host address."
      }
    ],
    "interview": {
      "question": "Can a container stay running while marked unhealthy?",
      "answer": "Yes. The process can still accept connections while failing its configured health check."
    }
  },
  "step:60": {
    "title": "Observe the failed readiness response",
    "overview": "Now make the same health request to the intentionally unhealthy instance. Its response should explicitly indicate unavailable status, linking Docker health monitoring to actual HTTP behavior.",
    "lines": [
      {
        "code": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/health\"",
        "explanation": "Requests readiness and prints the deliberate 503 response."
      }
    ],
    "interview": {
      "question": "Which status did the health probe receive when readiness was disabled?",
      "answer": "HTTP 503 Service Unavailable."
    }
  },
  "step:61": {
    "title": "Remove the unhealthy practice container",
    "overview": "The failed-health experiment is complete. Remove that one named practice container before removing its storage, since Docker will refuse to delete a volume that is in use.",
    "lines": [
      {
        "code": "docker stop \"$container\" && docker rm \"$container\"",
        "explanation": "Stops and removes the intentionally unhealthy container."
      }
    ],
    "interview": {
      "question": "Why remove the container before removing its volume?",
      "answer": "A volume referenced by a container cannot be safely removed until that reference is gone."
    }
  },
  "step:62": {
    "title": "Remove only the disposable named volume",
    "overview": "We no longer need this exercise data. Explicitly remove only the uniquely named disposable volume created earlier, rather than running a prune that could remove unrelated data.",
    "lines": [
      {
        "code": "docker volume rm \"$volume\"",
        "explanation": "Deletes this specific practice volume and its sample record."
      }
    ],
    "interview": {
      "question": "Is volume removal equivalent to stopping a container?",
      "answer": "No. Volume removal permanently deletes the stored sample data."
    }
  },
  "step:63": {
    "title": "Remove the practice image tag",
    "overview": "The practice containers and volume are gone. Remove the unique image tag we created for this exercise while leaving unrelated image tags and reusable base layers untouched.",
    "lines": [
      {
        "code": "docker image rm \"$image\"",
        "explanation": "Removes the tagged practice image after its containers are gone."
      }
    ],
    "interview": {
      "question": "Why avoid docker system prune in this lesson?",
      "answer": "It could remove other unused resources outside this exercise."
    }
  },
  "file:tests/test_service.py": {
    "title": "Create tests/test_service.py",
    "overview": "Create the empty tests/test_service.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch tests/test_service.py",
        "explanation": "Creates an empty test_service.py file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create tests/test_service.py before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:65": {
    "title": "Import the real HTTP and test utilities",
    "overview": "The manual Docker sequence demonstrates infrastructure behavior. Add native regression tests that start the real service on loopback with temporary storage, without requiring the Docker engine.",
    "lines": [
      {
        "line": 1,
        "code": "import json",
        "explanation": "Loads JSON for request and response data."
      },
      {
        "line": 2,
        "code": "import tempfile",
        "explanation": "Creates isolated temporary directories."
      },
      {
        "line": 3,
        "code": "import threading",
        "explanation": "Runs the server in a background thread."
      },
      {
        "line": 4,
        "code": "import unittest",
        "explanation": "Imports the Python test framework."
      },
      {
        "line": 5,
        "code": "from pathlib import Path",
        "explanation": "Provides temporary storage paths."
      },
      {
        "line": 6,
        "code": "from urllib.error import HTTPError",
        "explanation": "Imports exceptions for HTTP error responses."
      },
      {
        "line": 7,
        "code": "from urllib.request import Request, urlopen",
        "explanation": "Imports client request and URL opening functions."
      },
      {
        "line": 9,
        "code": "from service import FixtureServer",
        "explanation": "Imports the actual service server class."
      }
    ],
    "interview": {
      "question": "Why use a localhost test server rather than only calling handlers?",
      "answer": "It checks real HTTP request parsing, status codes, headers and bodies through the network interface."
    }
  },
  "step:66": {
    "title": "Create separate storage for each test",
    "overview": "Tests must not share old records from another run. Create a fresh temporary directory during setup, register cleanup immediately, and start a new server for each test.",
    "lines": [
      {
        "line": 12,
        "code": "class ServiceTests(unittest.TestCase):",
        "explanation": "Defines the test suite."
      },
      {
        "line": 13,
        "code": "def setUp(self):",
        "explanation": "Runs before each test method."
      },
      {
        "line": 14,
        "code": "self.folder = tempfile.TemporaryDirectory()",
        "explanation": "Creates a new temporary directory."
      },
      {
        "line": 15,
        "code": "self.addCleanup(self.folder.cleanup)",
        "explanation": "Registers cleanup for the temporary resource."
      },
      {
        "line": 16,
        "code": "self.data = Path(self.folder.name)",
        "explanation": "Stores its path."
      },
      {
        "line": 17,
        "code": "self.start()",
        "explanation": "Starts the test server."
      }
    ],
    "interview": {
      "question": "Why isolate each test in a temporary directory?",
      "answer": "Each test begins with independent data and cannot depend on another test writing a record."
    }
  },
  "step:67": {
    "title": "Start a real server on a free local port",
    "overview": "The storage location is isolated. Bind the server on loopback with port zero so the operating system chooses a free port, then run it in a background thread.",
    "lines": [
      {
        "line": 19,
        "code": "def start(self, ready=True):",
        "explanation": "Defines a reusable server startup helper."
      },
      {
        "line": 20,
        "code": "self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)",
        "explanation": "Creates the actual server with temporary storage and chosen readiness."
      },
      {
        "line": 21,
        "code": "self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)",
        "explanation": "Creates a background request-processing thread."
      },
      {
        "line": 22,
        "code": "self.thread.start()",
        "explanation": "Starts the thread."
      },
      {
        "line": 23,
        "code": "self.base = f\"http://127.0.0.1:{self.server.server_port}\"",
        "explanation": "Constructs the client URL from the real bound port."
      }
    ],
    "interview": {
      "question": "What does binding to port zero do?",
      "answer": "The operating system assigns an available port automatically."
    }
  },
  "step:68": {
    "title": "Stop the native server and release its socket",
    "overview": "Every started test server must be shut down to avoid leaving open sockets or background threads. Implement a reusable stop method and call it automatically after each test.",
    "lines": [
      {
        "line": 25,
        "code": "def stop(self):",
        "explanation": "Defines the server stop helper."
      },
      {
        "line": 26,
        "code": "self.server.shutdown()",
        "explanation": "Stops the serving loop."
      },
      {
        "line": 27,
        "code": "self.server.server_close()",
        "explanation": "Releases the actual server socket."
      },
      {
        "line": 28,
        "code": "self.thread.join(timeout=3)",
        "explanation": "Waits briefly for the background thread to finish."
      },
      {
        "line": 30,
        "code": "def tearDown(self):",
        "explanation": "Defines automatic per-test teardown."
      },
      {
        "line": 31,
        "code": "self.stop()",
        "explanation": "Calls the stop helper."
      }
    ],
    "interview": {
      "question": "Why close the server socket after shutdown?",
      "answer": "Shutdown stops the serving loop; server_close releases the bound network socket."
    }
  },
  "step:69": {
    "title": "Create a reusable HTTP test request helper",
    "overview": "The test server now has a proper lifecycle. Send real HTTP requests with optional JSON bytes and collect normal responses or HTTP error responses as comparable tuples.",
    "lines": [
      {
        "line": 33,
        "code": "def request(self, route, payload=None, content_type=\"application/json\"):",
        "explanation": "Defines the common request helper."
      },
      {
        "line": 34,
        "code": "headers = {\"Content-Type\": content_type}",
        "explanation": "Creates the requested content-type header."
      },
      {
        "line": 35,
        "code": "request = Request(self.base + route, data=payload, headers=headers)",
        "explanation": "Constructs the HTTP request with optional bytes."
      },
      {
        "line": 36,
        "code": "try:",
        "explanation": "Starts the client error-handling block."
      },
      {
        "line": 37,
        "code": "response = urlopen(request, timeout=3)",
        "explanation": "Opens a real localhost connection with a timeout."
      },
      {
        "line": 38,
        "code": "except HTTPError as error:",
        "explanation": "Catches HTTP error responses."
      },
      {
        "line": 39,
        "code": "response = error",
        "explanation": "Retains the error response for assertion."
      }
    ],
    "interview": {
      "question": "Why catch HTTPError in the tests?",
      "answer": "HTTP 4xx and 5xx are intentional behavior to assert, not necessarily test execution failures."
    }
  },
  "step:70": {
    "title": "Decode the response tuple",
    "overview": "Normal responses and expected HTTP error responses now pass through the same variable. Read their JSON bodies and status codes together, and ensure each response closes afterward.",
    "lines": [
      {
        "line": 40,
        "code": "with response:",
        "explanation": "Manages the response lifetime using a context."
      },
      {
        "line": 41,
        "code": "return response.status, json.load(response)",
        "explanation": "Returns the status code and parsed JSON."
      }
    ],
    "interview": {
      "question": "What is returned by the request helper?",
      "answer": "A two-element tuple containing the numerical HTTP status and the decoded JSON response."
    }
  },
  "step:71": {
    "title": "Check both healthy and deliberately unhealthy responses",
    "overview": "Begin with the health contract itself, independent of Docker. Assert HTTP 200 for the normal server and restart another with readiness disabled to assert HTTP 503.",
    "lines": [
      {
        "line": 43,
        "code": "def test_health(self):",
        "explanation": "Defines the healthy endpoint test."
      },
      {
        "line": 44,
        "code": "self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))",
        "explanation": "Asserts its exact HTTP status and JSON body."
      },
      {
        "line": 46,
        "code": "def test_unhealthy(self):",
        "explanation": "Defines the unhealthy endpoint test."
      },
      {
        "line": 47,
        "code": "self.stop()",
        "explanation": "Stops the ready server."
      },
      {
        "line": 48,
        "code": "self.start(ready=False)",
        "explanation": "Starts a disabled-readiness server."
      },
      {
        "line": 49,
        "code": "self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))",
        "explanation": "Asserts 503 and the unavailable JSON message."
      }
    ],
    "interview": {
      "question": "How does the test simulate readiness failure?",
      "answer": "It stops the original server and starts a new one with ready=False."
    }
  },
  "step:72": {
    "title": "Test the initial empty store and a valid write",
    "overview": "Health tests passed independently of record storage. Confirm that an empty data directory returns a missing record response, then send a valid sample and read it back.",
    "lines": [
      {
        "line": 51,
        "code": "def test_empty_record(self):",
        "explanation": "Defines the empty-store test."
      },
      {
        "line": 52,
        "code": "self.assertEqual(self.request(\"/record\")[0], 404)",
        "explanation": "Asserts the record is initially absent."
      },
      {
        "line": 54,
        "code": "def test_create_and_read(self):",
        "explanation": "Defines the valid write/read test."
      },
      {
        "line": 55,
        "code": "sample = {\"text\": \"vector index ready\"}",
        "explanation": "Sets the sample record used by Docker too."
      },
      {
        "line": 56,
        "code": "self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))",
        "explanation": "Posts serialized JSON and expects 201 with the sample."
      },
      {
        "line": 57,
        "code": "self.assertEqual(self.request(\"/record\"), (200, sample))",
        "explanation": "Reads the stored record and expects 200."
      }
    ],
    "interview": {
      "question": "Why start from an empty store in the creation test?",
      "answer": "It shows that the POST created the data instead of retrieving leftover state from prior tests."
    }
  },
  "step:73": {
    "title": "Test reuse when the native service is reopened",
    "overview": "The first persistence check uses the storage directory without containers. Write one record, recreate the native HTTP server with the same directory, and read the existing JSON again.",
    "lines": [
      {
        "line": 59,
        "code": "def test_reopen_same_directory(self):",
        "explanation": "Defines the directory reuse test."
      },
      {
        "line": 60,
        "code": "sample = {\"text\": \"vector index ready\"}",
        "explanation": "Creates the sample JSON payload."
      },
      {
        "line": 61,
        "code": "self.request(\"/record\", json.dumps(sample).encode())",
        "explanation": "Writes the sample through HTTP."
      },
      {
        "line": 62,
        "code": "self.stop()",
        "explanation": "Stops the first server process loop."
      },
      {
        "line": 63,
        "code": "self.start()",
        "explanation": "Starts a new server using the same directory."
      },
      {
        "line": 64,
        "code": "self.assertEqual(self.request(\"/record\"), (200, sample))",
        "explanation": "Reads the record and asserts identical data."
      }
    ],
    "interview": {
      "question": "Does this native test prove Docker persistence?",
      "answer": "No. It proves application file persistence; actual Docker volume persistence requires the container lifecycle check."
    }
  },
  "step:74": {
    "title": "Test rejected JSON and blank text",
    "overview": "The write path must reject malformed data without creating a record. Exercise broken JSON, invalid shapes, wrong value types and overlong text through the genuine HTTP handler.",
    "lines": [
      {
        "line": 66,
        "code": "def test_reject_invalid_json_and_blank(self):",
        "explanation": "Defines invalid input cases."
      },
      {
        "line": 67,
        "code": "for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):",
        "explanation": "Iterates over malformed and invalid JSON payloads."
      },
      {
        "line": 68,
        "code": "with self.subTest(payload=invalid):",
        "explanation": "Identifies each case in the test report."
      },
      {
        "line": 69,
        "code": "self.assertEqual(self.request(\"/record\", invalid)[0], 400)",
        "explanation": "Expects HTTP 400 for each rejected input."
      },
      {
        "line": 70,
        "code": "self.assertEqual(self.request(\"/record\")[0], 404)",
        "explanation": "Checks no record was accidentally written."
      }
    ],
    "interview": {
      "question": "Why test several invalid inputs in one subtest loop?",
      "answer": "Each malformed input is checked independently with a specific failure message if validation regresses."
    }
  },
  "step:75": {
    "title": "Test the media type and unknown routes",
    "overview": "A valid body alone cannot authorize an unsupported request. Add separate tests for a wrong content type and an unknown route so the HTTP error contract remains explicit.",
    "lines": [
      {
        "line": 72,
        "code": "def test_reject_wrong_media_type(self):",
        "explanation": "Defines the content-type test."
      },
      {
        "line": 73,
        "code": "self.assertEqual(self.request(\"/record\", b\"hello\", \"text/plain\")[0], 415)",
        "explanation": "Asserts HTTP 415 for plain text."
      },
      {
        "line": 75,
        "code": "def test_unknown_route(self):",
        "explanation": "Defines the unknown-route test."
      },
      {
        "line": 76,
        "code": "self.assertEqual(self.request(\"/unknown\")[0], 404)",
        "explanation": "Asserts HTTP 404 for the unknown path."
      }
    ],
    "interview": {
      "question": "What indicates a route is not supported?",
      "answer": "HTTP 404 Not Found."
    }
  },
  "step:76": {
    "title": "Assert rejected writes preserve the previous record",
    "overview": "An invalid update must not damage an existing record. Store a meaningful text first, send a blank value, and verify the original stored value is still returned.",
    "lines": [
      {
        "line": 78,
        "code": "def test_invalid_write_preserves_record(self):",
        "explanation": "Defines the invalid-update preservation test."
      },
      {
        "line": 79,
        "code": "self.request(\"/record\", b'{\"text\":\"keep me\"}')",
        "explanation": "Writes a valid existing record."
      },
      {
        "line": 80,
        "code": "self.assertEqual(self.request(\"/record\", b'{\"text\":\"\"}')[0], 400)",
        "explanation": "Attempts a rejected blank update."
      },
      {
        "line": 81,
        "code": "self.assertEqual(self.request(\"/record\"), (200, {\"text\": \"keep me\"}))",
        "explanation": "Reads and checks the old record."
      }
    ],
    "interview": {
      "question": "What should happen to saved data when validation fails?",
      "answer": "The original record should remain unchanged."
    }
  },
  "step:77": {
    "title": "Test corrupt stored JSON and enable test execution",
    "overview": "A missing record differs from corrupted stored data. Simulate unreadable JSON directly in the isolated test directory, assert the server error, and allow execution of the test module.",
    "lines": [
      {
        "line": 83,
        "code": "def test_corrupt_record(self):",
        "explanation": "Defines the corrupt-storage test."
      },
      {
        "line": 84,
        "code": "(self.data / \"record.json\").write_text(\"not-json\")",
        "explanation": "Writes invalid JSON into the test-only file."
      },
      {
        "line": 85,
        "code": "self.assertEqual(self.request(\"/record\")[0], 500)",
        "explanation": "Asserts HTTP 500 from the real handler."
      },
      {
        "line": 88,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks for direct module execution."
      },
      {
        "line": 89,
        "code": "unittest.main()",
        "explanation": "Runs unittest when executed directly."
      }
    ],
    "interview": {
      "question": "Why distinguish HTTP 500 from HTTP 404?",
      "answer": "A corrupt stored record is a server-side error, not evidence that the record is simply absent."
    }
  },
  "step:78": {
    "title": "Run all native HTTP regression tests",
    "overview": "The native suite now covers valid and invalid requests, storage reuse and health failure. Execute the ten real HTTP tests before relying on the more involved Docker checks.",
    "lines": [
      {
        "code": "python -m unittest discover -s tests -v",
        "explanation": "Discovers and executes the unittest suite."
      }
    ],
    "interview": {
      "question": "What has this native test suite verified?",
      "answer": "The actual HTTP and file storage contract, not the Docker engine or mounted volume behavior."
    }
  },
  "file:scripts/lifecycle.sh": {
    "title": "Create scripts/lifecycle.sh",
    "overview": "Create the empty scripts/lifecycle.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible.",
    "lines": [
      {
        "code": "touch scripts/lifecycle.sh",
        "explanation": "Creates an empty lifecycle.sh file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create scripts/lifecycle.sh before its first edit?",
      "answer": "The replay shows the real file appearing before any authored content is saved."
    }
  },
  "step:80": {
    "title": "Set strict shell behavior and unique lifecycle names",
    "overview": "The manual walkthrough demonstrated each Docker command. Automate the same sequence in a Bash script with immediate error handling and unique disposable names so reruns are independent.",
    "lines": [
      {
        "line": 1,
        "code": "#!/usr/bin/env bash",
        "explanation": "Selects Bash to execute this file."
      },
      {
        "line": 2,
        "code": "set -Eeuo pipefail",
        "explanation": "Enables strict error handling and failing pipelines."
      },
      {
        "line": 3,
        "code": "cd \"$(dirname \"$0\")/..\"",
        "explanation": "Moves to the project directory regardless of caller location."
      },
      {
        "line": 4,
        "code": "docker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'",
        "explanation": "Requires a responding Docker server at major version 28 or above."
      },
      {
        "line": 5,
        "code": "prefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"",
        "explanation": "Generates a random unique exercise prefix."
      },
      {
        "line": 6,
        "code": "image=\"$prefix:fixture\"",
        "explanation": "Names the disposable image tag."
      },
      {
        "line": 7,
        "code": "volume=\"$prefix-data\"",
        "explanation": "Names the disposable data volume."
      },
      {
        "line": 8,
        "code": "container=\"$prefix-service\"",
        "explanation": "Names the disposable service container."
      }
    ],
    "interview": {
      "question": "Why enable pipefail for a verification script?",
      "answer": "A failed command in a pipeline causes the pipeline to fail instead of being masked by a successful later command."
    }
  },
  "step:81": {
    "title": "Install cleanup and prepare image and storage",
    "overview": "Each run owns uniquely named resources. Register a best effort cleanup trap for unexpected failures, then build the pinned image and allocate only the new data volume.",
    "lines": [
      {
        "line": 10,
        "code": "cleanup() {",
        "explanation": "Defines a best-effort cleanup function."
      },
      {
        "line": 11,
        "code": "docker rm -f \"$container\" >/dev/null 2>&1 || true",
        "explanation": "Removes only the named practice container if present."
      },
      {
        "line": 12,
        "code": "docker volume rm \"$volume\" >/dev/null 2>&1 || true",
        "explanation": "Removes only the named practice volume if present."
      },
      {
        "line": 13,
        "code": "docker image rm \"$image\" >/dev/null 2>&1 || true",
        "explanation": "Removes only the practice image tag if present."
      },
      {
        "line": 14,
        "code": "}",
        "explanation": "Ends the cleanup function."
      },
      {
        "line": 15,
        "code": "trap cleanup EXIT",
        "explanation": "Registers cleanup when this script exits."
      },
      {
        "line": 16,
        "code": "docker build --pull -t \"$image\" .",
        "explanation": "Builds the image from the pinned recipe."
      },
      {
        "line": 17,
        "code": "docker volume create \"$volume\" >/dev/null",
        "explanation": "Allocates the named volume."
      }
    ],
    "interview": {
      "question": "When will an EXIT trap run?",
      "answer": "When the Bash script exits normally or due to many errors; it cannot guarantee cleanup if the daemon is unreachable."
    }
  },
  "step:82": {
    "title": "Automate the restricted container launch",
    "overview": "The resources are ready but not running yet. Wrap Docker run in a function so healthy, restarted and deliberately unhealthy instances follow the exact same security settings.",
    "lines": [
      {
        "line": 19,
        "code": "start_container() {",
        "explanation": "Defines a reusable launch function."
      },
      {
        "line": 20,
        "code": "docker run -d --name \"$container\" \\",
        "explanation": "Creates a detached container with the unique name."
      },
      {
        "line": 21,
        "code": "--publish 127.0.0.1::8080 \\",
        "explanation": "Publishes an automatically assigned port on host loopback."
      },
      {
        "line": 22,
        "code": "--mount \"type=volume,source=$volume,target=/data\" \\",
        "explanation": "Mounts the one Docker volume at /data."
      },
      {
        "line": 23,
        "code": "--read-only --cap-drop ALL --security-opt no-new-privileges \\",
        "explanation": "Makes the root filesystem read-only and restricts privileges."
      },
      {
        "line": 24,
        "code": "--env \"FIXTURE_READY=$1\" \"$image\" >/dev/null",
        "explanation": "Passes the desired readiness setting and runs the image."
      }
    ],
    "interview": {
      "question": "Why set --cap-drop ALL and no-new-privileges?",
      "answer": "They remove Linux capabilities and prevent processes gaining extra privileges through mechanisms such as setuid binaries."
    }
  },
  "step:83": {
    "title": "Verify and capture the real port binding",
    "overview": "Do not assume that the configured publish flag produced the expected endpoint. Read the actual host binding and reject anything except the loopback address with a numerical port.",
    "lines": [
      {
        "line": 25,
        "code": "local binding",
        "explanation": "Declares a local binding variable."
      },
      {
        "line": 26,
        "code": "binding=\"$(docker port \"$container\" 8080/tcp)\"",
        "explanation": "Fetches the actual container port mapping."
      },
      {
        "line": 27,
        "code": "[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]",
        "explanation": "Rejects non-loopback or malformed mappings."
      },
      {
        "line": 28,
        "code": "base=\"http://$binding\"",
        "explanation": "Builds the client URL."
      },
      {
        "line": 29,
        "code": "}",
        "explanation": "Closes the launch helper."
      }
    ],
    "interview": {
      "question": "Why assert the printed binding as well as request the port flag?",
      "answer": "It checks that the real running container uses the intended host endpoint."
    }
  },
  "step:84": {
    "title": "Poll the Docker health status with a bounded loop",
    "overview": "A newly launched container may need several seconds before its health check reports ready. Add a reusable polling helper that can wait for either healthy or unhealthy.",
    "lines": [
      {
        "line": 31,
        "code": "wait_health() {",
        "explanation": "Defines the health polling helper."
      },
      {
        "line": 32,
        "code": "local wanted=\"$1\" state",
        "explanation": "Saves the required state and declares an observed state variable."
      },
      {
        "line": 33,
        "code": "for ((i=0; i<45; i++)); do",
        "explanation": "Repeats at most 45 times."
      },
      {
        "line": 34,
        "code": "state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"",
        "explanation": "Reads the current Docker health status."
      },
      {
        "line": 35,
        "code": "[[ \"$state\" != \"$wanted\" ]] || return 0",
        "explanation": "Returns success if the desired state is reached."
      },
      {
        "line": 36,
        "code": "sleep 1",
        "explanation": "Pauses one second between checks."
      },
      {
        "line": 37,
        "code": "done",
        "explanation": "Ends the polling loop."
      }
    ],
    "interview": {
      "question": "What does the wanted variable represent?",
      "answer": "The expected Docker health status for this particular test: healthy or unhealthy."
    }
  },
  "step:85": {
    "title": "Report a failed readiness wait",
    "overview": "If the expected health state never appears, the test must fail rather than quietly continue. Print the container logs and state to make the failure easier to diagnose.",
    "lines": [
      {
        "line": 38,
        "code": "docker logs \"$container\" >&2",
        "explanation": "Prints container logs to standard error."
      },
      {
        "line": 39,
        "code": "echo \"Expected health $wanted, found $state\" >&2",
        "explanation": "Reports the expected and final observed states."
      },
      {
        "line": 40,
        "code": "return 1",
        "explanation": "Returns failure to the caller."
      },
      {
        "line": 41,
        "code": "}",
        "explanation": "Closes the bounded health helper."
      }
    ],
    "interview": {
      "question": "Why return a nonzero status when health does not match?",
      "answer": "The strict script stops and CI reports failure instead of accepting an unready service."
    }
  },
  "step:86": {
    "title": "Capture a client response and HTTP status together",
    "overview": "Health metadata alone is insufficient for the persistence test. Define a helper that receives the exact expected JSON and HTTP status, then captures the actual client result.",
    "lines": [
      {
        "line": 43,
        "code": "expect_http() {",
        "explanation": "Defines the HTTP assertion helper."
      },
      {
        "line": 44,
        "code": "local expected=\"$1\" status=\"$2\" actual",
        "explanation": "Stores the expected payload and status."
      },
      {
        "line": 45,
        "code": "shift 2",
        "explanation": "Shifts those two parameters out of the curl arguments."
      },
      {
        "line": 46,
        "code": "actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"",
        "explanation": "Sends the request with a timeout and captures JSON plus HTTP status."
      }
    ],
    "interview": {
      "question": "Why pass the expected body and status separately?",
      "answer": "Both the response meaning and its HTTP outcome must match the service contract."
    }
  },
  "step:87": {
    "title": "Fail the test on any mismatched HTTP response",
    "overview": "The response is captured as a body followed by its status line. Compare the whole result with the requested expectation and print a readable success line only on match.",
    "lines": [
      {
        "line": 47,
        "code": "if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then",
        "explanation": "Compares the actual result to the combined expected value."
      },
      {
        "line": 48,
        "code": "printf 'Unexpected response: %s\\n' \"$actual\" >&2",
        "explanation": "Reports the mismatched response as an error."
      },
      {
        "line": 49,
        "code": "return 1",
        "explanation": "Returns a failing status."
      },
      {
        "line": 50,
        "code": "fi",
        "explanation": "Closes the failure branch."
      },
      {
        "line": 51,
        "code": "printf 'HTTP %s %s\\n' \"$status\" \"$expected\"",
        "explanation": "Prints the verified status and expected body."
      },
      {
        "line": 52,
        "code": "}",
        "explanation": "Closes the HTTP assertion helper."
      }
    ],
    "interview": {
      "question": "Why compare exact response bodies for this controlled fixture?",
      "answer": "The small known JSON contract should preserve exact record content and known error messages."
    }
  },
  "step:88": {
    "title": "Inspect the first real container security configuration",
    "overview": "Start a ready instance, wait for Docker to confirm health, and inspect the complete running configuration as JSON. Use Python assertions to validate the actual configured runtime user.",
    "lines": [
      {
        "line": 54,
        "code": "start_container 1",
        "explanation": "Launches the normal ready container."
      },
      {
        "line": 55,
        "code": "wait_health healthy",
        "explanation": "Requires Docker healthy status before requests."
      },
      {
        "line": 56,
        "code": "docker inspect \"$container\" | python3 -I -c '",
        "explanation": "Pipes full container metadata to a Python validator."
      },
      {
        "line": 57,
        "code": "import json, sys",
        "explanation": "Imports JSON parsing and standard input utilities."
      },
      {
        "line": 58,
        "code": "c = json.load(sys.stdin)[0]",
        "explanation": "Loads the single inspected container object."
      },
      {
        "line": 59,
        "code": "h = c[\"HostConfig\"]",
        "explanation": "Retrieves host-side runtime configuration."
      },
      {
        "line": 60,
        "code": "assert c[\"Config\"][\"User\"] == \"10001:10001\"",
        "explanation": "Requires the configured UID and GID 10001."
      }
    ],
    "interview": {
      "question": "What is docker inspect returning?",
      "answer": "Structured metadata from the actual Docker daemon describing the container and its configuration."
    }
  },
  "step:89": {
    "title": "Assert read-only root, loopback and the single named mount",
    "overview": "The runtime user is checked. Assert that the container is not privileged, has no additional capabilities, publishes on loopback and uses only the expected writable named volume.",
    "lines": [
      {
        "line": 61,
        "code": "assert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]",
        "explanation": "Rejects privileged or writable-root containers."
      },
      {
        "line": 62,
        "code": "assert \"ALL\" in h[\"CapDrop\"]",
        "explanation": "Checks all capabilities were dropped."
      },
      {
        "line": 63,
        "code": "assert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])",
        "explanation": "Requires the no-new-privileges setting."
      },
      {
        "line": 64,
        "code": "assert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"",
        "explanation": "Checks the actual published host IP is loopback."
      },
      {
        "line": 65,
        "code": "m = c[\"Mounts\"]",
        "explanation": "Retrieves the actual mount list."
      },
      {
        "line": 66,
        "code": "assert len(m) == 1 and m[0][\"Type\"] == \"volume\"",
        "explanation": "Requires exactly one Docker-managed volume."
      },
      {
        "line": 67,
        "code": "assert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]",
        "explanation": "Checks its name, destination and writable access."
      },
      {
        "line": 68,
        "code": "' \"$volume\"",
        "explanation": "Passes the expected volume name to the Python validator."
      }
    ],
    "interview": {
      "question": "How do we verify that no host bind mount was supplied?",
      "answer": "Inspect the actual Mounts list and require exactly one volume with the exact expected name and destination."
    }
  },
  "step:90": {
    "title": "Require healthy HTTP and an initially empty store",
    "overview": "The security checks passed. Print the actual mapped port, request the readiness endpoint and read the initially empty record to establish the baseline before any write occurs.",
    "lines": [
      {
        "line": 69,
        "code": "echo \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"",
        "explanation": "Reports the first passed security and health checkpoint."
      },
      {
        "line": 70,
        "code": "docker port \"$container\" 8080/tcp",
        "explanation": "Displays the actual mapped host port."
      },
      {
        "line": 71,
        "code": "expect_http '{\"status\":\"ok\"}' 200 \"$base/health\"",
        "explanation": "Checks that the health endpoint returns 200 and ready JSON."
      },
      {
        "line": 72,
        "code": "expect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"",
        "explanation": "Checks that no record exists yet."
      },
      {
        "line": 73,
        "code": "echo \"PASS 2: health and initially empty store\"",
        "explanation": "Reports the second verified checkpoint."
      }
    ],
    "interview": {
      "question": "What does the initial 404 test protect against?",
      "answer": "Accidentally reading leftover data from a previous run instead of testing a newly allocated volume."
    }
  },
  "step:91": {
    "title": "Write and read the record, then assert real logs",
    "overview": "The empty store is established. Write and read the same sample, then capture startup and request logs to prove both the service process and successful HTTP write occurred.",
    "lines": [
      {
        "line": 74,
        "code": "sample='{\"text\":\"vector index ready\"}'",
        "explanation": "Defines the exact sample JSON."
      },
      {
        "line": 75,
        "code": "expect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"",
        "explanation": "Sends the sample using POST and requires HTTP 201."
      },
      {
        "line": 76,
        "code": "expect_http \"$sample\" 200 \"$base/record\"",
        "explanation": "Requires the saved sample from an independent GET."
      },
      {
        "line": 77,
        "code": "echo \"PASS 3: write and read\"",
        "explanation": "Reports the successful write/read checkpoint."
      },
      {
        "line": 78,
        "code": "logs=\"$(docker logs \"$container\" 2>&1)\"",
        "explanation": "Captures actual stdout and stderr from Docker logs."
      },
      {
        "line": 79,
        "code": "grep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"",
        "explanation": "Requires the service startup message."
      },
      {
        "line": 80,
        "code": "grep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"",
        "explanation": "Requires the successful POST request log."
      },
      {
        "line": 81,
        "code": "echo \"PASS 4: app logs expose startup and successful write\"",
        "explanation": "Reports the verified logging checkpoint."
      }
    ],
    "interview": {
      "question": "What verifies that the sample was really written?",
      "answer": "The 201 write response plus a separate GET returning the identical record."
    }
  },
  "step:92": {
    "title": "Restart and prove the original container identity remains",
    "overview": "Save the first identity and restart its process. Wait for readiness, resolve the real host port again and assert that Docker has retained the original container object.",
    "lines": [
      {
        "line": 83,
        "code": "before=\"$(docker inspect --format '{{.Id}}' \"$container\")\"",
        "explanation": "Stores the original full container ID."
      },
      {
        "line": 84,
        "code": "docker restart \"$container\" >/dev/null",
        "explanation": "Restarts the same Docker container."
      },
      {
        "line": 85,
        "code": "wait_health healthy",
        "explanation": "Waits for healthy status again."
      },
      {
        "line": 86,
        "code": "binding=\"$(docker port \"$container\" 8080/tcp)\"",
        "explanation": "Refreshes the actual host port binding."
      },
      {
        "line": 87,
        "code": "[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]",
        "explanation": "Requires a loopback-only binding."
      },
      {
        "line": 88,
        "code": "base=\"http://$binding\"",
        "explanation": "Updates the client URL."
      },
      {
        "line": 89,
        "code": "[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]",
        "explanation": "Compares the running container ID with the original."
      }
    ],
    "interview": {
      "question": "What is checked immediately after docker restart?",
      "answer": "The container is healthy, its loopback port is valid and its ID matches the pre-restart ID."
    }
  },
  "step:93": {
    "title": "Verify the sample survived restart",
    "overview": "The original container identity has not changed. Without another write, request the record and require exactly the same JSON, completing the process restart persistence checkpoint before deletion.",
    "lines": [
      {
        "line": 90,
        "code": "expect_http \"$sample\" 200 \"$base/record\"",
        "explanation": "Checks the original sample can still be read."
      },
      {
        "line": 91,
        "code": "echo \"PASS 5: same container restart retained record\"",
        "explanation": "Reports the same-container restart checkpoint."
      }
    ],
    "interview": {
      "question": "Why deliberately avoid POST after restart?",
      "answer": "A new write could mask lost data; reading without rewriting proves persistence."
    }
  },
  "step:94": {
    "title": "Delete the container and prove its volume survives",
    "overview": "A restart is only the first persistence proof. Stop the service, remove its container, verify the container no longer exists, and inspect the previously allocated volume.",
    "lines": [
      {
        "line": 92,
        "code": "docker stop \"$container\" >/dev/null",
        "explanation": "Stops the currently running container."
      },
      {
        "line": 93,
        "code": "docker rm \"$container\" >/dev/null",
        "explanation": "Removes the stopped container object."
      },
      {
        "line": 94,
        "code": "if docker container inspect \"$container\" >/dev/null 2>&1; then",
        "explanation": "Checks whether the deleted container unexpectedly still exists."
      },
      {
        "line": 95,
        "code": "echo \"Removed container still exists\" >&2",
        "explanation": "Prints a clear failure diagnostic."
      },
      {
        "line": 96,
        "code": "exit 1",
        "explanation": "Exits unsuccessfully if deletion did not happen."
      },
      {
        "line": 97,
        "code": "fi",
        "explanation": "Closes the conditional check."
      },
      {
        "line": 98,
        "code": "docker volume inspect \"$volume\" >/dev/null",
        "explanation": "Requires the original named volume to remain present."
      }
    ],
    "interview": {
      "question": "Why inspect the volume after container removal?",
      "answer": "It confirms the storage object outlives the container that previously mounted it."
    }
  },
  "step:95": {
    "title": "Verify a genuinely new container retains the original record",
    "overview": "The old container is gone and its volume remains. Start another ready instance, compare its new identifier and read the same original JSON without another write operation.",
    "lines": [
      {
        "line": 99,
        "code": "start_container 1",
        "explanation": "Creates a replacement container with the same named volume."
      },
      {
        "line": 100,
        "code": "wait_health healthy",
        "explanation": "Waits for the replacement to become healthy."
      },
      {
        "line": 101,
        "code": "[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]",
        "explanation": "Requires a different container ID."
      },
      {
        "line": 102,
        "code": "expect_http \"$sample\" 200 \"$base/record\"",
        "explanation": "Asserts the old sample is still present."
      },
      {
        "line": 103,
        "code": "echo \"PASS 6: new container, same named volume, same record\"",
        "explanation": "Reports the verified recreation checkpoint."
      }
    ],
    "interview": {
      "question": "Which assertions jointly establish container recreation persistence?",
      "answer": "The new container ID differs and reading the previous record returns the exact original JSON."
    }
  },
  "step:96": {
    "title": "Prove actual unhealthy state and HTTP 503",
    "overview": "After the persistence checks, replace the ready instance with a controlled failure instance. Require Docker to report unhealthy and independently check the actual failed readiness response through HTTP.",
    "lines": [
      {
        "line": 105,
        "code": "docker stop \"$container\" >/dev/null",
        "explanation": "Stops the healthy replacement."
      },
      {
        "line": 106,
        "code": "docker rm \"$container\" >/dev/null",
        "explanation": "Removes that container."
      },
      {
        "line": 107,
        "code": "start_container 0",
        "explanation": "Runs the same image with readiness disabled."
      },
      {
        "line": 108,
        "code": "wait_health unhealthy",
        "explanation": "Waits for Docker unhealthy status."
      },
      {
        "line": 109,
        "code": "expect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"",
        "explanation": "Requires the exact unavailable JSON and HTTP 503."
      },
      {
        "line": 110,
        "code": "echo \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"",
        "explanation": "Reports the verified failed-health checkpoint."
      }
    ],
    "interview": {
      "question": "Why assert both unhealthy and 503 in the integration script?",
      "answer": "It links Docker health monitoring to the real HTTP readiness failure rather than assuming a status from one signal."
    }
  },
  "step:97": {
    "title": "Clean only the resources created by this run",
    "overview": "The lifecycle exercise has no remaining need for its sample data. Stop and remove the disposable service, delete the precisely named volume, and remove the exercise image tag.",
    "lines": [
      {
        "line": 111,
        "code": "docker stop \"$container\" >/dev/null",
        "explanation": "Stops the intentionally unhealthy container."
      },
      {
        "line": 112,
        "code": "docker rm \"$container\" >/dev/null",
        "explanation": "Removes its container object."
      },
      {
        "line": 113,
        "code": "docker volume rm \"$volume\" >/dev/null",
        "explanation": "Deletes only the randomly named exercise volume."
      },
      {
        "line": 114,
        "code": "docker image rm \"$image\" >/dev/null",
        "explanation": "Removes only the randomly tagged exercise image."
      }
    ],
    "interview": {
      "question": "Which object deletion discards the exercise record?",
      "answer": "Removing the explicitly named disposable volume deletes its stored JSON data."
    }
  },
  "step:98": {
    "title": "Assert the disposable Docker objects are gone",
    "overview": "Cleanup commands have completed, but verify their actual effect. Inspect the previous container, volume and image tag; if any remains, report an explicit failure instead of claiming success.",
    "lines": [
      {
        "line": 115,
        "code": "if docker container inspect \"$container\" >/dev/null 2>&1 ||",
        "explanation": "Checks whether the removed container exists."
      },
      {
        "line": 116,
        "code": "docker volume inspect \"$volume\" >/dev/null 2>&1 ||",
        "explanation": "Also checks whether the removed volume exists."
      },
      {
        "line": 117,
        "code": "docker image inspect \"$image\" >/dev/null 2>&1; then",
        "explanation": "Also checks whether the removed image tag exists."
      },
      {
        "line": 118,
        "code": "echo \"Disposable object still exists\" >&2",
        "explanation": "Reports that a disposable object is still present."
      },
      {
        "line": 119,
        "code": "exit 1",
        "explanation": "Exits unsuccessfully on incomplete cleanup."
      },
      {
        "line": 120,
        "code": "fi",
        "explanation": "Closes the cleanup assertion."
      }
    ],
    "interview": {
      "question": "Why verify cleanup instead of trusting command output alone?",
      "answer": "The test must prove its disposable objects are no longer present by their unique names."
    }
  },
  "step:99": {
    "title": "Report all eight verified lifecycle checkpoints",
    "overview": "All assertions and explicit cleanup have completed successfully. Disable the redundant exit cleanup trap, report the final cleanup checkpoint, and print a concise completed integration test summary.",
    "lines": [
      {
        "line": 121,
        "code": "trap - EXIT",
        "explanation": "Disables the now-unneeded EXIT trap."
      },
      {
        "line": 122,
        "code": "echo \"PASS 8: removed only the disposable container, volume and image\"",
        "explanation": "Reports the successful cleanup checkpoint."
      },
      {
        "line": 123,
        "code": "echo \"8 Docker lifecycle checkpoints passed\"",
        "explanation": "Prints the total completed Docker lifecycle checks."
      }
    ],
    "interview": {
      "question": "What does the final eight checkpoint summary establish?",
      "answer": "The script reached its end after actual Docker security, HTTP, logging, restart, recreation, unhealthy and cleanup assertions succeeded."
    }
  },
  "step:100": {
    "title": "Inspect the complete source tree",
    "overview": "Every authored runtime and test file is now present. Use find to list the concrete project files rather than assuming the diagram or editor hierarchy reflects disk state.",
    "lines": [
      {
        "code": "find . -maxdepth 2 -type f ! -path \"*/__pycache__/*\" | sort",
        "explanation": "Lists project files while excluding the Python cache."
      }
    ],
    "interview": {
      "question": "Why use find after creating nested directories?",
      "answer": "It verifies actual saved files and paths across the root and nested test or script folders."
    }
  },
  "step:101": {
    "title": "Validate Bash syntax before running containers",
    "overview": "A typo in strict Bash could prevent the lifecycle from running at all. Check shell syntax without executing Docker commands before attempting the real integration verification script.",
    "lines": [
      {
        "code": "bash -n scripts/lifecycle.sh",
        "explanation": "Parses the script without executing any commands."
      }
    ],
    "interview": {
      "question": "Can a successful bash -n prove Docker works?",
      "answer": "No. It only establishes that Bash can parse the script."
    }
  },
  "step:102": {
    "title": "Execute the full actual Docker lifecycle",
    "overview": "The script now reproduces every key Docker operation and fails on incorrect behavior. Run it on a Docker-capable host or GitHub Actions to verify the actual engine.",
    "lines": [
      {
        "code": "bash scripts/lifecycle.sh",
        "explanation": "Builds, launches, checks, recreates and cleans the disposable service."
      }
    ],
    "interview": {
      "question": "When can we call the Docker integration verified?",
      "answer": "Only after the script completes successfully against an actual running Docker engine, not after reading this replay."
    }
  },
  "step:103": {
    "title": "Inspect persistence and health outcomes",
    "overview": "The ten native HTTP tests passed, and GitHub Actions verified eight real Docker lifecycle checkpoints. Compare ready, write, recreated and unhealthy responses to understand independent volume storage.",
    "lines": [],
    "interview": {
      "question": "Why does the replacement retain data?",
      "answer": "Its container identity is new, but the existing volume is mounted at the same data directory."
    }
  },
  "step:104": {
    "title": "Review your Docker service lifecycle skills",
    "overview": "Use the confidence checklist to revisit image construction, restricted ports, health, volume ownership, lifecycle and cleanup. Practice on a local Docker engine before using Qdrant in the next lesson.",
    "lines": [],
    "interview": {
      "question": "What does the confidence checklist measure?",
      "answer": "Self-assessed ability to explain or reproduce the steps, not formal mastery."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — a disposable container with durable exercise data",
    "intro": "A RAG application needs a separately running vector database, and its indexed data should survive replacing the service container. Build a tiny Python HTTP fixture that stores one JSON record in a named volume. Package it as an isolated Docker image, restrict its host port to loopback, verify readiness and logs, then recreate it without losing the example record.",
    "sections": [
      {
        "title": "Images, containers and volumes",
        "text": "An image is a packaged runtime and source recipe. A container is an instance of that image, with its own ID. A named volume exists independently, so deleting a container does not delete the record. Docker publishes the internal HTTP endpoint only to host loopback; inside the container the service listens on 0.0.0.0:8080."
      },
      {
        "title": "Prerequisites and honest execution",
        "text": "Complete D01-M21 and D01-M23. Use Python 3.12, Bash/Git Bash, curl and a running local Docker Engine/Desktop (28 or newer required, Linux containers). The pinned base image needs an initial registry pull. No credentials, host bind mounts, privileges or cloud services. Docker CLI and daemon are separate; static replay cannot execute either. Ten native HTTP tests passed locally; all eight actual Docker lifecycle checkpoints passed on GitHub Actions (Docker 29.4.2). Manual per-command outputs are expected replay; the full script terminal output is captured from CI."
      },
      {
        "title": "Learning roadmap",
        "text": "Understand images and containers, host loopback and independent named volumes. → Implement a real one-record JSON HTTP service and controlled health failure. → Pin the image and configure its non-root service and health probe. → Build, run, inspect, write, restart, remove and recreate with the same volume. → Observe a deliberately unhealthy instance; clean only this run’s disposable objects. → Execute ten native tests and eight actual Docker lifecycle assertions on a Docker-capable host."
      }
    ],
    "interview": {
      "question": "Why must a future Qdrant index have a named volume?",
      "answer": "Its stored vector data should survive removing and recreating the service container."
    }
  }
};
