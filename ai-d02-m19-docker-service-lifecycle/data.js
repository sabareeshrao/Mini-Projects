globalThis.MINI_PROJECT = {
  "title": "Local Docker Service Lifecycle and Persistent Volumes",
  "projectId": "ai-d02-m19-docker-service-lifecycle",
  "stack": [
    "Python 3.12",
    "Docker",
    "Bash",
    "curl",
    "unittest"
  ],
  "files": [
    ".gitignore",
    "service.py",
    ".dockerignore",
    "Dockerfile",
    "tests/test_service.py",
    "scripts/lifecycle.sh"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — a disposable container with durable exercise data",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Run a small isolated HTTP service and prove named volume persistence independently of container identity.",
    "mentor": [
      "A RAG application needs a separately running vector database, and its indexed data should survive replacing the service container. Build a tiny Python HTTP fixture that stores one JSON record in a named volume. Package it as an isolated Docker image, restrict its host port to loopback, verify readiness and logs, then recreate it without losing the example record.",
      "Complete D01-M21 and D01-M23. Use Python 3.12, Bash/Git Bash, curl and a running local Docker Engine/Desktop (28 or newer required, Linux containers). The pinned base image needs an initial registry pull. No credentials, host bind mounts, privileges or cloud services. Docker CLI and daemon are separate; static replay cannot execute either. Ten native HTTP tests passed locally; all eight actual Docker lifecycle checkpoints passed on GitHub Actions (Docker 29.4.2). Manual per-command outputs are expected replay; the full script terminal output is captured from CI."
    ],
    "check": "Why must a future Qdrant index have a named volume?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Local Docker Service Lifecycle and Persistent Volumes",
      "description": "A RAG application needs a separately running vector database, and its indexed data should survive replacing the service container. Build a tiny Python HTTP fixture that stores one JSON record in a named volume. Package it as an isolated Docker image, restrict its host port to loopback, verify readiness and logs, then recreate it without losing the example record.",
      "flow": [
        {
          "label": "Bash + Docker image",
          "detail": "Pinned Python runtime and service recipe"
        },
        {
          "label": "Local container",
          "detail": "Non-root; read-only root; loopback published port"
        },
        {
          "label": "Named volume /data",
          "detail": "One record.json; independent lifecycle"
        },
        {
          "label": "Replacement container",
          "detail": "New ID, same volume and record"
        }
      ],
      "examples": [
        {
          "request": "GET /health (expected Docker behavior)",
          "status": "HTTP 200",
          "body": "{\"status\":\"ok\"}"
        },
        {
          "request": "GET /record after recreation (expected Docker behavior)",
          "status": "HTTP 200",
          "body": "{\"text\":\"vector index ready\"}"
        }
      ],
      "prerequisites": "Complete D01-M21 and D01-M23. Use Python 3.12, Bash/Git Bash, curl and a running local Docker Engine/Desktop (28 or newer required, Linux containers). The pinned base image needs an initial registry pull. No credentials, host bind mounts, privileges or cloud services. Docker CLI and daemon are separate; static replay cannot execute either. Ten native HTTP tests passed locally; all eight actual Docker lifecycle checkpoints passed on GitHub Actions (Docker 29.4.2). Manual per-command outputs are expected replay; the full script terminal output is captured from CI.",
      "roadmap": [
        "Understand images and containers, host loopback and independent named volumes.",
        "Implement a real one-record JSON HTTP service and controlled health failure.",
        "Pin the image and configure its non-root service and health probe.",
        "Build, run, inspect, write, restart, remove and recreate with the same volume.",
        "Observe a deliberately unhealthy instance; clean only this run’s disposable objects.",
        "Execute ten native tests and eight actual Docker lifecycle assertions on a Docker-capable host."
      ],
      "concepts": [
        {
          "name": "Image",
          "description": "Packaged filesystem and startup recipe identified by its tag and content digest."
        },
        {
          "name": "Container",
          "description": "A running or stopped instance of an image, with its own identity."
        },
        {
          "name": "Port publishing",
          "description": "Maps an internal container port to a host address and port."
        },
        {
          "name": "Named volume",
          "description": "Docker-managed independent storage, mounted at /data."
        },
        {
          "name": "Health check",
          "description": "Periodic test; healthy describes readiness, not merely a running process."
        },
        {
          "name": "Non-root",
          "description": "Dedicated unprivileged UID:GID; no host credential or bind mounts."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · Day 02",
          "Foundational service and persistent volume lifecycle."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Standard library HTTP and atomic JSON file replacement."
        ],
        [
          "Container runtime",
          "Docker Engine/Desktop 28+ required",
          "Build and run isolated Linux containers."
        ],
        [
          "Image",
          "python:3.12-slim-bookworm (digest pinned)",
          "Reproducible public runtime base."
        ],
        [
          "Shell",
          "Bash / Git Bash",
          "Run commands and strict lifecycle verification."
        ],
        [
          "API/protocol",
          "HTTP + JSON",
          "Simple readiness and single-record storage."
        ],
        [
          "HTTP client",
          "curl",
          "Send requests through the loopback host port."
        ],
        [
          "Testing",
          "unittest + Docker CLI assertions",
          "10 real native tests and 8 Docker lifecycle checks."
        ],
        [
          "Infrastructure",
          "Local named volume, dynamic loopback port",
          "Exercise data persists independently of container identity."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the checkout",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the checkout",
      "mentor": [
        "Start from the repository containing the earlier Python and HTTP client foundations. We will add a separate local service that later Qdrant projects can use conceptually."
      ],
      "check": "Why start from the repository root?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your Mini-Projects checkout.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the Docker project",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the Docker project",
      "mentor": [
        "Create a new directory just for this service and the Docker lesson. Keep earlier document ingestion, chunking and embedding projects untouched so each component remains independently reusable."
      ],
      "check": "Why separate the container lifecycle lesson from Qdrant?",
      "links": [],
      "command": "mkdir -p ai-d02-m19-docker-service-lifecycle/project",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project directory",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project directory",
      "mentor": [
        "Move into the new directory before creating the service and Docker configuration. The build context and all later relative file paths now refer to this location."
      ],
      "check": "What does a relative path start from?",
      "links": [],
      "command": "cd ai-d02-m19-docker-service-lifecycle/project",
      "output": "Expected: inside the new project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Python",
      "mentor": [
        "The service uses only the Python standard library. Confirm that Python 3.12 is available so we can verify real HTTP behavior without needing Docker or additional packages."
      ],
      "check": "Do we need to install Flask for this fixture?",
      "links": [],
      "command": "python --version",
      "output": "Python 3.12.16 (observed locally; other 3.12 releases work).",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check Docker and its daemon",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Docker and its daemon",
      "mentor": [
        "Docker has a command line client and a background engine that manages containers. Check both sections before attempting to build because the client alone cannot execute containers."
      ],
      "check": "What if docker version only shows Client?",
      "links": [],
      "command": "docker version",
      "output": "Expected: Client and Server version sections. Require Server version 28+ before continuing. If unavailable, start a local supported Docker Engine/Desktop; do not pretend Docker ran.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Check the HTTP client",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the HTTP client",
      "mentor": [
        "We already studied HTTP request and response basics. Use curl to send requests to the service through a host port and inspect actual HTTP response bodies."
      ],
      "check": "Why use curl instead of the browser alone?",
      "links": [],
      "command": "curl --version",
      "output": "Expected: curl version and supported protocols.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create tests",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create tests",
      "mentor": [
        "Create tests for native HTTP regression tests. Each source file appears separately before the first edit so the visible explorer follows the actual sequence of local changes."
      ],
      "check": "What belongs in tests?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create scripts",
      "phase": "Set up the local workspace",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create scripts",
      "mentor": [
        "Create scripts for the repeatable Docker lifecycle verification script. Each source file appears separately before the first edit so the visible explorer follows the actual sequence of local changes."
      ],
      "check": "What belongs in scripts?",
      "links": [],
      "command": "mkdir -p scripts",
      "output": "Expected: folder created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create .gitignore",
      "phase": "Set up the local workspace",
      "path": ".gitignore",
      "snapshot": "",
      "highlight": [],
      "goal": "Create .gitignore",
      "mentor": [
        "Create the empty .gitignore file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create .gitignore before its first edit?",
      "links": [],
      "command": "touch .gitignore",
      "output": "Expected: empty .gitignore created.",
      "focus": null,
      "eventId": "file:.gitignore"
    },
    {
      "id": 10,
      "title": "Exclude generated Python and local data",
      "phase": "Set up the local workspace",
      "path": ".gitignore",
      "snapshot": "__pycache__/\ndata/\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Exclude generated Python and local data",
      "mentor": [
        "Before writing the application, keep generated Python caches and local records out of version control. The source will be shared but learner data belongs to the local runtime."
      ],
      "check": "Why ignore the native data directory?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Create service.py",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create service.py",
      "mentor": [
        "Create the empty service.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create service.py before its first edit?",
      "links": [],
      "command": "touch service.py",
      "output": "Expected: empty service.py created.",
      "focus": null,
      "eventId": "file:service.py"
    },
    {
      "id": 12,
      "title": "Import the standard library HTTP tools",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import the standard library HTTP tools",
      "mentor": [
        "The empty service file now exists. Import tools for JSON serialization, environment configuration, an HTTP server and file paths so the lesson needs no web framework dependency."
      ],
      "check": "What does HTTPServer do?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Define the server and its data location",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n",
      "highlight": [
        [
          8,
          12
        ]
      ],
      "goal": "Define the server and its data location",
      "mentor": [
        "The service needs a place to store one persistent record. Accept a directory and readiness switch at construction, then bind a host address and port for requests."
      ],
      "check": "Why pass the storage directory into the server?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Send a consistently formatted JSON response",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n",
      "highlight": [
        [
          15,
          22
        ]
      ],
      "goal": "Send a consistently formatted JSON response",
      "mentor": [
        "The server can now accept connections. Define a shared response helper that encodes an object as UTF eight JSON and sends the status and required HTTP headers."
      ],
      "check": "Why include Content-Length?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Add a health route and reject unknown reads",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Add a health route and reject unknown reads",
      "mentor": [
        "A container must expose a simple way to check its readiness. Route GET health requests to a status response, leaving only one other supported read path."
      ],
      "check": "What does HTTP 503 mean in this fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Read the record and handle missing or unreadable state",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n",
      "highlight": [
        [
          30,
          36
        ]
      ],
      "goal": "Read the record and handle missing or unreadable state",
      "mentor": [
        "Health is independent of stored data. Read the single JSON file if it exists, return a clear missing response otherwise, and report genuine storage errors separately."
      ],
      "check": "Why return 404 before any record has been saved?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Restrict writes to the JSON record route",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n",
      "highlight": [
        [
          38,
          42
        ]
      ],
      "goal": "Restrict writes to the JSON record route",
      "mentor": [
        "Reading works, so add the entry point for creating or replacing the sample record. Reject other paths and incorrect content types before interpreting the incoming request body."
      ],
      "check": "What does HTTP 415 indicate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Read a bounded request and validate its JSON structure",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n",
      "highlight": [
        [
          43,
          49
        ]
      ],
      "goal": "Read a bounded request and validate its JSON structure",
      "mentor": [
        "A valid route still needs safe input handling. Bound the number of incoming bytes before reading the body, parse JSON, and accept only objects with the expected key."
      ],
      "check": "Why limit Content-Length before reading?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Validate the text and return client errors",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n",
      "highlight": [
        [
          50,
          54
        ]
      ],
      "goal": "Validate the text and return client errors",
      "mentor": [
        "The JSON object has the right shape, but its value may still be invalid. Require a nonblank string within the length limit and return a useful client error."
      ],
      "check": "Why reject blank or non-string text?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Write through a temporary file and return the saved record",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n",
      "highlight": [
        [
          55,
          62
        ]
      ],
      "goal": "Write through a temporary file and return the saved record",
      "mentor": [
        "Validated input can now become a disk record. Write it beside the destination and replace the old file only after writing succeeds, then report whether storage succeeded."
      ],
      "check": "Why write a temporary file on the same volume?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Confirm a successful stored record",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n        self.respond(201, record)\n",
      "highlight": [
        [
          63,
          63
        ]
      ],
      "goal": "Confirm a successful stored record",
      "mentor": [
        "The file replacement completed without a filesystem exception. Send the finalized record with HTTP 201 so the client can confirm exactly what the service has written."
      ],
      "check": "When is HTTP 201 returned?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Configure the storage path, address, port and readiness",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n        self.respond(201, record)\n\n\ndef main():\n    data_dir = Path(os.environ.get(\"DATA_DIR\", \"./data\"))\n    data_dir.mkdir(parents=True, exist_ok=True)\n    host = os.environ.get(\"HOST\", \"127.0.0.1\")\n    port = int(os.environ.get(\"PORT\", \"8080\"))\n    ready = os.environ.get(\"FIXTURE_READY\", \"1\") == \"1\"\n",
      "highlight": [
        [
          66,
          71
        ]
      ],
      "goal": "Configure the storage path, address, port and readiness",
      "mentor": [
        "The request handlers are complete. Read runtime settings from environment variables, with safe localhost defaults for native execution and configurable values for the isolated container later on."
      ],
      "check": "What is an environment variable?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Run the server from the Python entry point",
      "phase": "Build the HTTP storage fixture",
      "path": "service.py",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n        self.respond(201, record)\n\n\ndef main():\n    data_dir = Path(os.environ.get(\"DATA_DIR\", \"./data\"))\n    data_dir.mkdir(parents=True, exist_ok=True)\n    host = os.environ.get(\"HOST\", \"127.0.0.1\")\n    port = int(os.environ.get(\"PORT\", \"8080\"))\n    ready = os.environ.get(\"FIXTURE_READY\", \"1\") == \"1\"\n    with FixtureServer(host, port, data_dir, ready) as server:\n        print(f\"Fixture listening on {host}:{server.server_port}\", flush=True)\n        server.serve_forever()\n\n\nif __name__ == \"__main__\":\n    main()\n",
      "highlight": [
        [
          72,
          78
        ]
      ],
      "goal": "Run the server from the Python entry point",
      "mentor": [
        "The addresses and storage location are now configured. Start the HTTP server inside a managed context, log its listening address, and handle requests until the process stops."
      ],
      "check": "Why check __name__ before calling main?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Inspect the written service",
      "phase": "Build the HTTP storage fixture",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the written service",
      "mentor": [
        "Review the file we have just built before packaging it. Printing the actual source helps connect the health endpoint and record persistence to the upcoming Docker image."
      ],
      "check": "Does cat execute a Python file?",
      "links": [],
      "command": "cat service.py",
      "output": "Expected: the completed Python source exactly as shown in the editor.",
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Create .dockerignore",
      "phase": "Package a secure container image",
      "path": ".dockerignore",
      "snapshot": "",
      "highlight": [],
      "goal": "Create .dockerignore",
      "mentor": [
        "Create the empty .dockerignore file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create .dockerignore before its first edit?",
      "links": [],
      "command": "touch .dockerignore",
      "output": "Expected: empty .dockerignore created.",
      "focus": null,
      "eventId": "file:.dockerignore"
    },
    {
      "id": 26,
      "title": "Limit the Docker build context to the service",
      "phase": "Package a secure container image",
      "path": ".dockerignore",
      "snapshot": "**\n!Dockerfile\n!service.py\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Limit the Docker build context to the service",
      "mentor": [
        "Docker receives a build context containing files available during image assembly. Exclude everything by default and explicitly include only the Dockerfile and the service source code."
      ],
      "check": "Why limit what enters the build context?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Create Dockerfile",
      "phase": "Package a secure container image",
      "path": "Dockerfile",
      "snapshot": "",
      "highlight": [],
      "goal": "Create Dockerfile",
      "mentor": [
        "Create the empty Dockerfile file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create Dockerfile before its first edit?",
      "links": [],
      "command": "touch Dockerfile",
      "output": "Expected: empty Dockerfile created.",
      "focus": null,
      "eventId": "file:Dockerfile"
    },
    {
      "id": 28,
      "title": "Select the pinned Python base image and working directory",
      "phase": "Package a secure container image",
      "path": "Dockerfile",
      "snapshot": "FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Select the pinned Python base image and working directory",
      "mentor": [
        "An image is a packaged filesystem and runtime recipe. Start from the official pinned Python slim image, establish the application directory and make container logging predictable."
      ],
      "check": "What is the difference between a tag and a digest?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Copy the source and create an unprivileged data directory",
      "phase": "Package a secure container image",
      "path": "Dockerfile",
      "snapshot": "FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nENV HOST=0.0.0.0 PORT=8080 DATA_DIR=/data FIXTURE_READY=1\nCOPY service.py /app/service.py\nRUN mkdir /data && chown 10001:10001 /data\nUSER 10001:10001\n",
      "highlight": [
        [
          4,
          7
        ]
      ],
      "goal": "Copy the source and create an unprivileged data directory",
      "mentor": [
        "Configure the internal service address and mounted storage location. Copy the actual Python source, prepare the writable directory for its dedicated user, and cease running as root."
      ],
      "check": "Why set a numeric non-root USER?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Declare the internal port, health probe and normal command",
      "phase": "Package a secure container image",
      "path": "Dockerfile",
      "snapshot": "FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nENV HOST=0.0.0.0 PORT=8080 DATA_DIR=/data FIXTURE_READY=1\nCOPY service.py /app/service.py\nRUN mkdir /data && chown 10001:10001 /data\nUSER 10001:10001\nEXPOSE 8080\nHEALTHCHECK --interval=2s --timeout=2s --start-period=2s --retries=3 CMD [\"python\", \"-c\", \"import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/health', timeout=1).close()\"]\nCMD [\"python\", \"/app/service.py\"]\n",
      "highlight": [
        [
          8,
          10
        ]
      ],
      "goal": "Declare the internal port, health probe and normal command",
      "mentor": [
        "The filesystem and user are prepared. Declare the service port, configure periodic loopback health requests inside the container, and specify the command executed when a container starts."
      ],
      "check": "Does EXPOSE publish the port onto the host?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "List the project files",
      "phase": "Package a secure container image",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "List the project files",
      "mentor": [
        "The required image recipe and source have been saved. List the project directory including hidden files to verify the intended build context before contacting the Docker engine."
      ],
      "check": "Why use ls -a for Docker configuration?",
      "links": [],
      "command": "ls -a",
      "output": "Expected: .dockerignore, .gitignore, Dockerfile, service.py, scripts, tests and directory entries.",
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Choose unique disposable object names",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Choose unique disposable object names",
      "mentor": [
        "Instead of using a shared fixed name, create a random project prefix so the upcoming Docker resources are separate from other services and safe to clean up."
      ],
      "check": "Why use unique object names?",
      "links": [],
      "command": "prefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"; image=\"$prefix:fixture\"; volume=\"$prefix-data\"; container=\"$prefix-service\"",
      "output": "Expected: no output; shell variables hold unique image, volume and container names.",
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Build the image",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Build the image",
      "mentor": [
        "The Dockerfile defines the recipe, not a running process. Ask the Docker engine to build the recipe from the current directory and give the resulting image a name."
      ],
      "check": "What does docker build create?",
      "links": [],
      "command": "docker build --pull -t \"$image\" .",
      "output": "Expected: pinned base resolved, build completes, tagged image created (actual IDs and logs vary).",
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Inspect the built image",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the built image",
      "mentor": [
        "Before running the image, inspect its metadata to confirm the configured user and image identity. This demonstrates how image properties can be verified rather than assumed."
      ],
      "check": "What is the image ID used for?",
      "links": [],
      "command": "docker image inspect --format \"{{.Config.User}} {{.Id}}\" \"$image\"",
      "output": "Expected: 10001:10001 sha256:<image-id>",
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Create a named persistent volume",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a named persistent volume",
      "mentor": [
        "A container may be replaced, but its stored record must remain available. Create an explicitly named Docker-managed volume that can be mounted into multiple successive service instances."
      ],
      "check": "How does a named volume differ from a container writable layer?",
      "links": [],
      "command": "docker volume create \"$volume\"",
      "output": "Expected: the unique volume name.",
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Start the local container",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Start the local container",
      "mentor": [
        "Run a detached instance using the image and the named volume. Publish only on host loopback, remove unnecessary capabilities, and leave the mounted data directory writable."
      ],
      "check": "Why bind the published port to 127.0.0.1?",
      "links": [],
      "command": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=1 \"$image\"",
      "output": "Expected: container ID (varies). Initial health may be starting.",
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Wait for the Docker health status",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Wait for the Docker health status",
      "mentor": [
        "Container startup and readiness are different events. Poll the health status reported by Docker for a bounded time before making requests, and require the healthy state."
      ],
      "check": "Why not rely only on a running container status?",
      "links": [],
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\"",
      "output": "Expected: healthy (or a failed test after the bounded wait).",
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Find the actual exposed host port",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find the actual exposed host port",
      "mentor": [
        "The empty host port field let Docker choose a free port. Inspect the mapping rather than assuming a fixed port, so the next client uses the real address."
      ],
      "check": "Why might the host port differ from 8080?",
      "links": [],
      "command": "docker port \"$container\" 8080/tcp",
      "output": "Expected: 127.0.0.1:<assigned-port>",
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Inspect the mount and security settings",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the mount and security settings",
      "mentor": [
        "A running service is not proof that its configuration is safe. Inspect its runtime user, privileged flag, root filesystem mode and mounted volume before storing example data."
      ],
      "check": "Which path must remain writable with a read-only root filesystem?",
      "links": [],
      "command": "docker inspect -f '{{.Config.User}} {{.HostConfig.Privileged}} {{.HostConfig.ReadonlyRootfs}} {{json .Mounts}}' \"$container\"",
      "output": "Expected: 10001:10001 false true; one named RW volume at /data, no host bind mounts.",
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Capture the loopback service URL",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Capture the loopback service URL",
      "mentor": [
        "Build the HTTP base URL from the port mapping that Docker really assigned. Keep it in a shell variable so later health and storage requests use one address."
      ],
      "check": "Why avoid hardcoding the assigned host port?",
      "links": [],
      "command": "base=\"http://$(docker port \"$container\" 8080/tcp)\"; echo \"$base\"",
      "output": "Expected: http://127.0.0.1:<assigned-port>",
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Request service readiness",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Request service readiness",
      "mentor": [
        "The Docker health probe reports healthy internally. Now send a normal HTTP request through the loopback host mapping to confirm a client can receive the readiness response."
      ],
      "check": "What does HTTP 200 on /health prove?",
      "links": [],
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/health\"",
      "output": "Expected Docker response:\n{\"status\":\"ok\"}\nHTTP 200",
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Read the empty record",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the empty record",
      "mentor": [
        "The volume is fresh and contains no application record. Request the storage endpoint before writing anything to demonstrate that readiness does not imply that data already exists."
      ],
      "check": "Why can /health return 200 while /record returns 404?",
      "links": [],
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"error\":\"record not found\"}\nHTTP 404",
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Write a sample JSON record",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Write a sample JSON record",
      "mentor": [
        "The empty store is confirmed. Send one JSON record to the same service; the handler writes it into /data, which is backed by our named Docker volume."
      ],
      "check": "Where does the service persist the record?",
      "links": [],
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" -H 'Content-Type: application/json' -d '{\"text\":\"vector index ready\"}' \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 201",
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Read the saved record",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the saved record",
      "mentor": [
        "The POST returned success, but we also need to prove that the record is readable. Request it independently and compare the returned text with the submitted value."
      ],
      "check": "Why check GET after POST?",
      "links": [],
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 200",
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Inspect the running container logs",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the running container logs",
      "mentor": [
        "Read the service standard output and request logs through Docker. They help diagnose startup failures and show that the service handled the write instead of merely returning metadata."
      ],
      "check": "Do Docker logs replace HTTP response checks?",
      "links": [],
      "command": "docker logs \"$container\"",
      "output": "Expected startup line: Fixture listening on 0.0.0.0:8080\nRequest logs include POST /record HTTP/1.1 201; dates and peer addresses vary.",
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Restart the same container",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Restart the same container",
      "mentor": [
        "Restarting stops and starts the same container, unlike removing it and creating another one. Its configured volume remains attached, so the sample should still be readable afterward."
      ],
      "check": "Does restart create a new container identity?",
      "links": [],
      "command": "docker restart \"$container\"",
      "output": "Expected: container name; its process restarts.",
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Wait and refresh the address after restart",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Wait and refresh the address after restart",
      "mentor": [
        "After the restart, repeat the readiness check and resolve the current host binding again. This avoids reading before the process is ready or using an outdated address."
      ],
      "check": "Why verify readiness again after restart?",
      "links": [],
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\" && base=\"http://$(docker port \"$container\" 8080/tcp)\"",
      "output": "Expected: healthy; base contains the current port.",
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Read after restarting the same container",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read after restarting the same container",
      "mentor": [
        "The same container is healthy again. Read the record without posting a new copy to check that a process restart did not erase the saved JSON data."
      ],
      "check": "Does surviving restart prove survival after container deletion?",
      "links": [],
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 200",
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Save the original container identity",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Save the original container identity",
      "mentor": [
        "To distinguish restarting from recreating, record the current container identifier before removing it. Later we can compare identifiers without relying on a reused human-readable container name."
      ],
      "check": "Can two successive containers share a friendly name?",
      "links": [],
      "command": "before=$(docker inspect -f '{{.Id}}' \"$container\"); echo \"$before\"",
      "output": "Expected: full original container ID, which varies.",
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Stop the service",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Stop the service",
      "mentor": [
        "Stop the service before removing its container. This ends the running process while leaving the container metadata and the independently managed named volume available to Docker."
      ],
      "check": "Does docker stop remove a container?",
      "links": [],
      "command": "docker stop \"$container\"",
      "output": "Expected: the named container stops.",
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Remove the stopped container",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Remove the stopped container",
      "mentor": [
        "The stopped instance is no longer needed. Remove only this named container, without deleting the separately named volume that contains the original example record we saved earlier."
      ],
      "check": "What must survive docker rm for persistence?",
      "links": [],
      "command": "docker rm \"$container\"",
      "output": "Expected: the unique container name; the container object is removed.",
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Inspect the surviving named volume",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the surviving named volume",
      "mentor": [
        "The original container has been deleted, but the data volume has its own lifecycle. Inspect that volume before starting the replacement to verify it remains allocated."
      ],
      "check": "Does volume inspect itself verify the JSON record contents?",
      "links": [],
      "command": "docker volume inspect \"$volume\"",
      "output": "Expected: JSON metadata for the same named volume.",
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Recreate the service using the same volume",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Recreate the service using the same volume",
      "mentor": [
        "Start a new instance from the same image and mount the same named volume. Although the container name is reused, this instance has an independent object identity."
      ],
      "check": "What happens if you mount a different empty volume instead?",
      "links": [],
      "command": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=1 \"$image\"",
      "output": "Expected: a different container ID.",
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Verify the replacement is healthy and has a new ID",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify the replacement is healthy and has a new ID",
      "mentor": [
        "Wait for the new process and compare its actual identifier with the saved original one. A different ID proves recreation rather than a restart of the old container."
      ],
      "check": "Why compare Docker container IDs instead of names?",
      "links": [],
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\" && test \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" && base=\"http://$(docker port \"$container\" 8080/tcp)\"",
      "output": "Expected: healthy; new ID differs and the refreshed URL points to the replacement.",
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Read the original record from the recreated service",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the original record from the recreated service",
      "mentor": [
        "The replacement is a different container and no new POST was sent. Read the sample again to demonstrate how a named volume retains data across container recreation."
      ],
      "check": "What retained the record across recreation?",
      "links": [],
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 200",
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Stop and remove the replacement",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Stop and remove the replacement",
      "mentor": [
        "We have shown that the record persists across replacement. Stop and remove this healthy instance so we can deliberately start another configured to fail its health checks."
      ],
      "check": "Why combine the commands with &&?",
      "links": [],
      "command": "docker stop \"$container\" && docker rm \"$container\"",
      "output": "Expected: stopped and removed container name.",
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Start an intentionally unhealthy container",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Start an intentionally unhealthy container",
      "mentor": [
        "Use the same isolated service but override its readiness environment variable to zero. This provides a controlled health failure without crashing or corrupting the saved example data."
      ],
      "check": "What does FIXTURE_READY=0 change?",
      "links": [],
      "command": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=0 \"$image\"",
      "output": "Expected: a new container ID; the process runs, but readiness will fail.",
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Wait for unhealthy status",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Wait for unhealthy status",
      "mentor": [
        "Docker marks a container unhealthy after its configured consecutive health probe failures. Wait for that state rather than assuming one failed HTTP request immediately changes the health status."
      ],
      "check": "Does an unhealthy status automatically restart this container?",
      "links": [],
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == unhealthy ]] && break; sleep 1; done; test \"$state\" = unhealthy && echo \"$state\"",
      "output": "Expected: unhealthy after repeated failed checks.",
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Refresh the unhealthy container endpoint",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Refresh the unhealthy container endpoint",
      "mentor": [
        "The unhealthy instance still runs its HTTP process. Obtain its own host binding because the port may have changed again, then use that address for the failure request."
      ],
      "check": "Can a container stay running while marked unhealthy?",
      "links": [],
      "command": "base=\"http://$(docker port \"$container\" 8080/tcp)\"; echo \"$base\"",
      "output": "Expected: http://127.0.0.1:<assigned-port>",
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Observe the failed readiness response",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Observe the failed readiness response",
      "mentor": [
        "Now make the same health request to the intentionally unhealthy instance. Its response should explicitly indicate unavailable status, linking Docker health monitoring to actual HTTP behavior."
      ],
      "check": "Which status did the health probe receive when readiness was disabled?",
      "links": [],
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/health\"",
      "output": "Expected Docker response:\n{\"status\":\"unavailable\"}\nHTTP 503",
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Remove the unhealthy practice container",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Remove the unhealthy practice container",
      "mentor": [
        "The failed-health experiment is complete. Remove that one named practice container before removing its storage, since Docker will refuse to delete a volume that is in use."
      ],
      "check": "Why remove the container before removing its volume?",
      "links": [],
      "command": "docker stop \"$container\" && docker rm \"$container\"",
      "output": "Expected: the disposable container is stopped and removed.",
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Remove only the disposable named volume",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Remove only the disposable named volume",
      "mentor": [
        "We no longer need this exercise data. Explicitly remove only the uniquely named disposable volume created earlier, rather than running a prune that could remove unrelated data."
      ],
      "check": "Is volume removal equivalent to stopping a container?",
      "links": [],
      "command": "docker volume rm \"$volume\"",
      "output": "Expected: the named disposable volume is deleted; the exercise record is intentionally erased.",
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Remove the practice image tag",
      "phase": "Explore the Docker service lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Remove the practice image tag",
      "mentor": [
        "The practice containers and volume are gone. Remove the unique image tag we created for this exercise while leaving unrelated image tags and reusable base layers untouched."
      ],
      "check": "Why avoid docker system prune in this lesson?",
      "links": [],
      "command": "docker image rm \"$image\"",
      "output": "Expected: unique practice image tag removed; shared base layers may be retained.",
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Create tests/test_service.py",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_service.py",
      "mentor": [
        "Create the empty tests/test_service.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create tests/test_service.py before its first edit?",
      "links": [],
      "command": "touch tests/test_service.py",
      "output": "Expected: empty tests/test_service.py created.",
      "focus": null,
      "eventId": "file:tests/test_service.py"
    },
    {
      "id": 65,
      "title": "Import the real HTTP and test utilities",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the real HTTP and test utilities",
      "mentor": [
        "The manual Docker sequence demonstrates infrastructure behavior. Add native regression tests that start the real service on loopback with temporary storage, without requiring the Docker engine."
      ],
      "check": "Why use a localhost test server rather than only calling handlers?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Create separate storage for each test",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n",
      "highlight": [
        [
          12,
          17
        ]
      ],
      "goal": "Create separate storage for each test",
      "mentor": [
        "Tests must not share old records from another run. Create a fresh temporary directory during setup, register cleanup immediately, and start a new server for each test."
      ],
      "check": "Why isolate each test in a temporary directory?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Start a real server on a free local port",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n",
      "highlight": [
        [
          19,
          23
        ]
      ],
      "goal": "Start a real server on a free local port",
      "mentor": [
        "The storage location is isolated. Bind the server on loopback with port zero so the operating system chooses a free port, then run it in a background thread."
      ],
      "check": "What does binding to port zero do?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Stop the native server and release its socket",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n",
      "highlight": [
        [
          25,
          31
        ]
      ],
      "goal": "Stop the native server and release its socket",
      "mentor": [
        "Every started test server must be shut down to avoid leaving open sockets or background threads. Implement a reusable stop method and call it automatically after each test."
      ],
      "check": "Why close the server socket after shutdown?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Create a reusable HTTP test request helper",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n",
      "highlight": [
        [
          33,
          39
        ]
      ],
      "goal": "Create a reusable HTTP test request helper",
      "mentor": [
        "The test server now has a proper lifecycle. Send real HTTP requests with optional JSON bytes and collect normal responses or HTTP error responses as comparable tuples."
      ],
      "check": "Why catch HTTPError in the tests?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Decode the response tuple",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n",
      "highlight": [
        [
          40,
          41
        ]
      ],
      "goal": "Decode the response tuple",
      "mentor": [
        "Normal responses and expected HTTP error responses now pass through the same variable. Read their JSON bodies and status codes together, and ensure each response closes afterward."
      ],
      "check": "What is returned by the request helper?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Check both healthy and deliberately unhealthy responses",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n",
      "highlight": [
        [
          43,
          49
        ]
      ],
      "goal": "Check both healthy and deliberately unhealthy responses",
      "mentor": [
        "Begin with the health contract itself, independent of Docker. Assert HTTP 200 for the normal server and restart another with readiness disabled to assert HTTP 503."
      ],
      "check": "How does the test simulate readiness failure?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Test the initial empty store and a valid write",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n",
      "highlight": [
        [
          51,
          57
        ]
      ],
      "goal": "Test the initial empty store and a valid write",
      "mentor": [
        "Health tests passed independently of record storage. Confirm that an empty data directory returns a missing record response, then send a valid sample and read it back."
      ],
      "check": "Why start from an empty store in the creation test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Test reuse when the native service is reopened",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n",
      "highlight": [
        [
          59,
          64
        ]
      ],
      "goal": "Test reuse when the native service is reopened",
      "mentor": [
        "The first persistence check uses the storage directory without containers. Write one record, recreate the native HTTP server with the same directory, and read the existing JSON again."
      ],
      "check": "Does this native test prove Docker persistence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Test rejected JSON and blank text",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n",
      "highlight": [
        [
          66,
          70
        ]
      ],
      "goal": "Test rejected JSON and blank text",
      "mentor": [
        "The write path must reject malformed data without creating a record. Exercise broken JSON, invalid shapes, wrong value types and overlong text through the genuine HTTP handler."
      ],
      "check": "Why test several invalid inputs in one subtest loop?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Test the media type and unknown routes",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_reject_wrong_media_type(self):\n        self.assertEqual(self.request(\"/record\", b\"hello\", \"text/plain\")[0], 415)\n\n    def test_unknown_route(self):\n        self.assertEqual(self.request(\"/unknown\")[0], 404)\n",
      "highlight": [
        [
          72,
          76
        ]
      ],
      "goal": "Test the media type and unknown routes",
      "mentor": [
        "A valid body alone cannot authorize an unsupported request. Add separate tests for a wrong content type and an unknown route so the HTTP error contract remains explicit."
      ],
      "check": "What indicates a route is not supported?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Assert rejected writes preserve the previous record",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_reject_wrong_media_type(self):\n        self.assertEqual(self.request(\"/record\", b\"hello\", \"text/plain\")[0], 415)\n\n    def test_unknown_route(self):\n        self.assertEqual(self.request(\"/unknown\")[0], 404)\n\n    def test_invalid_write_preserves_record(self):\n        self.request(\"/record\", b'{\"text\":\"keep me\"}')\n        self.assertEqual(self.request(\"/record\", b'{\"text\":\"\"}')[0], 400)\n        self.assertEqual(self.request(\"/record\"), (200, {\"text\": \"keep me\"}))\n",
      "highlight": [
        [
          78,
          81
        ]
      ],
      "goal": "Assert rejected writes preserve the previous record",
      "mentor": [
        "An invalid update must not damage an existing record. Store a meaningful text first, send a blank value, and verify the original stored value is still returned."
      ],
      "check": "What should happen to saved data when validation fails?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Test corrupt stored JSON and enable test execution",
      "phase": "Verify the native HTTP contract",
      "path": "tests/test_service.py",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_reject_wrong_media_type(self):\n        self.assertEqual(self.request(\"/record\", b\"hello\", \"text/plain\")[0], 415)\n\n    def test_unknown_route(self):\n        self.assertEqual(self.request(\"/unknown\")[0], 404)\n\n    def test_invalid_write_preserves_record(self):\n        self.request(\"/record\", b'{\"text\":\"keep me\"}')\n        self.assertEqual(self.request(\"/record\", b'{\"text\":\"\"}')[0], 400)\n        self.assertEqual(self.request(\"/record\"), (200, {\"text\": \"keep me\"}))\n\n    def test_corrupt_record(self):\n        (self.data / \"record.json\").write_text(\"not-json\")\n        self.assertEqual(self.request(\"/record\")[0], 500)\n\n\nif __name__ == \"__main__\":\n    unittest.main()\n",
      "highlight": [
        [
          83,
          89
        ]
      ],
      "goal": "Test corrupt stored JSON and enable test execution",
      "mentor": [
        "A missing record differs from corrupted stored data. Simulate unreadable JSON directly in the isolated test directory, assert the server error, and allow execution of the test module."
      ],
      "check": "Why distinguish HTTP 500 from HTTP 404?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Run all native HTTP regression tests",
      "phase": "Verify the native HTTP contract",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run all native HTTP regression tests",
      "mentor": [
        "The native suite now covers valid and invalid requests, storage reuse and health failure. Execute the ten real HTTP tests before relying on the more involved Docker checks."
      ],
      "check": "What has this native test suite verified?",
      "links": [],
      "command": "python -m unittest discover -s tests -v",
      "output": "Observed locally: Ran 10 tests\nOK\nActual tests use a temporary directory and real localhost HTTP; Docker is not involved.",
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Create scripts/lifecycle.sh",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "",
      "highlight": [],
      "goal": "Create scripts/lifecycle.sh",
      "mentor": [
        "Create the empty scripts/lifecycle.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create scripts/lifecycle.sh before its first edit?",
      "links": [],
      "command": "touch scripts/lifecycle.sh",
      "output": "Expected: empty scripts/lifecycle.sh created.",
      "focus": null,
      "eventId": "file:scripts/lifecycle.sh"
    },
    {
      "id": 80,
      "title": "Set strict shell behavior and unique lifecycle names",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Set strict shell behavior and unique lifecycle names",
      "mentor": [
        "The manual walkthrough demonstrated each Docker command. Automate the same sequence in a Bash script with immediate error handling and unique disposable names so reruns are independent."
      ],
      "check": "Why enable pipefail for a verification script?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Install cleanup and prepare image and storage",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n",
      "highlight": [
        [
          10,
          17
        ]
      ],
      "goal": "Install cleanup and prepare image and storage",
      "mentor": [
        "Each run owns uniquely named resources. Register a best effort cleanup trap for unexpected failures, then build the pinned image and allocate only the new data volume."
      ],
      "check": "When will an EXIT trap run?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Automate the restricted container launch",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n",
      "highlight": [
        [
          19,
          24
        ]
      ],
      "goal": "Automate the restricted container launch",
      "mentor": [
        "The resources are ready but not running yet. Wrap Docker run in a function so healthy, restarted and deliberately unhealthy instances follow the exact same security settings."
      ],
      "check": "Why set --cap-drop ALL and no-new-privileges?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Verify and capture the real port binding",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n",
      "highlight": [
        [
          25,
          29
        ]
      ],
      "goal": "Verify and capture the real port binding",
      "mentor": [
        "Do not assume that the configured publish flag produced the expected endpoint. Read the actual host binding and reject anything except the loopback address with a numerical port."
      ],
      "check": "Why assert the printed binding as well as request the port flag?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Poll the Docker health status with a bounded loop",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n",
      "highlight": [
        [
          31,
          37
        ]
      ],
      "goal": "Poll the Docker health status with a bounded loop",
      "mentor": [
        "A newly launched container may need several seconds before its health check reports ready. Add a reusable polling helper that can wait for either healthy or unhealthy."
      ],
      "check": "What does the wanted variable represent?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Report a failed readiness wait",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n",
      "highlight": [
        [
          38,
          41
        ]
      ],
      "goal": "Report a failed readiness wait",
      "mentor": [
        "If the expected health state never appears, the test must fail rather than quietly continue. Print the container logs and state to make the failure easier to diagnose."
      ],
      "check": "Why return a nonzero status when health does not match?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Capture a client response and HTTP status together",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n",
      "highlight": [
        [
          43,
          46
        ]
      ],
      "goal": "Capture a client response and HTTP status together",
      "mentor": [
        "Health metadata alone is insufficient for the persistence test. Define a helper that receives the exact expected JSON and HTTP status, then captures the actual client result."
      ],
      "check": "Why pass the expected body and status separately?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Fail the test on any mismatched HTTP response",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n",
      "highlight": [
        [
          47,
          52
        ]
      ],
      "goal": "Fail the test on any mismatched HTTP response",
      "mentor": [
        "The response is captured as a body followed by its status line. Compare the whole result with the requested expectation and print a readable success line only on match."
      ],
      "check": "Why compare exact response bodies for this controlled fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Inspect the first real container security configuration",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\n",
      "highlight": [
        [
          54,
          60
        ]
      ],
      "goal": "Inspect the first real container security configuration",
      "mentor": [
        "Start a ready instance, wait for Docker to confirm health, and inspect the complete running configuration as JSON. Use Python assertions to validate the actual configured runtime user."
      ],
      "check": "What is docker inspect returning?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Assert read-only root, loopback and the single named mount",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\n",
      "highlight": [
        [
          61,
          68
        ]
      ],
      "goal": "Assert read-only root, loopback and the single named mount",
      "mentor": [
        "The runtime user is checked. Assert that the container is not privileged, has no additional capabilities, publishes on loopback and uses only the expected writable named volume."
      ],
      "check": "How do we verify that no host bind mount was supplied?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Require healthy HTTP and an initially empty store",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\n",
      "highlight": [
        [
          69,
          73
        ]
      ],
      "goal": "Require healthy HTTP and an initially empty store",
      "mentor": [
        "The security checks passed. Print the actual mapped port, request the readiness endpoint and read the initially empty record to establish the baseline before any write occurs."
      ],
      "check": "What does the initial 404 test protect against?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Write and read the record, then assert real logs",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n",
      "highlight": [
        [
          74,
          81
        ]
      ],
      "goal": "Write and read the record, then assert real logs",
      "mentor": [
        "The empty store is established. Write and read the same sample, then capture startup and request logs to prove both the service process and successful HTTP write occurred."
      ],
      "check": "What verifies that the sample was really written?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Restart and prove the original container identity remains",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\n",
      "highlight": [
        [
          83,
          89
        ]
      ],
      "goal": "Restart and prove the original container identity remains",
      "mentor": [
        "Save the first identity and restart its process. Wait for readiness, resolve the real host port again and assert that Docker has retained the original container object."
      ],
      "check": "What is checked immediately after docker restart?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Verify the sample survived restart",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\n",
      "highlight": [
        [
          90,
          91
        ]
      ],
      "goal": "Verify the sample survived restart",
      "mentor": [
        "The original container identity has not changed. Without another write, request the record and require exactly the same JSON, completing the process restart persistence checkpoint before deletion."
      ],
      "check": "Why deliberately avoid POST after restart?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Delete the container and prove its volume survives",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\n",
      "highlight": [
        [
          92,
          98
        ]
      ],
      "goal": "Delete the container and prove its volume survives",
      "mentor": [
        "A restart is only the first persistence proof. Stop the service, remove its container, verify the container no longer exists, and inspect the previously allocated volume."
      ],
      "check": "Why inspect the volume after container removal?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Verify a genuinely new container retains the original record",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n",
      "highlight": [
        [
          99,
          103
        ]
      ],
      "goal": "Verify a genuinely new container retains the original record",
      "mentor": [
        "The old container is gone and its volume remains. Start another ready instance, compare its new identifier and read the same original JSON without another write operation."
      ],
      "check": "Which assertions jointly establish container recreation persistence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Prove actual unhealthy state and HTTP 503",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\n",
      "highlight": [
        [
          105,
          110
        ]
      ],
      "goal": "Prove actual unhealthy state and HTTP 503",
      "mentor": [
        "After the persistence checks, replace the ready instance with a controlled failure instance. Require Docker to report unhealthy and independently check the actual failed readiness response through HTTP."
      ],
      "check": "Why assert both unhealthy and 503 in the integration script?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Clean only the resources created by this run",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\ndocker image rm \"$image\" >/dev/null\n",
      "highlight": [
        [
          111,
          114
        ]
      ],
      "goal": "Clean only the resources created by this run",
      "mentor": [
        "The lifecycle exercise has no remaining need for its sample data. Stop and remove the disposable service, delete the precisely named volume, and remove the exercise image tag."
      ],
      "check": "Which object deletion discards the exercise record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Assert the disposable Docker objects are gone",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\ndocker image rm \"$image\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 ||\n   docker volume inspect \"$volume\" >/dev/null 2>&1 ||\n   docker image inspect \"$image\" >/dev/null 2>&1; then\n  echo \"Disposable object still exists\" >&2\n  exit 1\nfi\n",
      "highlight": [
        [
          115,
          120
        ]
      ],
      "goal": "Assert the disposable Docker objects are gone",
      "mentor": [
        "Cleanup commands have completed, but verify their actual effect. Inspect the previous container, volume and image tag; if any remains, report an explicit failure instead of claiming success."
      ],
      "check": "Why verify cleanup instead of trusting command output alone?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Report all eight verified lifecycle checkpoints",
      "phase": "Automate and verify Docker lifecycle",
      "path": "scripts/lifecycle.sh",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\ndocker image rm \"$image\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 ||\n   docker volume inspect \"$volume\" >/dev/null 2>&1 ||\n   docker image inspect \"$image\" >/dev/null 2>&1; then\n  echo \"Disposable object still exists\" >&2\n  exit 1\nfi\ntrap - EXIT\necho \"PASS 8: removed only the disposable container, volume and image\"\necho \"8 Docker lifecycle checkpoints passed\"\n",
      "highlight": [
        [
          121,
          123
        ]
      ],
      "goal": "Report all eight verified lifecycle checkpoints",
      "mentor": [
        "All assertions and explicit cleanup have completed successfully. Disable the redundant exit cleanup trap, report the final cleanup checkpoint, and print a concise completed integration test summary."
      ],
      "check": "What does the final eight checkpoint summary establish?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Inspect the complete source tree",
      "phase": "Automate and verify Docker lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the complete source tree",
      "mentor": [
        "Every authored runtime and test file is now present. Use find to list the concrete project files rather than assuming the diagram or editor hierarchy reflects disk state."
      ],
      "check": "Why use find after creating nested directories?",
      "links": [],
      "command": "find . -maxdepth 2 -type f ! -path \"*/__pycache__/*\" | sort",
      "output": "Expected: .dockerignore, .gitignore, Dockerfile, scripts/lifecycle.sh, service.py, tests/test_service.py (and README in the supplied checkout).",
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Validate Bash syntax before running containers",
      "phase": "Automate and verify Docker lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Validate Bash syntax before running containers",
      "mentor": [
        "A typo in strict Bash could prevent the lifecycle from running at all. Check shell syntax without executing Docker commands before attempting the real integration verification script."
      ],
      "check": "Can a successful bash -n prove Docker works?",
      "links": [],
      "command": "bash -n scripts/lifecycle.sh",
      "output": "Observed locally: exit 0, no output. Syntax only; Docker behavior is not checked by bash -n.",
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Execute the full actual Docker lifecycle",
      "phase": "Automate and verify Docker lifecycle",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Execute the full actual Docker lifecycle",
      "mentor": [
        "The script now reproduces every key Docker operation and fails on incorrect behavior. Run it on a Docker-capable host or GitHub Actions to verify the actual engine."
      ],
      "check": "When can we call the Docker integration verified?",
      "links": [],
      "command": "bash scripts/lifecycle.sh",
      "output": "Observed GitHub Actions · Docker 29.4.2 (selected actual log lines; build details and variable timestamps omitted):\nDocker server 29.4.2\nPASS 1: healthy, loopback only, non-root, read-only root, named volume\n127.0.0.1:32768\nHTTP 200 {\"status\":\"ok\"}\nHTTP 404 {\"error\":\"record not found\"}\nPASS 2: health and initially empty store\nHTTP 201 {\"text\":\"vector index ready\"}\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 3: write and read\nPASS 4: app logs expose startup and successful write\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 5: same container restart retained record\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 6: new container, same named volume, same record\nHTTP 503 {\"status\":\"unavailable\"}\nPASS 7: deliberate HTTP 503 causes Docker unhealthy\nPASS 8: removed only the disposable container, volume and image\n8 Docker lifecycle checkpoints passed",
      "focus": null,
      "eventId": "step:102"
    }
  ],
  "result": {
    "id": 103,
    "title": "Finished isolated Docker service lifecycle",
    "description": "Expected per-command Docker walkthrough outputs paired with the real native HTTP test result and captured GitHub Actions integration transcript. All eight Docker lifecycle checkpoints passed on Docker 29.4.2. The simulator itself does not run Docker.",
    "examples": [
      {
        "title": "Ready service",
        "url": "GET /health",
        "method": "GET",
        "status": "Expected 200",
        "body": "{\"status\":\"ok\"}",
        "bodyLabel": "Expected Docker response",
        "step": 41
      },
      {
        "title": "Create a sample record",
        "url": "POST /record",
        "method": "POST",
        "status": "Expected 201",
        "body": "{\"text\":\"vector index ready\"}",
        "bodyLabel": "Expected Docker response",
        "step": 43
      },
      {
        "title": "Read after container restart",
        "url": "GET /record",
        "method": "GET",
        "status": "Expected 200",
        "body": "{\"text\":\"vector index ready\"}",
        "bodyLabel": "Expected Docker response",
        "step": 48
      },
      {
        "title": "New container, original volume",
        "url": "GET /record",
        "method": "GET",
        "status": "Expected 200",
        "body": "{\"text\":\"vector index ready\"}",
        "bodyLabel": "Expected Docker response · no new POST",
        "step": 55
      },
      {
        "title": "Controlled readiness failure",
        "url": "GET /health",
        "method": "GET",
        "status": "Expected 503",
        "body": "{\"status\":\"unavailable\"}",
        "bodyLabel": "Expected Docker response · unhealthy",
        "step": 60
      },
      {
        "title": "Eight lifecycle checkpoints",
        "url": "bash scripts/lifecycle.sh",
        "method": "CLI",
        "status": "Verified exit 0 · CI",
        "body": "Observed GitHub Actions · Docker 29.4.2 (selected actual log lines; build details and variable timestamps omitted):\nDocker server 29.4.2\nPASS 1: healthy, loopback only, non-root, read-only root, named volume\n127.0.0.1:32768\nHTTP 200 {\"status\":\"ok\"}\nHTTP 404 {\"error\":\"record not found\"}\nPASS 2: health and initially empty store\nHTTP 201 {\"text\":\"vector index ready\"}\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 3: write and read\nPASS 4: app logs expose startup and successful write\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 5: same container restart retained record\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 6: new container, same named volume, same record\nHTTP 503 {\"status\":\"unavailable\"}\nPASS 7: deliberate HTTP 503 causes Docker unhealthy\nPASS 8: removed only the disposable container, volume and image\n8 Docker lifecycle checkpoints passed",
        "bodyLabel": "Captured CI output · actual Docker run",
        "step": 102
      }
    ],
    "tests": {
      "command": "python -m unittest discover -s tests -v",
      "total": 10,
      "failures": 0,
      "errors": 0,
      "result": "10/10 native HTTP tests passed locally",
      "step": 78
    },
    "note": "Ten real native HTTP tests and eight actual Docker lifecycle checkpoints passed. Only manual per-command outputs are expected replay; the final script output is captured from GitHub Actions. Volume removal permanently deletes the sample. This is not a production service."
  },
  "review": {
    "id": 104,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain or reproduce. This is self-assessment, not measured mastery.",
    "items": [
      {
        "id": "1",
        "label": "I can explain images, tags and content digests.",
        "step": 28
      },
      {
        "id": "2",
        "label": "I can build an image and identify its configured user.",
        "step": 34
      },
      {
        "id": "3",
        "label": "I can publish only to loopback and read the assigned port.",
        "step": 38
      },
      {
        "id": "4",
        "label": "I can explain and mount a named volume.",
        "step": 35
      },
      {
        "id": "5",
        "label": "I can wait for Docker health and make an HTTP request.",
        "step": 37
      },
      {
        "id": "6",
        "label": "I can inspect startup and request logs.",
        "step": 45
      },
      {
        "id": "7",
        "label": "I can distinguish restart from container recreation.",
        "step": 46
      },
      {
        "id": "8",
        "label": "I can verify data after replacing a container without another write.",
        "step": 55
      },
      {
        "id": "9",
        "label": "I can interpret the unhealthy state and HTTP 503.",
        "step": 60
      },
      {
        "id": "10",
        "label": "I can clean only my own disposable Docker resources.",
        "step": 62
      },
      {
        "id": "11",
        "label": "I can run HTTP tests independently from Docker.",
        "step": 78
      },
      {
        "id": "12",
        "label": "I can run the real Docker lifecycle verification on a local engine.",
        "step": 102
      }
    ]
  }
};
