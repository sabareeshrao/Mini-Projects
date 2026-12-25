window.MINI_REPLAY_DATA = {
  "revision": "ai-d03-m06-permission-gated-web-fallback-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Permission and query sanitization": "#efb675",
    "Evidence and guarded search": "#8aa9ef",
    "Route and fallback orchestration": "#d2a1e6",
    "Fixtures and CLI": "#ffab86",
    "Contract tests": "#94cbe9"
  },
  "descriptions": {
    "Package foundations": "Locked prerequisites",
    "Permission and query sanitization": "Default denial and limited privacy policy",
    "Evidence and guarded search": "Tagged records and lazy guarded request",
    "Route and fallback orchestration": "Actual route and local correction",
    "Fixtures and CLI": "Integrated command and scenarios",
    "Contract tests": "Independent provider/HTTP contract tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Dependencies and independent routing scenarios",
    "Application": "Permission, sanitization, evidence and fallback",
    "Testing": "Actual route, retrieval and intercepted HTTP"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the established build backend",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin the established build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Define the fallback distribution",
          "start": 4,
          "end": 8,
          "highlight": [
            [
              5,
              8
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Define the fallback distribution"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Depend on the real prior agent components",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Depend on the real prior agent components"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve actual earlier project locations",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              18,
              24
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Resolve actual earlier project locations"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the CLI and automated test tools",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Register the CLI and automated test tools"
        }
      ]
    },
    "src/web_fallback/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_fallback/__init__.py#block1",
          "name": "Expose the installed package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "code",
          "comment": "Expose the installed package version"
        }
      ]
    },
    "src/web_fallback/policy.py": {
      "primary": "Permission and query sanitization",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_fallback/policy.py#block1",
          "name": "Declare strict opt-in configuration",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Permission and query sanitization",
          "kind": "method",
          "comment": "Declare strict opt-in configuration"
        },
        {
          "id": "src/web_fallback/policy.py#block2",
          "name": "Return only a validated boolean",
          "start": 10,
          "end": 10,
          "highlight": [
            [
              10,
              10
            ]
          ],
          "domain": "Permission and query sanitization",
          "kind": "code",
          "comment": "Return only a validated boolean"
        },
        {
          "id": "src/web_fallback/policy.py#block3",
          "name": "Recognize explicit secrets and private identifiers",
          "start": 11,
          "end": 17,
          "highlight": [
            [
              12,
              17
            ]
          ],
          "domain": "Permission and query sanitization",
          "kind": "code",
          "comment": "Recognize explicit secrets and private identifiers"
        },
        {
          "id": "src/web_fallback/policy.py#block4",
          "name": "Define deterministic redaction patterns",
          "start": 18,
          "end": 25,
          "highlight": [
            [
              19,
              25
            ]
          ],
          "domain": "Permission and query sanitization",
          "kind": "code",
          "comment": "Define deterministic redaction patterns"
        },
        {
          "id": "src/web_fallback/policy.py#block5",
          "name": "Normalize and reject ambiguous input before redaction",
          "start": 26,
          "end": 32,
          "highlight": [
            [
              27,
              32
            ]
          ],
          "domain": "Permission and query sanitization",
          "kind": "method",
          "comment": "Normalize and reject ambiguous input before redaction"
        },
        {
          "id": "src/web_fallback/policy.py#block6",
          "name": "Block risky markers and redact recognized values",
          "start": 33,
          "end": 39,
          "highlight": [
            [
              33,
              39
            ]
          ],
          "domain": "Permission and query sanitization",
          "kind": "code",
          "comment": "Block risky markers and redact recognized values"
        },
        {
          "id": "src/web_fallback/policy.py#block7",
          "name": "Require usable public search terms after sanitization",
          "start": 40,
          "end": 45,
          "highlight": [
            [
              40,
              45
            ]
          ],
          "domain": "Permission and query sanitization",
          "kind": "code",
          "comment": "Require usable public search terms after sanitization"
        }
      ]
    },
    "src/web_fallback/schema.py": {
      "primary": "Evidence and guarded search",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_fallback/schema.py#block1",
          "name": "Import immutable data contracts and the direct-task type",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "import",
          "comment": "Import immutable data contracts and the direct-task type"
        },
        {
          "id": "src/web_fallback/schema.py#block2",
          "name": "Define explicit local and web evidence metadata",
          "start": 5,
          "end": 13,
          "highlight": [
            [
              6,
              13
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "type",
          "comment": "Define explicit local and web evidence metadata"
        },
        {
          "id": "src/web_fallback/schema.py#block3",
          "name": "Keep original local numeric metadata and separate HTTP audit",
          "start": 14,
          "end": 22,
          "highlight": [
            [
              14,
              22
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "type",
          "comment": "Keep original local numeric metadata and separate HTTP audit"
        },
        {
          "id": "src/web_fallback/schema.py#block4",
          "name": "Define a complete explicit fallback result",
          "start": 23,
          "end": 31,
          "highlight": [
            [
              24,
              31
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "type",
          "comment": "Define a complete explicit fallback result"
        },
        {
          "id": "src/web_fallback/schema.py#block5",
          "name": "Record both evidence paths and actual web attempt counts",
          "start": 32,
          "end": 39,
          "highlight": [
            [
              32,
              39
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "code",
          "comment": "Record both evidence paths and actual web attempt counts"
        }
      ]
    },
    "src/web_fallback/gate.py": {
      "primary": "Evidence and guarded search",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_fallback/gate.py#block1",
          "name": "Import the real earlier web search function",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "import",
          "comment": "Import the real earlier web search function"
        },
        {
          "id": "src/web_fallback/gate.py#block2",
          "name": "Apply the mandatory authorization check before provider creation",
          "start": 9,
          "end": 15,
          "highlight": [
            [
              10,
              15
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "method",
          "comment": "Apply the mandatory authorization check before provider creation"
        },
        {
          "id": "src/web_fallback/gate.py#block3",
          "name": "Sanitize the original query before any outward request",
          "start": 16,
          "end": 20,
          "highlight": [
            [
              16,
              20
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "code",
          "comment": "Sanitize the original query before any outward request"
        },
        {
          "id": "src/web_fallback/gate.py#block4",
          "name": "Open the provider only after both security checks pass",
          "start": 21,
          "end": 28,
          "highlight": [
            [
              21,
              28
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "code",
          "comment": "Open the provider only after both security checks pass"
        },
        {
          "id": "src/web_fallback/gate.py#block5",
          "name": "Keep exact returned web URLs and distinct source identifiers",
          "start": 29,
          "end": 34,
          "highlight": [
            [
              29,
              34
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "code",
          "comment": "Keep exact returned web URLs and distinct source identifiers"
        },
        {
          "id": "src/web_fallback/gate.py#block6",
          "name": "Refuse empty permitted searches and expose tagged candidates",
          "start": 35,
          "end": 38,
          "highlight": [
            [
              35,
              38
            ]
          ],
          "domain": "Evidence and guarded search",
          "kind": "code",
          "comment": "Refuse empty permitted searches and expose tagged candidates"
        }
      ]
    },
    "src/web_fallback/pipeline.py": {
      "primary": "Route and fallback orchestration",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_fallback/pipeline.py#block1",
          "name": "Import actual upstream route and correction state contracts",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Route and fallback orchestration",
          "kind": "import",
          "comment": "Import actual upstream route and correction state contracts"
        },
        {
          "id": "src/web_fallback/pipeline.py#block2",
          "name": "Define the public orchestration entry point",
          "start": 9,
          "end": 17,
          "highlight": [
            [
              9,
              17
            ]
          ],
          "domain": "Route and fallback orchestration",
          "kind": "method",
          "comment": "Define the public orchestration entry point"
        },
        {
          "id": "src/web_fallback/pipeline.py#block3",
          "name": "Keep direct and explicit web paths distinct",
          "start": 18,
          "end": 22,
          "highlight": [
            [
              18,
              22
            ]
          ],
          "domain": "Route and fallback orchestration",
          "kind": "code",
          "comment": "Keep direct and explicit web paths distinct"
        },
        {
          "id": "src/web_fallback/pipeline.py#block4",
          "name": "Run actual bounded corrective retrieval on the local route",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Route and fallback orchestration",
          "kind": "code",
          "comment": "Run actual bounded corrective retrieval on the local route"
        },
        {
          "id": "src/web_fallback/pipeline.py#block5",
          "name": "Skip web entirely when correct local evidence is sufficient",
          "start": 29,
          "end": 33,
          "highlight": [
            [
              29,
              33
            ]
          ],
          "domain": "Route and fallback orchestration",
          "kind": "code",
          "comment": "Skip web entirely when correct local evidence is sufficient"
        }
      ]
    },
    "fixtures/routes.jsonl": {
      "primary": "Fixtures and CLI",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/routes.jsonl#block1",
          "name": "Label web suggestions and sensitive-format queries",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "config",
          "comment": "Label web suggestions and sensitive-format queries"
        },
        {
          "id": "fixtures/routes.jsonl#block2",
          "name": "Label weak, sufficient, corrected and direct routes",
          "start": 4,
          "end": 8,
          "highlight": [
            [
              4,
              8
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "config",
          "comment": "Label weak, sufficient, corrected and direct routes"
        }
      ]
    },
    "src/web_fallback/cli.py": {
      "primary": "Fixtures and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_fallback/cli.py#block1",
          "name": "Import configuration and actual prior adapters",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "import",
          "comment": "Import configuration and actual prior adapters"
        },
        {
          "id": "src/web_fallback/cli.py#block2",
          "name": "Import actual local correction and web clients",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "import",
          "comment": "Import actual local correction and web clients"
        },
        {
          "id": "src/web_fallback/cli.py#block3",
          "name": "Make Tavily construction lazy and scoped",
          "start": 17,
          "end": 25,
          "highlight": [
            [
              17,
              25
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "method",
          "comment": "Make Tavily construction lazy and scoped"
        },
        {
          "id": "src/web_fallback/cli.py#block4",
          "name": "Require explicit chat execution mode and input corpus",
          "start": 26,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "method",
          "comment": "Require explicit chat execution mode and input corpus"
        },
        {
          "id": "src/web_fallback/cli.py#block5",
          "name": "Select existing correction labels and independent web provider",
          "start": 34,
          "end": 39,
          "highlight": [
            [
              34,
              39
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "code",
          "comment": "Select existing correction labels and independent web provider"
        },
        {
          "id": "src/web_fallback/cli.py#block6",
          "name": "Read trusted permission and reject unauthorized external chat",
          "start": 40,
          "end": 46,
          "highlight": [
            [
              40,
              46
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "code",
          "comment": "Read trusted permission and reject unauthorized external chat"
        },
        {
          "id": "src/web_fallback/cli.py#block7",
          "name": "Build the actual earlier local pipeline only if routed there",
          "start": 47,
          "end": 53,
          "highlight": [
            [
              47,
              53
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "method",
          "comment": "Build the actual earlier local pipeline only if routed there"
        },
        {
          "id": "src/web_fallback/cli.py#block8",
          "name": "Connect the guarded provider and produce a structured terminal result",
          "start": 54,
          "end": 59,
          "highlight": [
            [
              54,
              59
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "code",
          "comment": "Connect the guarded provider and produce a structured terminal result"
        },
        {
          "id": "src/web_fallback/cli.py#block9",
          "name": "Round display-only local scores and print actual output",
          "start": 60,
          "end": 63,
          "highlight": [
            [
              60,
              63
            ]
          ],
          "domain": "Fixtures and CLI",
          "kind": "code",
          "comment": "Round display-only local scores and print actual output"
        }
      ]
    },
    "tests/test_fallback.py": {
      "primary": "Contract tests",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_fallback.py#block1",
          "name": "Import the real upstream APIs for runtime verification",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Contract tests",
          "kind": "import",
          "comment": "Import the real upstream APIs for runtime verification"
        },
        {
          "id": "tests/test_fallback.py#block2",
          "name": "Import actual upstream retrieval and guarded search tools",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Contract tests",
          "kind": "import",
          "comment": "Import actual upstream retrieval and guarded search tools"
        },
        {
          "id": "tests/test_fallback.py#block3",
          "name": "Locate original corpus and fixture cases",
          "start": 17,
          "end": 21,
          "highlight": [
            [
              17,
              21
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Locate original corpus and fixture cases"
        },
        {
          "id": "tests/test_fallback.py#block4",
          "name": "Record actual local corrections and real HTTP search dispatch",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Contract tests",
          "kind": "type",
          "comment": "Record actual local corrections and real HTTP search dispatch"
        },
        {
          "id": "tests/test_fallback.py#block5",
          "name": "Exercise actual local correction and the real provider wire format",
          "start": 29,
          "end": 36,
          "highlight": [
            [
              29,
              36
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Exercise actual local correction and the real provider wire format"
        },
        {
          "id": "tests/test_fallback.py#block6",
          "name": "Open the actual Tavily client only inside the gate",
          "start": 37,
          "end": 45,
          "highlight": [
            [
              37,
              45
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Open the actual Tavily client only inside the gate"
        },
        {
          "id": "tests/test_fallback.py#block7",
          "name": "Connect the real router to the integrated harness",
          "start": 46,
          "end": 48,
          "highlight": [
            [
              46,
              48
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Connect the real router to the integrated harness"
        },
        {
          "id": "tests/test_fallback.py#block8",
          "name": "Prove both denied web paths make zero requests",
          "start": 49,
          "end": 56,
          "highlight": [
            [
              49,
              56
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Prove both denied web paths make zero requests"
        },
        {
          "id": "tests/test_fallback.py#block9",
          "name": "Assert permitted local evidence and direct tasks never search",
          "start": 57,
          "end": 64,
          "highlight": [
            [
              57,
              64
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Assert permitted local evidence and direct tasks never search"
        },
        {
          "id": "tests/test_fallback.py#block10",
          "name": "Prove authorized web and weak local routes use one search",
          "start": 65,
          "end": 72,
          "highlight": [
            [
              65,
              72
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Prove authorized web and weak local routes use one search"
        },
        {
          "id": "tests/test_fallback.py#block11",
          "name": "Check actual provider provenance and web candidate metadata",
          "start": 73,
          "end": 77,
          "highlight": [
            [
              73,
              77
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Check actual provider provenance and web candidate metadata"
        },
        {
          "id": "tests/test_fallback.py#block12",
          "name": "Inspect actual sanitized wire payload and audit categories",
          "start": 78,
          "end": 84,
          "highlight": [
            [
              78,
              84
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Inspect actual sanitized wire payload and audit categories"
        },
        {
          "id": "tests/test_fallback.py#block13",
          "name": "Reject dangerous or unsupported inputs without provider access",
          "start": 85,
          "end": 91,
          "highlight": [
            [
              85,
              91
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Reject dangerous or unsupported inputs without provider access"
        },
        {
          "id": "tests/test_fallback.py#block14",
          "name": "Observe credential refusal and enforce the exact Boolean contract",
          "start": 92,
          "end": 98,
          "highlight": [
            [
              92,
              98
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Observe credential refusal and enforce the exact Boolean contract"
        },
        {
          "id": "tests/test_fallback.py#block15",
          "name": "Test configured default and strict environment parsing",
          "start": 99,
          "end": 106,
          "highlight": [
            [
              99,
              106
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Test configured default and strict environment parsing"
        },
        {
          "id": "tests/test_fallback.py#block16",
          "name": "Verify permitted empty and failed provider outcomes refuse",
          "start": 107,
          "end": 114,
          "highlight": [
            [
              107,
              114
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify permitted empty and failed provider outcomes refuse"
        },
        {
          "id": "tests/test_fallback.py#block17",
          "name": "Assert failure counts and deduplicate returned URLs",
          "start": 115,
          "end": 123,
          "highlight": [
            [
              115,
              123
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Assert failure counts and deduplicate returned URLs"
        },
        {
          "id": "tests/test_fallback.py#block18",
          "name": "Retain previously accepted local evidence on refusal",
          "start": 124,
          "end": 131,
          "highlight": [
            [
              124,
              131
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Retain previously accepted local evidence on refusal"
        },
        {
          "id": "tests/test_fallback.py#block19",
          "name": "Reject stale correction state before the guarded search",
          "start": 132,
          "end": 138,
          "highlight": [
            [
              132,
              138
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Reject stale correction state before the guarded search"
        },
        {
          "id": "tests/test_fallback.py#block20",
          "name": "Verify CLI never constructs Tavily when permission is disabled",
          "start": 139,
          "end": 146,
          "highlight": [
            [
              139,
              146
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify CLI never constructs Tavily when permission is disabled"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Package foundations",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5",
        "src/web_fallback/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Permission and query sanitization",
      "ids": [
        "src/web_fallback/policy.py#block1",
        "src/web_fallback/policy.py#block2",
        "src/web_fallback/policy.py#block3",
        "src/web_fallback/policy.py#block4",
        "src/web_fallback/policy.py#block5",
        "src/web_fallback/policy.py#block6",
        "src/web_fallback/policy.py#block7"
      ]
    },
    {
      "name": "03 · Evidence and guarded search",
      "ids": [
        "src/web_fallback/schema.py#block1",
        "src/web_fallback/schema.py#block2",
        "src/web_fallback/schema.py#block3",
        "src/web_fallback/schema.py#block4",
        "src/web_fallback/schema.py#block5",
        "src/web_fallback/gate.py#block1",
        "src/web_fallback/gate.py#block2",
        "src/web_fallback/gate.py#block3",
        "src/web_fallback/gate.py#block4",
        "src/web_fallback/gate.py#block5",
        "src/web_fallback/gate.py#block6"
      ]
    },
    {
      "name": "04 · Route and fallback orchestration",
      "ids": [
        "src/web_fallback/pipeline.py#block1",
        "src/web_fallback/pipeline.py#block2",
        "src/web_fallback/pipeline.py#block3",
        "src/web_fallback/pipeline.py#block4",
        "src/web_fallback/pipeline.py#block5"
      ]
    },
    {
      "name": "05 · Fixtures and CLI",
      "ids": [
        "fixtures/routes.jsonl#block1",
        "fixtures/routes.jsonl#block2",
        "src/web_fallback/cli.py#block1",
        "src/web_fallback/cli.py#block2",
        "src/web_fallback/cli.py#block3",
        "src/web_fallback/cli.py#block4",
        "src/web_fallback/cli.py#block5",
        "src/web_fallback/cli.py#block6",
        "src/web_fallback/cli.py#block7",
        "src/web_fallback/cli.py#block8",
        "src/web_fallback/cli.py#block9"
      ]
    },
    {
      "name": "06 · Contract tests",
      "ids": [
        "tests/test_fallback.py#block1",
        "tests/test_fallback.py#block2",
        "tests/test_fallback.py#block3",
        "tests/test_fallback.py#block4",
        "tests/test_fallback.py#block5",
        "tests/test_fallback.py#block6",
        "tests/test_fallback.py#block7",
        "tests/test_fallback.py#block8",
        "tests/test_fallback.py#block9",
        "tests/test_fallback.py#block10",
        "tests/test_fallback.py#block11",
        "tests/test_fallback.py#block12",
        "tests/test_fallback.py#block13",
        "tests/test_fallback.py#block14",
        "tests/test_fallback.py#block15",
        "tests/test_fallback.py#block16",
        "tests/test_fallback.py#block17",
        "tests/test_fallback.py#block18",
        "tests/test_fallback.py#block19",
        "tests/test_fallback.py#block20"
      ]
    }
  ],
  "sections": [
    [
      "Build permission-gated fallback",
      [
        "Package foundations",
        "Permission and query sanitization",
        "Evidence and guarded search",
        "Route and fallback orchestration",
        "Fixtures and CLI"
      ]
    ],
    [
      "Verify permission-gated fallback",
      [
        "Contract tests"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the cloned repository",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects repository directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the isolated fallback project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d03-m06-permission-gated-web-fallback/project",
      "output": "Expected: new project directory.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the runnable project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d03-m06-permission-gated-web-fallback/project",
      "output": "Expected: working directory inside the new package."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python version",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Python 3.12.16 (verified)."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Confirm uv version",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "uv 0.13.15 (verified)."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create source package directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/web_fallback",
      "output": "Expected: source package directory.",
      "folder": "src/web_fallback"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create fixture directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: fixture directory.",
      "folder": "fixtures"
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create test directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: test directory.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create the package metadata",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Pin the established build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Define the fallback distribution",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Depend on the real prior agent components",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve actual earlier project locations",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\nweb-search-tool = {path = \"../../ai-d01-m03-web-search-tool/project\"}\nhttp-json-client = {path = \"../../ai-d01-m23-http-json-api-client/project\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Register the CLI and automated test tools",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\nweb-search-tool = {path = \"../../ai-d01-m03-web-search-tool/project\"}\nhttp-json-client = {path = \"../../ai-d01-m23-http-json-api-client/project\"}\n\n[project.scripts]\nweb-fallback = \"web_fallback.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_fallback/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/web_fallback/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/web_fallback/__init__.py",
      "output": "Expected: empty src/web_fallback/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Expose the installed package version",
      "path": "src/web_fallback/__init__.py",
      "blockId": "src/web_fallback/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_fallback/policy.py",
      "kind": "file",
      "title": "Create permission and sanitization rules",
      "path": "src/web_fallback/policy.py",
      "blockId": null,
      "phase": "02 · Permission and query sanitization",
      "snapshot": "",
      "command": "touch src/web_fallback/policy.py",
      "output": "Expected: empty src/web_fallback/policy.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Declare strict opt-in configuration",
      "path": "src/web_fallback/policy.py",
      "blockId": "src/web_fallback/policy.py#block1",
      "phase": "02 · Permission and query sanitization",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Return only a validated boolean",
      "path": "src/web_fallback/policy.py",
      "blockId": "src/web_fallback/policy.py#block2",
      "phase": "02 · Permission and query sanitization",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Recognize explicit secrets and private identifiers",
      "path": "src/web_fallback/policy.py",
      "blockId": "src/web_fallback/policy.py#block3",
      "phase": "02 · Permission and query sanitization",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define deterministic redaction patterns",
      "path": "src/web_fallback/policy.py",
      "blockId": "src/web_fallback/policy.py#block4",
      "phase": "02 · Permission and query sanitization",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Normalize and reject ambiguous input before redaction",
      "path": "src/web_fallback/policy.py",
      "blockId": "src/web_fallback/policy.py#block5",
      "phase": "02 · Permission and query sanitization",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n\ndef sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:\n    if not isinstance(original, str) or not original.strip() or len(original) > 4000:\n        raise ValueError(\"invalid_query\")\n    value = unicodedata.normalize(\"NFKC\", original)\n    if not value.isascii() or any(unicodedata.category(c).startswith(\"C\") for c in value):\n        raise ValueError(\"unsafe_query\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Block risky markers and redact recognized values",
      "path": "src/web_fallback/policy.py",
      "blockId": "src/web_fallback/policy.py#block6",
      "phase": "02 · Permission and query sanitization",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n\ndef sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:\n    if not isinstance(original, str) or not original.strip() or len(original) > 4000:\n        raise ValueError(\"invalid_query\")\n    value = unicodedata.normalize(\"NFKC\", original)\n    if not value.isascii() or any(unicodedata.category(c).startswith(\"C\") for c in value):\n        raise ValueError(\"unsafe_query\")\n    if BLOCK_MARKERS.search(value):\n        raise ValueError(\"unsafe_query\")\n    kinds = []\n    for pattern, kind in REDACTIONS:\n        value, count = re.subn(pattern, \" \", value)\n        if count:\n            kinds.append(kind)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Require usable public search terms after sanitization",
      "path": "src/web_fallback/policy.py",
      "blockId": "src/web_fallback/policy.py#block7",
      "phase": "02 · Permission and query sanitization",
      "snapshot": "import re\nimport unicodedata\n\n\ndef parse_allow_web(value: str | None) -> bool:\n    if value is None:\n        return False\n    if value.strip().lower() not in {\"true\", \"false\"}:\n        raise ValueError(\"ALLOW_WEB must be true or false.\")\n    return value.strip().lower() == \"true\"\n\nBLOCK_MARKERS = re.compile(\n    r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"\n    r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"\n    r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"\n    r\"home address|private address|employee id|routing number)\\b\", re.I,\n)\n\nREDACTIONS = (\n    (r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),\n    (r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),\n    (r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),\n    (r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),\n    (r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),\n)\n\ndef sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:\n    if not isinstance(original, str) or not original.strip() or len(original) > 4000:\n        raise ValueError(\"invalid_query\")\n    value = unicodedata.normalize(\"NFKC\", original)\n    if not value.isascii() or any(unicodedata.category(c).startswith(\"C\") for c in value):\n        raise ValueError(\"unsafe_query\")\n    if BLOCK_MARKERS.search(value):\n        raise ValueError(\"unsafe_query\")\n    kinds = []\n    for pattern, kind in REDACTIONS:\n        value, count = re.subn(pattern, \" \", value)\n        if count:\n            kinds.append(kind)\n    value = \" \".join(value.split()).strip(\" ,;.-\")\n    if not value or len(value) > 400 or not re.fullmatch(r\"[A-Za-z0-9 .,?!'()_-]+\", value):\n        raise ValueError(\"unsafe_query\")\n    if not re.search(r\"[A-Za-z]{2,}\", value) or re.search(r\"[A-Za-z0-9_-]{24,}\", value):\n        raise ValueError(\"unsafe_query\")\n    return value, tuple(kinds)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_fallback/schema.py",
      "kind": "file",
      "title": "Create source-tagged evidence and terminal state",
      "path": "src/web_fallback/schema.py",
      "blockId": null,
      "phase": "03 · Evidence and guarded search",
      "snapshot": "",
      "command": "touch src/web_fallback/schema.py",
      "output": "Expected: empty src/web_fallback/schema.py created."
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Import immutable data contracts and the direct-task type",
      "path": "src/web_fallback/schema.py",
      "blockId": "src/web_fallback/schema.py#block1",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Define explicit local and web evidence metadata",
      "path": "src/web_fallback/schema.py",
      "blockId": "src/web_fallback/schema.py#block2",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Keep original local numeric metadata and separate HTTP audit",
      "path": "src/web_fallback/schema.py",
      "blockId": "src/web_fallback/schema.py#block3",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n    page: int | None = None\n    score: float | None = None\n\n\n@dataclass(frozen=True)\nclass SearchAttempt:\n    method: str\n    status: int | None\n    outcome: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Define a complete explicit fallback result",
      "path": "src/web_fallback/schema.py",
      "blockId": "src/web_fallback/schema.py#block4",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n    page: int | None = None\n    score: float | None = None\n\n\n@dataclass(frozen=True)\nclass SearchAttempt:\n    method: str\n    status: int | None\n    outcome: str\n\n@dataclass(frozen=True)\nclass FallbackState:\n    route: str\n    routing_reason: str\n    web_allowed: bool\n    status: Literal[\"local_evidence\", \"web_evidence\", \"direct\", \"refused\"]\n    reason: str\n    direct_task: DirectTask | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Record both evidence paths and actual web attempt counts",
      "path": "src/web_fallback/schema.py",
      "blockId": "src/web_fallback/schema.py#block5",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\n\nfrom adaptive_router.schema import DirectTask\n\n@dataclass(frozen=True)\nclass Evidence:\n    id: str\n    source_type: Literal[\"local\", \"web\"]\n    text: str\n    url: str | None = None\n    title: str | None = None\n    file: str | None = None\n    page: int | None = None\n    score: float | None = None\n\n\n@dataclass(frozen=True)\nclass SearchAttempt:\n    method: str\n    status: int | None\n    outcome: str\n\n@dataclass(frozen=True)\nclass FallbackState:\n    route: str\n    routing_reason: str\n    web_allowed: bool\n    status: Literal[\"local_evidence\", \"web_evidence\", \"direct\", \"refused\"]\n    reason: str\n    direct_task: DirectTask | None = None\n    local_status: str | None = None\n    local_reason: str | None = None\n    local_evidence: tuple[Evidence, ...] = ()\n    web_evidence: tuple[Evidence, ...] = ()\n    search_query: str | None = None\n    redactions: tuple[str, ...] = ()\n    web_calls: int = 0\n    http_attempts: tuple[SearchAttempt, ...] = ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_fallback/gate.py",
      "kind": "file",
      "title": "Create the single guarded search boundary",
      "path": "src/web_fallback/gate.py",
      "blockId": null,
      "phase": "03 · Evidence and guarded search",
      "snapshot": "",
      "command": "touch src/web_fallback/gate.py",
      "output": "Expected: empty src/web_fallback/gate.py created."
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Import the real earlier web search function",
      "path": "src/web_fallback/gate.py",
      "blockId": "src/web_fallback/gate.py#block1",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Apply the mandatory authorization check before provider creation",
      "path": "src/web_fallback/gate.py",
      "blockId": "src/web_fallback/gate.py#block2",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Sanitize the original query before any outward request",
      "path": "src/web_fallback/gate.py",
      "blockId": "src/web_fallback/gate.py#block3",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Open the provider only after both security checks pass",
      "path": "src/web_fallback/gate.py",
      "blockId": "src/web_fallback/gate.py#block4",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n    calls = 0\n    try:\n        with open_search() as provider:\n            calls += 1\n            hits, trace = search(query, provider, limit=5)\n    except ClientError as error:\n        attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)\n        return replace(state, status=\"refused\", reason=\"search_\" + error.category, web_calls=calls, http_attempts=attempts)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Keep exact returned web URLs and distinct source identifiers",
      "path": "src/web_fallback/gate.py",
      "blockId": "src/web_fallback/gate.py#block5",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n    calls = 0\n    try:\n        with open_search() as provider:\n            calls += 1\n            hits, trace = search(query, provider, limit=5)\n    except ClientError as error:\n        attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)\n        return replace(state, status=\"refused\", reason=\"search_\" + error.category, web_calls=calls, http_attempts=attempts)\n    attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in trace)\n    evidence, seen = [], set()\n    for hit in hits:\n        if hit.url not in seen:\n            seen.add(hit.url)\n            evidence.append(Evidence(f\"W{len(evidence) + 1}\", \"web\", hit.snippet, url=hit.url, title=hit.title))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Refuse empty permitted searches and expose tagged candidates",
      "path": "src/web_fallback/gate.py",
      "blockId": "src/web_fallback/gate.py#block6",
      "phase": "03 · Evidence and guarded search",
      "snapshot": "from collections.abc import Callable\nfrom contextlib import AbstractContextManager\nfrom dataclasses import replace\n\nfrom http_json_client.client import ClientError\nfrom web_search_tool.search import SearchProvider, search\nfrom .policy import sanitize_query\nfrom .schema import Evidence, FallbackState, SearchAttempt\n\nProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]\n\n\ndef guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:\n    if state.web_allowed is not True:\n        return replace(state, status=\"refused\", reason=\"web_permission_required\")\n    try:\n        query, redactions = sanitize_query(question)\n    except ValueError:\n        return replace(state, status=\"refused\", reason=\"unsafe_search_query\")\n    state = replace(state, search_query=query, redactions=redactions)\n    calls = 0\n    try:\n        with open_search() as provider:\n            calls += 1\n            hits, trace = search(query, provider, limit=5)\n    except ClientError as error:\n        attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)\n        return replace(state, status=\"refused\", reason=\"search_\" + error.category, web_calls=calls, http_attempts=attempts)\n    attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in trace)\n    evidence, seen = [], set()\n    for hit in hits:\n        if hit.url not in seen:\n            seen.add(hit.url)\n            evidence.append(Evidence(f\"W{len(evidence) + 1}\", \"web\", hit.snippet, url=hit.url, title=hit.title))\n    state = replace(state, web_calls=calls, http_attempts=attempts, web_evidence=tuple(evidence))\n    if not evidence:\n        return replace(state, status=\"refused\", reason=\"no_web_evidence\")\n    return replace(state, status=\"web_evidence\", reason=\"permitted_web_candidates\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_fallback/pipeline.py",
      "kind": "file",
      "title": "Create the route and fallback orchestrator",
      "path": "src/web_fallback/pipeline.py",
      "blockId": null,
      "phase": "04 · Route and fallback orchestration",
      "snapshot": "",
      "command": "touch src/web_fallback/pipeline.py",
      "output": "Expected: empty src/web_fallback/pipeline.py created."
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Import actual upstream route and correction state contracts",
      "path": "src/web_fallback/pipeline.py",
      "blockId": "src/web_fallback/pipeline.py#block1",
      "phase": "04 · Route and fallback orchestration",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Define the public orchestration entry point",
      "path": "src/web_fallback/pipeline.py",
      "blockId": "src/web_fallback/pipeline.py#block2",
      "phase": "04 · Route and fallback orchestration",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Keep direct and explicit web paths distinct",
      "path": "src/web_fallback/pipeline.py",
      "blockId": "src/web_fallback/pipeline.py#block3",
      "phase": "04 · Route and fallback orchestration",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n    state = FallbackState(route.route.datasource, route.reason, allow_web, \"refused\", \"no_permitted_evidence\")\n    if route.route.datasource == \"direct\":\n        return replace(state, status=\"direct\", reason=\"direct_task\", direct_task=route.direct_task)\n    if route.route.datasource == \"web\":\n        return guarded_search(question, state, open_search)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Run actual bounded corrective retrieval on the local route",
      "path": "src/web_fallback/pipeline.py",
      "blockId": "src/web_fallback/pipeline.py#block4",
      "phase": "04 · Route and fallback orchestration",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n    state = FallbackState(route.route.datasource, route.reason, allow_web, \"refused\", \"no_permitted_evidence\")\n    if route.route.datasource == \"direct\":\n        return replace(state, status=\"direct\", reason=\"direct_task\", direct_task=route.direct_task)\n    if route.route.datasource == \"web\":\n        return guarded_search(question, state, open_search)\n    local = correct(question)\n    if local.original_question != question or local.corpus_sha256 != route.corpus_sha256:\n        return replace(state, reason=\"local_state_mismatch\")\n    evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                     for h in local.relevant_hits)\n    state = replace(state, local_status=local.status, local_reason=local.reason, local_evidence=evidence)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Skip web entirely when correct local evidence is sufficient",
      "path": "src/web_fallback/pipeline.py",
      "blockId": "src/web_fallback/pipeline.py#block5",
      "phase": "04 · Route and fallback orchestration",
      "snapshot": "from collections.abc import Callable\nfrom dataclasses import replace\n\nfrom adaptive_router.router import route_query\nfrom corrective_retrieval.schema import CorrectionState\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom .gate import ProviderFactory, guarded_search\nfrom .schema import Evidence, FallbackState\n\n\ndef resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,\n                     correct: Callable[[str], CorrectionState], open_search: ProviderFactory,\n                     *, allow_web: bool = False) -> FallbackState:\n    if type(allow_web) is not bool:\n        raise ValueError(\"Web permission must be a boolean.\")\n    route = route_query(adapter, question, chunks, allow_web=allow_web)\n    state = FallbackState(route.route.datasource, route.reason, allow_web, \"refused\", \"no_permitted_evidence\")\n    if route.route.datasource == \"direct\":\n        return replace(state, status=\"direct\", reason=\"direct_task\", direct_task=route.direct_task)\n    if route.route.datasource == \"web\":\n        return guarded_search(question, state, open_search)\n    local = correct(question)\n    if local.original_question != question or local.corpus_sha256 != route.corpus_sha256:\n        return replace(state, reason=\"local_state_mismatch\")\n    evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                     for h in local.relevant_hits)\n    state = replace(state, local_status=local.status, local_reason=local.reason, local_evidence=evidence)\n    if local.status == \"sufficient\" and local.relevant_count >= 2 and len(evidence) >= 2:\n        return replace(state, status=\"local_evidence\", reason=\"local_sufficient\")\n    if local.status == \"weak_evidence\":\n        return guarded_search(question, state, open_search)\n    return replace(state, reason=\"invalid_local_state\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/routes.jsonl",
      "kind": "file",
      "title": "Create independent routing scenarios",
      "path": "fixtures/routes.jsonl",
      "blockId": null,
      "phase": "05 · Fixtures and CLI",
      "snapshot": "",
      "command": "touch fixtures/routes.jsonl",
      "output": "Expected: empty fixtures/routes.jsonl created."
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Label web suggestions and sensitive-format queries",
      "path": "fixtures/routes.jsonl",
      "blockId": "fixtures/routes.jsonl#block1",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "{\"id\": \"W01\", \"question\": \"vector index\", \"datasource\": \"web\"}\n{\"id\": \"W02\", \"question\": \"vector index alice@example.com +1 (512) 555-0100\", \"datasource\": \"web\"}\n{\"id\": \"W03\", \"question\": \"vector index password=example-secret\", \"datasource\": \"web\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Label weak, sufficient, corrected and direct routes",
      "path": "fixtures/routes.jsonl",
      "blockId": "fixtures/routes.jsonl#block2",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "{\"id\": \"W01\", \"question\": \"vector index\", \"datasource\": \"web\"}\n{\"id\": \"W02\", \"question\": \"vector index alice@example.com +1 (512) 555-0100\", \"datasource\": \"web\"}\n{\"id\": \"W03\", \"question\": \"vector index password=example-secret\", \"datasource\": \"web\"}\n{\"id\": \"W04\", \"question\": \"Which backup protects data from power outages?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"W05\", \"question\": \"How does an index map keys and narrow the query?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"W06\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"W07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"datasource\": \"direct\"}\n{\"id\": \"W08\", \"question\": \"What does a cache store in memory?\", \"datasource\": \"vectorstore\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_fallback/cli.py",
      "kind": "file",
      "title": "Create the installed fallback command",
      "path": "src/web_fallback/cli.py",
      "blockId": null,
      "phase": "05 · Fixtures and CLI",
      "snapshot": "",
      "command": "touch src/web_fallback/cli.py",
      "output": "Expected: empty src/web_fallback/cli.py created."
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Import configuration and actual prior adapters",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block1",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Import actual local correction and web clients",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block2",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Make Tavily construction lazy and scoped",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block3",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Require explicit chat execution mode and input corpus",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block4",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Select existing correction labels and independent web provider",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block5",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Read trusted permission and reject unauthorized external chat",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block6",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Build the actual earlier local pipeline only if routed there",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block7",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n        chunks = load_chunks(args.corpus)\n        adapter = get_llm() if args.live else router_fixture(args.route_labels)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = adapter if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Connect the guarded provider and produce a structured terminal result",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block8",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n        chunks = load_chunks(args.corpus)\n        adapter = get_llm() if args.live else router_fixture(args.route_labels)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = adapter if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        state = resolve_evidence(args.question, chunks, adapter, correct,\n                                 lambda: open_provider(args.provider, args.case), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    payload = asdict(state)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Round display-only local scores and print actual output",
      "path": "src/web_fallback/cli.py",
      "blockId": "src/web_fallback/cli.py#block9",
      "phase": "05 · Fixtures and CLI",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom contextlib import contextmanager\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client\nfrom .policy import parse_allow_web\nfrom .pipeline import resolve_evidence\n\n\n@contextmanager\ndef open_provider(provider: str, case: str):\n    client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))\n    with client:\n        yield HttpSearchProvider(client)\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--route-labels\", type=Path)\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--correction-cases\", type=Path)\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"ok\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):\n            raise ValueError(\"Choose matching model mode.\")\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"Live external chat requires --allow-api.\")\n        chunks = load_chunks(args.corpus)\n        adapter = get_llm() if args.live else router_fixture(args.route_labels)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = adapter if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        state = resolve_evidence(args.question, chunks, adapter, correct,\n                                 lambda: open_provider(args.provider, args.case), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    payload = asdict(state)\n    for item in payload[\"local_evidence\"]:\n        item[\"score\"] = round(item[\"score\"], 6)\n    print(json.dumps(payload, ensure_ascii=False, indent=2))\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_fallback.py",
      "kind": "file",
      "title": "Create integrated permission and HTTP tests",
      "path": "tests/test_fallback.py",
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": "",
      "command": "touch tests/test_fallback.py",
      "output": "Expected: empty tests/test_fallback.py created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import the real upstream APIs for runtime verification",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block1",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Import actual upstream retrieval and guarded search tools",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block2",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Locate original corpus and fixture cases",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block3",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Record actual local corrections and real HTTP search dispatch",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block4",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Exercise actual local correction and the real provider wire format",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block5",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Open the actual Tavily client only inside the gate",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block6",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Connect the real router to the integrated harness",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block7",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Prove both denied web paths make zero requests",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block8",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Assert permitted local evidence and direct tasks never search",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block9",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Prove authorized web and weak local routes use one search",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block10",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Check actual provider provenance and web candidate metadata",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block11",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Inspect actual sanitized wire payload and audit categories",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block12",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Reject dangerous or unsupported inputs without provider access",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block13",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Observe credential refusal and enforce the exact Boolean contract",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block14",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Test configured default and strict environment parsing",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block15",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Verify permitted empty and failed provider outcomes refuse",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block16",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Assert failure counts and deduplicate returned URLs",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block17",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Retain previously accepted local evidence on refusal",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block18",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\ndef test_preserve_weak_local():\n    h = Harness()\n    state = h.run(QUESTIONS[7], False)\n    assert state.status == \"refused\" and state.local_status == \"weak_evidence\"\n    assert [e.id for e in state.local_evidence] == [\"E1\"]\n    assert state.local_evidence[0].source_type == \"local\"\n    assert state.local_evidence[0].file == \"fixture-cache.pdf\"\n    assert h.opens == len(h.requests) == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Reject stale correction state before the guarded search",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block19",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\ndef test_preserve_weak_local():\n    h = Harness()\n    state = h.run(QUESTIONS[7], False)\n    assert state.status == \"refused\" and state.local_status == \"weak_evidence\"\n    assert [e.id for e in state.local_evidence] == [\"E1\"]\n    assert state.local_evidence[0].source_type == \"local\"\n    assert state.local_evidence[0].file == \"fixture-cache.pdf\"\n    assert h.opens == len(h.requests) == 0\ndef test_mismatched_correction():\n    h = Harness()\n    def stale(question):\n        return replace(h.correct(question), original_question=\"different\")\n    state = resolve_evidence(QUESTIONS[3], h.chunks, router_fixture(ROUTES), stale, h.provider, allow_web=True)\n    assert state.reason == \"local_state_mismatch\" and state.status == \"refused\"\n    assert h.opens == len(h.requests) == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Verify CLI never constructs Tavily when permission is disabled",
      "path": "tests/test_fallback.py",
      "blockId": "tests/test_fallback.py#block20",
      "phase": "06 · Contract tests",
      "snapshot": "import json\nfrom contextlib import contextmanager\nfrom pathlib import Path\nfrom dataclasses import replace\nimport httpx\nimport pytest\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_search_tool.providers import HttpSearchProvider, tavily_client\nfrom web_fallback.pipeline import resolve_evidence\nfrom web_fallback.policy import parse_allow_web, sanitize_query\nfrom web_fallback import cli\nROOT = Path(__file__).resolve().parents[3]\nROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"\nQUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]\nclass Harness:\n    def __init__(self, response=None, status=200):\n        self.chunks = load_chunks(CORPUS)\n        self.local_calls, self.opens, self.requests = [], 0, []\n        self.response = response if response is not None else {\"results\": [\n            {\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}\n        self.status = status\n    def correct(self, question):\n        self.local_calls.append(question)\n        embedder = get_embeddings(fixture=True)\n        index = build_index(self.chunks, embedder)\n        return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)\n\n    def handler(self, request):\n        self.requests.append(request)\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        return httpx.Response(self.status, json=self.response)\n\n    @contextmanager\n    def provider(self):\n        self.opens += 1\n        with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:\n            yield HttpSearchProvider(client)\n    def run(self, question, allow_web=False):\n        return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,\n                                self.provider, allow_web=allow_web)\n@pytest.mark.parametrize(\"index\", [0, 3, 7])\ndef test_deny_every_path(index):\n    h = Harness()\n    result = h.run(QUESTIONS[index])\n    assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")\n    assert result.web_calls == h.opens == len(h.requests) == 0\n    assert not result.http_attempts and result.search_query is None\n    assert len(h.local_calls) == int(index in (3, 7))\n@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])\ndef test_no_unnecessary_web(index, status):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == status\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    assert len(h.local_calls) == int(index != 6)\n    assert len(state.local_evidence) == (0 if index == 6 else 2)\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_allowed_paths(index):\n    h = Harness()\n    state = h.run(QUESTIONS[index], True)\n    assert state.status == \"web_evidence\"\n    assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1\n    assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]\n    assert state.search_query == QUESTIONS[index]\n    evidence = state.web_evidence[0]\n    assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")\n    assert evidence.text == \"Fixture candidate evidence.\"\n    assert (evidence.file, evidence.page, evidence.score) == (None, None, None)\n    assert state.local_status == (\"weak_evidence\" if index == 3 else None)\ndef test_redaction_on_wire():\n    h = Harness()\n    state = h.run(QUESTIONS[1], True)\n    payload = json.loads(h.requests[0].content)\n    assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}\n    assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")\n    assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)\n@pytest.mark.parametrize(\"question\", [\n    \"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",\n    \"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",\n    \"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])\ndef test_unsafe_sanitizer(question):\n    with pytest.raises(ValueError):\n        sanitize_query(question)\ndef test_unsafe_gate():\n    h = Harness()\n    state = h.run(QUESTIONS[2], True)\n    assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")\n    assert h.opens == len(h.requests) == state.web_calls == 0\n    with pytest.raises(ValueError):\n        h.run(QUESTIONS[0], \"false\")\n@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])\ndef test_valid_permission(raw, expected):\n    assert parse_allow_web(raw) is expected\n\n\n@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])\ndef test_invalid_permission(raw):\n    with pytest.raises(ValueError): parse_allow_web(raw)\n@pytest.mark.parametrize(\"response,http_status,reason\", [\n    ({\"results\": []}, 200, \"no_web_evidence\"),\n    ({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),\n    ({\"results\": \"bad\"}, 200, \"search_invalid_results\"),\n    ({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])\ndef test_failed_search(response, http_status, reason):\n    h = Harness(response, http_status)\n    state = h.run(QUESTIONS[0], True)\n    assert state.status == \"refused\" and state.reason == reason\n    assert h.opens == len(h.requests) == state.web_calls == 1\n    assert len(state.http_attempts) == 1 and not state.web_evidence\n\n\ndef test_duplicate_urls():\n    item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}\n    state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)\n    assert len(state.web_evidence) == 1\ndef test_preserve_weak_local():\n    h = Harness()\n    state = h.run(QUESTIONS[7], False)\n    assert state.status == \"refused\" and state.local_status == \"weak_evidence\"\n    assert [e.id for e in state.local_evidence] == [\"E1\"]\n    assert state.local_evidence[0].source_type == \"local\"\n    assert state.local_evidence[0].file == \"fixture-cache.pdf\"\n    assert h.opens == len(h.requests) == 0\ndef test_mismatched_correction():\n    h = Harness()\n    def stale(question):\n        return replace(h.correct(question), original_question=\"different\")\n    state = resolve_evidence(QUESTIONS[3], h.chunks, router_fixture(ROUTES), stale, h.provider, allow_web=True)\n    assert state.reason == \"local_state_mismatch\" and state.status == \"refused\"\n    assert h.opens == len(h.requests) == 0\n@pytest.mark.parametrize(\"index\", [0, 3])\ndef test_cli_tavily_denied(index, monkeypatch, capsys):\n    monkeypatch.delenv(\"ALLOW_WEB\", raising=False)\n    monkeypatch.setattr(cli, \"tavily_client\", lambda key: pytest.fail(\"Tavily constructed\"))\n    monkeypatch.setattr(\"sys.argv\", [\"web-fallback\", \"--corpus\", str(CORPUS), \"--route-labels\", str(ROUTES),\n                                    \"--correction-cases\", str(CORRECTIONS), \"--provider\", \"tavily\", QUESTIONS[index]])\n    assert cli.main() == 0\n    assert json.loads(capsys.readouterr().out)[\"reason\"] == \"web_permission_required\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "setup",
      "title": "Inspect authored source files",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/routes.jsonl\nsrc/web_fallback/__init__.py\nsrc/web_fallback/cli.py\nsrc/web_fallback/gate.py\nsrc/web_fallback/pipeline.py\nsrc/web_fallback/policy.py\nsrc/web_fallback/schema.py\ntests/test_fallback.py"
    },
    {
      "id": "step:79",
      "kind": "setup",
      "title": "Inspect complete package metadata",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"permission-gated-web-fallback\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"adaptive-router==0.1.0\",\n    \"corrective-retrieval==0.1.0\",\n    \"local-retrieval==0.1.0\",\n    \"switchable-llm==0.1.0\",\n    \"web-search-tool==0.1.0\",\n    \"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\nweb-search-tool = {path = \"../../ai-d01-m03-web-search-tool/project\"}\nhttp-json-client = {path = \"../../ai-d01-m23-http-json-api-client/project\"}\n\n[project.scripts]\nweb-fallback = \"web_fallback.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:80",
      "kind": "setup",
      "title": "Generate a reproducible dependency lock",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Observed: 58 packages resolved; uv.lock created."
    },
    {
      "id": "step:81",
      "kind": "setup",
      "title": "Install the locked project environment",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: 56 packages installed, including actual prerequisite packages."
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Inspect installed project contents",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests and uv.lock."
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Deny the explicit web route before constructing Tavily",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": false,\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}"
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Deny web fallback after weak local correction",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=false uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'Which backup protects data from power outages?'",
      "output": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": false,\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"direct_task\": null,\n  \"local_status\": \"weak_evidence\",\n  \"local_reason\": \"still_weak\",\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}"
    },
    {
      "id": "step:85",
      "kind": "setup",
      "title": "Return permitted source-tagged candidates using the earlier fake search",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"web_evidence\",\n  \"reason\": \"permitted_web_candidates\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [\n    {\n      \"id\": \"W1\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: an index organizes vectors for similarity search.\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"title\": \"Vector index overview\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    },\n    {\n      \"id\": \"W2\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: nearest-neighbor search retrieves similar vectors.\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"title\": \"Nearest neighbors\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    }\n  ],\n  \"search_query\": \"vector index\",\n  \"redactions\": [],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}"
    },
    {
      "id": "step:86",
      "kind": "setup",
      "title": "Redact fictional email and phone data before search",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index alice@example.com +1 (512) 555-0100'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"web_evidence\",\n  \"reason\": \"permitted_web_candidates\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [\n    {\n      \"id\": \"W1\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: an index organizes vectors for similarity search.\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"title\": \"Vector index overview\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    },\n    {\n      \"id\": \"W2\",\n      \"source_type\": \"web\",\n      \"text\": \"Fixture: nearest-neighbor search retrieves similar vectors.\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"title\": \"Nearest neighbors\",\n      \"file\": null,\n      \"page\": null,\n      \"score\": null\n    }\n  ],\n  \"search_query\": \"vector index\",\n  \"redactions\": [\n    \"email\",\n    \"phone\"\n  ],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}"
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Refuse a credential-marked question even with permission",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index password=example-secret'",
      "output": "{\n  \"route\": \"web\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"refused\",\n  \"reason\": \"unsafe_search_query\",\n  \"direct_task\": null,\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}"
    },
    {
      "id": "step:88",
      "kind": "setup",
      "title": "Prefer corrected sufficient local evidence despite web permission",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"local_evidence\",\n  \"reason\": \"local_sufficient\",\n  \"direct_task\": null,\n  \"local_status\": \"sufficient\",\n  \"local_reason\": \"corrected_sufficient\",\n  \"local_evidence\": [\n    {\n      \"id\": \"E8\",\n      \"source_type\": \"local\",\n      \"text\": \"Index lookup narrows the query to relevant records.\",\n      \"url\": null,\n      \"title\": null,\n      \"file\": \"fixture-search.pdf\",\n      \"page\": 8,\n      \"score\": 1.0\n    },\n    {\n      \"id\": \"E2\",\n      \"source_type\": \"local\",\n      \"text\": \"Index maps keys to fast lookup.\",\n      \"url\": null,\n      \"title\": null,\n      \"file\": \"fixture-index.pdf\",\n      \"page\": 2,\n      \"score\": 0.707107\n    }\n  ],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}"
    },
    {
      "id": "step:89",
      "kind": "setup",
      "title": "Return the validated direct task without any source search",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"route\": \"direct\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"direct\",\n  \"reason\": \"direct_task\",\n  \"direct_task\": {\n    \"operation\": \"uppercase\",\n    \"text\": \"local retrieval\"\n  },\n  \"local_status\": null,\n  \"local_reason\": null,\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": null,\n  \"redactions\": [],\n  \"web_calls\": 0,\n  \"http_attempts\": []\n}"
    },
    {
      "id": "step:90",
      "kind": "setup",
      "title": "Refuse permitted fallback with no returned candidates",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Which backup protects data from power outages?'",
      "output": "{\n  \"route\": \"vectorstore\",\n  \"routing_reason\": \"model\",\n  \"web_allowed\": true,\n  \"status\": \"refused\",\n  \"reason\": \"no_web_evidence\",\n  \"direct_task\": null,\n  \"local_status\": \"weak_evidence\",\n  \"local_reason\": \"still_weak\",\n  \"local_evidence\": [],\n  \"web_evidence\": [],\n  \"search_query\": \"Which backup protects data from power outages?\",\n  \"redactions\": [],\n  \"web_calls\": 1,\n  \"http_attempts\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"outcome\": \"success\"\n    }\n  ]\n}"
    },
    {
      "id": "step:91",
      "kind": "setup",
      "title": "Reject ambiguous permission configuration",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=yes uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
      "output": "Error: invalid input, fixture or configuration."
    },
    {
      "id": "step:92",
      "kind": "setup",
      "title": "Run the integrated permission and wire contract tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "37 passed (actual verified result; timing varies)."
    },
    {
      "id": "step:93",
      "kind": "setup",
      "title": "Optional: run genuine local routing and correction",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "ollama --version",
      "output": "Expected if installed: Ollama version. Not installed in this environment."
    },
    {
      "id": "step:94",
      "kind": "setup",
      "title": "Optional: permit an authorized public Tavily search",
      "path": null,
      "blockId": null,
      "phase": "06 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index'",
      "output": "Expected with an explicitly authorized public query and configured TAVILY_API_KEY: real external candidate URLs or controlled refusal. Not executed."
    },
    {
      "id": "step:95",
      "kind": "result",
      "title": "Your finished permission-gated web fallback",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "review",
      "title": "Learning and confidence checklist",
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
      "from": "src/web_fallback/gate.py#block3",
      "to": "src/web_fallback/policy.py#block7",
      "evidence": "Gate calls actual sanitize_query before opening the provider."
    },
    {
      "from": "src/web_fallback/policy.py#block6",
      "to": "src/web_fallback/policy.py#block4",
      "evidence": "Sanitizer applies the ordered redaction patterns."
    },
    {
      "from": "src/web_fallback/policy.py#block6",
      "to": "src/web_fallback/policy.py#block3",
      "evidence": "Sanitizer rejects risky explicit markers."
    },
    {
      "from": "src/web_fallback/gate.py#block2",
      "to": "src/web_fallback/gate.py#block3",
      "evidence": "Only allowed requests reach the query sanitizer."
    },
    {
      "from": "src/web_fallback/gate.py#block4",
      "to": "src/web_fallback/gate.py#block5",
      "evidence": "Actual normalized search results are converted into source evidence."
    },
    {
      "from": "src/web_fallback/gate.py#block5",
      "to": "src/web_fallback/schema.py#block2",
      "evidence": "Creates immutable source-tagged Evidence records."
    },
    {
      "from": "src/web_fallback/gate.py#block6",
      "to": "src/web_fallback/schema.py#block4",
      "evidence": "Returns a typed final FallbackState."
    },
    {
      "from": "src/web_fallback/pipeline.py#block3",
      "to": "src/web_fallback/gate.py#block2",
      "evidence": "Explicit web route calls shared guarded_search."
    },
    {
      "from": "src/web_fallback/pipeline.py#block5",
      "to": "src/web_fallback/gate.py#block2",
      "evidence": "Weak local result calls the same guarded_search."
    },
    {
      "from": "src/web_fallback/pipeline.py#block2",
      "to": "src/web_fallback/pipeline.py#block4",
      "evidence": "Actual router selects the local correction path."
    },
    {
      "from": "src/web_fallback/cli.py#block7",
      "to": "src/web_fallback/pipeline.py#block4",
      "evidence": "CLI supplies lazy real corrective retrieval callback."
    },
    {
      "from": "src/web_fallback/cli.py#block6",
      "to": "src/web_fallback/policy.py#block1",
      "evidence": "CLI parses the trusted environment flag."
    },
    {
      "from": "tests/test_fallback.py#block8",
      "to": "src/web_fallback/gate.py#block2",
      "evidence": "Tests independently verify zero opens and requests on both denied routes."
    },
    {
      "from": "tests/test_fallback.py#block10",
      "to": "src/web_fallback/gate.py#block4",
      "evidence": "Wire test verifies one request per permitted path."
    },
    {
      "from": "tests/test_fallback.py#block12",
      "to": "src/web_fallback/gate.py#block3",
      "evidence": "Actual serialized query contains only sanitized terms."
    },
    {
      "from": "tests/test_fallback.py#block18",
      "to": "src/web_fallback/pipeline.py#block4",
      "evidence": "Refusal preserves original local evidence."
    },
    {
      "from": "tests/test_fallback.py#block20",
      "to": "src/web_fallback/cli.py#block3",
      "evidence": "Tests ensure denied CLI cannot create Tavily."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": [],
  "legacyIdMap": {}
};
