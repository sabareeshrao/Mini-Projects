window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the project repository",
    "overview": "Start inside the shared repository where the existing document grader and its dependent runtime packages live. This benchmark imports the real grader instead of implementing its own parser.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the working directory."
      }
    ],
    "interview": {
      "question": "Why reuse the prior grader?",
      "answer": "We want to measure the actual application behavior, including its response validation."
    }
  },
  "step:2": {
    "title": "Create an independent benchmark project",
    "overview": "Create a separate project to measure relevance classification without changing the prior grader or adaptive graph. Keep benchmark data, model responses and report logic independently reproducible.",
    "lines": [
      {
        "code": "mkdir -p ai-d03-m10-document-grader-precision-recall-benchmark/project",
        "explanation": "Creates the project directory."
      }
    ],
    "interview": {
      "question": "Does the benchmark modify the grader?",
      "answer": "No. It calls its existing public function."
    }
  },
  "step:3": {
    "title": "Enter the project",
    "overview": "Enter the new project before creating files. All dependency paths and subsequent terminal commands refer to this location unless otherwise specified in the project tutorial.",
    "lines": [
      {
        "code": "cd ai-d03-m10-document-grader-precision-recall-benchmark/project",
        "explanation": "Changes the terminal working directory."
      }
    ],
    "interview": {
      "question": "Where do dependency paths resolve?",
      "answer": "Relative to this project."
    }
  },
  "step:4": {
    "title": "Check the Python runtime",
    "overview": "Use the tested Python version shared by the previous agent projects. The existing document grader depends on this runtime and the matching modern LangChain packages.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the runtime version."
      }
    ],
    "interview": {
      "question": "Which Python family does this benchmark use?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check the package manager",
    "overview": "The pinned package manager creates an isolated environment and deterministic dependency lock. It resolves the actual previous lesson packages alongside the new benchmark package and tests.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What does the lock capture?",
      "answer": "Exact dependency versions and paths."
    }
  },
  "step:6": {
    "title": "Create the source package",
    "overview": "Create the source package for independently measured relevance decisions, explicit classification metrics, model selection and report construction. Install it as a Python distribution for repeatable evaluation.",
    "lines": [
      {
        "code": "mkdir -p src/grader_benchmark",
        "explanation": "Creates the required directory."
      }
    ],
    "interview": {
      "question": "Why use a separate installed package?",
      "answer": "It permits a reproducible command and isolates evaluation logic."
    }
  },
  "step:7": {
    "title": "Create evaluation fixtures",
    "overview": "Separate the manually authored reference judgments from independent scripted fixture outputs. Never include the reference labels or explanations in the payload sent to a model.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates the required directory."
      }
    ],
    "interview": {
      "question": "Why separate reference judgments from predictions?",
      "answer": "Including expected labels in model input would leak the answers."
    }
  },
  "step:8": {
    "title": "Create contract tests",
    "overview": "Create automated checks that independently verify the confusion matrix, strict data validation, actual previous grader execution, malformed output coverage and optional model selection boundaries.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the required directory."
      }
    ],
    "interview": {
      "question": "Why verify the expected confusion matrix independently?",
      "answer": "The metric calculation itself can contain mistakes."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package configuration",
    "overview": "Start with empty project metadata. Declare the new package, Python version, existing document grader and its actual local dependencies without duplicating their source in this benchmark.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which file declares the package?",
      "answer": "pyproject.toml."
    }
  },
  "step:10": {
    "title": "Pin package build tools",
    "overview": "Use the same tested setuptools version as the previous projects. A matching build tool reduces unrelated changes while the benchmark focuses on measuring relevance classifications.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Introduces build settings."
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
      "question": "Which build backend creates the package?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:11": {
    "title": "Declare distribution and runtime",
    "overview": "Give the project its own distribution name and version. Require Python three point twelve and pin the actual earlier document grader and supporting model SDK interface.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "code": "name = \"document-grader-benchmark\"",
        "explanation": "Names the benchmark package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets the version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Constrains the Python runtime."
      },
      {
        "code": "dependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]",
        "explanation": "Imports actual grader and adapter dependencies."
      }
    ],
    "interview": {
      "question": "Which dependency owns relevance response validation?",
      "answer": "document-grader."
    }
  },
  "step:12": {
    "title": "Resolve real sibling packages",
    "overview": "Declare repository relative paths for the dependencies. The previous grader already resolves retrieval and structured output transitively, so use those actual implementations rather than duplicating code.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local source mappings."
      },
      {
        "code": "document-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}",
        "explanation": "Uses the actual Day 03 grader."
      },
      {
        "code": "switchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}",
        "explanation": "Uses the actual switchable backend adapter."
      }
    ],
    "interview": {
      "question": "Why reference sibling packages?",
      "answer": "Their real implementation is the system under evaluation."
    }
  },
  "step:13": {
    "title": "Expose CLI and test dependency",
    "overview": "Install a named console command and discover source packages under the usual directory. Pin pytest so the metric and operational relevance checks are reproducible in automation.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Declares console entry points."
      },
      {
        "code": "benchmark-grader = \"grader_benchmark.cli:main\"",
        "explanation": "Registers the benchmark command."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts Python package discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Finds source packages."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependencies."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "How can a learner run the benchmark?",
      "answer": "uv run --locked benchmark-grader."
    }
  },
  "file:src/grader_benchmark/__init__.py": {
    "title": "Create the Python package",
    "overview": "Add the importable package initializer before implementing reference data and metrics. Its separate version identifies the installed evaluation project independently of the existing relevance grader.",
    "lines": [
      {
        "code": "touch src/grader_benchmark/__init__.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What marks this directory as a Python package?",
      "answer": "The __init__.py file."
    }
  },
  "step:15": {
    "title": "Set the benchmark version",
    "overview": "Expose the benchmark package version for downstream users and installation checks. Evaluation scores are separate data and must never be encoded directly into package version metadata.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Declares the benchmark version."
      }
    ],
    "interview": {
      "question": "Where should the evaluation scores be computed?",
      "answer": "In the metric and benchmark execution modules."
    }
  },
  "file:fixtures/gold.jsonl": {
    "title": "Create independent reference judgments",
    "overview": "Author forty synthetic question and passage pairs with explicit relevance judgments and explanations. These are assistant-authored provisional reference judgments requiring human review, not a human-labeled benchmark.",
    "lines": [
      {
        "code": "touch fixtures/gold.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Are these forty judgments human verified?",
      "answer": "No. They are manually authored by the assistant and require human review."
    }
  },
  "step:17": {
    "title": "Label question 1: What does a cache store in memory",
    "overview": "Author four independent judgments for this question: What does a cache store in memory? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}",
        "explanation": "Relevant: Directly identifies the stored data."
      },
      {
        "code": "{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}",
        "explanation": "Irrelevant: Describes eviction rather than what is stored."
      },
      {
        "code": "{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}",
        "explanation": "Relevant: Paraphrases what is retained."
      },
      {
        "code": "{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}",
        "explanation": "Irrelevant: Describes a different structure."
      }
    ],
    "interview": {
      "question": "Why is pair P04 marked false?",
      "answer": "Describes a different structure."
    }
  },
  "step:18": {
    "title": "Label question 2: How does an embedding represent text",
    "overview": "Author four independent judgments for this question: How does an embedding represent text? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}",
        "explanation": "Irrelevant: Version recording does not explain representation."
      },
      {
        "code": "{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}",
        "explanation": "Relevant: Direct numerical representation."
      },
      {
        "code": "{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}",
        "explanation": "Relevant: Equivalent semantic vector description."
      },
      {
        "code": "{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}",
        "explanation": "Irrelevant: Search return values are not text representation."
      }
    ],
    "interview": {
      "question": "Why is pair P08 marked false?",
      "answer": "Search return values are not text representation."
    }
  },
  "step:19": {
    "title": "Label question 3: Why must the query embedding use the same model as the index",
    "overview": "Author four independent judgments for this question: Why must the query embedding use the same model as the index? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}",
        "explanation": "Relevant: Explains the comparable geometry."
      },
      {
        "code": "{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}",
        "explanation": "Irrelevant: Generation model is unrelated to embedding compatibility."
      },
      {
        "code": "{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}",
        "explanation": "Relevant: Explains prevention of incompatible vector comparisons."
      },
      {
        "code": "{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}",
        "explanation": "Irrelevant: Does not explain model compatibility."
      }
    ],
    "interview": {
      "question": "Why is pair P12 marked false?",
      "answer": "Does not explain model compatibility."
    }
  },
  "step:20": {
    "title": "Label question 4: How does a page reference identify the origin of a retrieved passage",
    "overview": "Author four independent judgments for this question: How does a page reference identify the origin of a retrieved passage? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}",
        "explanation": "Irrelevant: Unrelated use of page and cache."
      },
      {
        "code": "{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}",
        "explanation": "Relevant: Identifies document and location."
      },
      {
        "code": "{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}",
        "explanation": "Relevant: Explains provenance carried with the passage."
      },
      {
        "code": "{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}",
        "explanation": "Irrelevant: Formatting does not identify the source."
      }
    ],
    "interview": {
      "question": "Why is pair P16 marked false?",
      "answer": "Formatting does not identify the source."
    }
  },
  "step:21": {
    "title": "Label question 5: How does vector search choose similar documents",
    "overview": "Author four independent judgments for this question: How does vector search choose similar documents? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}",
        "explanation": "Relevant: Describes similarity ranking."
      },
      {
        "code": "{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}",
        "explanation": "Irrelevant: Storage is unrelated to ranking."
      },
      {
        "code": "{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}",
        "explanation": "Relevant: Paraphrases nearest-neighbor selection."
      },
      {
        "code": "{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}",
        "explanation": "Irrelevant: Identifiers alone do not select similar documents."
      }
    ],
    "interview": {
      "question": "Why is pair P20 marked false?",
      "answer": "Identifiers alone do not select similar documents."
    }
  },
  "step:22": {
    "title": "Label question 6: How do backup copies help recover accidentally deleted data",
    "overview": "Author four independent judgments for this question: How do backup copies help recover accidentally deleted data? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}",
        "explanation": "Irrelevant: Encryption does not explain recovery."
      },
      {
        "code": "{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}",
        "explanation": "Relevant: Direct recovery procedure."
      },
      {
        "code": "{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}",
        "explanation": "Irrelevant: Unrelated recovery mechanism."
      },
      {
        "code": "{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}",
        "explanation": "Relevant: Explains recovery using retained versions."
      }
    ],
    "interview": {
      "question": "Why is pair P24 marked true?",
      "answer": "Explains recovery using retained versions."
    }
  },
  "step:23": {
    "title": "Label question 7: When should a factual RAG agent refuse to answer",
    "overview": "Author four independent judgments for this question: When should a factual RAG agent refuse to answer? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}",
        "explanation": "Relevant: States the evidence condition."
      },
      {
        "code": "{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}",
        "explanation": "Irrelevant: Routing alone does not define refusal."
      },
      {
        "code": "{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}",
        "explanation": "Relevant: Paraphrases evidence-based refusal."
      },
      {
        "code": "{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}",
        "explanation": "Irrelevant: Describes possible subject matter, not refusal criteria."
      }
    ],
    "interview": {
      "question": "Why is pair P28 marked false?",
      "answer": "Describes possible subject matter, not refusal criteria."
    }
  },
  "step:24": {
    "title": "Label question 8: When may an agent send a query to web search",
    "overview": "Author four independent judgments for this question: When may an agent send a query to web search? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P29\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\", \"relevant\": true, \"reason\": \"Clarifies the recommendation is insufficient.\"}",
        "explanation": "Relevant: Clarifies the recommendation is insufficient."
      },
      {
        "code": "{\"id\": \"P30\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search result may contain a title and URL.\", \"relevant\": false, \"reason\": \"Describes response fields.\"}",
        "explanation": "Irrelevant: Describes response fields."
      },
      {
        "code": "{\"id\": \"P31\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\", \"relevant\": true, \"reason\": \"States authorization and sanitization conditions.\"}",
        "explanation": "Relevant: States authorization and sanitization conditions."
      },
      {
        "code": "{\"id\": \"P32\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"The agent can always retrieve passages from its local index.\", \"relevant\": false, \"reason\": \"Local retrieval does not authorize web search.\"}",
        "explanation": "Irrelevant: Local retrieval does not authorize web search."
      }
    ],
    "interview": {
      "question": "Why is pair P32 marked false?",
      "answer": "Local retrieval does not authorize web search."
    }
  },
  "step:25": {
    "title": "Label question 9: How does a relevance grader differ from grounding",
    "overview": "Author four independent judgments for this question: How does a relevance grader differ from grounding? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P33\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader judges whether a passage helps answer the question; grounding checks whether an answer's claims have evidence.\", \"relevant\": true, \"reason\": \"Direct comparison.\"}",
        "explanation": "Relevant: Direct comparison."
      },
      {
        "code": "{\"id\": \"P34\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader may receive four passages in one request.\", \"relevant\": false, \"reason\": \"Batching does not distinguish the concepts.\"}",
        "explanation": "Irrelevant: Batching does not distinguish the concepts."
      },
      {
        "code": "{\"id\": \"P35\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\", \"relevant\": true, \"reason\": \"Explains different objects of judgment.\"}",
        "explanation": "Relevant: Explains different objects of judgment."
      },
      {
        "code": "{\"id\": \"P36\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"An embedding vector is used for retrieval.\", \"relevant\": false, \"reason\": \"Does not compare relevance and grounding.\"}",
        "explanation": "Irrelevant: Does not compare relevance and grounding."
      }
    ],
    "interview": {
      "question": "Why is pair P36 marked false?",
      "answer": "Does not compare relevance and grounding."
    }
  },
  "step:26": {
    "title": "Label question 10: What should a RAG usefulness judge evaluate",
    "overview": "Author four independent judgments for this question: What should a RAG usefulness judge evaluate? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification.",
    "lines": [
      {
        "code": "{\"id\": \"P37\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"The judge can record elapsed milliseconds for an answer.\", \"relevant\": false, \"reason\": \"Latency does not measure task fulfillment.\"}",
        "explanation": "Irrelevant: Latency does not measure task fulfillment."
      },
      {
        "code": "{\"id\": \"P38\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\", \"relevant\": true, \"reason\": \"Defines usefulness by task fulfillment.\"}",
        "explanation": "Relevant: Defines usefulness by task fulfillment."
      },
      {
        "code": "{\"id\": \"P39\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"Grounding alone checks whether the facts are supported by the source.\", \"relevant\": false, \"reason\": \"Does not specify the usefulness criteria.\"}",
        "explanation": "Irrelevant: Does not specify the usefulness criteria."
      },
      {
        "code": "{\"id\": \"P40\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\", \"relevant\": true, \"reason\": \"Explains completeness and original intent.\"}",
        "explanation": "Relevant: Explains completeness and original intent."
      }
    ],
    "interview": {
      "question": "Why is pair P40 marked true?",
      "answer": "Explains completeness and original intent."
    }
  },
  "file:fixtures/predictions.jsonl": {
    "title": "Create separate controlled predictions",
    "overview": "Write a fixed prediction file that intentionally differs from the reference labels. Its expected confusion matrix is independently chosen and verifies arithmetic instead of claiming model accuracy.",
    "lines": [
      {
        "code": "touch fixtures/predictions.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Does the scripted fixture measure semantic inference?",
      "answer": "No. It checks the measurement pipeline."
    }
  },
  "step:28": {
    "title": "Write controlled predictions 01–08",
    "overview": "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report.",
    "lines": [
      {
        "code": "{\"id\": \"P01\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P01."
      },
      {
        "code": "{\"id\": \"P02\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P02."
      },
      {
        "code": "{\"id\": \"P03\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P03."
      },
      {
        "code": "{\"id\": \"P04\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P04."
      },
      {
        "code": "{\"id\": \"P05\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P05."
      },
      {
        "code": "{\"id\": \"P06\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P06."
      },
      {
        "code": "{\"id\": \"P07\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P07."
      },
      {
        "code": "{\"id\": \"P08\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P08."
      }
    ],
    "interview": {
      "question": "What prediction is scripted for P01?",
      "answer": "true."
    }
  },
  "step:29": {
    "title": "Write controlled predictions 09–16",
    "overview": "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report.",
    "lines": [
      {
        "code": "{\"id\": \"P09\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P09."
      },
      {
        "code": "{\"id\": \"P10\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P10."
      },
      {
        "code": "{\"id\": \"P11\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P11."
      },
      {
        "code": "{\"id\": \"P12\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P12."
      },
      {
        "code": "{\"id\": \"P13\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P13."
      },
      {
        "code": "{\"id\": \"P14\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P14."
      },
      {
        "code": "{\"id\": \"P15\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P15."
      },
      {
        "code": "{\"id\": \"P16\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P16."
      }
    ],
    "interview": {
      "question": "What prediction is scripted for P09?",
      "answer": "true."
    }
  },
  "step:30": {
    "title": "Write controlled predictions 17–24",
    "overview": "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report.",
    "lines": [
      {
        "code": "{\"id\": \"P17\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P17."
      },
      {
        "code": "{\"id\": \"P18\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P18."
      },
      {
        "code": "{\"id\": \"P19\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P19."
      },
      {
        "code": "{\"id\": \"P20\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P20."
      },
      {
        "code": "{\"id\": \"P21\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P21."
      },
      {
        "code": "{\"id\": \"P22\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P22."
      },
      {
        "code": "{\"id\": \"P23\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P23."
      },
      {
        "code": "{\"id\": \"P24\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P24."
      }
    ],
    "interview": {
      "question": "What prediction is scripted for P17?",
      "answer": "true."
    }
  },
  "step:31": {
    "title": "Write controlled predictions 25–32",
    "overview": "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report.",
    "lines": [
      {
        "code": "{\"id\": \"P25\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P25."
      },
      {
        "code": "{\"id\": \"P26\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P26."
      },
      {
        "code": "{\"id\": \"P27\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P27."
      },
      {
        "code": "{\"id\": \"P28\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P28."
      },
      {
        "code": "{\"id\": \"P29\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P29."
      },
      {
        "code": "{\"id\": \"P30\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P30."
      },
      {
        "code": "{\"id\": \"P31\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P31."
      },
      {
        "code": "{\"id\": \"P32\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P32."
      }
    ],
    "interview": {
      "question": "What prediction is scripted for P25?",
      "answer": "true."
    }
  },
  "step:32": {
    "title": "Write controlled predictions 33–40",
    "overview": "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report.",
    "lines": [
      {
        "code": "{\"id\": \"P33\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P33."
      },
      {
        "code": "{\"id\": \"P34\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P34."
      },
      {
        "code": "{\"id\": \"P35\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P35."
      },
      {
        "code": "{\"id\": \"P36\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P36."
      },
      {
        "code": "{\"id\": \"P37\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P37."
      },
      {
        "code": "{\"id\": \"P38\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P38."
      },
      {
        "code": "{\"id\": \"P39\", \"predicted\": true}",
        "explanation": "Fixture predicts true for P39."
      },
      {
        "code": "{\"id\": \"P40\", \"predicted\": false}",
        "explanation": "Fixture predicts false for P40."
      }
    ],
    "interview": {
      "question": "What prediction is scripted for P33?",
      "answer": "true."
    }
  },
  "file:src/grader_benchmark/schema.py": {
    "title": "Create strict evaluation records",
    "overview": "Define the independent reference and prediction formats before computing metrics. Reject unknown fields, wrong types, duplicate identifiers and incomplete pair sets rather than silently calculating on misaligned rows.",
    "lines": [
      {
        "code": "touch src/grader_benchmark/schema.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why reject string booleans?",
      "answer": "A nonempty string such as \"false\" is truthy in Python."
    }
  },
  "step:34": {
    "title": "Import typed validation and JSON parsing",
    "overview": "Use the earlier grader duplicate-key validator and its strict grade record as building blocks. The reference record additionally contains a synthetic question, passage and labeling explanation.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON parsing."
      },
      {
        "code": "from collections import Counter",
        "explanation": "Imports group counting."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "code": "from pydantic import BaseModel, ConfigDict, Field",
        "explanation": "Imports strict typed record tools."
      },
      {
        "code": "from document_grader.validation import unique_keys",
        "explanation": "Reuses actual duplicate-key validation."
      }
    ],
    "interview": {
      "question": "Why import unique_keys?",
      "answer": "JSON duplicate fields must not silently replace earlier values."
    }
  },
  "step:35": {
    "title": "Define a strict labeled pair",
    "overview": "Reference entries represent independent pair judgments, with bounded text and boolean labels. The labeling explanation is retained for error analysis, not for the prompt that evaluates relevance.",
    "lines": [
      {
        "code": "class Pair(BaseModel):",
        "explanation": "Defines a reference data record."
      },
      {
        "code": "model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)",
        "explanation": "Requires exact field types and rejects extra keys."
      },
      {
        "code": "id: str = Field(pattern=r\"^P[0-9]{2}$\")",
        "explanation": "Validates stable pair identifiers."
      },
      {
        "code": "question: str = Field(min_length=1, max_length=4000)",
        "explanation": "Bounds question length."
      },
      {
        "code": "chunk: str = Field(min_length=1, max_length=4000)",
        "explanation": "Bounds passage length."
      },
      {
        "code": "relevant: bool",
        "explanation": "Requires a real boolean."
      },
      {
        "code": "reason: str = Field(min_length=1)",
        "explanation": "Requires a labeling rationale."
      }
    ],
    "interview": {
      "question": "Which fields must stay outside the model prompt?",
      "answer": "relevant and reason."
    }
  },
  "step:36": {
    "title": "Define a strict fixture decision",
    "overview": "Keep the independent prediction fixture deliberately smaller than the reference dataset. It contains just the stable pair ID and a real boolean that simulates a returned decision.",
    "lines": [
      {
        "code": "class Prediction(BaseModel):",
        "explanation": "Defines the independent prediction type."
      },
      {
        "code": "model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)",
        "explanation": "Enforces strict immutable fields."
      },
      {
        "code": "id: str = Field(pattern=r\"^P[0-9]{2}$\")",
        "explanation": "Checks the pair identifier."
      },
      {
        "code": "predicted: bool",
        "explanation": "Requires the separate predicted boolean."
      }
    ],
    "interview": {
      "question": "Can the prediction fixture contain the reference explanation?",
      "answer": "No. Unknown fields are rejected."
    }
  },
  "step:37": {
    "title": "Parse every record and reject repeated identifiers",
    "overview": "Read JSON lines independently with duplicate-key rejection. Validate each row before computing anything, then make sure an identifier cannot appear twice and silently overwrite a prior judgment.",
    "lines": [
      {
        "code": "def read_rows(path: Path, schema):",
        "explanation": "Defines a shared typed loader."
      },
      {
        "code": "rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))",
        "explanation": "Parses JSON with duplicate field detection."
      },
      {
        "code": "for line in path.read_text(encoding=\"utf-8\").splitlines() if line.strip()]",
        "explanation": "Reads all nonblank lines."
      },
      {
        "code": "if len({row.id for row in rows}) != len(rows):",
        "explanation": "Checks identifier uniqueness."
      },
      {
        "code": "raise ValueError(\"Duplicate pair ID.\")",
        "explanation": "Rejects duplicate IDs."
      },
      {
        "code": "return rows",
        "explanation": "Returns validated rows."
      }
    ],
    "interview": {
      "question": "Why not simply insert all rows into a dictionary?",
      "answer": "Duplicate IDs could silently overwrite earlier rows."
    }
  },
  "step:38": {
    "title": "Enforce the forty-pair evaluation contract",
    "overview": "Require all forty stable pair identifiers and ten questions with four passages each. Reject repeated passage text within a question and ensure the reference set contains both classes.",
    "lines": [
      {
        "code": "def load_gold(path: Path) -> list[Pair]:",
        "explanation": "Defines the reference loader."
      },
      {
        "code": "rows = read_rows(path, Pair)",
        "explanation": "Validates every reference entry."
      },
      {
        "code": "groups = Counter(row.question for row in rows)",
        "explanation": "Counts passages per question."
      },
      {
        "code": "if {row.id for row in rows} != {f\"P{i:02d}\" for i in range(1, 41)} or sorted(groups.values()) != [4]*10:",
        "explanation": "Requires exact IDs and question batch sizes."
      },
      {
        "code": "raise ValueError(\"Expected forty unique pairs in ten four-passage questions.\")",
        "explanation": "Rejects incomplete or mismatched suites."
      },
      {
        "code": "if len({(r.question, r.chunk) for r in rows}) != 40 or sum(r.relevant for r in rows) != 20:",
        "explanation": "Checks distinct pairs and label balance."
      },
      {
        "code": "raise ValueError(\"Expected unique passages and twenty positive labels.\")",
        "explanation": "Rejects duplicates or wrong balance."
      },
      {
        "code": "return rows",
        "explanation": "Returns reference rows."
      }
    ],
    "interview": {
      "question": "Why require a stable population?",
      "answer": "Scores must be comparable across configurations on the same forty pairs."
    }
  },
  "step:39": {
    "title": "Require a perfectly aligned fixture prediction set",
    "overview": "Load the independent predictions and check the exact reference identifier set. The benchmark joins decisions by identifier rather than assuming that files share the same row ordering.",
    "lines": [
      {
        "code": "def load_predictions(path: Path, ids: set[str]) -> dict[str, bool]:",
        "explanation": "Defines the prediction loader."
      },
      {
        "code": "rows = read_rows(path, Prediction)",
        "explanation": "Validates strict prediction rows."
      },
      {
        "code": "result = {r.id: r.predicted for r in rows}",
        "explanation": "Maps IDs to independent booleans."
      },
      {
        "code": "if result.keys() != ids:",
        "explanation": "Compares complete identifier sets."
      },
      {
        "code": "raise ValueError(\"Prediction IDs must exactly match reference IDs.\")",
        "explanation": "Rejects missing and unknown IDs."
      },
      {
        "code": "return result",
        "explanation": "Returns aligned decisions."
      }
    ],
    "interview": {
      "question": "Does the prediction file need identical row order?",
      "answer": "No. It is joined by exact ID."
    }
  },
  "file:src/grader_benchmark/metrics.py": {
    "title": "Create independent binary metric calculations",
    "overview": "The earlier evaluation metrics prerequisite is not yet implemented in this repository. Calculate the required confusion counts locally and test known results with explicit denominator behavior.",
    "lines": [
      {
        "code": "touch src/grader_benchmark/metrics.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is the confusion matrix?",
      "answer": "Counts of true positives, false positives, false negatives and true negatives."
    }
  },
  "step:41": {
    "title": "Validate inputs and compute all four confusion cells",
    "overview": "Join predictions to expected labels by stable pair ID. Count each mutually exclusive outcome explicitly and require full coverage before deriving precision, recall and harmonic mean.",
    "lines": [
      {
        "code": "def confusion(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:",
        "explanation": "Defines paired binary confusion computation."
      },
      {
        "code": "if expected.keys() != predicted.keys() or any(type(v) is not bool for v in [*expected.values(), *predicted.values()]):",
        "explanation": "Rejects mismatched IDs and non-boolean values."
      },
      {
        "code": "raise ValueError(\"Expected matching IDs and strict booleans.\")",
        "explanation": "Raises explicit contract error."
      },
      {
        "code": "tp = sum(expected[k] and predicted[k] for k in expected)",
        "explanation": "Counts relevant passages retained."
      },
      {
        "code": "fp = sum(not expected[k] and predicted[k] for k in expected)",
        "explanation": "Counts distractors wrongly retained."
      },
      {
        "code": "fn = sum(expected[k] and not predicted[k] for k in expected)",
        "explanation": "Counts relevant passages wrongly rejected."
      },
      {
        "code": "tn = sum(not expected[k] and not predicted[k] for k in expected)",
        "explanation": "Counts distractors correctly rejected."
      },
      {
        "code": "return dict(tp=tp, fp=fp, fn=fn, tn=tn)",
        "explanation": "Returns all four cells."
      }
    ],
    "interview": {
      "question": "Which mistake can discard evidence needed for a correct answer?",
      "answer": "A false negative."
    }
  },
  "step:42": {
    "title": "Compute precision recall and F1 with undefined ratios",
    "overview": "Precision asks how many retained passages are relevant; recall asks how many relevant passages survive. Compute F1 directly from counts and return null for undefined denominators.",
    "lines": [
      {
        "code": "def ratio(numerator: int, denominator: int) -> float | None:",
        "explanation": "Defines explicit division semantics."
      },
      {
        "code": "return numerator / denominator if denominator else None",
        "explanation": "Returns null when undefined."
      },
      {
        "code": "def metrics(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:",
        "explanation": "Defines the metrics entry point."
      },
      {
        "code": "counts = confusion(expected, predicted)",
        "explanation": "Computes all confusion cells first."
      },
      {
        "code": "tp, fp, fn = (counts[k] for k in (\"tp\", \"fp\", \"fn\"))",
        "explanation": "Extracts required numerator counts."
      },
      {
        "code": "return dict(**counts, precision=ratio(tp, tp+fp), recall=ratio(tp, tp+fn),",
        "explanation": "Computes precision and recall."
      },
      {
        "code": "f1=ratio(2*tp, 2*tp+fp+fn), accuracy=ratio(tp+counts[\"tn\"], len(expected)))",
        "explanation": "Computes F1 and accuracy."
      }
    ],
    "interview": {
      "question": "What is precision if no passages are predicted relevant?",
      "answer": "Undefined; this report represents it as null."
    }
  },
  "file:src/grader_benchmark/benchmark.py": {
    "title": "Create the real grader evaluation runner",
    "overview": "The benchmark measures relevance only, so fixed passages replace vector retrieval while the actual earlier grader remains unchanged. Build typed retrieval-shaped input without exposing label metadata.",
    "lines": [
      {
        "code": "touch src/grader_benchmark/benchmark.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Is this a retrieval recall benchmark?",
      "answer": "No. It evaluates the grader on fixed question/passage pairs."
    }
  },
  "step:44": {
    "title": "Import the real grader and input contracts",
    "overview": "Bring in the actual upstream grader, typed hit and search response classes, and real adapter interface. Group the reference questions and calculate a stable content fingerprint.",
    "lines": [
      {
        "code": "from collections import defaultdict",
        "explanation": "Imports question grouping."
      },
      {
        "code": "import hashlib",
        "explanation": "Imports stable content fingerprinting."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON encoding."
      },
      {
        "code": "from document_grader.grader import grade_documents",
        "explanation": "Imports actual relevance operation."
      },
      {
        "code": "from local_retrieval.retrieval import Hit, SearchReply",
        "explanation": "Imports actual retrieval-shaped input."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports actual model adapter."
      },
      {
        "code": "from .schema import Pair",
        "explanation": "Imports labeled pair record."
      },
      {
        "code": "from .metrics import metrics",
        "explanation": "Imports binary metrics."
      }
    ],
    "interview": {
      "question": "What actual function is under test?",
      "answer": "document_grader.grader.grade_documents."
    }
  },
  "step:45": {
    "title": "Create grouped passages without leaking labels",
    "overview": "Group reference records by the original exact question and compute the input fingerprint from only ID, question and passage text. Reference judgments never enter the inference input.",
    "lines": [
      {
        "code": "def evaluate(rows: list[Pair], adapter: Adapter) -> dict:",
        "explanation": "Defines the benchmark runner."
      },
      {
        "code": "grouped = defaultdict(list)",
        "explanation": "Groups rows by question."
      },
      {
        "code": "payload = [(r.id, r.question, r.chunk) for r in rows]",
        "explanation": "Projects only inference inputs."
      },
      {
        "code": "fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()",
        "explanation": "Hashes the exact unlabeled input."
      },
      {
        "code": "for row in rows:",
        "explanation": "Iterates each validated reference row."
      },
      {
        "code": "grouped[row.question].append(row)",
        "explanation": "Collects matching question passages."
      },
      {
        "code": "decisions, calls, issues = {}, 0, 0",
        "explanation": "Initializes decisions and attempt counters."
      }
    ],
    "interview": {
      "question": "Are reference judgments included in the input fingerprint?",
      "answer": "No. Only the inference input fields are hashed."
    }
  },
  "step:46": {
    "title": "Run the actual batch grader once per question",
    "overview": "Create four fixed synthetic retrieval hits with the actual typed interface. The synthetic metadata deliberately identifies fixed inputs rather than claiming a vector search was executed.",
    "lines": [
      {
        "code": "for question, batch in grouped.items():",
        "explanation": "Iterates each question batch."
      },
      {
        "code": "hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)",
        "explanation": "Constructs actual typed hits without labels."
      },
      {
        "code": "search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)",
        "explanation": "Declares fixed-passage metadata."
      },
      {
        "code": "result = grade_documents(adapter, question, search)",
        "explanation": "Calls the actual batch relevance grader."
      },
      {
        "code": "decisions.update({g.id: g for g in result.grades})",
        "explanation": "Joins validated decisions by pair ID."
      },
      {
        "code": "calls += result.model_calls",
        "explanation": "Counts actual attempted grader calls."
      },
      {
        "code": "issues += len(result.issues)",
        "explanation": "Counts upstream validation issues."
      }
    ],
    "interview": {
      "question": "Why does the benchmark use four hits per model request?",
      "answer": "Each question has four fixed chunks, within the upstream six-hit limit."
    }
  },
  "step:47": {
    "title": "Collect per-pair decisions and operational failures",
    "overview": "Create a detailed row for every pair after inference. The prior grader fails closed for invalid or missing decisions, so separately track validity and the resulting binary outcome.",
    "lines": [
      {
        "code": "expected = {r.id: r.relevant for r in rows}",
        "explanation": "Projects reference labels after inference."
      },
      {
        "code": "predicted = {k: g.relevant for k, g in decisions.items()}",
        "explanation": "Projects actual operational decisions."
      },
      {
        "code": "scores = metrics(expected, predicted)",
        "explanation": "Computes aligned metrics."
      },
      {
        "code": "details = []",
        "explanation": "Prepares detailed audit rows."
      },
      {
        "code": "for r in rows:",
        "explanation": "Visits every reference pair."
      },
      {
        "code": "g = decisions[r.id]",
        "explanation": "Looks up the actual validated decision."
      },
      {
        "code": "outcome = (\"tp\" if g.relevant else \"fn\") if r.relevant else (\"fp\" if g.relevant else \"tn\")",
        "explanation": "Determines its confusion cell."
      },
      {
        "code": "details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))",
        "explanation": "Records expected, predicted, decision status and outcome."
      }
    ],
    "interview": {
      "question": "Can an invalid response be counted as a true negative?",
      "answer": "Operationally yes; validity coverage exposes that fallback separately."
    }
  },
  "step:48": {
    "title": "Expose concrete error examples and validity coverage",
    "overview": "Build an error review containing the source passage, original question and reference rationale for each incorrect decision. Separately count accepted decisions so failed parsing cannot masquerade as accuracy.",
    "lines": [
      {
        "code": "errors = [dict(**d, question=r.question, chunk=r.chunk, reason=r.reason)",
        "explanation": "Builds review rows with full reference context."
      },
      {
        "code": "for r, d in zip(rows, details) if d[\"outcome\"] in (\"fp\", \"fn\")]",
        "explanation": "Keeps both false-positive and false-negative examples."
      },
      {
        "code": "accepted = sum(d[\"status\"] == \"accepted\" for d in details)",
        "explanation": "Counts accepted upstream decisions."
      },
      {
        "code": "privacy = \"non_private_api\" if adapter.settings.backend == \"api\" else \"local_only\"",
        "explanation": "Marks API runs explicitly non-private."
      },
      {
        "code": "return dict(mode=adapter.mode, backend=adapter.settings.backend, model=adapter.settings.model,",
        "explanation": "Starts the provenance-aware report."
      },
      {
        "code": "privacy=privacy, label_origin=\"assistant_authored_provisional_human_review_pending\",",
        "explanation": "Qualifies the assistant-authored reference labels."
      },
      {
        "code": "pair_count=len(rows), batches=len(grouped), model_calls=calls, input_sha256=fingerprint,",
        "explanation": "Reports population, batch count, attempts and input hash."
      }
    ],
    "interview": {
      "question": "Why retain the wrong chunks in the error review?",
      "answer": "It lets reviewers distinguish topical overlap, paraphrase and other failure patterns."
    }
  },
  "step:49": {
    "title": "Report coverage and verify all decisions were accepted",
    "overview": "Finish the report with validation issue counts, decision coverage, metrics and every pair. A complete valid decision set is required before interpreting the scores as model performance.",
    "lines": [
      {
        "code": "valid_predictions=accepted, invalid_predictions=len(rows)-accepted,",
        "explanation": "Reports accepted and rejected decision counts."
      },
      {
        "code": "decision_coverage=accepted/len(rows) if rows else None,",
        "explanation": "Computes valid decision coverage."
      },
      {
        "code": "validation_issues=issues, complete=accepted==len(rows), metrics=scores,",
        "explanation": "Marks completeness and includes measured metrics."
      },
      {
        "code": "rows=details, errors=errors)",
        "explanation": "Preserves the entire audit and error examples."
      }
    ],
    "interview": {
      "question": "Should a report with zero accepted decisions establish model quality?",
      "answer": "No. It is an operational fallback report, not valid model performance."
    }
  },
  "file:src/grader_benchmark/clients.py": {
    "title": "Create independent benchmark model choices",
    "overview": "Provide a controlled fixture client and an actual deterministic lexical baseline. Both pass through the earlier adapter and grade parser; optional live models use genuine SDKs.",
    "lines": [
      {
        "code": "touch src/grader_benchmark/clients.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "How does the lexical baseline differ from the fixture?",
      "answer": "It computes predictions from question and passage text rather than replaying saved decisions."
    }
  },
  "step:51": {
    "title": "Import actual SDK and tokenizer tools",
    "overview": "The benchmark uses the previous adapter with independent client implementations. Import the real Ollama and OpenAI clients so optional live experiments can run through the same grade pipeline.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON encoding."
      },
      {
        "code": "import re",
        "explanation": "Imports word matching."
      },
      {
        "code": "from langchain_core.messages import AIMessage",
        "explanation": "Imports actual SDK message type."
      },
      {
        "code": "from langchain_ollama import ChatOllama",
        "explanation": "Imports real local SDK."
      },
      {
        "code": "from langchain_openai import ChatOpenAI",
        "explanation": "Imports real API SDK."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports earlier adapter."
      },
      {
        "code": "from switchable_llm.config import Settings, load_settings",
        "explanation": "Imports prior backend configuration."
      }
    ],
    "interview": {
      "question": "What transports live Ollama requests?",
      "answer": "The real ChatOllama SDK."
    }
  },
  "step:52": {
    "title": "Parse actual prior grader payloads safely",
    "overview": "The fixture and baseline inspect only the prior grader input payload. Returning the actual JSON response format exercises the previous model adapter and strict relevance output parser.",
    "lines": [
      {
        "code": "def payload(messages):",
        "explanation": "Defines inference payload extraction."
      },
      {
        "code": "return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])",
        "explanation": "Reads only JSON after the actual prompt separator."
      },
      {
        "code": "def response(grades):",
        "explanation": "Defines the response helper."
      },
      {
        "code": "return AIMessage(content=json.dumps(dict(grades=grades)))",
        "explanation": "Returns actual SDK message with grade envelope."
      }
    ],
    "interview": {
      "question": "What envelope must the earlier parser receive?",
      "answer": "A JSON object containing the grades array."
    }
  },
  "step:53": {
    "title": "Replay controlled predictions independently of gold",
    "overview": "The fixed responses are deliberately not inferred from the gold labels at runtime. Record every sent question and document list so tests can confirm that no answer leaks.",
    "lines": [
      {
        "code": "class FixtureClient:",
        "explanation": "Defines the controlled fixture client."
      },
      {
        "code": "def __init__(self, predictions):",
        "explanation": "Receives independent decision mapping."
      },
      {
        "code": "self.predictions, self.requests = predictions, []",
        "explanation": "Stores decisions and an inspection queue."
      },
      {
        "code": "def invoke(self, messages):",
        "explanation": "Implements SDK-compatible invocation."
      },
      {
        "code": "p = payload(messages)",
        "explanation": "Reads the actual payload."
      },
      {
        "code": "self.requests.append(p)",
        "explanation": "Records the unlabeled payload."
      },
      {
        "code": "return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])",
        "explanation": "Returns only requested pair predictions."
      }
    ],
    "interview": {
      "question": "What provides the fixture decisions?",
      "answer": "The separate predictions JSONL file."
    }
  },
  "step:54": {
    "title": "Define a transparent lexical baseline",
    "overview": "Remove common question and grammar words then measure exact overlap of remaining query terms with passage terms. This local heuristic is deliberately simple and is not trained inference.",
    "lines": [
      {
        "code": "STOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())",
        "explanation": "Defines common stop words."
      },
      {
        "code": "def tokens(text: str) -> set[str]:",
        "explanation": "Defines normalized token extraction."
      },
      {
        "code": "return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP",
        "explanation": "Lowercases and filters words."
      },
      {
        "code": "def lexical_score(question: str, chunk: str) -> float:",
        "explanation": "Defines the overlap scoring rule."
      },
      {
        "code": "q = tokens(question)",
        "explanation": "Extracts informative question tokens."
      },
      {
        "code": "return len(q & tokens(chunk))/len(q) if q else 0.0",
        "explanation": "Computes fraction of query terms found."
      }
    ],
    "interview": {
      "question": "Why can exact word overlap miss relevant passages?",
      "answer": "A relevant passage may use paraphrases or synonyms."
    }
  },
  "step:55": {
    "title": "Run the baseline on every actual passage",
    "overview": "Compute a binary decision from text similarity with one externally selected fixed threshold. The baseline sees the same question and passage payload as the live model does.",
    "lines": [
      {
        "code": "class LexicalClient:",
        "explanation": "Defines a deterministic baseline client."
      },
      {
        "code": "def __init__(self, threshold: float):",
        "explanation": "Receives a fixed threshold."
      },
      {
        "code": "self.threshold = threshold",
        "explanation": "Stores the selected threshold."
      },
      {
        "code": "def invoke(self, messages):",
        "explanation": "Implements model-compatible invocation."
      },
      {
        "code": "p = payload(messages)",
        "explanation": "Reads the actual inference payload."
      },
      {
        "code": "return response([dict(id=d[\"id\"], relevant=lexical_score(p[\"question\"], d[\"text\"]) >= self.threshold)",
        "explanation": "Scores passage text against question."
      },
      {
        "code": "for d in p[\"documents\"]])",
        "explanation": "Returns one actual boolean per pair."
      }
    ],
    "interview": {
      "question": "Should threshold selection use the final benchmark gold labels?",
      "answer": "No. Use held-out development data; these examples are sensitivity comparisons."
    }
  },
  "step:56": {
    "title": "Select an explicit live model and enforce the external gate",
    "overview": "Read the preceding backend configuration. Block API experiments unless explicitly authorized and refuse an alternate local model name when an API backend is selected for the run.",
    "lines": [
      {
        "code": "def live_adapter(allow_api: bool, local_model: str | None) -> Adapter:",
        "explanation": "Defines explicit live client creation."
      },
      {
        "code": "settings = load_settings()",
        "explanation": "Reads actual earlier settings."
      },
      {
        "code": "if settings.backend == \"api\":",
        "explanation": "Checks for an API backend."
      },
      {
        "code": "if not allow_api or local_model:",
        "explanation": "Requires explicit consent and compatible model choice."
      },
      {
        "code": "raise ValueError(\"API runs are non-private; require --allow-api and no --local-model.\")",
        "explanation": "Raises a non-private experiment warning."
      },
      {
        "code": "client = ChatOpenAI(model=settings.model, api_key=settings.api_key,",
        "explanation": "Creates the real API SDK."
      },
      {
        "code": "base_url=\"https://api.openai.com/v1\", temperature=0,",
        "explanation": "Fixes endpoint and temperature."
      },
      {
        "code": "max_tokens=600, max_retries=0, timeout=30)",
        "explanation": "Bounds output and retries."
      }
    ],
    "interview": {
      "question": "What is required before a hosted model receives passages?",
      "answer": "Explicit --allow-api and configured API credentials, model and backend."
    }
  },
  "step:57": {
    "title": "Configure alternate local models on loopback only",
    "overview": "Keep local inference on the fixed loopback Ollama endpoint with environment proxies disabled. Allow an alternate installed local model for a later live comparison without changing evaluation data.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Selects the local branch."
      },
      {
        "code": "settings = Settings(\"local\", local_model or settings.model)",
        "explanation": "Uses default or explicitly requested local model."
      },
      {
        "code": "client = ChatOllama(model=settings.model, temperature=0, num_predict=600,",
        "explanation": "Creates actual local SDK with bounded output."
      },
      {
        "code": "base_url=\"http://127.0.0.1:11434\",",
        "explanation": "Restricts endpoint to local loopback."
      },
      {
        "code": "client_kwargs={\"timeout\": 30, \"trust_env\": False})",
        "explanation": "Disables proxy environment and bounds timeout."
      },
      {
        "code": "return Adapter(settings, client, \"live\")",
        "explanation": "Returns the same actual prior adapter."
      }
    ],
    "interview": {
      "question": "Can --local-model redirect to a remote server?",
      "answer": "No. It selects a model name at a fixed localhost endpoint."
    }
  },
  "file:src/grader_benchmark/cli.py": {
    "title": "Create command line benchmark control",
    "overview": "Expose three distinct execution modes: scripted fixture, locally computed lexical decisions and optional genuine model inference. Each mode produces correctly qualified scores and explicit privacy metadata.",
    "lines": [
      {
        "code": "touch src/grader_benchmark/cli.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which execution mode runs by default?",
      "answer": "The deterministic fixture mode."
    }
  },
  "step:59": {
    "title": "Import argument parsing and real evaluator",
    "overview": "The CLI needs only standard argument handling, the validated loaders, the real evaluator and the separate model choices. Use a single report format for comparable configurations.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports CLI parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports report serialization."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports path handling."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports actual earlier model adapter."
      },
      {
        "code": "from switchable_llm.config import Settings, BackendError",
        "explanation": "Imports settings and backend errors."
      },
      {
        "code": "from .schema import load_gold, load_predictions",
        "explanation": "Imports strict source loaders."
      },
      {
        "code": "from .clients import FixtureClient, LexicalClient, live_adapter",
        "explanation": "Imports the three execution choices."
      },
      {
        "code": "from .benchmark import evaluate",
        "explanation": "Imports actual evaluation runner."
      }
    ],
    "interview": {
      "question": "Where is report arithmetic implemented?",
      "answer": "metrics.py, called by the benchmark runner."
    }
  },
  "step:60": {
    "title": "Expose fixed data and mode options",
    "overview": "Select fixture, lexical or live mode explicitly. Accept independent reference and fixture files, fixed lexical threshold, optional local model name and explicit authorization for non-private API experiments.",
    "lines": [
      {
        "code": "def main(argv=None) -> int:",
        "explanation": "Defines the CLI entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "code": "parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))",
        "explanation": "Selects the independent reference file."
      },
      {
        "code": "parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))",
        "explanation": "Selects scripted predictions file."
      },
      {
        "code": "parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")",
        "explanation": "Offers three distinct modes."
      },
      {
        "code": "parser.add_argument(\"--threshold\", type=float, default=0.4)",
        "explanation": "Sets a fixed non-gold-tuned lexical threshold."
      },
      {
        "code": "parser.add_argument(\"--local-model\")",
        "explanation": "Selects alternate installed Ollama model."
      },
      {
        "code": "parser.add_argument(\"--allow-api\", action=\"store_true\")",
        "explanation": "Requires explicit hosted API permission."
      }
    ],
    "interview": {
      "question": "How can a learner compare lexical thresholds?",
      "answer": "Run lexical mode with a different --threshold."
    }
  },
  "step:61": {
    "title": "Reject incompatible experiments before loading any model",
    "overview": "Validate the threshold and scope live-only options. This prevents an accidental API flag or model override from misleading a controlled local experiment or implying genuine model inference.",
    "lines": [
      {
        "code": "args = parser.parse_args(argv)",
        "explanation": "Parses user arguments."
      },
      {
        "code": "if not 0 < args.threshold <= 1:",
        "explanation": "Checks the fixed score boundary."
      },
      {
        "code": "parser.error(\"Threshold must lie in (0, 1].\")",
        "explanation": "Rejects invalid thresholds."
      },
      {
        "code": "if args.mode != \"live\" and (args.allow_api or args.local_model):",
        "explanation": "Rejects live-only options in other modes."
      },
      {
        "code": "parser.error(\"API permission and local model selection require live mode.\")",
        "explanation": "Reports incompatible configuration."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled error handling."
      },
      {
        "code": "rows = load_gold(args.gold)",
        "explanation": "Loads independent reference rows."
      }
    ],
    "interview": {
      "question": "Can fixture mode accidentally send an API request?",
      "answer": "No. It creates a local controlled adapter and rejects live-only flags."
    }
  },
  "step:62": {
    "title": "Construct only the selected adapter",
    "overview": "Choose the independent fixture or locally computed baseline without reading hosted API settings. Genuine live execution alone constructs the SDK adapter with the explicitly selected local model or API permission.",
    "lines": [
      {
        "code": "if args.mode == \"fixture\":",
        "explanation": "Selects the controlled fixture branch."
      },
      {
        "code": "client = FixtureClient(load_predictions(args.predictions, {r.id for r in rows}))",
        "explanation": "Loads separate aligned fixture predictions."
      },
      {
        "code": "adapter = Adapter(Settings(\"local\", \"scripted-fixture\"), client, \"fixture\")",
        "explanation": "Creates local fixture adapter."
      },
      {
        "code": "elif args.mode == \"lexical\":",
        "explanation": "Selects actual lexical algorithm."
      },
      {
        "code": "client = LexicalClient(args.threshold)",
        "explanation": "Creates fixed threshold client."
      },
      {
        "code": "adapter = Adapter(Settings(\"local\", f\"lexical-overlap:{args.threshold:g}\"), client, \"lexical\")",
        "explanation": "Labels actual algorithm and threshold."
      },
      {
        "code": "else:",
        "explanation": "Selects genuine inference branch."
      },
      {
        "code": "adapter = live_adapter(args.allow_api, args.local_model)",
        "explanation": "Constructs explicitly configured live SDK."
      }
    ],
    "interview": {
      "question": "Which modes are actual inference from text?",
      "answer": "Lexical computes a heuristic from text; live uses a trained model if available."
    }
  },
  "step:63": {
    "title": "Print complete actual output and fail incomplete runs",
    "overview": "Run the genuine grader for each fixed batch and print the measured report as JSON. Return nonzero for incomplete model decisions or invalid configuration to prevent false success.",
    "lines": [
      {
        "code": "report = evaluate(rows, adapter)",
        "explanation": "Runs actual grader benchmark."
      },
      {
        "code": "except (ValueError, OSError, BackendError) as exc:",
        "explanation": "Catches controlled data and backend configuration failures."
      },
      {
        "code": "parser.error(str(exc))",
        "explanation": "Reports configuration errors."
      },
      {
        "code": "print(json.dumps(report, indent=2, ensure_ascii=False))",
        "explanation": "Prints full machine-readable results."
      },
      {
        "code": "return 0 if report[\"complete\"] and not report[\"validation_issues\"] else 2",
        "explanation": "Returns nonzero for invalid or incomplete decisions."
      },
      {
        "code": "if __name__ == \"__main__\":",
        "explanation": "Supports direct module execution."
      },
      {
        "code": "raise SystemExit(main())",
        "explanation": "Propagates the command status."
      }
    ],
    "interview": {
      "question": "When does the benchmark return exit status two?",
      "answer": "Invalid configuration, incomplete decisions, or upstream validation issues."
    }
  },
  "file:tests/test_benchmark.py": {
    "title": "Create independent evaluation tests",
    "overview": "Exercise independently known fixture counts, strict data integrity and actual adapter requests, plus the failure semantics of the existing grader. Test the live boundary without sending external information.",
    "lines": [
      {
        "code": "touch tests/test_benchmark.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why inspect the actual model messages?",
      "answer": "To establish that the evaluation never leaks gold labels or rationales."
    }
  },
  "step:65": {
    "title": "Import benchmark and actual SDK test interfaces",
    "overview": "Use the installed application modules rather than alternative testing implementations. Import the earlier adapter and its settings so fixture requests execute the same production relevance grader path.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON parsing."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports paths."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "code": "from langchain_core.messages import AIMessage",
        "explanation": "Imports actual mock message type."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports actual adapter."
      },
      {
        "code": "from switchable_llm.config import Settings",
        "explanation": "Imports actual backend settings."
      },
      {
        "code": "from grader_benchmark.schema import load_gold, load_predictions",
        "explanation": "Imports strict dataset readers."
      },
      {
        "code": "from grader_benchmark.metrics import metrics",
        "explanation": "Imports the metric implementation."
      }
    ],
    "interview": {
      "question": "Why import the installed evaluation module?",
      "answer": "Tests should exercise the same implementation as the CLI."
    }
  },
  "step:66": {
    "title": "Load stable independent test data",
    "overview": "Read the included forty reference rows and their independently scripted predictions. Declare the fixture confusion counts explicitly in a test rather than deriving expected values from the metric code.",
    "lines": [
      {
        "code": "from grader_benchmark.benchmark import evaluate",
        "explanation": "Imports actual benchmark runner."
      },
      {
        "code": "from grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter",
        "explanation": "Imports actual selected model clients."
      },
      {
        "code": "from grader_benchmark.cli import main",
        "explanation": "Imports CLI entry point."
      },
      {
        "code": "GOLD = Path(\"fixtures/gold.jsonl\")",
        "explanation": "Locates reference data."
      },
      {
        "code": "PRED = Path(\"fixtures/predictions.jsonl\")",
        "explanation": "Locates independent response data."
      },
      {
        "code": "ROWS = load_gold(GOLD)",
        "explanation": "Loads strict reference records."
      },
      {
        "code": "DECISIONS = load_predictions(PRED, {r.id for r in ROWS})",
        "explanation": "Loads exact fixture decision IDs."
      }
    ],
    "interview": {
      "question": "What is the source of expected decisions?",
      "answer": "The separately maintained reference and prediction fixtures."
    }
  },
  "step:67": {
    "title": "Assert the independently known confusion cells",
    "overview": "Run all forty pairs through ten real upstream grade calls. Assert the predefined matrix and the derived precision and recall instead of simply comparing output to itself.",
    "lines": [
      {
        "code": "def test_fixture_matrix():",
        "explanation": "Defines exact fixture contract test."
      },
      {
        "code": "client = FixtureClient(DECISIONS)",
        "explanation": "Creates independent response client."
      },
      {
        "code": "result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))",
        "explanation": "Runs actual upstream grader."
      },
      {
        "code": "m = result[\"metrics\"]",
        "explanation": "Extracts measured scores."
      },
      {
        "code": "assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)",
        "explanation": "Asserts all independently known cells."
      },
      {
        "code": "assert m[\"precision\"] == pytest.approx(15/18)",
        "explanation": "Checks precision denominator."
      },
      {
        "code": "assert m[\"recall\"] == pytest.approx(15/20)",
        "explanation": "Checks recall denominator."
      },
      {
        "code": "assert m[\"f1\"] == pytest.approx(30/38)",
        "explanation": "Checks harmonic mean."
      }
    ],
    "interview": {
      "question": "What precision and recall should this scripted fixture yield?",
      "answer": "15/18 ≈ 83.33% precision; 15/20 = 75% recall."
    }
  },
  "step:68": {
    "title": "Verify coverage error review and label isolation",
    "overview": "Check ten actual calls, every accepted decision and all eight error examples. Assert that the captured model payload never contains reference labels, reasons or additional gold metadata.",
    "lines": [
      {
        "code": "assert result[\"model_calls\"] == len(client.requests) == 10",
        "explanation": "Checks all attempted requests against actual payload count."
      },
      {
        "code": "assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40",
        "explanation": "Checks every accepted pair."
      },
      {
        "code": "assert result[\"complete\"] and len(result[\"errors\"]) == 8",
        "explanation": "Checks complete eight-error report."
      },
      {
        "code": "assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}",
        "explanation": "Checks both failure categories."
      },
      {
        "code": "for request in client.requests:",
        "explanation": "Inspects each real request."
      },
      {
        "code": "assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4",
        "explanation": "Limits payload to question and four passages."
      },
      {
        "code": "assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])",
        "explanation": "Asserts only identifier and text are sent."
      }
    ],
    "interview": {
      "question": "Do any gold explanations reach the grader?",
      "answer": "No, the actual recorded requests contain only question, document IDs and text."
    }
  },
  "step:69": {
    "title": "Exercise all undefined metric denominators",
    "overview": "Test the all-negative and all-missed extreme cases independently of the forty pair fixture. Precision or recall is null when its corresponding denominator does not exist.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[",
        "explanation": "Parametrizes four independent corner cases."
      },
      {
        "code": "({\"x\":False},{\"x\":False},None,None,None),",
        "explanation": "Defines all-negative case."
      },
      {
        "code": "({\"x\":True},{\"x\":False},None,0,0),",
        "explanation": "Defines missed positive case."
      },
      {
        "code": "({\"x\":False},{\"x\":True},0,None,0),",
        "explanation": "Defines false-positive-only case."
      },
      {
        "code": "({\"x\":True},{\"x\":True},1,1,1)])",
        "explanation": "Defines correct positive case."
      },
      {
        "code": "def test_metric_edges(expected,predicted,p,r,f):",
        "explanation": "Runs each named case."
      },
      {
        "code": "result = metrics(expected,predicted)",
        "explanation": "Computes actual metric result."
      },
      {
        "code": "assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)",
        "explanation": "Checks explicit null and zero semantics."
      }
    ],
    "interview": {
      "question": "Is an undefined precision always the same as zero precision?",
      "answer": "No. Null means the relevant denominator was zero."
    }
  },
  "step:70": {
    "title": "Reject incoherent metric inputs and invalid datasets",
    "overview": "The measure must fail when IDs or label types do not match. Independently perturb the validated data and confirm that duplicate IDs or string booleans are rejected.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])",
        "explanation": "Defines invalid metric inputs."
      },
      {
        "code": "def test_bad_metrics(expected,predicted):",
        "explanation": "Creates metric integrity test."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects explicit error."
      },
      {
        "code": "metrics(expected,predicted)",
        "explanation": "Calls actual calculation."
      },
      {
        "code": "@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])",
        "explanation": "Parametrizes four broken datasets."
      },
      {
        "code": "def test_invalid_gold(tmp_path,kind):",
        "explanation": "Defines dataset validation test."
      },
      {
        "code": "lines = GOLD.read_text().splitlines()",
        "explanation": "Loads original reference rows."
      }
    ],
    "interview": {
      "question": "Why fail on unmatched predicted IDs?",
      "answer": "Missing predictions would silently change the population."
    }
  },
  "step:71": {
    "title": "Apply four independent reference corruptions",
    "overview": "Generate test-specific broken files without editing the original. This exercises strict key, type, pair population and uniqueness checks using the exact loader used by the CLI.",
    "lines": [
      {
        "code": "if kind==\"duplicate\": lines.append(lines[0])",
        "explanation": "Duplicates an identifier."
      },
      {
        "code": "if kind==\"missing\": lines.pop()",
        "explanation": "Removes a required pair."
      },
      {
        "code": "if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')",
        "explanation": "Substitutes non-boolean label."
      },
      {
        "code": "if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')",
        "explanation": "Creates duplicate JSON key."
      },
      {
        "code": "path = tmp_path/\"bad.jsonl\"",
        "explanation": "Creates isolated test path."
      },
      {
        "code": "path.write_text(\"\\n\".join(lines))",
        "explanation": "Writes intentionally broken input."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects validation failure."
      },
      {
        "code": "load_gold(path)",
        "explanation": "Calls actual reference loader."
      }
    ],
    "interview": {
      "question": "Can JSON duplicate keys change the label unnoticed?",
      "answer": "No. The duplicate-key hook rejects the document."
    }
  },
  "step:72": {
    "title": "Validate independent prediction identifier alignment",
    "overview": "Reverse the fixture order and check that stable IDs preserve decisions. Then remove one decision and verify exact set validation refuses an incomplete fixture rather than changing the denominator.",
    "lines": [
      {
        "code": "def test_prediction_alignment(tmp_path):",
        "explanation": "Defines prediction alignment test."
      },
      {
        "code": "path = tmp_path/\"pred.jsonl\"",
        "explanation": "Creates isolated file."
      },
      {
        "code": "lines = PRED.read_text().splitlines()[::-1]",
        "explanation": "Reverses prediction order."
      },
      {
        "code": "path.write_text(\"\\n\".join(lines))",
        "explanation": "Writes reordered fixture."
      },
      {
        "code": "assert load_predictions(path,set(DECISIONS)) == DECISIONS",
        "explanation": "Confirms identical ID-to-boolean result."
      },
      {
        "code": "path.write_text(\"\\n\".join(lines[:-1]))",
        "explanation": "Removes one decision."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects exact-set rejection."
      },
      {
        "code": "load_predictions(path,set(DECISIONS))",
        "explanation": "Runs actual prediction loader."
      }
    ],
    "interview": {
      "question": "What happens when one fixture prediction is absent?",
      "answer": "The loader rejects the file before evaluation."
    }
  },
  "step:73": {
    "title": "Verify the lexical score without using reference labels",
    "overview": "Check two simple text pairs with independently known term overlap. Then run both preselected thresholds through the actual grader, ensuring all forty decisions are valid and computed.",
    "lines": [
      {
        "code": "def test_lexical_score():",
        "explanation": "Defines isolated overlap test."
      },
      {
        "code": "assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1",
        "explanation": "Verifies perfect query term overlap."
      },
      {
        "code": "assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0",
        "explanation": "Verifies no query term overlap."
      },
      {
        "code": "@pytest.mark.parametrize(\"threshold\",[0.4,0.65])",
        "explanation": "Parametrizes fixed threshold choices."
      },
      {
        "code": "def test_lexical_reports(threshold):",
        "explanation": "Defines actual lexical report test."
      },
      {
        "code": "report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))",
        "explanation": "Runs actual text-based client and grader."
      },
      {
        "code": "assert report[\"complete\"] and report[\"valid_predictions\"] == 40",
        "explanation": "Checks complete accepted decisions."
      }
    ],
    "interview": {
      "question": "Does lexical mode require a running Ollama process?",
      "answer": "No. It computes actual text overlap locally."
    }
  },
  "step:74": {
    "title": "Match actual decisions to independent token-set calculation",
    "overview": "Recompute the threshold result using a simple independent reference expression in the test. Verify every observed decision and all forty confusion outcomes from the real parser.",
    "lines": [
      {
        "code": "import re",
        "explanation": "Imports regular expressions independently."
      },
      {
        "code": "from grader_benchmark.clients import STOP",
        "explanation": "Imports fixed stop word policy."
      },
      {
        "code": "def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP",
        "explanation": "Defines a separate token expression."
      },
      {
        "code": "expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}",
        "explanation": "Computes expected overlap decisions from text."
      },
      {
        "code": "assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected",
        "explanation": "Compares every actual upstream decision."
      },
      {
        "code": "assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40",
        "explanation": "Confirms the entire population is counted."
      },
      {
        "code": "assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"",
        "explanation": "Checks actual report privacy and mode."
      }
    ],
    "interview": {
      "question": "Can the computed lexical predictions differ from the scripted fixture?",
      "answer": "Yes. They are different experiments."
    }
  },
  "step:75": {
    "title": "Exercise operational failure and partial decision coverage",
    "overview": "Return a malformed response or a valid envelope with missing grades through the actual model interface. The earlier grader must reject missing decisions and report zero accepted coverage.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])",
        "explanation": "Parametrizes broken envelope and missing decisions."
      },
      {
        "code": "def test_invalid_decisions(reply):",
        "explanation": "Defines actual fallback test."
      },
      {
        "code": "class Broken:",
        "explanation": "Defines mock invalid provider."
      },
      {
        "code": "def invoke(self,messages): return AIMessage(content=reply)",
        "explanation": "Returns malformed actual SDK message."
      },
      {
        "code": "report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))",
        "explanation": "Runs real upstream parser and benchmark."
      },
      {
        "code": "assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0",
        "explanation": "Checks zero accepted decisions."
      },
      {
        "code": "assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20",
        "explanation": "Checks fail-closed operational counts."
      },
      {
        "code": "assert report[\"validation_issues\"] > 0",
        "explanation": "Requires exposed parser issues."
      }
    ],
    "interview": {
      "question": "Why could a broken model still have twenty true negatives?",
      "answer": "The prior fail-closed policy defaults every unaccepted decision to false."
    }
  },
  "step:76": {
    "title": "Prevent unauthorized API experiments",
    "overview": "Set synthetic hosted configuration values in an isolated test environment. Verify the explicit authorization gate refuses before constructing an API client or making any external request.",
    "lines": [
      {
        "code": "def test_api_requires_consent(monkeypatch):",
        "explanation": "Defines privacy gate test."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")",
        "explanation": "Selects API configuration."
      },
      {
        "code": "monkeypatch.setenv(\"API_MODEL\",\"test-only\")",
        "explanation": "Sets synthetic model identifier."
      },
      {
        "code": "monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")",
        "explanation": "Sets synthetic key with no request."
      },
      {
        "code": "with pytest.raises(ValueError,match=\"non-private\"):",
        "explanation": "Requires explicit privacy failure."
      },
      {
        "code": "live_adapter(False,None)",
        "explanation": "Checks missing consent."
      },
      {
        "code": "with pytest.raises(ValueError,match=\"non-private\"):",
        "explanation": "Requires incompatible configuration failure."
      },
      {
        "code": "live_adapter(True,\"alternative\")",
        "explanation": "Checks local override rejection."
      }
    ],
    "interview": {
      "question": "Is a configured API key alone sufficient authorization?",
      "answer": "No. The benchmark also requires --allow-api."
    }
  },
  "step:77": {
    "title": "Verify actual SDK loopback request serialization",
    "overview": "Use an HTTPX mock transport on the real ChatOllama SDK. Inspect the exact outgoing endpoint and prompt payload and return model-shaped grades without making a live request.",
    "lines": [
      {
        "code": "def test_live_sdk_wire(monkeypatch):",
        "explanation": "Defines actual SDK wire contract test."
      },
      {
        "code": "import httpx",
        "explanation": "Imports mockable HTTP transport."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")",
        "explanation": "Selects local mode."
      },
      {
        "code": "import grader_benchmark.clients as clients",
        "explanation": "Imports actual model factory."
      },
      {
        "code": "original = clients.ChatOllama",
        "explanation": "Stores genuine SDK class."
      },
      {
        "code": "calls = []",
        "explanation": "Prepares captured requests."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines intercepted transport handler."
      },
      {
        "code": "assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"",
        "explanation": "Checks loopback endpoint."
      }
    ],
    "interview": {
      "question": "Does this wire test contact an installed trained model?",
      "answer": "No. HTTPX intercepts the SDK request."
    }
  },
  "step:78": {
    "title": "Inspect actual model and unlabeled wire payload",
    "overview": "Check the alternate model name and decode exactly the same prior grader payload from the serialized SDK message. Produce a valid envelope with independent fixture answers.",
    "lines": [
      {
        "code": "body = json.loads(request.content)",
        "explanation": "Decodes actual outgoing SDK request."
      },
      {
        "code": "assert body[\"model\"]==\"alternate-test-model\"",
        "explanation": "Checks actual selected local model."
      },
      {
        "code": "p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])",
        "explanation": "Extracts the actual serialized grader input."
      },
      {
        "code": "assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])",
        "explanation": "Ensures no gold fields are transmitted."
      },
      {
        "code": "calls.append(p)",
        "explanation": "Records one actual wire attempt."
      },
      {
        "code": "grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]",
        "explanation": "Builds controlled independent model output."
      },
      {
        "code": "return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",",
        "explanation": "Returns actual Ollama JSON shape."
      },
      {
        "code": "\"content\":json.dumps({\"grades\":grades})},\"done\":True})",
        "explanation": "Includes valid grade content and completion."
      }
    ],
    "interview": {
      "question": "What does the wire contract prove?",
      "answer": "Real SDK serialization and response handling, not semantic accuracy."
    }
  },
  "step:79": {
    "title": "Assert ten genuine SDK calls and report distinction",
    "overview": "Attach the mock transport to the SDK underlying HTTP client. Execute all ten actual grade requests and ensure the resulting report records the alternate model and local privacy.",
    "lines": [
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines the SDK factory wrapper."
      },
      {
        "code": "kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)",
        "explanation": "Injects intercepted transport."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Constructs real SDK."
      },
      {
        "code": "monkeypatch.setattr(clients,\"ChatOllama\",factory)",
        "explanation": "Patches its factory only."
      },
      {
        "code": "report = evaluate(ROWS,live_adapter(False,\"alternate-test-model\"))",
        "explanation": "Runs actual benchmark through the SDK."
      },
      {
        "code": "assert report[\"complete\"] and report[\"model_calls\"]==len(calls)==10",
        "explanation": "Checks all ten actual requests."
      },
      {
        "code": "assert report[\"model\"]==\"alternate-test-model\" and report[\"privacy\"]==\"local_only\"",
        "explanation": "Checks selected model identity and privacy."
      },
      {
        "code": "assert report[\"metrics\"][\"tp\"]==15",
        "explanation": "Checks independently scripted matrix."
      }
    ],
    "interview": {
      "question": "What does the alternate test model accuracy represent?",
      "answer": "Only the intercepted fixture responses, not an installed model."
    }
  },
  "step:80": {
    "title": "Verify runnable CLI report and explicit mode isolation",
    "overview": "Invoke the actual console entry point with synthetic fixtures while a hosted setting is present. Default fixture mode remains local, and incompatible consent flags are rejected.",
    "lines": [
      {
        "code": "def test_cli_isolation(capsys,monkeypatch):",
        "explanation": "Defines CLI isolation test."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")",
        "explanation": "Sets an unrelated API environment setting."
      },
      {
        "code": "assert main([])==0",
        "explanation": "Runs actual default CLI."
      },
      {
        "code": "report=json.loads(capsys.readouterr().out)",
        "explanation": "Reads machine-readable stdout."
      },
      {
        "code": "assert report[\"mode\"]==\"fixture\" and report[\"privacy\"]==\"local_only\"",
        "explanation": "Asserts fixture and local-only markers."
      },
      {
        "code": "with pytest.raises(SystemExit) as exc:",
        "explanation": "Captures explicit invalid CLI exit."
      },
      {
        "code": "main([\"--allow-api\"])",
        "explanation": "Passes incompatible external consent option."
      },
      {
        "code": "assert exc.value.code==2",
        "explanation": "Requires failure status."
      }
    ],
    "interview": {
      "question": "Does a hosted environment setting change default fixture execution?",
      "answer": "No. The default mode does not construct a hosted client."
    }
  },
  "step:81": {
    "title": "Mark authorized API reports non-private",
    "overview": "Use an intercepted fixture client with API settings to exercise the provenance projection without connecting to a hosted service. Every API backend report explicitly identifies its non-private boundary.",
    "lines": [
      {
        "code": "def test_api_privacy_marker():",
        "explanation": "Defines API report projection test."
      },
      {
        "code": "client = FixtureClient(DECISIONS)",
        "explanation": "Creates controlled fixture client."
      },
      {
        "code": "report = evaluate(ROWS,Adapter(Settings(\"api\",\"mock-hosted\"),client,\"fixture\"))",
        "explanation": "Runs the actual benchmark with mock API settings."
      },
      {
        "code": "assert report[\"backend\"]==\"api\" and report[\"privacy\"]==\"non_private_api\"",
        "explanation": "Checks explicit non-private marking."
      },
      {
        "code": "assert report[\"mode\"]==\"fixture\" and report[\"model_calls\"]==10",
        "explanation": "Checks fixture mode and ten attempts."
      }
    ],
    "interview": {
      "question": "Does the API marker test send data outside the machine?",
      "answer": "No. It uses a local fixture client with synthetic API metadata."
    }
  },
  "step:82": {
    "title": "Inspect actual authored files",
    "overview": "Inspect all authored application modules, synthetic data and independent test files. Generated dependency locks and browser replay artifacts are separate from these files used by Python.",
    "lines": [
      {
        "code": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
        "explanation": "Lists actual authored source and fixtures."
      }
    ],
    "interview": {
      "question": "Why exclude cache folders from source control?",
      "answer": "They are regenerated runtime artifacts."
    }
  },
  "step:83": {
    "title": "Inspect the package definition",
    "overview": "Review the actual pinned package definition before installation. It links to the existing grader and model adapter so the benchmark is not merely a standalone simulated calculation.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the actual package metadata."
      }
    ],
    "interview": {
      "question": "What package provides the installed benchmark command?",
      "answer": "document-grader-benchmark."
    }
  },
  "step:84": {
    "title": "Resolve dependencies",
    "overview": "Resolve actual previous packages into a locked environment using the tested version of Python. The generated lock records the exact complete dependency graph for future runs.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates the dependency lock."
      }
    ],
    "interview": {
      "question": "How should the lock be regenerated?",
      "answer": "With uv lock after deliberate dependency changes."
    }
  },
  "step:85": {
    "title": "Install the locked dependencies",
    "overview": "Install the exact dependency graph before executing the benchmark. This creates a console command that imports the genuine earlier relevance grader and uses its real validation behavior.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the isolated locked environment."
      }
    ],
    "interview": {
      "question": "What does --locked prevent?",
      "answer": "Implicit dependency lock modifications during installation."
    }
  },
  "step:86": {
    "title": "Run the independent known confusion matrix",
    "overview": "Execute all forty reference pairs through the actual earlier grader using the controlled response file. The independently expected confusion counts are fifteen, three, five and seventeen.",
    "lines": [
      {
        "code": "uv run --locked benchmark-grader --mode fixture",
        "explanation": "Runs the actual installed benchmark and records its report."
      }
    ],
    "interview": {
      "question": "What does this experiment verify?",
      "answer": "The measurement pipeline, not trained model quality."
    }
  },
  "step:87": {
    "title": "Measure actual local lexical baseline at threshold 0.4",
    "overview": "Run the simple actual local overlap scorer on every passage. Unlike scripted fixture responses, these predictions are computed from text alone; inspect the false negatives and positives.",
    "lines": [
      {
        "code": "uv run --locked benchmark-grader --mode lexical --threshold 0.4",
        "explanation": "Runs the actual installed benchmark and records its report."
      }
    ],
    "interview": {
      "question": "What explains poor recall in this lexical test?",
      "answer": "Exact term overlap misses many semantically relevant paraphrases."
    }
  },
  "step:88": {
    "title": "Compare the stricter local threshold 0.65",
    "overview": "Run the same actual text-based baseline with a stricter fixed threshold. Observe how retaining fewer passages removes false positives while discarding many relevant ones on this dataset.",
    "lines": [
      {
        "code": "uv run --locked benchmark-grader --mode lexical --threshold 0.65",
        "explanation": "Runs the actual installed benchmark and records its report."
      }
    ],
    "interview": {
      "question": "Why does perfect precision not guarantee a useful grader?",
      "answer": "It can retain very few relevant passages and have extremely low recall."
    }
  },
  "step:89": {
    "title": "Run independent benchmark contract checks",
    "overview": "Run independent confusion counts, strict data contracts, lexical prediction checks, operational failure reporting, privacy gates and intercepted actual SDK serialization. These checks do not imply trained model accuracy.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs all locked automated tests."
      }
    ],
    "interview": {
      "question": "Do simulated model replies prove a trained model is accurate?",
      "answer": "No. They verify the implementation and transport contracts."
    }
  },
  "step:90": {
    "title": "Check whether actual local inference is available",
    "overview": "Check the loopback service before requesting genuine model predictions. No Ollama runtime or model was available here, so do not report fixture or lexical scores as trained inference.",
    "lines": [
      {
        "code": "curl --max-time 2 http://127.0.0.1:11434/api/tags",
        "explanation": "Checks local Ollama service availability."
      }
    ],
    "interview": {
      "question": "Why is real local language model quality still pending?",
      "answer": "There is no running local model service in this environment."
    }
  },
  "step:91": {
    "title": "Run the default installed local model when available",
    "overview": "Once an installed Ollama model is running, measure actual live relevance on the same reference pairs. Compare precision and recall only when all decisions are valid.",
    "lines": [
      {
        "code": "uv run --locked benchmark-grader --mode live --local-model llama3.1:8b",
        "explanation": "Runs genuine local inference when Ollama is available."
      }
    ],
    "interview": {
      "question": "When can the live metrics be interpreted as complete?",
      "answer": "When all forty decisions are accepted without upstream validation issues."
    }
  },
  "step:92": {
    "title": "Compare an alternate installed local model",
    "overview": "If the initial live model performs poorly, compare a separately installed alternate local model using the exact same dataset. This command requires that model to be installed.",
    "lines": [
      {
        "code": "uv run --locked benchmark-grader --mode live --local-model qwen2.5:7b",
        "explanation": "Runs an alternate local model on identical pairs."
      }
    ],
    "interview": {
      "question": "Should a different model use different test examples?",
      "answer": "No. Keep the held-out evaluation set and conditions constant."
    }
  },
  "intro": {
    "title": "Introduction — document grader precision and recall",
    "intro": "Evaluate the actual previous batch document relevance grader with 40 manually authored synthetic reference judgments across ten questions. Run an independent scripted fixture to verify confusion arithmetic, measure actual local lexical scoring at two thresholds, review every error and track malformed decisions separately. Optional live inference goes through the real Ollama or expressly permitted hosted SDK.",
    "sections": [
      {
        "title": "What we build",
        "text": "Evaluate the actual previous batch document relevance grader with 40 manually authored synthetic reference judgments across ten questions. Run an independent scripted fixture to verify confusion arithmetic, measure actual local lexical scoring at two thresholds, review every error and track malformed decisions separately. Optional live inference goes through the real Ollama or expressly permitted hosted SDK."
      },
      {
        "title": "Why evaluate independently?",
        "text": "A grader may sound plausible but discard relevant evidence. Count both errors separately, audit decision validity and distinguish scripted results from actual inference."
      },
      {
        "title": "Prerequisites and limitations",
        "text": "Python 3.12, uv 0.13.15, actual D03-M04 and D03-M01 packages. D01-M25 metrics prerequisite is still pending; this project implements required binary metrics locally. Labels are assistant-authored provisional judgments, not human-reviewed. Genuine local trained inference and human review remain pending; Ollama connection refused here. API experiments explicitly non-private and opt-in; no actual hosted calls. Browser is a guided static replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Install the actual previous grader and adapter. → Author 40 provisional reference pairs and separate scripted decisions. → Validate exact identifier alignment and calculate confusion metrics. → Run the actual grader and audit accepted decisions and errors. → Compare locally computed overlap thresholds; configure optional live models. → Verify fixture counts, parser coverage, label isolation and SDK privacy boundary."
      },
      {
        "title": "Quick check",
        "text": "Why must evaluation labels never be sent to the model?"
      }
    ],
    "interview": {
      "question": "Why can high precision coexist with poor recall?",
      "answer": "A strict grader can retain only a few relevant passages and discard many other relevant passages."
    }
  },
  "step:93": {
    "title": "Your finished document grader benchmark",
    "overview": "Review the measured fixture and lexical reports with forty pair decisions, confusion counts and all concrete errors. Interpret each result according to mode and decision validity.",
    "lines": [],
    "interview": {
      "question": "What is still needed to claim real local trained model performance?",
      "answer": "Run a genuine installed local model on independently human-reviewed labels with complete valid predictions."
    }
  },
  "step:94": {
    "title": "Learning and confidence checklist",
    "overview": "Review each dataset, metric, privacy and model provenance skill before continuing to a comparative adaptive RAG evaluation. Revisit the associated source when unsure about a contract.",
    "lines": [],
    "interview": {
      "question": "Which project follows this relevance benchmark?",
      "answer": "D03-M11, Three-Way Self-Correcting RAG Evaluation."
    },
    "review": true
  }
};
