window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your working directory",
    "overview": "Before creating the first file, open a Bash terminal in a practice folder and discover where the terminal will place your new project.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the full path of the current working directory."
      }
    ],
    "interview": {
      "question": "What does pwd tell you?",
      "answer": "It prints the directory in which your terminal is operating."
    }
  },
  "step:2": {
    "title": "Create the project folder",
    "overview": "Now that we know our starting location, create a dedicated folder so every file belonging to this mini project stays in one place.",
    "lines": [
      {
        "code": "mkdir -p basic-llm-application",
        "explanation": "Creates the project directory if it does not already exist."
      }
    ],
    "interview": {
      "question": "Why keep this project in its own directory?",
      "answer": "It separates its source, dependencies and tests from unrelated projects."
    }
  },
  "step:3": {
    "title": "Enter the project folder",
    "overview": "The project directory exists, but commands still run from the parent directory until we move inside it using the change directory command.",
    "lines": [
      {
        "code": "cd basic-llm-application",
        "explanation": "Changes the current working directory to the new folder."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "It changes the terminal working directory, not the contents of any file."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Python is the programming language that will run our prompt handling code, so confirm that its interpreter is available before writing a program.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the installed Python interpreter version."
      }
    ],
    "interview": {
      "question": "What is a Python interpreter?",
      "answer": "It executes Python source code."
    }
  },
  "step:5": {
    "title": "Check uv (optional)",
    "overview": "The offline lesson needs only Python, but the optional live connection uses an external library. Check uv now if you plan to install that library.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Checks the optional package and virtual environment manager."
      }
    ],
    "interview": {
      "question": "Why might we use uv?",
      "answer": "It creates isolated Python environments and installs dependencies."
    }
  },
  "step:6": {
    "title": "Open VS Code (optional)",
    "overview": "With the project directory ready, open it in your editor to create and save the source snapshots. The browser replay itself never executes Python.",
    "lines": [
      {
        "code": "code .",
        "explanation": "Opens the current directory in VS Code when available."
      }
    ],
    "interview": {
      "question": "What does the dot mean in code .?",
      "answer": "The dot represents the current working directory."
    }
  },
  "file:requirements-live.txt": {
    "title": "Create the optional dependency file",
    "overview": "We can run offline without packages, but a real model connection requires the OpenAI Python library. Create the empty dependency file before specifying it.",
    "lines": [
      {
        "code": "touch requirements-live.txt",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Why keep a dependency in a text file?",
      "answer": "It records the precise library version needed by anyone who wants the optional live mode."
    }
  },
  "step:8": {
    "title": "Pin the optional SDK",
    "overview": "The dependency file is empty. Record one known version of the OpenAI software development kit so the live setup can reproduce the API interface.",
    "lines": [
      {
        "line": 1,
        "code": "openai==2.8.1",
        "explanation": "Pins the OpenAI Python client library to version 2.8.1."
      }
    ],
    "interview": {
      "question": "What does == mean in a dependency requirement?",
      "answer": "It requests exactly the specified package version."
    }
  },
  "step:9": {
    "title": "Inspect the new dependency file",
    "overview": "We have recorded the optional dependency. Display its contents to confirm that the saved text matches the version we intended to use.",
    "lines": [
      {
        "code": "cat requirements-live.txt",
        "explanation": "Prints the file contents without editing them."
      }
    ],
    "interview": {
      "question": "How is cat different from touch?",
      "answer": "cat reads file contents; touch creates an empty file if it is missing."
    }
  },
  "file:app.py": {
    "title": "Create the empty Python app",
    "overview": "The dependency is recorded, but our program does not exist yet. Create an empty Python file that will eventually accept prompts and display replies.",
    "lines": [
      {
        "code": "touch app.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What does the .py extension indicate?",
      "answer": "The file contains Python source code."
    }
  },
  "step:11": {
    "title": "Import standard tools",
    "overview": "Our source file is empty. Start by importing two built-in Python modules for reading command arguments and looking up optional model configuration.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Provides a parser for command-line arguments and flags."
      },
      {
        "line": 2,
        "code": "import os",
        "explanation": "Provides access to environment variables."
      }
    ],
    "interview": {
      "question": "Why do these imports need no pip installation?",
      "answer": "Both modules are part of the Python standard library."
    }
  },
  "step:12": {
    "title": "Define a sample response function",
    "overview": "Before connecting a model, practice the shape of a prompt and a reply locally. This function deliberately returns a hard-coded example, not AI-generated text.",
    "lines": [
      {
        "line": 5,
        "code": "def demo_answer(prompt):",
        "explanation": "Defines a function that receives the prompt text."
      },
      {
        "line": 6,
        "code": "if prompt.casefold() == \"what is an llm?\":",
        "explanation": "Compares the question without caring about uppercase or lowercase letters."
      },
      {
        "line": 7,
        "code": "return \"An LLM is a large language model that generates text.\"",
        "explanation": "Returns a fixed demonstration response."
      }
    ],
    "interview": {
      "question": "Is demo_answer actually an AI model?",
      "answer": "No. It is a deterministic teaching example with a fixed response."
    }
  },
  "step:13": {
    "title": "Handle other demo prompts",
    "overview": "The demo function handles one known question. Add a general fallback so other prompts produce a visible reply without pretending to understand arbitrary questions.",
    "lines": [
      {
        "line": 8,
        "code": "return \"Demo received: \" + prompt",
        "explanation": "Returns the submitted text with a label for any other question."
      }
    ],
    "interview": {
      "question": "Why does the fallback echo the prompt?",
      "answer": "It makes the input-to-output path visible without inventing a model response."
    }
  },
  "step:14": {
    "title": "Define the model request",
    "overview": "The demo response is local. Now define the real request separately: an API client sends the model name and prompt to the provider when explicitly chosen.",
    "lines": [
      {
        "line": 11,
        "code": "def request_text(client, model, prompt):",
        "explanation": "Accepts the API client, selected model name and input text."
      },
      {
        "line": 12,
        "code": "response = client.responses.create(",
        "explanation": "Calls the OpenAI Responses API and receives its response object."
      },
      {
        "line": 13,
        "code": "model=model,",
        "explanation": "Selects the model available to your API account."
      },
      {
        "line": 14,
        "code": "input=prompt,",
        "explanation": "Sends the learner’s prompt as input."
      },
      {
        "line": 15,
        "code": "max_output_tokens=150,",
        "explanation": "Limits the maximum number of generated output tokens."
      },
      {
        "line": 16,
        "code": "store=False,",
        "explanation": "Requests that the response not be stored for later retrieval."
      },
      {
        "line": 17,
        "code": ")",
        "explanation": "Closes the API method call."
      }
    ],
    "interview": {
      "question": "What information is sent to the model?",
      "answer": "The selected model ID, input prompt and response settings are passed to the Responses API."
    }
  },
  "step:15": {
    "title": "Extract the response text",
    "overview": "The API returns a response object rather than only a string. Extract its text and handle an empty reply instead of presenting missing output as success.",
    "lines": [
      {
        "line": 18,
        "code": "if not response.output_text.strip():",
        "explanation": "Checks whether the SDK response contains nonblank text."
      },
      {
        "line": 19,
        "code": "raise ValueError(\"The model returned no text.\")",
        "explanation": "Signals a clear error when no text was returned."
      },
      {
        "line": 20,
        "code": "return response.output_text",
        "explanation": "Returns the generated text to the caller."
      }
    ],
    "interview": {
      "question": "What is output_text?",
      "answer": "It is the SDK convenience property containing the generated text output."
    }
  },
  "step:16": {
    "title": "Read private configuration",
    "overview": "We know how to send a request, but the client needs credentials and a model selection. Read both from the environment instead of placing secrets in source code.",
    "lines": [
      {
        "line": 23,
        "code": "def live_answer(prompt):",
        "explanation": "Defines the function that prepares optional live model access."
      },
      {
        "line": 24,
        "code": "key = os.getenv(\"OPENAI_API_KEY\")",
        "explanation": "Reads the API key from the process environment."
      },
      {
        "line": 25,
        "code": "model = os.getenv(\"LLM_MODEL\")",
        "explanation": "Reads your chosen model identifier from the environment."
      },
      {
        "line": 26,
        "code": "if not key or not model:",
        "explanation": "Checks whether either required setting is absent."
      },
      {
        "line": 27,
        "code": "raise ValueError(\"Set OPENAI_API_KEY and LLM_MODEL for live mode.\")",
        "explanation": "Stops with instructions rather than making an incomplete request."
      }
    ],
    "interview": {
      "question": "Why avoid writing API keys into app.py?",
      "answer": "A committed key could become public and allow others to use your account."
    }
  },
  "step:17": {
    "title": "Load the SDK only for live mode",
    "overview": "Configuration is now checked before connecting. Import the external SDK inside the live function so learners can run and test the offline route without installing anything.",
    "lines": [
      {
        "line": 28,
        "code": "try:",
        "explanation": "Starts a block for a potentially failing import."
      },
      {
        "line": 29,
        "code": "from openai import OpenAI, OpenAIError",
        "explanation": "Imports the API client and its base error type."
      },
      {
        "line": 30,
        "code": "except ImportError:",
        "explanation": "Handles an SDK that is not installed."
      },
      {
        "line": 31,
        "code": "raise ValueError(\"Install requirements-live.txt for live mode.\") from None",
        "explanation": "Shows a simple installation hint without an unnecessary traceback."
      }
    ],
    "interview": {
      "question": "Why import OpenAI inside live_answer?",
      "answer": "Offline mode does not require the installed SDK."
    }
  },
  "step:18": {
    "title": "Create the client and send the prompt",
    "overview": "After verifying configuration and the SDK, create an authenticated client and invoke our existing request function. Catch provider errors without printing secret credentials or raw diagnostics.",
    "lines": [
      {
        "line": 32,
        "code": "try:",
        "explanation": "Starts a block that may encounter an API error."
      },
      {
        "line": 33,
        "code": "client = OpenAI(api_key=key, timeout=30.0, max_retries=0)",
        "explanation": "Creates the client with a thirty-second timeout and no automatic retries."
      },
      {
        "line": 34,
        "code": "return request_text(client, model, prompt)",
        "explanation": "Uses the earlier function to send the prompt and return text."
      },
      {
        "line": 35,
        "code": "except OpenAIError:",
        "explanation": "Handles errors raised by the provider SDK."
      },
      {
        "line": 36,
        "code": "raise ValueError(\"Live request failed. Check key, model, network or billing.\") from None",
        "explanation": "Reports likely causes without exposing private API details."
      }
    ],
    "interview": {
      "question": "What is the purpose of an API client?",
      "answer": "It prepares and sends authenticated requests to a remote service."
    }
  },
  "step:19": {
    "title": "Validate prompt input",
    "overview": "Both response routes exist now. Give them one shared entry point that removes surrounding whitespace and rejects empty prompts before any external request or local response.",
    "lines": [
      {
        "line": 39,
        "code": "def answer(prompt, live=False):",
        "explanation": "Defines the shared entry point, defaulting to offline mode."
      },
      {
        "line": 40,
        "code": "prompt = prompt.strip()",
        "explanation": "Removes whitespace from both ends of the prompt."
      },
      {
        "line": 41,
        "code": "if not prompt:",
        "explanation": "Detects an empty string after trimming."
      },
      {
        "line": 42,
        "code": "raise ValueError(\"Prompt cannot be empty.\")",
        "explanation": "Stops with a meaningful validation error."
      }
    ],
    "interview": {
      "question": "Why validate the prompt before calling the model?",
      "answer": "It prevents useless requests and makes invalid input easier to diagnose."
    }
  },
  "step:20": {
    "title": "Choose offline or live mode",
    "overview": "The prompt is valid. Select the real connection only when the caller explicitly enables live mode; otherwise use the deterministic offline response we created earlier.",
    "lines": [
      {
        "line": 43,
        "code": "return live_answer(prompt) if live else demo_answer(prompt)",
        "explanation": "Returns the live response when enabled, or the local demo response otherwise."
      }
    ],
    "interview": {
      "question": "Which mode is used when live is omitted?",
      "answer": "The offline demonstration mode, because the live parameter defaults to False."
    }
  },
  "step:21": {
    "title": "Create the command-line interface",
    "overview": "Our answer function is ready, but the learner needs a way to supply text. Use a command-line parser to accept one prompt and an optional live flag.",
    "lines": [
      {
        "line": 46,
        "code": "def main():",
        "explanation": "Defines the program entry function."
      },
      {
        "line": 47,
        "code": "parser = argparse.ArgumentParser(description=\"Send a prompt and display a reply.\")",
        "explanation": "Creates a parser with a short explanation of the program."
      },
      {
        "line": 48,
        "code": "parser.add_argument(\"prompt\", help=\"Text to send\")",
        "explanation": "Defines the required positional prompt argument."
      },
      {
        "line": 49,
        "code": "parser.add_argument(\"--live\", action=\"store_true\", help=\"Use the real model\")",
        "explanation": "Adds a flag that is false unless explicitly included."
      },
      {
        "line": 50,
        "code": "args = parser.parse_args()",
        "explanation": "Reads and validates the command-line arguments."
      }
    ],
    "interview": {
      "question": "What is a positional argument?",
      "answer": "A value provided according to its position on the command line, such as the prompt here."
    }
  },
  "step:22": {
    "title": "Display friendly errors",
    "overview": "The command line supplies the prompt and selected mode. Pass those values into our entry function, and convert validation or provider failures into readable terminal messages.",
    "lines": [
      {
        "line": 51,
        "code": "try:",
        "explanation": "Begins a block that may raise a validation error."
      },
      {
        "line": 52,
        "code": "text = answer(args.prompt, args.live)",
        "explanation": "Calls the shared answer function with the parsed user input."
      },
      {
        "line": 53,
        "code": "except ValueError as error:",
        "explanation": "Catches a validation or friendly configuration error."
      },
      {
        "line": 54,
        "code": "parser.exit(1, f\"Error: {error}\\n\")",
        "explanation": "Prints the error and exits with a nonzero status."
      }
    ],
    "interview": {
      "question": "What does exit code 1 communicate?",
      "answer": "The command failed; a successful program normally exits with code zero."
    }
  },
  "step:23": {
    "title": "Print and label the reply",
    "overview": "A successful call gives us reply text. Label the output based on its actual source so learners can distinguish generated model text from our fixed demonstration.",
    "lines": [
      {
        "line": 55,
        "code": "mode = \"LIVE\" if args.live else \"DEMO (not an LLM)\"",
        "explanation": "Chooses a visible label based on the selected mode."
      },
      {
        "line": 56,
        "code": "print(f\"{mode}: {text}\")",
        "explanation": "Prints the label and reply using a formatted string."
      }
    ],
    "interview": {
      "question": "Why label demo output explicitly?",
      "answer": "It ensures learners do not confuse a canned string with text generated by a model."
    }
  },
  "step:24": {
    "title": "Run main only when executed directly",
    "overview": "We have all the application logic, so add the Python entry guard. It starts the command line only when executed directly, not when tests import the functions.",
    "lines": [
      {
        "line": 59,
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether this file is the program being executed."
      },
      {
        "line": 60,
        "code": "main()",
        "explanation": "Starts the command-line interface."
      }
    ],
    "interview": {
      "question": "Why use the __name__ guard?",
      "answer": "It allows tests to import functions without launching the command-line interface."
    }
  },
  "step:25": {
    "title": "List the completed application files",
    "overview": "The application is complete enough to try locally. List the directory contents and check that the Python source and optional dependency file are both present.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists files and folders inside the current directory."
      }
    ],
    "interview": {
      "question": "What does ls help you verify?",
      "answer": "It confirms which files and folders actually exist."
    }
  },
  "step:26": {
    "title": "Run the first prompt offline",
    "overview": "The program can run without connecting to any provider. Send our sample question and inspect how the argument becomes a labeled fixed reply in the terminal.",
    "lines": [
      {
        "code": "python app.py \"What is an LLM?\"",
        "explanation": "Runs the program with a sample prompt in offline mode."
      }
    ],
    "interview": {
      "question": "Did this reply need an API key?",
      "answer": "No. Offline mode uses a fixed local response."
    }
  },
  "step:27": {
    "title": "Try a different prompt offline",
    "overview": "Our sample question produced the fixed explanation. Try a different phrase and observe the fallback, which demonstrates that the prompt is forwarded without generating new knowledge.",
    "lines": [
      {
        "code": "python app.py \"Explain tokens\"",
        "explanation": "Sends an alternate prompt to the local demonstration function."
      }
    ],
    "interview": {
      "question": "Can the offline fallback explain arbitrary topics?",
      "answer": "No. It only echoes the supplied text."
    }
  },
  "step:28": {
    "title": "Reject a blank prompt",
    "overview": "We have seen valid inputs, so test the opposite case. A string containing only spaces becomes empty after trimming and should stop before producing a reply.",
    "lines": [
      {
        "code": "python app.py \"   \"",
        "explanation": "Supplies whitespace to demonstrate the input validator."
      }
    ],
    "interview": {
      "question": "Why is whitespace-only input rejected?",
      "answer": "Trimming it leaves no meaningful prompt to send."
    }
  },
  "step:29": {
    "title": "Inspect optional live-mode instructions",
    "overview": "The command help explains the optional flag without calling any service. A real model request requires the SDK, API key, model identifier and possible provider charges.",
    "lines": [
      {
        "code": "python app.py --help",
        "explanation": "Displays command usage and options without running a model."
      }
    ],
    "interview": {
      "question": "What must be configured before using --live?",
      "answer": "Install the SDK and provide an API key and an available model ID."
    }
  },
  "step:30": {
    "title": "Check missing live configuration safely",
    "overview": "Before attempting any paid request, simulate missing environment settings. Remove them for just this command and confirm that configuration validation stops before creating an API client.",
    "lines": [
      {
        "code": "env -u OPENAI_API_KEY -u LLM_MODEL python app.py --live \"Hello\"",
        "explanation": "Runs live mode without credentials in this one process."
      }
    ],
    "interview": {
      "question": "Does env -u permanently delete your saved key?",
      "answer": "No. It removes the specified variable only for the launched process."
    }
  },
  "step:31": {
    "title": "Set a private API key (optional)",
    "overview": "If you choose live mode, obtain an API key from your provider account first. Enter it privately in your real terminal, never in the simulator or source.",
    "lines": [
      {
        "code": "read -rsp \"API key: \" OPENAI_API_KEY; export OPENAI_API_KEY",
        "explanation": "Reads a private key without displaying it and exports it for child programs."
      }
    ],
    "interview": {
      "question": "Where should you enter your real API key?",
      "answer": "Only in your private local terminal or approved secret manager, never source code or a public repo."
    }
  },
  "step:32": {
    "title": "Choose an available model (optional)",
    "overview": "The key identifies your account, while the model ID selects which model answers. Use an available ID from your provider dashboard and export it for Python.",
    "lines": [
      {
        "code": "read -rp \"Model ID: \" LLM_MODEL; export LLM_MODEL",
        "explanation": "Reads and exports the model identifier for the upcoming request."
      }
    ],
    "interview": {
      "question": "Are an API key and a model ID the same thing?",
      "answer": "No. The key authenticates an account; the model ID selects the model."
    }
  },
  "step:33": {
    "title": "Send a real prompt (optional, may cost money)",
    "overview": "Once the key and model are configured, this optional command installs the pinned SDK in an isolated environment and sends one live prompt. Generated text varies.",
    "lines": [
      {
        "code": "uv run --no-project --with-requirements requirements-live.txt python app.py --live \"What is an LLM?\"",
        "explanation": "Runs the optional SDK-backed model request; provider charges can apply."
      }
    ],
    "interview": {
      "question": "Why does real model output differ between runs?",
      "answer": "The model generates text rather than returning our predetermined sample string."
    }
  },
  "step:34": {
    "title": "Create the tests directory",
    "overview": "Manual examples showed the basic application behavior. Create a separate directory for repeatable automated checks that can run without any external service or API key.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the tests directory if it does not exist."
      }
    ],
    "interview": {
      "question": "Why put automated tests in a separate folder?",
      "answer": "It keeps the test code organized separately from the application."
    }
  },
  "file:tests/test_app.py": {
    "title": "Create the empty test file",
    "overview": "Our tests directory is ready, but it contains no test code yet. Create the Python test file that will protect the prompt path and model request.",
    "lines": [
      {
        "code": "touch tests/test_app.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "When does unittest discover a test file?",
      "answer": "When its name matches the default test*.py discovery pattern."
    }
  },
  "step:36": {
    "title": "Import the test tools",
    "overview": "The test file is empty. Import Python’s built-in testing and mocking tools together with the two application functions that we need to verify independently.",
    "lines": [
      {
        "line": 1,
        "code": "import unittest",
        "explanation": "Imports Python’s standard unit testing module."
      },
      {
        "line": 2,
        "code": "from types import SimpleNamespace",
        "explanation": "Provides a small object with named attributes for fake SDK responses."
      },
      {
        "line": 3,
        "code": "from unittest.mock import Mock, patch",
        "explanation": "Imports tools for recording fake calls and temporarily changing settings."
      },
      {
        "line": 5,
        "code": "from app import answer, request_text",
        "explanation": "Imports the application functions under test."
      }
    ],
    "interview": {
      "question": "What is a mock in testing?",
      "answer": "A mock replaces a dependency and records how our code interacts with it."
    }
  },
  "step:37": {
    "title": "Test the known offline reply",
    "overview": "Start with the behavior we observed in the terminal. Create a test class and compare the deterministic offline answer against the exact expected response string.",
    "lines": [
      {
        "line": 8,
        "code": "class AppTests(unittest.TestCase):",
        "explanation": "Groups related tests in a unittest test case."
      },
      {
        "line": 9,
        "code": "def test_demo_reply(self):",
        "explanation": "Defines a test for the sample prompt."
      },
      {
        "line": 10,
        "code": "self.assertEqual(",
        "explanation": "Compares the actual and expected values."
      },
      {
        "line": 11,
        "code": "answer(\"What is an LLM?\"),",
        "explanation": "Calls the application with the sample input."
      },
      {
        "line": 12,
        "code": "\"An LLM is a large language model that generates text.\",",
        "explanation": "Specifies the exact expected local response."
      },
      {
        "line": 13,
        "code": ")",
        "explanation": "Closes the assertion call."
      }
    ],
    "interview": {
      "question": "What does assertEqual verify?",
      "answer": "It checks that two values are equal and fails the test otherwise."
    }
  },
  "step:38": {
    "title": "Test the generic fallback",
    "overview": "The known example is covered. Verify another prompt with surrounding whitespace so the test confirms both the local fallback behavior and the earlier trimming operation.",
    "lines": [
      {
        "line": 15,
        "code": "def test_demo_fallback(self):",
        "explanation": "Defines another test method for the fallback."
      },
      {
        "line": 16,
        "code": "self.assertEqual(answer(\"  Explain tokens  \"), \"Demo received: Explain tokens\")",
        "explanation": "Checks that trimming and echoing produce the intended string."
      }
    ],
    "interview": {
      "question": "Why include spaces in this test input?",
      "answer": "It proves that surrounding whitespace is removed before the fallback receives the prompt."
    }
  },
  "step:39": {
    "title": "Test empty input validation",
    "overview": "Valid prompts are tested, so write a test for invalid input. Confirm that whitespace-only text raises our expected validation error instead of silently returning a reply.",
    "lines": [
      {
        "line": 18,
        "code": "def test_blank_prompt(self):",
        "explanation": "Defines the validation test method."
      },
      {
        "line": 19,
        "code": "with self.assertRaisesRegex(ValueError, \"Prompt cannot be empty\"):",
        "explanation": "Expects a ValueError containing the specified message."
      },
      {
        "line": 20,
        "code": "answer(\"   \")",
        "explanation": "Passes whitespace-only input to the application."
      }
    ],
    "interview": {
      "question": "What is assertRaisesRegex used for?",
      "answer": "It confirms that a particular exception type is raised with a matching message."
    }
  },
  "step:40": {
    "title": "Set up a fake model client",
    "overview": "We also need to verify how our code talks to a model without spending money or depending on the network. Replace the real client with a mock.",
    "lines": [
      {
        "line": 22,
        "code": "def test_api_request(self):",
        "explanation": "Defines a test for the provider request boundary."
      },
      {
        "line": 23,
        "code": "client = Mock()",
        "explanation": "Creates a fake client that records method calls."
      },
      {
        "line": 24,
        "code": "client.responses.create.return_value = SimpleNamespace(output_text=\"Sample AI text\")",
        "explanation": "Makes its fake API method return controlled sample text."
      },
      {
        "line": 25,
        "code": "self.assertEqual(request_text(client, \"test-model\", \"Hello\"), \"Sample AI text\")",
        "explanation": "Checks that request_text extracts the fake response text."
      }
    ],
    "interview": {
      "question": "Does this mock test generate text using an actual LLM?",
      "answer": "No. It verifies our integration contract with a controlled fake client."
    }
  },
  "step:41": {
    "title": "Verify the request payload",
    "overview": "The fake response was extracted successfully. Check the recorded request arguments to prove that our code forwards the prompt, selected model and output settings exactly once.",
    "lines": [
      {
        "line": 26,
        "code": "client.responses.create.assert_called_once_with(",
        "explanation": "Checks that the fake API method was called exactly once."
      },
      {
        "line": 27,
        "code": "model=\"test-model\",",
        "explanation": "Expects the specific model ID we supplied."
      },
      {
        "line": 28,
        "code": "input=\"Hello\",",
        "explanation": "Expects the original prompt text."
      },
      {
        "line": 29,
        "code": "max_output_tokens=150,",
        "explanation": "Checks the chosen output-token limit."
      },
      {
        "line": 30,
        "code": "store=False,",
        "explanation": "Checks the response storage setting."
      },
      {
        "line": 31,
        "code": ")",
        "explanation": "Closes the request assertion."
      }
    ],
    "interview": {
      "question": "What does assert_called_once_with check?",
      "answer": "It verifies a mock was called exactly once with the expected arguments."
    }
  },
  "step:42": {
    "title": "Test an empty model response",
    "overview": "The request payload works with a fake client. Test a missing text result as well, so our integration cannot accidentally report empty model output as a successful answer.",
    "lines": [
      {
        "line": 33,
        "code": "def test_empty_model_output(self):",
        "explanation": "Defines a test for empty model text."
      },
      {
        "line": 34,
        "code": "client = Mock()",
        "explanation": "Creates a fake API client."
      },
      {
        "line": 35,
        "code": "client.responses.create.return_value = SimpleNamespace(output_text=\" \")",
        "explanation": "Configures its response to contain only whitespace."
      },
      {
        "line": 36,
        "code": "with self.assertRaisesRegex(ValueError, \"no text\"):",
        "explanation": "Expects a meaningful validation error."
      },
      {
        "line": 37,
        "code": "request_text(client, \"test-model\", \"Hello\")",
        "explanation": "Calls the model request function with the fake client."
      }
    ],
    "interview": {
      "question": "Why test an empty model response?",
      "answer": "It protects the program from presenting missing text as a successful reply."
    }
  },
  "step:43": {
    "title": "Test missing live settings",
    "overview": "Lastly, verify the live-mode setup guard independently of your machine environment. Temporarily clear the test process settings and confirm the application stops before connecting to any service.",
    "lines": [
      {
        "line": 39,
        "code": "def test_missing_configuration(self):",
        "explanation": "Defines a test for missing live configuration."
      },
      {
        "line": 40,
        "code": "with patch.dict(\"os.environ\", {}, clear=True):",
        "explanation": "Temporarily clears environment variables and restores them afterward."
      },
      {
        "line": 41,
        "code": "with self.assertRaisesRegex(ValueError, \"OPENAI_API_KEY\"):",
        "explanation": "Expects an error mentioning the required API key."
      },
      {
        "line": 42,
        "code": "answer(\"Hello\", live=True)",
        "explanation": "Attempts the live path with a valid prompt but no configuration."
      }
    ],
    "interview": {
      "question": "Why clear the environment only temporarily?",
      "answer": "It makes the test independent of local credentials and restores the original environment afterward."
    }
  },
  "step:44": {
    "title": "Inspect the test file path",
    "overview": "All test methods are written. Inspect the directory tree before running the suite to confirm that the test file has been saved in the correct location.",
    "lines": [
      {
        "code": "find tests -type f",
        "explanation": "Lists files recursively beneath the tests directory."
      }
    ],
    "interview": {
      "question": "Why does test file placement matter?",
      "answer": "The discovery command needs to find the file in the target directory."
    }
  },
  "step:45": {
    "title": "Run the six automated tests",
    "overview": "The implementation and tests are complete. Run the whole suite using Python’s built-in test runner, which discovers the test methods and reports whether each behavior passes.",
    "lines": [
      {
        "code": "python -m unittest discover -s tests -v",
        "explanation": "Discovers and runs the six unittest cases with verbose output."
      }
    ],
    "interview": {
      "question": "Why are these tests safe to run without an API key?",
      "answer": "They exercise offline behavior, use a fake client, and verify missing configuration without making external requests."
    }
  },
  "intro": {
    "title": "Introduction — send your first prompt",
    "intro": "Imagine a research assistant that answers a question. Before building agents, learn one building block: sending a prompt to a language model and receiving text. Start with a free offline demonstration; switch to a real OpenAI Responses API call only after you understand the flow.",
    "sections": [
      {
        "title": "What happens to your question?",
        "text": "The prompt is your input. Python validates it and chooses an offline demonstration or a real API call. The model generates text only in live mode."
      },
      {
        "title": "Before writing code",
        "text": "No agent, LangChain, or API experience required. Python 3.12 and Bash/Git Bash are enough for the free offline path. A prompt is the text you ask a model; an LLM is a trained text-generating model; a token is a small unit of text. The API client connects to the provider. The optional live path needs uv (or pip), the pinned SDK, your own API key and plain model ID in LLM_MODEL. It can incur charges. The simulator is a static replay, not a Python runner."
      },
      {
        "title": "Learning roadmap",
        "text": "Prepare the directory and check Python. → Create a deterministic offline reply. → Introduce credentials and a real model call. → Run the CLI and validate prompts. → Verify the flow with no-network tests."
      },
      {
        "title": "Quick check",
        "text": "Can you name the input, process and output? Which mode generates actual model text?"
      }
    ],
    "interview": {
      "question": "What is the difference between a prompt and a response?",
      "answer": "A prompt is text you supply to the model; a response is the text returned by the model."
    }
  },
  "step:46": {
    "title": "Your finished prompt application",
    "overview": "You have built a command-line prompt application with a local demonstration and optional API integration. Compare actual offline outcomes and the tested request structure before progressing.",
    "lines": [],
    "interview": {
      "question": "What part of this project calls a real model?",
      "answer": "Only live_answer creates the SDK client and invokes request_text when live mode is explicitly selected."
    }
  },
  "step:47": {
    "title": "Learning and confidence checklist",
    "overview": "The application is complete and the local tests pass. Use this checklist to reflect on which skills you can reproduce without help before continuing to structured output.",
    "lines": [],
    "interview": {
      "question": "What should you understand before adding tools to an LLM application?",
      "answer": "How to supply a prompt, call the model, extract text, validate input, handle errors and test the request interface."
    },
    "review": true
  }
};
