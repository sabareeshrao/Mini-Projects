window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m19-docker-service-lifecycle-1",
  "palette": {
    "Set up the local workspace": "#65c9a8",
    "Build the HTTP storage fixture": "#efb675",
    "Package a secure container image": "#8aa9ef",
    "Explore the Docker service lifecycle": "#d2a1e6",
    "Verify the native HTTP contract": "#ffab86",
    "Automate and verify Docker lifecycle": "#77c7b8",
    "Final output": "#a3d5ef",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Set up the local workspace": "Set up the local workspace",
    "Build the HTTP storage fixture": "Build the HTTP storage fixture",
    "Package a secure container image": "Package a secure container image",
    "Explore the Docker service lifecycle": "Explore the Docker service lifecycle",
    "Verify the native HTTP contract": "Verify the native HTTP contract",
    "Automate and verify Docker lifecycle": "Automate and verify Docker lifecycle",
    "Final output": "Final output",
    "Learning review": "Learning review"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "HTTP fixture": "#a3d5ef",
    "Container lifecycle": "#83cbb3",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Local file exclusions and reproducible image",
    "HTTP fixture": "Real single-record HTTP service",
    "Container lifecycle": "Actual Docker command and assertion script",
    "Testing": "Native HTTP regression contract"
  },
  "manifest": {
    ".gitignore": {
      "primary": "Set up the local workspace",
      "layer": "Configuration",
      "blocks": [
        {
          "id": ".gitignore#block1",
          "name": "Exclude generated Python and local data",
          "start": 1,
          "end": 2,
          "highlight": [
            [
              1,
              2
            ]
          ],
          "domain": "Set up the local workspace",
          "kind": "config",
          "comment": "Exclude generated Python and local data"
        }
      ]
    },
    "service.py": {
      "primary": "Build the HTTP storage fixture",
      "layer": "HTTP fixture",
      "blocks": [
        {
          "id": "service.py#block1",
          "name": "Import the standard library HTTP tools",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Import the standard library HTTP tools"
        },
        {
          "id": "service.py#block2",
          "name": "Define the server and its data location",
          "start": 8,
          "end": 12,
          "highlight": [
            [
              8,
              12
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Define the server and its data location"
        },
        {
          "id": "service.py#block3",
          "name": "Send a consistently formatted JSON response",
          "start": 15,
          "end": 22,
          "highlight": [
            [
              15,
              22
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Send a consistently formatted JSON response"
        },
        {
          "id": "service.py#block4",
          "name": "Add a health route and reject unknown reads",
          "start": 24,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Add a health route and reject unknown reads"
        },
        {
          "id": "service.py#block5",
          "name": "Read the record and handle missing or unreadable state",
          "start": 30,
          "end": 36,
          "highlight": [
            [
              30,
              36
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Read the record and handle missing or unreadable state"
        },
        {
          "id": "service.py#block6",
          "name": "Restrict writes to the JSON record route",
          "start": 38,
          "end": 42,
          "highlight": [
            [
              38,
              42
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Restrict writes to the JSON record route"
        },
        {
          "id": "service.py#block7",
          "name": "Read a bounded request and validate its JSON structure",
          "start": 43,
          "end": 49,
          "highlight": [
            [
              43,
              49
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Read a bounded request and validate its JSON structure"
        },
        {
          "id": "service.py#block8",
          "name": "Validate the text and return client errors",
          "start": 50,
          "end": 54,
          "highlight": [
            [
              50,
              54
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Validate the text and return client errors"
        },
        {
          "id": "service.py#block9",
          "name": "Write through a temporary file and return the saved record",
          "start": 55,
          "end": 62,
          "highlight": [
            [
              55,
              62
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Write through a temporary file and return the saved record"
        },
        {
          "id": "service.py#block10",
          "name": "Confirm a successful stored record",
          "start": 63,
          "end": 63,
          "highlight": [
            [
              63,
              63
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Confirm a successful stored record"
        },
        {
          "id": "service.py#block11",
          "name": "Configure the storage path, address, port and readiness",
          "start": 66,
          "end": 71,
          "highlight": [
            [
              66,
              71
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Configure the storage path, address, port and readiness"
        },
        {
          "id": "service.py#block12",
          "name": "Run the server from the Python entry point",
          "start": 72,
          "end": 78,
          "highlight": [
            [
              72,
              78
            ]
          ],
          "domain": "Build the HTTP storage fixture",
          "kind": "method",
          "comment": "Run the server from the Python entry point"
        }
      ]
    },
    ".dockerignore": {
      "primary": "Package a secure container image",
      "layer": "Configuration",
      "blocks": [
        {
          "id": ".dockerignore#block1",
          "name": "Limit the Docker build context to the service",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package a secure container image",
          "kind": "config",
          "comment": "Limit the Docker build context to the service"
        }
      ]
    },
    "Dockerfile": {
      "primary": "Package a secure container image",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "Dockerfile#block1",
          "name": "Select the pinned Python base image and working directory",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package a secure container image",
          "kind": "config",
          "comment": "Select the pinned Python base image and working directory"
        },
        {
          "id": "Dockerfile#block2",
          "name": "Copy the source and create an unprivileged data directory",
          "start": 4,
          "end": 7,
          "highlight": [
            [
              4,
              7
            ]
          ],
          "domain": "Package a secure container image",
          "kind": "config",
          "comment": "Copy the source and create an unprivileged data directory"
        },
        {
          "id": "Dockerfile#block3",
          "name": "Declare the internal port, health probe and normal command",
          "start": 8,
          "end": 10,
          "highlight": [
            [
              8,
              10
            ]
          ],
          "domain": "Package a secure container image",
          "kind": "config",
          "comment": "Declare the internal port, health probe and normal command"
        }
      ]
    },
    "tests/test_service.py": {
      "primary": "Verify the native HTTP contract",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_service.py#block1",
          "name": "Import the real HTTP and test utilities",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Import the real HTTP and test utilities"
        },
        {
          "id": "tests/test_service.py#block2",
          "name": "Create separate storage for each test",
          "start": 12,
          "end": 17,
          "highlight": [
            [
              12,
              17
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Create separate storage for each test"
        },
        {
          "id": "tests/test_service.py#block3",
          "name": "Start a real server on a free local port",
          "start": 19,
          "end": 23,
          "highlight": [
            [
              19,
              23
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Start a real server on a free local port"
        },
        {
          "id": "tests/test_service.py#block4",
          "name": "Stop the native server and release its socket",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              25,
              31
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Stop the native server and release its socket"
        },
        {
          "id": "tests/test_service.py#block5",
          "name": "Create a reusable HTTP test request helper",
          "start": 33,
          "end": 39,
          "highlight": [
            [
              33,
              39
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Create a reusable HTTP test request helper"
        },
        {
          "id": "tests/test_service.py#block6",
          "name": "Decode the response tuple",
          "start": 40,
          "end": 41,
          "highlight": [
            [
              40,
              41
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Decode the response tuple"
        },
        {
          "id": "tests/test_service.py#block7",
          "name": "Check both healthy and deliberately unhealthy responses",
          "start": 43,
          "end": 49,
          "highlight": [
            [
              43,
              49
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Check both healthy and deliberately unhealthy responses"
        },
        {
          "id": "tests/test_service.py#block8",
          "name": "Test the initial empty store and a valid write",
          "start": 51,
          "end": 57,
          "highlight": [
            [
              51,
              57
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Test the initial empty store and a valid write"
        },
        {
          "id": "tests/test_service.py#block9",
          "name": "Test reuse when the native service is reopened",
          "start": 59,
          "end": 64,
          "highlight": [
            [
              59,
              64
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Test reuse when the native service is reopened"
        },
        {
          "id": "tests/test_service.py#block10",
          "name": "Test rejected JSON and blank text",
          "start": 66,
          "end": 70,
          "highlight": [
            [
              66,
              70
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Test rejected JSON and blank text"
        },
        {
          "id": "tests/test_service.py#block11",
          "name": "Test the media type and unknown routes",
          "start": 72,
          "end": 76,
          "highlight": [
            [
              72,
              76
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Test the media type and unknown routes"
        },
        {
          "id": "tests/test_service.py#block12",
          "name": "Assert rejected writes preserve the previous record",
          "start": 78,
          "end": 81,
          "highlight": [
            [
              78,
              81
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Assert rejected writes preserve the previous record"
        },
        {
          "id": "tests/test_service.py#block13",
          "name": "Test corrupt stored JSON and enable test execution",
          "start": 83,
          "end": 89,
          "highlight": [
            [
              83,
              89
            ]
          ],
          "domain": "Verify the native HTTP contract",
          "kind": "method",
          "comment": "Test corrupt stored JSON and enable test execution"
        }
      ]
    },
    "scripts/lifecycle.sh": {
      "primary": "Automate and verify Docker lifecycle",
      "layer": "Container lifecycle",
      "blocks": [
        {
          "id": "scripts/lifecycle.sh#block1",
          "name": "Set strict shell behavior and unique lifecycle names",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Set strict shell behavior and unique lifecycle names"
        },
        {
          "id": "scripts/lifecycle.sh#block2",
          "name": "Install cleanup and prepare image and storage",
          "start": 10,
          "end": 17,
          "highlight": [
            [
              10,
              17
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Install cleanup and prepare image and storage"
        },
        {
          "id": "scripts/lifecycle.sh#block3",
          "name": "Automate the restricted container launch",
          "start": 19,
          "end": 24,
          "highlight": [
            [
              19,
              24
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Automate the restricted container launch"
        },
        {
          "id": "scripts/lifecycle.sh#block4",
          "name": "Verify and capture the real port binding",
          "start": 25,
          "end": 29,
          "highlight": [
            [
              25,
              29
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Verify and capture the real port binding"
        },
        {
          "id": "scripts/lifecycle.sh#block5",
          "name": "Poll the Docker health status with a bounded loop",
          "start": 31,
          "end": 37,
          "highlight": [
            [
              31,
              37
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Poll the Docker health status with a bounded loop"
        },
        {
          "id": "scripts/lifecycle.sh#block6",
          "name": "Report a failed readiness wait",
          "start": 38,
          "end": 41,
          "highlight": [
            [
              38,
              41
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Report a failed readiness wait"
        },
        {
          "id": "scripts/lifecycle.sh#block7",
          "name": "Capture a client response and HTTP status together",
          "start": 43,
          "end": 46,
          "highlight": [
            [
              43,
              46
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Capture a client response and HTTP status together"
        },
        {
          "id": "scripts/lifecycle.sh#block8",
          "name": "Fail the test on any mismatched HTTP response",
          "start": 47,
          "end": 52,
          "highlight": [
            [
              47,
              52
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Fail the test on any mismatched HTTP response"
        },
        {
          "id": "scripts/lifecycle.sh#block9",
          "name": "Inspect the first real container security configuration",
          "start": 54,
          "end": 60,
          "highlight": [
            [
              54,
              60
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Inspect the first real container security configuration"
        },
        {
          "id": "scripts/lifecycle.sh#block10",
          "name": "Assert read-only root, loopback and the single named mount",
          "start": 61,
          "end": 68,
          "highlight": [
            [
              61,
              68
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Assert read-only root, loopback and the single named mount"
        },
        {
          "id": "scripts/lifecycle.sh#block11",
          "name": "Require healthy HTTP and an initially empty store",
          "start": 69,
          "end": 73,
          "highlight": [
            [
              69,
              73
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Require healthy HTTP and an initially empty store"
        },
        {
          "id": "scripts/lifecycle.sh#block12",
          "name": "Write and read the record, then assert real logs",
          "start": 74,
          "end": 81,
          "highlight": [
            [
              74,
              81
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Write and read the record, then assert real logs"
        },
        {
          "id": "scripts/lifecycle.sh#block13",
          "name": "Restart and prove the original container identity remains",
          "start": 83,
          "end": 89,
          "highlight": [
            [
              83,
              89
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Restart and prove the original container identity remains"
        },
        {
          "id": "scripts/lifecycle.sh#block14",
          "name": "Verify the sample survived restart",
          "start": 90,
          "end": 91,
          "highlight": [
            [
              90,
              91
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Verify the sample survived restart"
        },
        {
          "id": "scripts/lifecycle.sh#block15",
          "name": "Delete the container and prove its volume survives",
          "start": 92,
          "end": 98,
          "highlight": [
            [
              92,
              98
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Delete the container and prove its volume survives"
        },
        {
          "id": "scripts/lifecycle.sh#block16",
          "name": "Verify a genuinely new container retains the original record",
          "start": 99,
          "end": 103,
          "highlight": [
            [
              99,
              103
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Verify a genuinely new container retains the original record"
        },
        {
          "id": "scripts/lifecycle.sh#block17",
          "name": "Prove actual unhealthy state and HTTP 503",
          "start": 105,
          "end": 110,
          "highlight": [
            [
              105,
              110
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Prove actual unhealthy state and HTTP 503"
        },
        {
          "id": "scripts/lifecycle.sh#block18",
          "name": "Clean only the resources created by this run",
          "start": 111,
          "end": 114,
          "highlight": [
            [
              111,
              114
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Clean only the resources created by this run"
        },
        {
          "id": "scripts/lifecycle.sh#block19",
          "name": "Assert the disposable Docker objects are gone",
          "start": 115,
          "end": 120,
          "highlight": [
            [
              115,
              120
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Assert the disposable Docker objects are gone"
        },
        {
          "id": "scripts/lifecycle.sh#block20",
          "name": "Report all eight verified lifecycle checkpoints",
          "start": 121,
          "end": 123,
          "highlight": [
            [
              121,
              123
            ]
          ],
          "domain": "Automate and verify Docker lifecycle",
          "kind": "method",
          "comment": "Report all eight verified lifecycle checkpoints"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Set up the local workspace",
      "ids": [
        ".gitignore#block1"
      ]
    },
    {
      "name": "02 · Build the HTTP storage fixture",
      "ids": [
        "service.py#block1",
        "service.py#block2",
        "service.py#block3",
        "service.py#block4",
        "service.py#block5",
        "service.py#block6",
        "service.py#block7",
        "service.py#block8",
        "service.py#block9",
        "service.py#block10",
        "service.py#block11",
        "service.py#block12"
      ]
    },
    {
      "name": "03 · Package a secure container image",
      "ids": [
        ".dockerignore#block1",
        "Dockerfile#block1",
        "Dockerfile#block2",
        "Dockerfile#block3"
      ]
    },
    {
      "name": "04 · Explore the Docker service lifecycle",
      "ids": []
    },
    {
      "name": "05 · Verify the native HTTP contract",
      "ids": [
        "tests/test_service.py#block1",
        "tests/test_service.py#block2",
        "tests/test_service.py#block3",
        "tests/test_service.py#block4",
        "tests/test_service.py#block5",
        "tests/test_service.py#block6",
        "tests/test_service.py#block7",
        "tests/test_service.py#block8",
        "tests/test_service.py#block9",
        "tests/test_service.py#block10",
        "tests/test_service.py#block11",
        "tests/test_service.py#block12",
        "tests/test_service.py#block13"
      ]
    },
    {
      "name": "06 · Automate and verify Docker lifecycle",
      "ids": [
        "scripts/lifecycle.sh#block1",
        "scripts/lifecycle.sh#block2",
        "scripts/lifecycle.sh#block3",
        "scripts/lifecycle.sh#block4",
        "scripts/lifecycle.sh#block5",
        "scripts/lifecycle.sh#block6",
        "scripts/lifecycle.sh#block7",
        "scripts/lifecycle.sh#block8",
        "scripts/lifecycle.sh#block9",
        "scripts/lifecycle.sh#block10",
        "scripts/lifecycle.sh#block11",
        "scripts/lifecycle.sh#block12",
        "scripts/lifecycle.sh#block13",
        "scripts/lifecycle.sh#block14",
        "scripts/lifecycle.sh#block15",
        "scripts/lifecycle.sh#block16",
        "scripts/lifecycle.sh#block17",
        "scripts/lifecycle.sh#block18",
        "scripts/lifecycle.sh#block19",
        "scripts/lifecycle.sh#block20"
      ]
    },
    {
      "name": "07 · Final output",
      "ids": []
    },
    {
      "name": "08 · Learning review",
      "ids": []
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Set up the local workspace",
        "Build the HTTP storage fixture",
        "Package a secure container image",
        "Explore the Docker service lifecycle"
      ]
    ],
    [
      "Verify",
      [
        "Verify the native HTTP contract",
        "Automate and verify Docker lifecycle"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the checkout",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the Docker project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m19-docker-service-lifecycle/project",
      "output": "Expected: project directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "cd ai-d02-m19-docker-service-lifecycle/project",
      "output": "Expected: inside the new project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "python --version",
      "output": "Python 3.12.16 (observed locally; other 3.12 releases work)."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check Docker and its daemon",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "docker version",
      "output": "Expected: Client and Server version sections. Require Server version 28+ before continuing. If unavailable, start a local supported Docker Engine/Desktop; do not pretend Docker ran."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Check the HTTP client",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "curl --version",
      "output": "Expected: curl version and supported protocols."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: folder created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create scripts",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": null,
      "command": "mkdir -p scripts",
      "output": "Expected: folder created."
    },
    {
      "id": "file:.gitignore",
      "kind": "file",
      "title": "Create .gitignore",
      "path": ".gitignore",
      "blockId": null,
      "phase": "01 · Set up the local workspace",
      "snapshot": "",
      "command": "touch .gitignore",
      "output": "Expected: empty .gitignore created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Exclude generated Python and local data",
      "path": ".gitignore",
      "blockId": ".gitignore#block1",
      "phase": "01 · Set up the local workspace",
      "snapshot": "__pycache__/\ndata/\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:service.py",
      "kind": "file",
      "title": "Create service.py",
      "path": "service.py",
      "blockId": null,
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "",
      "command": "touch service.py",
      "output": "Expected: empty service.py created."
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Import the standard library HTTP tools",
      "path": "service.py",
      "blockId": "service.py#block1",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Define the server and its data location",
      "path": "service.py",
      "blockId": "service.py#block2",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Send a consistently formatted JSON response",
      "path": "service.py",
      "blockId": "service.py#block3",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Add a health route and reject unknown reads",
      "path": "service.py",
      "blockId": "service.py#block4",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Read the record and handle missing or unreadable state",
      "path": "service.py",
      "blockId": "service.py#block5",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Restrict writes to the JSON record route",
      "path": "service.py",
      "blockId": "service.py#block6",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Read a bounded request and validate its JSON structure",
      "path": "service.py",
      "blockId": "service.py#block7",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Validate the text and return client errors",
      "path": "service.py",
      "blockId": "service.py#block8",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Write through a temporary file and return the saved record",
      "path": "service.py",
      "blockId": "service.py#block9",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Confirm a successful stored record",
      "path": "service.py",
      "blockId": "service.py#block10",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n        self.respond(201, record)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Configure the storage path, address, port and readiness",
      "path": "service.py",
      "blockId": "service.py#block11",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n        self.respond(201, record)\n\n\ndef main():\n    data_dir = Path(os.environ.get(\"DATA_DIR\", \"./data\"))\n    data_dir.mkdir(parents=True, exist_ok=True)\n    host = os.environ.get(\"HOST\", \"127.0.0.1\")\n    port = int(os.environ.get(\"PORT\", \"8080\"))\n    ready = os.environ.get(\"FIXTURE_READY\", \"1\") == \"1\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Run the server from the Python entry point",
      "path": "service.py",
      "blockId": "service.py#block12",
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": "\"\"\"One-record local HTTP fixture; no database, dependency or secret.\"\"\"\nimport json\nimport os\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\n\n\nclass FixtureServer(HTTPServer):\n    def __init__(self, host, port, data_dir, ready=True):\n        self.record = Path(data_dir) / \"record.json\"\n        self.ready = ready\n        super().__init__((host, port), Handler)\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def respond(self, status, payload):\n        body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/health\":\n            ready = self.server.ready\n            return self.respond(200 if ready else 503, {\"status\": \"ok\" if ready else \"unavailable\"})\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        try:\n            record = json.loads(self.server.record.read_text(encoding=\"utf-8\"))\n        except FileNotFoundError:\n            return self.respond(404, {\"error\": \"record not found\"})\n        except (OSError, ValueError):\n            return self.respond(500, {\"error\": \"record unreadable\"})\n        self.respond(200, record)\n\n    def do_POST(self):\n        if self.path != \"/record\":\n            return self.respond(404, {\"error\": \"unknown route\"})\n        if self.headers.get_content_type() != \"application/json\":\n            return self.respond(415, {\"error\": \"expected application/json\"})\n        try:\n            length = int(self.headers.get(\"Content-Length\", \"0\"))\n            if not 1 <= length <= 4096:\n                raise ValueError(\"invalid length\")\n            payload = json.loads(self.rfile.read(length))\n            if not isinstance(payload, dict) or set(payload) != {\"text\"}:\n                raise ValueError(\"invalid keys\")\n            text = payload[\"text\"]\n            if not isinstance(text, str) or not 1 <= len(text.strip()) <= 120:\n                raise ValueError(\"invalid text\")\n        except (ValueError, UnicodeError):\n            return self.respond(400, {\"error\": \"expected nonblank text, maximum 120 characters\"})\n        record = {\"text\": text.strip()}\n        target = self.server.record\n        temporary = target.with_suffix(\".tmp\")\n        try:\n            temporary.write_text(json.dumps(record, separators=(\",\", \":\")), encoding=\"utf-8\")\n            temporary.replace(target)\n        except OSError:\n            return self.respond(500, {\"error\": \"record unwritable\"})\n        self.respond(201, record)\n\n\ndef main():\n    data_dir = Path(os.environ.get(\"DATA_DIR\", \"./data\"))\n    data_dir.mkdir(parents=True, exist_ok=True)\n    host = os.environ.get(\"HOST\", \"127.0.0.1\")\n    port = int(os.environ.get(\"PORT\", \"8080\"))\n    ready = os.environ.get(\"FIXTURE_READY\", \"1\") == \"1\"\n    with FixtureServer(host, port, data_dir, ready) as server:\n        print(f\"Fixture listening on {host}:{server.server_port}\", flush=True)\n        server.serve_forever()\n\n\nif __name__ == \"__main__\":\n    main()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "setup",
      "title": "Inspect the written service",
      "path": null,
      "blockId": null,
      "phase": "02 · Build the HTTP storage fixture",
      "snapshot": null,
      "command": "cat service.py",
      "output": "Expected: the completed Python source exactly as shown in the editor."
    },
    {
      "id": "file:.dockerignore",
      "kind": "file",
      "title": "Create .dockerignore",
      "path": ".dockerignore",
      "blockId": null,
      "phase": "03 · Package a secure container image",
      "snapshot": "",
      "command": "touch .dockerignore",
      "output": "Expected: empty .dockerignore created."
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Limit the Docker build context to the service",
      "path": ".dockerignore",
      "blockId": ".dockerignore#block1",
      "phase": "03 · Package a secure container image",
      "snapshot": "**\n!Dockerfile\n!service.py\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:Dockerfile",
      "kind": "file",
      "title": "Create Dockerfile",
      "path": "Dockerfile",
      "blockId": null,
      "phase": "03 · Package a secure container image",
      "snapshot": "",
      "command": "touch Dockerfile",
      "output": "Expected: empty Dockerfile created."
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Select the pinned Python base image and working directory",
      "path": "Dockerfile",
      "blockId": "Dockerfile#block1",
      "phase": "03 · Package a secure container image",
      "snapshot": "FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Copy the source and create an unprivileged data directory",
      "path": "Dockerfile",
      "blockId": "Dockerfile#block2",
      "phase": "03 · Package a secure container image",
      "snapshot": "FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nENV HOST=0.0.0.0 PORT=8080 DATA_DIR=/data FIXTURE_READY=1\nCOPY service.py /app/service.py\nRUN mkdir /data && chown 10001:10001 /data\nUSER 10001:10001\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Declare the internal port, health probe and normal command",
      "path": "Dockerfile",
      "blockId": "Dockerfile#block3",
      "phase": "03 · Package a secure container image",
      "snapshot": "FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2\nWORKDIR /app\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nENV HOST=0.0.0.0 PORT=8080 DATA_DIR=/data FIXTURE_READY=1\nCOPY service.py /app/service.py\nRUN mkdir /data && chown 10001:10001 /data\nUSER 10001:10001\nEXPOSE 8080\nHEALTHCHECK --interval=2s --timeout=2s --start-period=2s --retries=3 CMD [\"python\", \"-c\", \"import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/health', timeout=1).close()\"]\nCMD [\"python\", \"/app/service.py\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "setup",
      "title": "List the project files",
      "path": null,
      "blockId": null,
      "phase": "03 · Package a secure container image",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected: .dockerignore, .gitignore, Dockerfile, service.py, scripts, tests and directory entries."
    },
    {
      "id": "step:32",
      "kind": "setup",
      "title": "Choose unique disposable object names",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "prefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"; image=\"$prefix:fixture\"; volume=\"$prefix-data\"; container=\"$prefix-service\"",
      "output": "Expected: no output; shell variables hold unique image, volume and container names."
    },
    {
      "id": "step:33",
      "kind": "setup",
      "title": "Build the image",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker build --pull -t \"$image\" .",
      "output": "Expected: pinned base resolved, build completes, tagged image created (actual IDs and logs vary)."
    },
    {
      "id": "step:34",
      "kind": "setup",
      "title": "Inspect the built image",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker image inspect --format \"{{.Config.User}} {{.Id}}\" \"$image\"",
      "output": "Expected: 10001:10001 sha256:<image-id>"
    },
    {
      "id": "step:35",
      "kind": "setup",
      "title": "Create a named persistent volume",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker volume create \"$volume\"",
      "output": "Expected: the unique volume name."
    },
    {
      "id": "step:36",
      "kind": "setup",
      "title": "Start the local container",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=1 \"$image\"",
      "output": "Expected: container ID (varies). Initial health may be starting."
    },
    {
      "id": "step:37",
      "kind": "setup",
      "title": "Wait for the Docker health status",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\"",
      "output": "Expected: healthy (or a failed test after the bounded wait)."
    },
    {
      "id": "step:38",
      "kind": "setup",
      "title": "Find the actual exposed host port",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker port \"$container\" 8080/tcp",
      "output": "Expected: 127.0.0.1:<assigned-port>"
    },
    {
      "id": "step:39",
      "kind": "setup",
      "title": "Inspect the mount and security settings",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker inspect -f '{{.Config.User}} {{.HostConfig.Privileged}} {{.HostConfig.ReadonlyRootfs}} {{json .Mounts}}' \"$container\"",
      "output": "Expected: 10001:10001 false true; one named RW volume at /data, no host bind mounts."
    },
    {
      "id": "step:40",
      "kind": "setup",
      "title": "Capture the loopback service URL",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "base=\"http://$(docker port \"$container\" 8080/tcp)\"; echo \"$base\"",
      "output": "Expected: http://127.0.0.1:<assigned-port>"
    },
    {
      "id": "step:41",
      "kind": "setup",
      "title": "Request service readiness",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/health\"",
      "output": "Expected Docker response:\n{\"status\":\"ok\"}\nHTTP 200"
    },
    {
      "id": "step:42",
      "kind": "setup",
      "title": "Read the empty record",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"error\":\"record not found\"}\nHTTP 404"
    },
    {
      "id": "step:43",
      "kind": "setup",
      "title": "Write a sample JSON record",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" -H 'Content-Type: application/json' -d '{\"text\":\"vector index ready\"}' \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 201"
    },
    {
      "id": "step:44",
      "kind": "setup",
      "title": "Read the saved record",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 200"
    },
    {
      "id": "step:45",
      "kind": "setup",
      "title": "Inspect the running container logs",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker logs \"$container\"",
      "output": "Expected startup line: Fixture listening on 0.0.0.0:8080\nRequest logs include POST /record HTTP/1.1 201; dates and peer addresses vary."
    },
    {
      "id": "step:46",
      "kind": "setup",
      "title": "Restart the same container",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker restart \"$container\"",
      "output": "Expected: container name; its process restarts."
    },
    {
      "id": "step:47",
      "kind": "setup",
      "title": "Wait and refresh the address after restart",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\" && base=\"http://$(docker port \"$container\" 8080/tcp)\"",
      "output": "Expected: healthy; base contains the current port."
    },
    {
      "id": "step:48",
      "kind": "setup",
      "title": "Read after restarting the same container",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 200"
    },
    {
      "id": "step:49",
      "kind": "setup",
      "title": "Save the original container identity",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "before=$(docker inspect -f '{{.Id}}' \"$container\"); echo \"$before\"",
      "output": "Expected: full original container ID, which varies."
    },
    {
      "id": "step:50",
      "kind": "setup",
      "title": "Stop the service",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker stop \"$container\"",
      "output": "Expected: the named container stops."
    },
    {
      "id": "step:51",
      "kind": "setup",
      "title": "Remove the stopped container",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker rm \"$container\"",
      "output": "Expected: the unique container name; the container object is removed."
    },
    {
      "id": "step:52",
      "kind": "setup",
      "title": "Inspect the surviving named volume",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker volume inspect \"$volume\"",
      "output": "Expected: JSON metadata for the same named volume."
    },
    {
      "id": "step:53",
      "kind": "setup",
      "title": "Recreate the service using the same volume",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=1 \"$image\"",
      "output": "Expected: a different container ID."
    },
    {
      "id": "step:54",
      "kind": "setup",
      "title": "Verify the replacement is healthy and has a new ID",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == healthy ]] && break; sleep 1; done; test \"$state\" = healthy && echo \"$state\" && test \"$(docker inspect -f '{{.Id}}' \"$container\")\" != \"$before\" && base=\"http://$(docker port \"$container\" 8080/tcp)\"",
      "output": "Expected: healthy; new ID differs and the refreshed URL points to the replacement."
    },
    {
      "id": "step:55",
      "kind": "setup",
      "title": "Read the original record from the recreated service",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/record\"",
      "output": "Expected Docker response:\n{\"text\":\"vector index ready\"}\nHTTP 200"
    },
    {
      "id": "step:56",
      "kind": "setup",
      "title": "Stop and remove the replacement",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker stop \"$container\" && docker rm \"$container\"",
      "output": "Expected: stopped and removed container name."
    },
    {
      "id": "step:57",
      "kind": "setup",
      "title": "Start an intentionally unhealthy container",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker run -d --name \"$container\" --publish 127.0.0.1::8080 --mount \"type=volume,source=$volume,target=/data\" --read-only --cap-drop ALL --security-opt no-new-privileges --env FIXTURE_READY=0 \"$image\"",
      "output": "Expected: a new container ID; the process runs, but readiness will fail."
    },
    {
      "id": "step:58",
      "kind": "setup",
      "title": "Wait for unhealthy status",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "for i in {1..45}; do state=$(docker inspect -f '{{.State.Health.Status}}' \"$container\"); [[ \"$state\" == unhealthy ]] && break; sleep 1; done; test \"$state\" = unhealthy && echo \"$state\"",
      "output": "Expected: unhealthy after repeated failed checks."
    },
    {
      "id": "step:59",
      "kind": "setup",
      "title": "Refresh the unhealthy container endpoint",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "base=\"http://$(docker port \"$container\" 8080/tcp)\"; echo \"$base\"",
      "output": "Expected: http://127.0.0.1:<assigned-port>"
    },
    {
      "id": "step:60",
      "kind": "setup",
      "title": "Observe the failed readiness response",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "curl --noproxy \"*\" -sS --max-time 5 -w \"\\nHTTP %{http_code}\\n\" \"$base/health\"",
      "output": "Expected Docker response:\n{\"status\":\"unavailable\"}\nHTTP 503"
    },
    {
      "id": "step:61",
      "kind": "setup",
      "title": "Remove the unhealthy practice container",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker stop \"$container\" && docker rm \"$container\"",
      "output": "Expected: the disposable container is stopped and removed."
    },
    {
      "id": "step:62",
      "kind": "setup",
      "title": "Remove only the disposable named volume",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker volume rm \"$volume\"",
      "output": "Expected: the named disposable volume is deleted; the exercise record is intentionally erased."
    },
    {
      "id": "step:63",
      "kind": "setup",
      "title": "Remove the practice image tag",
      "path": null,
      "blockId": null,
      "phase": "04 · Explore the Docker service lifecycle",
      "snapshot": null,
      "command": "docker image rm \"$image\"",
      "output": "Expected: unique practice image tag removed; shared base layers may be retained."
    },
    {
      "id": "file:tests/test_service.py",
      "kind": "file",
      "title": "Create tests/test_service.py",
      "path": "tests/test_service.py",
      "blockId": null,
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "",
      "command": "touch tests/test_service.py",
      "output": "Expected: empty tests/test_service.py created."
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Import the real HTTP and test utilities",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block1",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Create separate storage for each test",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block2",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Start a real server on a free local port",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block3",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Stop the native server and release its socket",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block4",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Create a reusable HTTP test request helper",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block5",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Decode the response tuple",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block6",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Check both healthy and deliberately unhealthy responses",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block7",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Test the initial empty store and a valid write",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block8",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Test reuse when the native service is reopened",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block9",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Test rejected JSON and blank text",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block10",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Test the media type and unknown routes",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block11",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_reject_wrong_media_type(self):\n        self.assertEqual(self.request(\"/record\", b\"hello\", \"text/plain\")[0], 415)\n\n    def test_unknown_route(self):\n        self.assertEqual(self.request(\"/unknown\")[0], 404)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Assert rejected writes preserve the previous record",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block12",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_reject_wrong_media_type(self):\n        self.assertEqual(self.request(\"/record\", b\"hello\", \"text/plain\")[0], 415)\n\n    def test_unknown_route(self):\n        self.assertEqual(self.request(\"/unknown\")[0], 404)\n\n    def test_invalid_write_preserves_record(self):\n        self.request(\"/record\", b'{\"text\":\"keep me\"}')\n        self.assertEqual(self.request(\"/record\", b'{\"text\":\"\"}')[0], 400)\n        self.assertEqual(self.request(\"/record\"), (200, {\"text\": \"keep me\"}))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Test corrupt stored JSON and enable test execution",
      "path": "tests/test_service.py",
      "blockId": "tests/test_service.py#block13",
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": "import json\nimport tempfile\nimport threading\nimport unittest\nfrom pathlib import Path\nfrom urllib.error import HTTPError\nfrom urllib.request import Request, urlopen\n\nfrom service import FixtureServer\n\n\nclass ServiceTests(unittest.TestCase):\n    def setUp(self):\n        self.folder = tempfile.TemporaryDirectory()\n        self.addCleanup(self.folder.cleanup)\n        self.data = Path(self.folder.name)\n        self.start()\n\n    def start(self, ready=True):\n        self.server = FixtureServer(\"127.0.0.1\", 0, self.data, ready)\n        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)\n        self.thread.start()\n        self.base = f\"http://127.0.0.1:{self.server.server_port}\"\n\n    def stop(self):\n        self.server.shutdown()\n        self.server.server_close()\n        self.thread.join(timeout=3)\n\n    def tearDown(self):\n        self.stop()\n\n    def request(self, route, payload=None, content_type=\"application/json\"):\n        headers = {\"Content-Type\": content_type}\n        request = Request(self.base + route, data=payload, headers=headers)\n        try:\n            response = urlopen(request, timeout=3)\n        except HTTPError as error:\n            response = error\n        with response:\n            return response.status, json.load(response)\n\n    def test_health(self):\n        self.assertEqual(self.request(\"/health\"), (200, {\"status\": \"ok\"}))\n\n    def test_unhealthy(self):\n        self.stop()\n        self.start(ready=False)\n        self.assertEqual(self.request(\"/health\"), (503, {\"status\": \"unavailable\"}))\n\n    def test_empty_record(self):\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_create_and_read(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.assertEqual(self.request(\"/record\", json.dumps(sample).encode()), (201, sample))\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reopen_same_directory(self):\n        sample = {\"text\": \"vector index ready\"}\n        self.request(\"/record\", json.dumps(sample).encode())\n        self.stop()\n        self.start()\n        self.assertEqual(self.request(\"/record\"), (200, sample))\n\n    def test_reject_invalid_json_and_blank(self):\n        for invalid in (b\"broken-json\", b'{\"text\":\" \"}', b'{\"text\":3}', b\"[]\", b'{\"extra\":1}', json.dumps({\"text\":\"x\"*121}).encode()):\n            with self.subTest(payload=invalid):\n                self.assertEqual(self.request(\"/record\", invalid)[0], 400)\n        self.assertEqual(self.request(\"/record\")[0], 404)\n\n    def test_reject_wrong_media_type(self):\n        self.assertEqual(self.request(\"/record\", b\"hello\", \"text/plain\")[0], 415)\n\n    def test_unknown_route(self):\n        self.assertEqual(self.request(\"/unknown\")[0], 404)\n\n    def test_invalid_write_preserves_record(self):\n        self.request(\"/record\", b'{\"text\":\"keep me\"}')\n        self.assertEqual(self.request(\"/record\", b'{\"text\":\"\"}')[0], 400)\n        self.assertEqual(self.request(\"/record\"), (200, {\"text\": \"keep me\"}))\n\n    def test_corrupt_record(self):\n        (self.data / \"record.json\").write_text(\"not-json\")\n        self.assertEqual(self.request(\"/record\")[0], 500)\n\n\nif __name__ == \"__main__\":\n    unittest.main()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "setup",
      "title": "Run all native HTTP regression tests",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the native HTTP contract",
      "snapshot": null,
      "command": "python -m unittest discover -s tests -v",
      "output": "Observed locally: Ran 10 tests\nOK\nActual tests use a temporary directory and real localhost HTTP; Docker is not involved."
    },
    {
      "id": "file:scripts/lifecycle.sh",
      "kind": "file",
      "title": "Create scripts/lifecycle.sh",
      "path": "scripts/lifecycle.sh",
      "blockId": null,
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "",
      "command": "touch scripts/lifecycle.sh",
      "output": "Expected: empty scripts/lifecycle.sh created."
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Set strict shell behavior and unique lifecycle names",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block1",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Install cleanup and prepare image and storage",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block2",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Automate the restricted container launch",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block3",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Verify and capture the real port binding",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block4",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Poll the Docker health status with a bounded loop",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block5",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Report a failed readiness wait",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block6",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Capture a client response and HTTP status together",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block7",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Fail the test on any mismatched HTTP response",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block8",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Inspect the first real container security configuration",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block9",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Assert read-only root, loopback and the single named mount",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block10",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Require healthy HTTP and an initially empty store",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block11",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Write and read the record, then assert real logs",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block12",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Restart and prove the original container identity remains",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block13",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Verify the sample survived restart",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block14",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Delete the container and prove its volume survives",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block15",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Verify a genuinely new container retains the original record",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block16",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Prove actual unhealthy state and HTTP 503",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block17",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Clean only the resources created by this run",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block18",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\ndocker image rm \"$image\" >/dev/null\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Assert the disposable Docker objects are gone",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block19",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\ndocker image rm \"$image\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 ||\n   docker volume inspect \"$volume\" >/dev/null 2>&1 ||\n   docker image inspect \"$image\" >/dev/null 2>&1; then\n  echo \"Disposable object still exists\" >&2\n  exit 1\nfi\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Report all eight verified lifecycle checkpoints",
      "path": "scripts/lifecycle.sh",
      "blockId": "scripts/lifecycle.sh#block20",
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": "#!/usr/bin/env bash\nset -Eeuo pipefail\ncd \"$(dirname \"$0\")/..\"\ndocker version --format '{{.Server.Version}}' | python3 -I -c 'import sys; v=sys.stdin.read().strip(); print(\"Docker server\", v); sys.exit(0 if int(v.split(\".\")[0]) >= 28 else \"Docker 28+ required for loopback isolation\")'\nprefix=\"d02m19-$(python3 -c 'import uuid; print(uuid.uuid4().hex[:12])')\"\nimage=\"$prefix:fixture\"\nvolume=\"$prefix-data\"\ncontainer=\"$prefix-service\"\n\ncleanup() {\n  docker rm -f \"$container\" >/dev/null 2>&1 || true\n  docker volume rm \"$volume\" >/dev/null 2>&1 || true\n  docker image rm \"$image\" >/dev/null 2>&1 || true\n}\ntrap cleanup EXIT\ndocker build --pull -t \"$image\" .\ndocker volume create \"$volume\" >/dev/null\n\nstart_container() {\n  docker run -d --name \"$container\" \\\n    --publish 127.0.0.1::8080 \\\n    --mount \"type=volume,source=$volume,target=/data\" \\\n    --read-only --cap-drop ALL --security-opt no-new-privileges \\\n    --env \"FIXTURE_READY=$1\" \"$image\" >/dev/null\n  local binding\n  binding=\"$(docker port \"$container\" 8080/tcp)\"\n  [[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\n  base=\"http://$binding\"\n}\n\nwait_health() {\n  local wanted=\"$1\" state\n  for ((i=0; i<45; i++)); do\n    state=\"$(docker inspect --format '{{.State.Health.Status}}' \"$container\")\"\n    [[ \"$state\" != \"$wanted\" ]] || return 0\n    sleep 1\n  done\n  docker logs \"$container\" >&2\n  echo \"Expected health $wanted, found $state\" >&2\n  return 1\n}\n\nexpect_http() {\n  local expected=\"$1\" status=\"$2\" actual\n  shift 2\n  actual=\"$(curl --noproxy '*' -sS --max-time 5 -w $'\\n%{http_code}' \"$@\")\"\n  if [[ \"$actual\" != \"$expected\"$'\\n'\"$status\" ]]; then\n    printf 'Unexpected response: %s\\n' \"$actual\" >&2\n    return 1\n  fi\n  printf 'HTTP %s %s\\n' \"$status\" \"$expected\"\n}\n\nstart_container 1\nwait_health healthy\ndocker inspect \"$container\" | python3 -I -c '\nimport json, sys\nc = json.load(sys.stdin)[0]\nh = c[\"HostConfig\"]\nassert c[\"Config\"][\"User\"] == \"10001:10001\"\nassert not h[\"Privileged\"] and h[\"ReadonlyRootfs\"]\nassert \"ALL\" in h[\"CapDrop\"]\nassert any(s.startswith(\"no-new-privileges\") for s in h[\"SecurityOpt\"])\nassert h[\"PortBindings\"][\"8080/tcp\"][0][\"HostIp\"] == \"127.0.0.1\"\nm = c[\"Mounts\"]\nassert len(m) == 1 and m[0][\"Type\"] == \"volume\"\nassert m[0][\"Name\"] == sys.argv[1] and m[0][\"Destination\"] == \"/data\" and m[0][\"RW\"]\n' \"$volume\"\necho \"PASS 1: healthy, loopback only, non-root, read-only root, named volume\"\ndocker port \"$container\" 8080/tcp\nexpect_http '{\"status\":\"ok\"}' 200 \"$base/health\"\nexpect_http '{\"error\":\"record not found\"}' 404 \"$base/record\"\necho \"PASS 2: health and initially empty store\"\nsample='{\"text\":\"vector index ready\"}'\nexpect_http \"$sample\" 201 -H 'Content-Type: application/json' -d \"$sample\" \"$base/record\"\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 3: write and read\"\nlogs=\"$(docker logs \"$container\" 2>&1)\"\ngrep -F 'Fixture listening on 0.0.0.0:8080' <<< \"$logs\"\ngrep -F '\"POST /record HTTP/1.1\" 201' <<< \"$logs\"\necho \"PASS 4: app logs expose startup and successful write\"\n\nbefore=\"$(docker inspect --format '{{.Id}}' \"$container\")\"\ndocker restart \"$container\" >/dev/null\nwait_health healthy\nbinding=\"$(docker port \"$container\" 8080/tcp)\"\n[[ \"$binding\" =~ ^127\\.0\\.0\\.1:[0-9]+$ ]]\nbase=\"http://$binding\"\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" == \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 5: same container restart retained record\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1; then\n  echo \"Removed container still exists\" >&2\n  exit 1\nfi\ndocker volume inspect \"$volume\" >/dev/null\nstart_container 1\nwait_health healthy\n[[ \"$(docker inspect --format '{{.Id}}' \"$container\")\" != \"$before\" ]]\nexpect_http \"$sample\" 200 \"$base/record\"\necho \"PASS 6: new container, same named volume, same record\"\n\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\nstart_container 0\nwait_health unhealthy\nexpect_http '{\"status\":\"unavailable\"}' 503 \"$base/health\"\necho \"PASS 7: deliberate HTTP 503 causes Docker unhealthy\"\ndocker stop \"$container\" >/dev/null\ndocker rm \"$container\" >/dev/null\ndocker volume rm \"$volume\" >/dev/null\ndocker image rm \"$image\" >/dev/null\nif docker container inspect \"$container\" >/dev/null 2>&1 ||\n   docker volume inspect \"$volume\" >/dev/null 2>&1 ||\n   docker image inspect \"$image\" >/dev/null 2>&1; then\n  echo \"Disposable object still exists\" >&2\n  exit 1\nfi\ntrap - EXIT\necho \"PASS 8: removed only the disposable container, volume and image\"\necho \"8 Docker lifecycle checkpoints passed\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "setup",
      "title": "Inspect the complete source tree",
      "path": null,
      "blockId": null,
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": null,
      "command": "find . -maxdepth 2 -type f ! -path \"*/__pycache__/*\" | sort",
      "output": "Expected: .dockerignore, .gitignore, Dockerfile, scripts/lifecycle.sh, service.py, tests/test_service.py (and README in the supplied checkout)."
    },
    {
      "id": "step:101",
      "kind": "setup",
      "title": "Validate Bash syntax before running containers",
      "path": null,
      "blockId": null,
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": null,
      "command": "bash -n scripts/lifecycle.sh",
      "output": "Observed locally: exit 0, no output. Syntax only; Docker behavior is not checked by bash -n."
    },
    {
      "id": "step:102",
      "kind": "setup",
      "title": "Execute the full actual Docker lifecycle",
      "path": null,
      "blockId": null,
      "phase": "06 · Automate and verify Docker lifecycle",
      "snapshot": null,
      "command": "bash scripts/lifecycle.sh",
      "output": "Observed GitHub Actions · Docker 29.4.2 (selected actual log lines; build details and variable timestamps omitted):\nDocker server 29.4.2\nPASS 1: healthy, loopback only, non-root, read-only root, named volume\n127.0.0.1:32768\nHTTP 200 {\"status\":\"ok\"}\nHTTP 404 {\"error\":\"record not found\"}\nPASS 2: health and initially empty store\nHTTP 201 {\"text\":\"vector index ready\"}\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 3: write and read\nPASS 4: app logs expose startup and successful write\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 5: same container restart retained record\nHTTP 200 {\"text\":\"vector index ready\"}\nPASS 6: new container, same named volume, same record\nHTTP 503 {\"status\":\"unavailable\"}\nPASS 7: deliberate HTTP 503 causes Docker unhealthy\nPASS 8: removed only the disposable container, volume and image\n8 Docker lifecycle checkpoints passed"
    },
    {
      "id": "step:103",
      "kind": "result",
      "title": "Inspect persistence and health outcomes",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:104",
      "kind": "review",
      "title": "Review your Docker service lifecycle skills",
      "path": null,
      "blockId": null,
      "phase": "08 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "Dockerfile#block2",
      "to": "service.py#block1",
      "evidence": "Docker COPY includes actual service.py in the built image."
    },
    {
      "from": "Dockerfile#block3",
      "to": "service.py#block4",
      "evidence": "Image HEALTHCHECK requests /health via HTTP."
    },
    {
      "from": "Dockerfile#block3",
      "to": "service.py#block12",
      "evidence": "Image CMD executes service.py and its main function."
    },
    {
      "from": "Dockerfile#block2",
      "to": "service.py#block11",
      "evidence": "Container ENV DATA_DIR, HOST, PORT and FIXTURE_READY configure main."
    },
    {
      "from": "tests/test_service.py#block1",
      "to": "service.py#block2",
      "evidence": "Native tests import the actual FixtureServer."
    },
    {
      "from": "tests/test_service.py#block3",
      "to": "service.py#block2",
      "evidence": "Test startup constructs FixtureServer."
    },
    {
      "from": "tests/test_service.py#block8",
      "to": "service.py#block9",
      "evidence": "Actual HTTP POST invokes the production storage path."
    },
    {
      "from": "tests/test_service.py#block7",
      "to": "service.py#block4",
      "evidence": "Native tests make real HTTP health requests."
    },
    {
      "from": "scripts/lifecycle.sh#block2",
      "to": "Dockerfile#block1",
      "evidence": "docker build consumes the actual Dockerfile."
    },
    {
      "from": "scripts/lifecycle.sh#block3",
      "to": "service.py#block11",
      "evidence": "docker run sets FIXTURE_READY and mounts /data."
    },
    {
      "from": "scripts/lifecycle.sh#block5",
      "to": "Dockerfile#block3",
      "evidence": "docker inspect reads health status generated by Dockerfile HEALTHCHECK."
    },
    {
      "from": "scripts/lifecycle.sh#block12",
      "to": "scripts/lifecycle.sh#block7",
      "evidence": "Lifecycle calls expect_http to assert actual responses."
    },
    {
      "from": "scripts/lifecycle.sh#block16",
      "to": "scripts/lifecycle.sh#block3",
      "evidence": "Replacement calls start_container with the original volume variable."
    },
    {
      "from": "scripts/lifecycle.sh#block17",
      "to": "service.py#block4",
      "evidence": "Readiness flag 0 makes the real health handler return 503."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
