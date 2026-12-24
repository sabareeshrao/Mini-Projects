window.MINI_REPLAY_DATA = {
  "revision": "basic-llm-application-1",
  "palette": {
    "Project foundations": "#65c9a8",
    "Build an offline prompt handler": "#efb675",
    "Connect a real language model": "#8aa9ef",
    "Run the application": "#d2a1e6",
    "Verify the application": "#ffab86"
  },
  "descriptions": {
    "Project foundations": "Optional dependency settings",
    "Build an offline prompt handler": "Deterministic prompt and reply",
    "Connect a real language model": "Authenticated provider request",
    "Run the application": "Validation and command line",
    "Verify the application": "No-network unit tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Optional pinned SDK",
    "Application": "Prompt and reply pipeline",
    "Testing": "Verify Python behavior"
  },
  "manifest": {
    "requirements-live.txt": {
      "primary": "Project foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "requirements-live.txt#block1",
          "name": "Pin the optional SDK",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Project foundations",
          "kind": "config",
          "comment": "Pin the optional SDK"
        }
      ]
    },
    "app.py": {
      "primary": "Build an offline prompt handler",
      "layer": "Application",
      "blocks": [
        {
          "id": "app.py#block1",
          "name": "Import standard tools",
          "start": 1,
          "end": 2,
          "highlight": [
            [
              1,
              2
            ]
          ],
          "domain": "Build an offline prompt handler",
          "kind": "import",
          "comment": "Import standard tools"
        },
        {
          "id": "app.py#block2",
          "name": "Define a sample response function",
          "start": 5,
          "end": 7,
          "highlight": [
            [
              5,
              7
            ]
          ],
          "domain": "Build an offline prompt handler",
          "kind": "method",
          "comment": "Define a sample response function"
        },
        {
          "id": "app.py#block3",
          "name": "Handle other demo prompts",
          "start": 8,
          "end": 8,
          "highlight": [
            [
              8,
              8
            ]
          ],
          "domain": "Build an offline prompt handler",
          "kind": "method",
          "comment": "Handle other demo prompts"
        },
        {
          "id": "app.py#block4",
          "name": "Define the model request",
          "start": 11,
          "end": 17,
          "highlight": [
            [
              11,
              17
            ]
          ],
          "domain": "Connect a real language model",
          "kind": "method",
          "comment": "Define the model request"
        },
        {
          "id": "app.py#block5",
          "name": "Extract the response text",
          "start": 18,
          "end": 20,
          "highlight": [
            [
              18,
              20
            ]
          ],
          "domain": "Connect a real language model",
          "kind": "method",
          "comment": "Extract the response text"
        },
        {
          "id": "app.py#block6",
          "name": "Read private configuration",
          "start": 23,
          "end": 27,
          "highlight": [
            [
              23,
              27
            ]
          ],
          "domain": "Connect a real language model",
          "kind": "method",
          "comment": "Read private configuration"
        },
        {
          "id": "app.py#block7",
          "name": "Load the SDK only for live mode",
          "start": 28,
          "end": 31,
          "highlight": [
            [
              28,
              31
            ]
          ],
          "domain": "Connect a real language model",
          "kind": "method",
          "comment": "Load the SDK only for live mode"
        },
        {
          "id": "app.py#block8",
          "name": "Create the client and send the prompt",
          "start": 32,
          "end": 36,
          "highlight": [
            [
              32,
              36
            ]
          ],
          "domain": "Connect a real language model",
          "kind": "method",
          "comment": "Create the client and send the prompt"
        },
        {
          "id": "app.py#block9",
          "name": "Validate prompt input",
          "start": 39,
          "end": 42,
          "highlight": [
            [
              39,
              42
            ]
          ],
          "domain": "Run the application",
          "kind": "method",
          "comment": "Validate prompt input"
        },
        {
          "id": "app.py#block10",
          "name": "Choose offline or live mode",
          "start": 43,
          "end": 43,
          "highlight": [
            [
              43,
              43
            ]
          ],
          "domain": "Run the application",
          "kind": "method",
          "comment": "Choose offline or live mode"
        },
        {
          "id": "app.py#block11",
          "name": "Create the command-line interface",
          "start": 46,
          "end": 50,
          "highlight": [
            [
              46,
              50
            ]
          ],
          "domain": "Run the application",
          "kind": "method",
          "comment": "Create the command-line interface"
        },
        {
          "id": "app.py#block12",
          "name": "Display friendly errors",
          "start": 51,
          "end": 54,
          "highlight": [
            [
              51,
              54
            ]
          ],
          "domain": "Run the application",
          "kind": "method",
          "comment": "Display friendly errors"
        },
        {
          "id": "app.py#block13",
          "name": "Print and label the reply",
          "start": 55,
          "end": 56,
          "highlight": [
            [
              55,
              56
            ]
          ],
          "domain": "Run the application",
          "kind": "method",
          "comment": "Print and label the reply"
        },
        {
          "id": "app.py#block14",
          "name": "Run main only when executed directly",
          "start": 59,
          "end": 60,
          "highlight": [
            [
              59,
              60
            ]
          ],
          "domain": "Run the application",
          "kind": "method",
          "comment": "Run main only when executed directly"
        }
      ]
    },
    "tests/test_app.py": {
      "primary": "Verify the application",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_app.py#block1",
          "name": "Import the test tools",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Verify the application",
          "kind": "import",
          "comment": "Import the test tools"
        },
        {
          "id": "tests/test_app.py#block2",
          "name": "Test the known offline reply",
          "start": 8,
          "end": 13,
          "highlight": [
            [
              8,
              13
            ]
          ],
          "domain": "Verify the application",
          "kind": "type",
          "comment": "Test the known offline reply"
        },
        {
          "id": "tests/test_app.py#block3",
          "name": "Test the generic fallback",
          "start": 15,
          "end": 16,
          "highlight": [
            [
              15,
              16
            ]
          ],
          "domain": "Verify the application",
          "kind": "method",
          "comment": "Test the generic fallback"
        },
        {
          "id": "tests/test_app.py#block4",
          "name": "Test empty input validation",
          "start": 18,
          "end": 20,
          "highlight": [
            [
              18,
              20
            ]
          ],
          "domain": "Verify the application",
          "kind": "method",
          "comment": "Test empty input validation"
        },
        {
          "id": "tests/test_app.py#block5",
          "name": "Set up a fake model client",
          "start": 22,
          "end": 25,
          "highlight": [
            [
              22,
              25
            ]
          ],
          "domain": "Verify the application",
          "kind": "method",
          "comment": "Set up a fake model client"
        },
        {
          "id": "tests/test_app.py#block6",
          "name": "Verify the request payload",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Verify the application",
          "kind": "method",
          "comment": "Verify the request payload"
        },
        {
          "id": "tests/test_app.py#block7",
          "name": "Test an empty model response",
          "start": 33,
          "end": 37,
          "highlight": [
            [
              33,
              37
            ]
          ],
          "domain": "Verify the application",
          "kind": "method",
          "comment": "Test an empty model response"
        },
        {
          "id": "tests/test_app.py#block8",
          "name": "Test missing live settings",
          "start": 39,
          "end": 42,
          "highlight": [
            [
              39,
              42
            ]
          ],
          "domain": "Verify the application",
          "kind": "method",
          "comment": "Test missing live settings"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Project foundations",
      "ids": [
        "requirements-live.txt#block1"
      ]
    },
    {
      "name": "02 · Build an offline prompt handler",
      "ids": [
        "app.py#block1",
        "app.py#block2",
        "app.py#block3"
      ]
    },
    {
      "name": "03 · Connect a real language model",
      "ids": [
        "app.py#block4",
        "app.py#block5",
        "app.py#block6",
        "app.py#block7",
        "app.py#block8"
      ]
    },
    {
      "name": "04 · Run the application",
      "ids": [
        "app.py#block9",
        "app.py#block10",
        "app.py#block11",
        "app.py#block12",
        "app.py#block13",
        "app.py#block14"
      ]
    },
    {
      "name": "05 · Verify the application",
      "ids": [
        "tests/test_app.py#block1",
        "tests/test_app.py#block2",
        "tests/test_app.py#block3",
        "tests/test_app.py#block4",
        "tests/test_app.py#block5",
        "tests/test_app.py#block6",
        "tests/test_app.py#block7",
        "tests/test_app.py#block8"
      ]
    },
    {
      "name": "06 · Final output",
      "ids": []
    },
    {
      "name": "07 · Learning review",
      "ids": []
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Project foundations",
        "Build an offline prompt handler",
        "Connect a real language model",
        "Run the application"
      ]
    ],
    [
      "Verify",
      [
        "Verify the application"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate your working directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your current folder path."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the project folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "mkdir -p basic-llm-application",
      "output": "Expected: a new project directory.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "cd basic-llm-application",
      "output": "Expected: terminal now works inside basic-llm-application."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.x"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check uv (optional)",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv version, if installed. Skip for offline use."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Open VS Code (optional)",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "code .",
      "output": "Expected: VS Code opens the current directory, if the launcher is installed."
    },
    {
      "id": "file:requirements-live.txt",
      "kind": "file",
      "title": "Create the optional dependency file",
      "path": "requirements-live.txt",
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": "",
      "command": "touch requirements-live.txt",
      "output": "Expected: empty requirements-live.txt created."
    },
    {
      "id": "step:8",
      "kind": "block",
      "title": "Pin the optional SDK",
      "path": "requirements-live.txt",
      "blockId": "requirements-live.txt#block1",
      "phase": "01 · Project foundations",
      "snapshot": "openai==2.8.1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:9",
      "kind": "setup",
      "title": "Inspect the new dependency file",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "cat requirements-live.txt",
      "output": "Expected:\nopenai==2.8.1"
    },
    {
      "id": "file:app.py",
      "kind": "file",
      "title": "Create the empty Python app",
      "path": "app.py",
      "blockId": null,
      "phase": "02 · Build an offline prompt handler",
      "snapshot": "",
      "command": "touch app.py",
      "output": "Expected: empty app.py created."
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Import standard tools",
      "path": "app.py",
      "blockId": "app.py#block1",
      "phase": "02 · Build an offline prompt handler",
      "snapshot": "import argparse\nimport os\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Define a sample response function",
      "path": "app.py",
      "blockId": "app.py#block2",
      "phase": "02 · Build an offline prompt handler",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Handle other demo prompts",
      "path": "app.py",
      "blockId": "app.py#block3",
      "phase": "02 · Build an offline prompt handler",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Define the model request",
      "path": "app.py",
      "blockId": "app.py#block4",
      "phase": "03 · Connect a real language model",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Extract the response text",
      "path": "app.py",
      "blockId": "app.py#block5",
      "phase": "03 · Connect a real language model",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Read private configuration",
      "path": "app.py",
      "blockId": "app.py#block6",
      "phase": "03 · Connect a real language model",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Load the SDK only for live mode",
      "path": "app.py",
      "blockId": "app.py#block7",
      "phase": "03 · Connect a real language model",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Create the client and send the prompt",
      "path": "app.py",
      "blockId": "app.py#block8",
      "phase": "03 · Connect a real language model",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Validate prompt input",
      "path": "app.py",
      "blockId": "app.py#block9",
      "phase": "04 · Run the application",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Choose offline or live mode",
      "path": "app.py",
      "blockId": "app.py#block10",
      "phase": "04 · Run the application",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Create the command-line interface",
      "path": "app.py",
      "blockId": "app.py#block11",
      "phase": "04 · Run the application",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Display friendly errors",
      "path": "app.py",
      "blockId": "app.py#block12",
      "phase": "04 · Run the application",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n    try:\n        text = answer(args.prompt, args.live)\n    except ValueError as error:\n        parser.exit(1, f\"Error: {error}\\n\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Print and label the reply",
      "path": "app.py",
      "blockId": "app.py#block13",
      "phase": "04 · Run the application",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n    try:\n        text = answer(args.prompt, args.live)\n    except ValueError as error:\n        parser.exit(1, f\"Error: {error}\\n\")\n    mode = \"LIVE\" if args.live else \"DEMO (not an LLM)\"\n    print(f\"{mode}: {text}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Run main only when executed directly",
      "path": "app.py",
      "blockId": "app.py#block14",
      "phase": "04 · Run the application",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n    try:\n        text = answer(args.prompt, args.live)\n    except ValueError as error:\n        parser.exit(1, f\"Error: {error}\\n\")\n    mode = \"LIVE\" if args.live else \"DEMO (not an LLM)\"\n    print(f\"{mode}: {text}\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "setup",
      "title": "List the completed application files",
      "path": null,
      "blockId": null,
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: app.py and requirements-live.txt."
    },
    {
      "id": "step:26",
      "kind": "command",
      "title": "Run the first prompt offline",
      "path": "app.py",
      "blockId": "app.py#block14",
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "python app.py \"What is an LLM?\"",
      "output": "DEMO (not an LLM): An LLM is a large language model that generates text.\nExpected exit code: 0"
    },
    {
      "id": "step:27",
      "kind": "command",
      "title": "Try a different prompt offline",
      "path": "app.py",
      "blockId": "app.py#block14",
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "python app.py \"Explain tokens\"",
      "output": "DEMO (not an LLM): Demo received: Explain tokens\nExpected exit code: 0"
    },
    {
      "id": "step:28",
      "kind": "command",
      "title": "Reject a blank prompt",
      "path": "app.py",
      "blockId": "app.py#block14",
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "python app.py \"   \"",
      "output": "Error: Prompt cannot be empty.\nExpected exit code: 1"
    },
    {
      "id": "step:29",
      "kind": "command",
      "title": "Inspect optional live-mode instructions",
      "path": "app.py",
      "blockId": "app.py#block14",
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "python app.py --help",
      "output": "Expected: usage containing [-h] [--live] prompt."
    },
    {
      "id": "step:30",
      "kind": "command",
      "title": "Check missing live configuration safely",
      "path": "app.py",
      "blockId": "app.py#block14",
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "env -u OPENAI_API_KEY -u LLM_MODEL python app.py --live \"Hello\"",
      "output": "Error: Set OPENAI_API_KEY and LLM_MODEL for live mode.\nExpected exit code: 1"
    },
    {
      "id": "step:31",
      "kind": "setup",
      "title": "Set a private API key (optional)",
      "path": null,
      "blockId": null,
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "read -rsp \"API key: \" OPENAI_API_KEY; export OPENAI_API_KEY",
      "output": "Optional: type your key privately; Bash does not echo it. No model is called."
    },
    {
      "id": "step:32",
      "kind": "setup",
      "title": "Choose an available model (optional)",
      "path": null,
      "blockId": null,
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "read -rp \"Model ID: \" LLM_MODEL; export LLM_MODEL",
      "output": "Optional: enter a plain available model ID from your provider account."
    },
    {
      "id": "step:33",
      "kind": "command",
      "title": "Send a real prompt (optional, may cost money)",
      "path": "app.py",
      "blockId": "app.py#block14",
      "phase": "04 · Run the application",
      "snapshot": null,
      "command": "uv run --no-project --with-requirements requirements-live.txt python app.py --live \"What is an LLM?\"",
      "output": "Optional example only: LIVE: <generated text>\nRequires network, credentials, available model and billing. Not executed or verified against a real provider."
    },
    {
      "id": "step:34",
      "kind": "setup",
      "title": "Create the tests directory",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the application",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests directory created.",
      "folder": "tests"
    },
    {
      "id": "file:tests/test_app.py",
      "kind": "file",
      "title": "Create the empty test file",
      "path": "tests/test_app.py",
      "blockId": null,
      "phase": "05 · Verify the application",
      "snapshot": "",
      "command": "touch tests/test_app.py",
      "output": "Expected: empty tests/test_app.py created."
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Import the test tools",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block1",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Test the known offline reply",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block2",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Test the generic fallback",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block3",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Test empty input validation",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block4",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Set up a fake model client",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block5",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Verify the request payload",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block6",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n        client.responses.create.assert_called_once_with(\n            model=\"test-model\",\n            input=\"Hello\",\n            max_output_tokens=150,\n            store=False,\n        )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Test an empty model response",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block7",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n        client.responses.create.assert_called_once_with(\n            model=\"test-model\",\n            input=\"Hello\",\n            max_output_tokens=150,\n            store=False,\n        )\n\n    def test_empty_model_output(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\" \")\n        with self.assertRaisesRegex(ValueError, \"no text\"):\n            request_text(client, \"test-model\", \"Hello\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Test missing live settings",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block8",
      "phase": "05 · Verify the application",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n        client.responses.create.assert_called_once_with(\n            model=\"test-model\",\n            input=\"Hello\",\n            max_output_tokens=150,\n            store=False,\n        )\n\n    def test_empty_model_output(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\" \")\n        with self.assertRaisesRegex(ValueError, \"no text\"):\n            request_text(client, \"test-model\", \"Hello\")\n\n    def test_missing_configuration(self):\n        with patch.dict(\"os.environ\", {}, clear=True):\n            with self.assertRaisesRegex(ValueError, \"OPENAI_API_KEY\"):\n                answer(\"Hello\", live=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "setup",
      "title": "Inspect the test file path",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the application",
      "snapshot": null,
      "command": "find tests -type f",
      "output": "Expected file paths (before tests run):\ntests/test_app.py"
    },
    {
      "id": "step:45",
      "kind": "command",
      "title": "Run the six automated tests",
      "path": "tests/test_app.py",
      "blockId": "tests/test_app.py#block8",
      "phase": "05 · Verify the application",
      "snapshot": null,
      "command": "python -m unittest discover -s tests -v",
      "output": "Expected: Ran 6 tests\nOK (0 failures, 0 errors)"
    },
    {
      "id": "step:46",
      "kind": "result",
      "title": "Your finished prompt application",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "07 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "to": "app.py#block4",
      "evidence": "live_answer calls request_text with the configured client, model and prompt.",
      "from": "app.py#block8"
    },
    {
      "to": "app.py#block2",
      "evidence": "answer calls demo_answer in offline mode.",
      "from": "app.py#block10"
    },
    {
      "to": "app.py#block6",
      "evidence": "answer calls live_answer in live mode.",
      "from": "app.py#block10"
    },
    {
      "to": "app.py#block9",
      "evidence": "main calls answer with the parsed prompt.",
      "from": "app.py#block12"
    },
    {
      "to": "app.py#block11",
      "evidence": "The entry guard calls main.",
      "from": "app.py#block14"
    },
    {
      "to": "app.py#block9",
      "evidence": "test_demo_reply calls answer.",
      "from": "tests/test_app.py#block2"
    },
    {
      "to": "app.py#block4",
      "evidence": "test_api_request invokes request_text with a mock client.",
      "from": "tests/test_app.py#block5"
    },
    {
      "to": "app.py#block4",
      "evidence": "The test verifies the exact responses.create arguments.",
      "from": "tests/test_app.py#block6"
    },
    {
      "to": "app.py#block5",
      "evidence": "test_empty_model_output verifies the empty-text condition.",
      "from": "tests/test_app.py#block7"
    },
    {
      "to": "app.py#block6",
      "evidence": "The test exercises live_answer without required environment variables.",
      "from": "tests/test_app.py#block8"
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
