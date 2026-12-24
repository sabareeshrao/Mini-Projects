globalThis.MINI_PROJECT = {
  "title": "Basic LLM Application",
  "projectId": "basic-llm-application",
  "stack": "Python 3.12 · CLI · optional OpenAI Responses API",
  "files": [
    "requirements-live.txt",
    "app.py",
    "tests/test_app.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — send your first prompt",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Understand how a prompt travels through Python to a reply before building agents.",
    "mentor": [
      "Imagine a research assistant that answers a question. Before building agents, learn one building block: sending a prompt to a language model and receiving text. Start with a free offline demonstration; switch to a real OpenAI Responses API call only after you understand the flow.",
      "No agent, LangChain, or API experience required. Python 3.12 and Bash/Git Bash are enough for the free offline path. A prompt is the text you ask a model; an LLM is a trained text-generating model; a token is a small unit of text. The API client connects to the provider. The optional live path needs uv (or pip), the pinned SDK, your own API key and plain model ID in LLM_MODEL. It can incur charges. The simulator is a static replay, not a Python runner."
    ],
    "check": "Can you name the input, process and output? Which mode generates actual model text?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Basic LLM Application",
      "description": "Imagine a research assistant that answers a question. Before building agents, learn one building block: sending a prompt to a language model and receiving text. Start with a free offline demonstration; switch to a real OpenAI Responses API call only after you understand the flow.",
      "flow": [
        {
          "label": "Your prompt",
          "detail": "What is an LLM?"
        },
        {
          "label": "Python app",
          "detail": "Trim + choose mode"
        },
        {
          "label": "Answer source",
          "detail": "Offline demo / real API"
        },
        {
          "label": "Terminal reply",
          "detail": "DEMO or LIVE: text"
        }
      ],
      "examples": [
        {
          "request": "python app.py \"What is an LLM?\"",
          "status": "Offline demo",
          "body": "An LLM is a large language model that generates text."
        },
        {
          "request": "python app.py --live \"What is an LLM?\"",
          "status": "Optional model request",
          "body": "Generated text varies; credentials and billing required."
        }
      ],
      "prerequisites": "No agent, LangChain, or API experience required. Python 3.12 and Bash/Git Bash are enough for the free offline path. A prompt is the text you ask a model; an LLM is a trained text-generating model; a token is a small unit of text. The API client connects to the provider. The optional live path needs uv (or pip), the pinned SDK, your own API key and plain model ID in LLM_MODEL. It can incur charges. The simulator is a static replay, not a Python runner.",
      "roadmap": [
        "Prepare the directory and check Python.",
        "Create a deterministic offline reply.",
        "Introduce credentials and a real model call.",
        "Run the CLI and validate prompts.",
        "Verify the flow with no-network tests."
      ],
      "concepts": [
        {
          "name": "Prompt",
          "description": "Text supplied as input."
        },
        {
          "name": "LLM",
          "description": "A trained large language model that generates text."
        },
        {
          "name": "API",
          "description": "The interface used to communicate with the model provider."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Absolute beginner · AI 01",
          "No agent experience required."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Write prompt and response logic."
        ],
        [
          "Framework",
          "None",
          "Keep one simple command-line application."
        ],
        [
          "Build tool",
          "uv (optional)",
          "Install the optional SDK in an isolated environment."
        ],
        [
          "API",
          "OpenAI Responses API (optional)",
          "Send input to a real model and retrieve output text."
        ],
        [
          "Testing",
          "unittest + Mock",
          "Verify actual Python behavior without paid calls."
        ],
        [
          "Tools",
          "Python / VS Code",
          "Run and inspect the application locally."
        ],
        [
          "Infrastructure",
          "Offline by default",
          "No secret or payment required for the demo and tests."
        ],
        [
          "Terminal",
          "Bash / Git Bash",
          "Practice pwd, mkdir, cd, touch, ls, cat and find."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate your working directory",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate your working directory",
      "mentor": [
        "Before creating the first file, open a Bash terminal in a practice folder and discover where the terminal will place your new project."
      ],
      "check": "What does pwd tell you?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your current folder path.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the project folder",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the project folder",
      "mentor": [
        "Now that we know our starting location, create a dedicated folder so every file belonging to this mini project stays in one place."
      ],
      "check": "Why keep this project in its own directory?",
      "links": [],
      "command": "mkdir -p basic-llm-application",
      "output": "Expected: a new project directory.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project folder",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project folder",
      "mentor": [
        "The project directory exists, but commands still run from the parent directory until we move inside it using the change directory command."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd basic-llm-application",
      "output": "Expected: terminal now works inside basic-llm-application.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check Python",
      "mentor": [
        "Python is the programming language that will run our prompt handling code, so confirm that its interpreter is available before writing a program."
      ],
      "check": "What is a Python interpreter?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check uv (optional)",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check uv (optional)",
      "mentor": [
        "The offline lesson needs only Python, but the optional live connection uses an external library. Check uv now if you plan to install that library."
      ],
      "check": "Why might we use uv?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv version, if installed. Skip for offline use.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Open VS Code (optional)",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Open VS Code (optional)",
      "mentor": [
        "With the project directory ready, open it in your editor to create and save the source snapshots. The browser replay itself never executes Python."
      ],
      "check": "What does the dot mean in code .?",
      "links": [],
      "command": "code .",
      "output": "Expected: VS Code opens the current directory, if the launcher is installed.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the optional dependency file",
      "phase": "Project foundations",
      "path": "requirements-live.txt",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the optional dependency file",
      "mentor": [
        "We can run offline without packages, but a real model connection requires the OpenAI Python library. Create the empty dependency file before specifying it."
      ],
      "check": "Why keep a dependency in a text file?",
      "links": [],
      "command": "touch requirements-live.txt",
      "output": "Expected: empty requirements-live.txt created.",
      "focus": null,
      "eventId": "file:requirements-live.txt"
    },
    {
      "id": 8,
      "title": "Pin the optional SDK",
      "phase": "Project foundations",
      "path": "requirements-live.txt",
      "snapshot": "openai==2.8.1\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Pin the optional SDK",
      "mentor": [
        "The dependency file is empty. Record one known version of the OpenAI software development kit so the live setup can reproduce the API interface."
      ],
      "check": "What does == mean in a dependency requirement?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Inspect the new dependency file",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the new dependency file",
      "mentor": [
        "We have recorded the optional dependency. Display its contents to confirm that the saved text matches the version we intended to use."
      ],
      "check": "How is cat different from touch?",
      "links": [],
      "command": "cat requirements-live.txt",
      "output": "Expected:\nopenai==2.8.1",
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Create the empty Python app",
      "phase": "Build an offline prompt handler",
      "path": "app.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the empty Python app",
      "mentor": [
        "The dependency is recorded, but our program does not exist yet. Create an empty Python file that will eventually accept prompts and display replies."
      ],
      "check": "What does the .py extension indicate?",
      "links": [],
      "command": "touch app.py",
      "output": "Expected: empty app.py created.",
      "focus": null,
      "eventId": "file:app.py"
    },
    {
      "id": 11,
      "title": "Import standard tools",
      "phase": "Build an offline prompt handler",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Import standard tools",
      "mentor": [
        "Our source file is empty. Start by importing two built-in Python modules for reading command arguments and looking up optional model configuration."
      ],
      "check": "Why do these imports need no pip installation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Define a sample response function",
      "phase": "Build an offline prompt handler",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n",
      "highlight": [
        [
          5,
          7
        ]
      ],
      "goal": "Define a sample response function",
      "mentor": [
        "Before connecting a model, practice the shape of a prompt and a reply locally. This function deliberately returns a hard-coded example, not AI-generated text."
      ],
      "check": "Is demo_answer actually an AI model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Handle other demo prompts",
      "phase": "Build an offline prompt handler",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n",
      "highlight": [
        [
          8,
          8
        ]
      ],
      "goal": "Handle other demo prompts",
      "mentor": [
        "The demo function handles one known question. Add a general fallback so other prompts produce a visible reply without pretending to understand arbitrary questions."
      ],
      "check": "Why does the fallback echo the prompt?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Define the model request",
      "phase": "Connect a real language model",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n",
      "highlight": [
        [
          11,
          17
        ]
      ],
      "goal": "Define the model request",
      "mentor": [
        "The demo response is local. Now define the real request separately: an API client sends the model name and prompt to the provider when explicitly chosen."
      ],
      "check": "What information is sent to the model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Extract the response text",
      "phase": "Connect a real language model",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n",
      "highlight": [
        [
          18,
          20
        ]
      ],
      "goal": "Extract the response text",
      "mentor": [
        "The API returns a response object rather than only a string. Extract its text and handle an empty reply instead of presenting missing output as success."
      ],
      "check": "What is output_text?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Read private configuration",
      "phase": "Connect a real language model",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n",
      "highlight": [
        [
          23,
          27
        ]
      ],
      "goal": "Read private configuration",
      "mentor": [
        "We know how to send a request, but the client needs credentials and a model selection. Read both from the environment instead of placing secrets in source code."
      ],
      "check": "Why avoid writing API keys into app.py?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Load the SDK only for live mode",
      "phase": "Connect a real language model",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n",
      "highlight": [
        [
          28,
          31
        ]
      ],
      "goal": "Load the SDK only for live mode",
      "mentor": [
        "Configuration is now checked before connecting. Import the external SDK inside the live function so learners can run and test the offline route without installing anything."
      ],
      "check": "Why import OpenAI inside live_answer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Create the client and send the prompt",
      "phase": "Connect a real language model",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n",
      "highlight": [
        [
          32,
          36
        ]
      ],
      "goal": "Create the client and send the prompt",
      "mentor": [
        "After verifying configuration and the SDK, create an authenticated client and invoke our existing request function. Catch provider errors without printing secret credentials or raw diagnostics."
      ],
      "check": "What is the purpose of an API client?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Validate prompt input",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n",
      "highlight": [
        [
          39,
          42
        ]
      ],
      "goal": "Validate prompt input",
      "mentor": [
        "Both response routes exist now. Give them one shared entry point that removes surrounding whitespace and rejects empty prompts before any external request or local response."
      ],
      "check": "Why validate the prompt before calling the model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Choose offline or live mode",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n",
      "highlight": [
        [
          43,
          43
        ]
      ],
      "goal": "Choose offline or live mode",
      "mentor": [
        "The prompt is valid. Select the real connection only when the caller explicitly enables live mode; otherwise use the deterministic offline response we created earlier."
      ],
      "check": "Which mode is used when live is omitted?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Create the command-line interface",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          46,
          50
        ]
      ],
      "goal": "Create the command-line interface",
      "mentor": [
        "Our answer function is ready, but the learner needs a way to supply text. Use a command-line parser to accept one prompt and an optional live flag."
      ],
      "check": "What is a positional argument?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Display friendly errors",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n    try:\n        text = answer(args.prompt, args.live)\n    except ValueError as error:\n        parser.exit(1, f\"Error: {error}\\n\")\n",
      "highlight": [
        [
          51,
          54
        ]
      ],
      "goal": "Display friendly errors",
      "mentor": [
        "The command line supplies the prompt and selected mode. Pass those values into our entry function, and convert validation or provider failures into readable terminal messages."
      ],
      "check": "What does exit code 1 communicate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Print and label the reply",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n    try:\n        text = answer(args.prompt, args.live)\n    except ValueError as error:\n        parser.exit(1, f\"Error: {error}\\n\")\n    mode = \"LIVE\" if args.live else \"DEMO (not an LLM)\"\n    print(f\"{mode}: {text}\")\n",
      "highlight": [
        [
          55,
          56
        ]
      ],
      "goal": "Print and label the reply",
      "mentor": [
        "A successful call gives us reply text. Label the output based on its actual source so learners can distinguish generated model text from our fixed demonstration."
      ],
      "check": "Why label demo output explicitly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Run main only when executed directly",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": "import argparse\nimport os\n\n\ndef demo_answer(prompt):\n    if prompt.casefold() == \"what is an llm?\":\n        return \"An LLM is a large language model that generates text.\"\n    return \"Demo received: \" + prompt\n\n\ndef request_text(client, model, prompt):\n    response = client.responses.create(\n        model=model,\n        input=prompt,\n        max_output_tokens=150,\n        store=False,\n    )\n    if not response.output_text.strip():\n        raise ValueError(\"The model returned no text.\")\n    return response.output_text\n\n\ndef live_answer(prompt):\n    key = os.getenv(\"OPENAI_API_KEY\")\n    model = os.getenv(\"LLM_MODEL\")\n    if not key or not model:\n        raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")\n    try:\n        from openai import OpenAI, OpenAIError\n    except ImportError:\n        raise ValueError(\"Install requirements-live.txt for live mode.\") from None\n    try:\n        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)\n        return request_text(client, model, prompt)\n    except OpenAIError:\n        raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None\n\n\ndef answer(prompt, live=False):\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return live_answer(prompt) if live else demo_answer(prompt)\n\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")\n    parser.add_argument(\"prompt\", help=\"Text to send\")\n    parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")\n    args = parser.parse_args()\n    try:\n        text = answer(args.prompt, args.live)\n    except ValueError as error:\n        parser.exit(1, f\"Error: {error}\\n\")\n    mode = \"LIVE\" if args.live else \"DEMO (not an LLM)\"\n    print(f\"{mode}: {text}\")\n\n\nif __name__ == \"__main__\":\n    main()\n",
      "highlight": [
        [
          59,
          60
        ]
      ],
      "goal": "Run main only when executed directly",
      "mentor": [
        "We have all the application logic, so add the Python entry guard. It starts the command line only when executed directly, not when tests import the functions."
      ],
      "check": "Why use the __name__ guard?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "List the completed application files",
      "phase": "Run the application",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "List the completed application files",
      "mentor": [
        "The application is complete enough to try locally. List the directory contents and check that the Python source and optional dependency file are both present."
      ],
      "check": "What does ls help you verify?",
      "links": [],
      "command": "ls",
      "output": "Expected: app.py and requirements-live.txt.",
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Run the first prompt offline",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": null,
      "highlight": [
        [
          59,
          60
        ]
      ],
      "goal": "Run the first prompt offline",
      "mentor": [
        "The program can run without connecting to any provider. Send our sample question and inspect how the argument becomes a labeled fixed reply in the terminal."
      ],
      "check": "Did this reply need an API key?",
      "links": [],
      "command": "python app.py \"What is an LLM?\"",
      "output": "DEMO (not an LLM): An LLM is a large language model that generates text.\nExpected exit code: 0",
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Try a different prompt offline",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": null,
      "highlight": [
        [
          59,
          60
        ]
      ],
      "goal": "Try a different prompt offline",
      "mentor": [
        "Our sample question produced the fixed explanation. Try a different phrase and observe the fallback, which demonstrates that the prompt is forwarded without generating new knowledge."
      ],
      "check": "Can the offline fallback explain arbitrary topics?",
      "links": [],
      "command": "python app.py \"Explain tokens\"",
      "output": "DEMO (not an LLM): Demo received: Explain tokens\nExpected exit code: 0",
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Reject a blank prompt",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": null,
      "highlight": [
        [
          59,
          60
        ]
      ],
      "goal": "Reject a blank prompt",
      "mentor": [
        "We have seen valid inputs, so test the opposite case. A string containing only spaces becomes empty after trimming and should stop before producing a reply."
      ],
      "check": "Why is whitespace-only input rejected?",
      "links": [],
      "command": "python app.py \"   \"",
      "output": "Error: Prompt cannot be empty.\nExpected exit code: 1",
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Inspect optional live-mode instructions",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": null,
      "highlight": [
        [
          59,
          60
        ]
      ],
      "goal": "Inspect optional live-mode instructions",
      "mentor": [
        "The command help explains the optional flag without calling any service. A real model request requires the SDK, API key, model identifier and possible provider charges."
      ],
      "check": "What must be configured before using --live?",
      "links": [],
      "command": "python app.py --help",
      "output": "Expected: usage containing [-h] [--live] prompt.",
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Check missing live configuration safely",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": null,
      "highlight": [
        [
          59,
          60
        ]
      ],
      "goal": "Check missing live configuration safely",
      "mentor": [
        "Before attempting any paid request, simulate missing environment settings. Remove them for just this command and confirm that configuration validation stops before creating an API client."
      ],
      "check": "Does env -u permanently delete your saved key?",
      "links": [],
      "command": "env -u OPENAI_API_KEY -u LLM_MODEL python app.py --live \"Hello\"",
      "output": "Error: Set OPENAI_API_KEY and LLM_MODEL for live mode.\nExpected exit code: 1",
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Set a private API key (optional)",
      "phase": "Run the application",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Set a private API key (optional)",
      "mentor": [
        "If you choose live mode, obtain an API key from your provider account first. Enter it privately in your real terminal, never in the simulator or source."
      ],
      "check": "Where should you enter your real API key?",
      "links": [],
      "command": "read -rsp \"API key: \" OPENAI_API_KEY; export OPENAI_API_KEY",
      "output": "Optional: type your key privately; Bash does not echo it. No model is called.",
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Choose an available model (optional)",
      "phase": "Run the application",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Choose an available model (optional)",
      "mentor": [
        "The key identifies your account, while the model ID selects which model answers. Use an available ID from your provider dashboard and export it for Python."
      ],
      "check": "Are an API key and a model ID the same thing?",
      "links": [],
      "command": "read -rp \"Model ID: \" LLM_MODEL; export LLM_MODEL",
      "output": "Optional: enter a plain available model ID from your provider account.",
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Send a real prompt (optional, may cost money)",
      "phase": "Run the application",
      "path": "app.py",
      "snapshot": null,
      "highlight": [
        [
          59,
          60
        ]
      ],
      "goal": "Send a real prompt (optional, may cost money)",
      "mentor": [
        "Once the key and model are configured, this optional command installs the pinned SDK in an isolated environment and sends one live prompt. Generated text varies."
      ],
      "check": "Why does real model output differ between runs?",
      "links": [],
      "command": "uv run --no-project --with-requirements requirements-live.txt python app.py --live \"What is an LLM?\"",
      "output": "Optional example only: LIVE: <generated text>\nRequires network, credentials, available model and billing. Not executed or verified against a real provider.",
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Create the tests directory",
      "phase": "Verify the application",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the tests directory",
      "mentor": [
        "Manual examples showed the basic application behavior. Create a separate directory for repeatable automated checks that can run without any external service or API key."
      ],
      "check": "Why put automated tests in a separate folder?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests directory created.",
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Create the empty test file",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the empty test file",
      "mentor": [
        "Our tests directory is ready, but it contains no test code yet. Create the Python test file that will protect the prompt path and model request."
      ],
      "check": "When does unittest discover a test file?",
      "links": [],
      "command": "touch tests/test_app.py",
      "output": "Expected: empty tests/test_app.py created.",
      "focus": null,
      "eventId": "file:tests/test_app.py"
    },
    {
      "id": 36,
      "title": "Import the test tools",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import the test tools",
      "mentor": [
        "The test file is empty. Import Python’s built-in testing and mocking tools together with the two application functions that we need to verify independently."
      ],
      "check": "What is a mock in testing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Test the known offline reply",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n",
      "highlight": [
        [
          8,
          13
        ]
      ],
      "goal": "Test the known offline reply",
      "mentor": [
        "Start with the behavior we observed in the terminal. Create a test class and compare the deterministic offline answer against the exact expected response string."
      ],
      "check": "What does assertEqual verify?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Test the generic fallback",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n",
      "highlight": [
        [
          15,
          16
        ]
      ],
      "goal": "Test the generic fallback",
      "mentor": [
        "The known example is covered. Verify another prompt with surrounding whitespace so the test confirms both the local fallback behavior and the earlier trimming operation."
      ],
      "check": "Why include spaces in this test input?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Test empty input validation",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n",
      "highlight": [
        [
          18,
          20
        ]
      ],
      "goal": "Test empty input validation",
      "mentor": [
        "Valid prompts are tested, so write a test for invalid input. Confirm that whitespace-only text raises our expected validation error instead of silently returning a reply."
      ],
      "check": "What is assertRaisesRegex used for?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Set up a fake model client",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n",
      "highlight": [
        [
          22,
          25
        ]
      ],
      "goal": "Set up a fake model client",
      "mentor": [
        "We also need to verify how our code talks to a model without spending money or depending on the network. Replace the real client with a mock."
      ],
      "check": "Does this mock test generate text using an actual LLM?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Verify the request payload",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n        client.responses.create.assert_called_once_with(\n            model=\"test-model\",\n            input=\"Hello\",\n            max_output_tokens=150,\n            store=False,\n        )\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Verify the request payload",
      "mentor": [
        "The fake response was extracted successfully. Check the recorded request arguments to prove that our code forwards the prompt, selected model and output settings exactly once."
      ],
      "check": "What does assert_called_once_with check?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Test an empty model response",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n        client.responses.create.assert_called_once_with(\n            model=\"test-model\",\n            input=\"Hello\",\n            max_output_tokens=150,\n            store=False,\n        )\n\n    def test_empty_model_output(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\" \")\n        with self.assertRaisesRegex(ValueError, \"no text\"):\n            request_text(client, \"test-model\", \"Hello\")\n",
      "highlight": [
        [
          33,
          37
        ]
      ],
      "goal": "Test an empty model response",
      "mentor": [
        "The request payload works with a fake client. Test a missing text result as well, so our integration cannot accidentally report empty model output as a successful answer."
      ],
      "check": "Why test an empty model response?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Test missing live settings",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": "import unittest\nfrom types import SimpleNamespace\nfrom unittest.mock import Mock, patch\n\nfrom app import answer, request_text\n\n\nclass AppTests(unittest.TestCase):\n    def test_demo_reply(self):\n        self.assertEqual(\n            answer(\"What is an LLM?\"),\n            \"An LLM is a large language model that generates text.\",\n        )\n\n    def test_demo_fallback(self):\n        self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")\n\n    def test_blank_prompt(self):\n        with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):\n            answer(\"   \")\n\n    def test_api_request(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")\n        self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")\n        client.responses.create.assert_called_once_with(\n            model=\"test-model\",\n            input=\"Hello\",\n            max_output_tokens=150,\n            store=False,\n        )\n\n    def test_empty_model_output(self):\n        client = Mock()\n        client.responses.create.return_value = SimpleNamespace(output_text=\" \")\n        with self.assertRaisesRegex(ValueError, \"no text\"):\n            request_text(client, \"test-model\", \"Hello\")\n\n    def test_missing_configuration(self):\n        with patch.dict(\"os.environ\", {}, clear=True):\n            with self.assertRaisesRegex(ValueError, \"OPENAI_API_KEY\"):\n                answer(\"Hello\", live=True)\n",
      "highlight": [
        [
          39,
          42
        ]
      ],
      "goal": "Test missing live settings",
      "mentor": [
        "Lastly, verify the live-mode setup guard independently of your machine environment. Temporarily clear the test process settings and confirm the application stops before connecting to any service."
      ],
      "check": "Why clear the environment only temporarily?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Inspect the test file path",
      "phase": "Verify the application",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the test file path",
      "mentor": [
        "All test methods are written. Inspect the directory tree before running the suite to confirm that the test file has been saved in the correct location."
      ],
      "check": "Why does test file placement matter?",
      "links": [],
      "command": "find tests -type f",
      "output": "Expected file paths (before tests run):\ntests/test_app.py",
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Run the six automated tests",
      "phase": "Verify the application",
      "path": "tests/test_app.py",
      "snapshot": null,
      "highlight": [
        [
          39,
          42
        ]
      ],
      "goal": "Run the six automated tests",
      "mentor": [
        "The implementation and tests are complete. Run the whole suite using Python’s built-in test runner, which discovers the test methods and reports whether each behavior passes."
      ],
      "check": "Why are these tests safe to run without an API key?",
      "links": [],
      "command": "python -m unittest discover -s tests -v",
      "output": "Expected: Ran 6 tests\nOK (0 failures, 0 errors)",
      "focus": null,
      "eventId": "step:45"
    }
  ],
  "result": {
    "id": 46,
    "title": "Your finished prompt application",
    "description": "Enter a question, route it through a Python function, and see a labeled reply. These terminal examples were reproduced locally without any paid model request.",
    "examples": [
      {
        "title": "Known question",
        "url": "python app.py \"What is an LLM?\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "DEMO (not an LLM): An LLM is a large language model that generates text.",
        "bodyLabel": "Terminal output",
        "step": 26
      },
      {
        "title": "Different prompt",
        "url": "python app.py \"Explain tokens\"",
        "method": "CLI",
        "status": "Exit 0",
        "body": "DEMO (not an LLM): Demo received: Explain tokens",
        "bodyLabel": "Terminal output",
        "step": 27
      },
      {
        "title": "Reject blank input",
        "url": "python app.py \"   \"",
        "method": "CLI",
        "status": "Exit 1",
        "body": "Error: Prompt cannot be empty.",
        "bodyLabel": "Terminal output",
        "step": 28
      }
    ],
    "tests": {
      "command": "python -m unittest discover -s tests -v",
      "total": 6,
      "failures": 0,
      "errors": 0,
      "result": "OK",
      "step": 45
    },
    "note": "Offline CLI and automated checks were run successfully in Python. Live mode uses the real Responses API, but the model request was tested with a fake client only; no real provider request or charge occurred. Actual generated text varies."
  },
  "review": {
    "id": 47,
    "title": "Learning and confidence checklist",
    "description": "Check only abilities you can explain or reproduce independently. Revisit a lesson for anything not yet confident. Your score is a self-assessment, not measured mastery.",
    "items": [
      {
        "id": "prompt",
        "label": "I can explain the difference between a prompt and generated text.",
        "step": 0
      },
      {
        "id": "terminal",
        "label": "I can create and enter a project folder in the terminal.",
        "step": 2
      },
      {
        "id": "dependencies",
        "label": "I can explain why the optional SDK version is pinned.",
        "step": 8
      },
      {
        "id": "demo",
        "label": "I can distinguish an offline demo from an actual model response.",
        "step": 12
      },
      {
        "id": "api",
        "label": "I can describe the parameters sent to the Responses API.",
        "step": 14
      },
      {
        "id": "response",
        "label": "I can extract response.output_text and handle missing text.",
        "step": 15
      },
      {
        "id": "secret",
        "label": "I can keep my API key outside source code.",
        "step": 16
      },
      {
        "id": "client",
        "label": "I can explain why an authenticated client is needed.",
        "step": 18
      },
      {
        "id": "validation",
        "label": "I can reject an empty prompt before making a request.",
        "step": 19
      },
      {
        "id": "mode",
        "label": "I can select offline versus live using a command flag.",
        "step": 21
      },
      {
        "id": "run",
        "label": "I can run the app and interpret its labeled terminal output.",
        "step": 26
      },
      {
        "id": "mock",
        "label": "I can explain why a fake client verifies calls without paying for API requests.",
        "step": 40
      },
      {
        "id": "tests",
        "label": "I can run the six tests and interpret their results.",
        "step": 45
      }
    ]
  }
};
