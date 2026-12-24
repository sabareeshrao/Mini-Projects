# AI 01 — Basic LLM Application

The first prerequisite mini-project for the Day 01 Deep Research Agent.
Learn the basic prompt → Python → answer flow before adding tools, search, RAG, agents or frameworks.

## Prerequisites

- Python 3.12; Bash (Git Bash on Windows is fine).
- No external dependency, API key or payment is required to run the demonstration or tests.
- Optional live mode: uv, an OpenAI API key, an available model ID and authorized provider billing.

From the repository root:

```bash
cd basic-llm-application/project
python --version
python app.py "What is an LLM?"
python app.py "Explain tokens"
python app.py "   "
python -m unittest discover -s tests -v
```

Expected output:

```text
DEMO (not an LLM): An LLM is a large language model that generates text.
DEMO (not an LLM): Demo received: Explain tokens
Error: Prompt cannot be empty.
```

The last prompt exits with status 1. The demonstration is a fixed local response and echo fallback; **it does not generate AI text**.

## Optional live mode

Live mode makes a real OpenAI Responses API request and can incur provider charges. Set an account spend limit before attempting it. Do not commit keys, include them in screenshots, or type them into the simulator. Choose a plain available OpenAI model ID from your provider account, without the `openai:` provider prefix.

In your private terminal:

```bash
read -rsp "API key: " OPENAI_API_KEY; export OPENAI_API_KEY
read -rp "Model ID: " LLM_MODEL; export LLM_MODEL
uv run --no-project --with-requirements requirements-live.txt python app.py --live "What is an LLM?"
unset OPENAI_API_KEY LLM_MODEL
```

The SDK is pinned in `requirements-live.txt`; uv creates an isolated run environment. Alternatively, in a Python virtual environment, install `python -m pip install -r requirements-live.txt` and use `python app.py --live "What is an LLM?"`.

Live output begins `LIVE:` and the generated text varies. The app sends the selected model and prompt, requests at most 150 output tokens, sets `store=False`, uses a 30-second timeout, and makes no automatic retries. No credentials are stored by the application. Avoid submitting confidential prompts.

## Tests

The six built-in unittest cases verify the known and fallback demo responses, blank prompt validation, the exact model-request parameters and text extraction using a fake client, empty model output, and missing configuration. They are deterministic and require no network or SDK. No actual provider model call was used to verify this project.

## Files

- `app.py`: Python CLI, prompt validation, offline reply, optional real model call.
- `requirements-live.txt`: pinned optional SDK.
- `tests/test_app.py`: offline tests and the mocked request contract.

The browser simulator is a static source replay. Execute commands in your own terminal. [Responses API documentation](https://platform.openai.com/docs/api-reference/responses/create)
