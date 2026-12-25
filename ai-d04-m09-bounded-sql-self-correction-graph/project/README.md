# D04-M09 — Bounded SQL Self-Correction Graph

Day 04 · learning order position 9. Reuses the actual [schema linker](../../ai-d04-m04-schema-linking/project/), [draft parser and grounded messages](../../ai-d04-m05-text-to-sql-generator/project/), [clarification rules](../../ai-d04-m06-ambiguous-question-clarification/project/), [AST validator](../../ai-d04-m07-sql-ast-and-data-access-validator/project/) and [read-only executor](../../ai-d04-m08-read-only-sql-executor-with-timeout/project/). Uses the bounded StateGraph, explicit conditionals, reducer trace, independent dispatch budget and recursion guard patterns from [D03-M09](../../ai-d03-m09-bounded-adaptive-rag-graph/project/), with the same LangGraph 0.6.11 pin.

## Install and run

From repository root with Python 3.12, uv 0.13.15 and Bash/Git Bash:

```bash
cd ai-d04-m09-bounded-sql-self-correction-graph/project
uv sync --locked --python 3.12
uv run --locked chinook-gold init chinook.db
Q='How many registered customers?'
uv run --locked sql-correction chinook.db "$Q" --case clean
uv run --locked sql-correction chinook.db "$Q" --case column_repair
uv run --locked sql-correction chinook.db "$Q" --case database_repair
uv run --locked sql-correction chinook.db "$Q" --case last_allowed
uv run --locked sql-correction chinook.db "$Q" --case exhaust
uv run --locked sql-correction chinook.db "$Q" --case unsafe
uv run --locked sql-correction chinook.db "$Q" --case database_exhaust
uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved
uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved --choice top_invoices
uv run --locked pytest -q
```

JSON stdout, exit 0 successful execution, 1 controlled failure, 2 pending clarification. The named scenarios other than resolved require the exact customer-count question above and use scripted provider replies; no external service required. Resolved delegates the actual prior fixture for known choices. Do not infer live-model quality from the scripted cases. For optional live local inference an installed/configured Ollama instance with `llama3.1:8b` is required: `uv run --locked sql-correction chinook.db "$Q" --live`. Live inference was not run here. The optional local provider receives original/effective question data and permitted schema context; hosted APIs are not configured.

## Graph and safety boundaries

| Node | Actual operation | Allowed next nodes |
|---|---|---|
| clarify | M06 question checks, deterministic ambiguity, explicit offered option or restatement | select / finish |
| select | M04 actual grounded schema and trusted selected tables; unknown metric stops | generate / finish |
| generate | M05 grounded messages and strict draft parsing, with fixed repair guidance on retries | validate / generate / finish |
| validate | Actual M07 validate_generation with independently selected tables | execute / generate / finish |
| execute | Actual M08 execute_validated (rechecks exact approval, read-only + authorizer + limits) | generate / finish |
| finish | Record final outcome | END |

`run(path, question, provider, *, choice=None, attempt_limit=3, recursion_limit=16, timeout=5.0)` compiles a fresh real LangGraph StateGraph per invocation. Schema selected once after deterministic clarification and fixed across retries. Existing M06 rule helpers and offered option resolution are reused at the graph's explicit clarification node, rather than calling its combined generation/session function (which would hide dispatch accounting). Unknown/vague or model clarification ends the current run, no pending clarification executes. Caller may submit an explicit known choice in a new run; free-text restatement is a fresh request. No persistent session, hidden planning, automatic choice or checkpointer.

Provider dispatches charged before calling, including invalid output and provider errors, with independently enforced maximum of exactly three possible attempts including the first. Lower trusted integer limit allowed (1–3); actual LangGraph recursion limit 16, lower 1–16; per-query cooperative M08 timeout default five seconds, can shorten. Provider calls bounded by count, not OS total-run deadline; earlier local Ollama adapter has its own HTTP timeout. Trusted caller/provider code only; no arbitrary malicious callback sandbox.

M05's real grounded prompt and strict draft parser are reused directly at the generation node so the graph can add a fixed repair hint while keeping the original resolved question, schema, joins, glossary and date anchor identical. M07 validates every parsed nonpending candidate and M08 executes only its exact approval. New generation clears prior approval. Provider/parse errors are counted; malformed or screened proposals get DRAFT_INVALID; known validation faults receive fixed allowlisted guidance; runtime DATABASE, TIMEOUT, RESULT_SIZE or RESULT_LIMIT may retry. Authorization/configuration/other runtime trust failures and provider errors stop. No error leads to wider table selection, relaxed validation or execution of a rejected draft.

Report exposes status, reason, actual observed dispatches, fixed selected table names, safe clarification, last feedback category, last_safe_sql, last_safe_attempt, actual successful bounded result and ordered completed-node trace. last_safe_sql is a **redacted display-only representation** (literal values become ?, unknown identifier names become consistent alias_N); not the raw rejected draft, not an executable query, and null if no approved execution attempt was made. After later denied drafts, retain the most recent approved attempted preview and its attempt number. Trace excludes original question, raw draft, model reasoning, rejected SQL and raw database/provider errors. Successful result includes actual M08 column labels and rows; do not treat successful execution as verification of semantic accuracy or as general privacy protection for arbitrary generated answers. LangSmith tracing disabled at actual runtime; no checkpoint. One dependency pending-deprecation warning from LangGraph/serializer; no error.

## Verified fixture outcomes

| Scenario | Status | Dispatches | Runtime executions |
|---|---|---:|---:|
| clean | ok | 1 | 1 |
| column_repair | ok | 2 | 1 |
| database_repair | ok | 2 | 2 |
| last_allowed | ok | 3 | 2 |
| exhaust / unsafe | failed | 3 | 0 |
| database_exhaust | failed | 3 | 3 |
| pending choice | clarification | 0 | 0 |
| resolved top_invoices | ok | 1 | 1 |

53 automated tests cover observed actual provider dispatches, previous 20 scripted generation/clarification fixtures, real SQLite success and DB errors, real 0.2-second timeout repair, unchanged pinned fixture bytes, exact validation before every execution, safe fixed prompts, redacted approved preview, lower caps and real LangGraph recursion stop, malformed/mutation handling, pending model-clarification stop, restricted input and terminal runtime authorization test. Fixture model output does not substitute for actual graph or DB behavior.

Reference: [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview). The actual version is pinned to 0.6.11.

From repository root:

```bash
node tests/verify-bounded-sql-correction.cjs
```

Browser replay has 121 guided steps, 87 progressive code changes, 32 terminal steps, one output preview and one self-assessment checklist. All authored snapshots match real source files. The static page replays verified transcripts and never claims to run Python or SQLite. Generated uv.lock committed separately.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m09-bounded-sql-self-correction-graph/#step=0)
