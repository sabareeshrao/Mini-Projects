# D04-M06 — Ambiguous Question Clarification

Day 04 · position 6. Reuses [D04-M05 SQL generator](../../ai-d04-m05-text-to-sql-generator/project/), the real schema linker and glossary, and the official Chinook fixture. The known-question rules cover all three original ambiguous D04-M02 benchmark cases and an unspecified revenue comparison. The ten distinct choices resolve metric, period and definition explicitly. No generated SQL is executed.

## Run with the installed CLI

From the repository root, Python 3.12 and uv 0.13.15:

```bash
cd ai-d04-m06-ambiguous-question-clarification/project
uv sync --locked --python 3.12
uv run --locked chinook-gold init chinook.db
uv run --locked sql-clarify start chinook.db 'Who are our best customers?' > a01.json
cat a01.json
uv run --locked sql-clarify resume chinook.db a01.json --choice top_revenue
uv run --locked sql-clarify start chinook.db 'What are our most popular genres?' > a02.json
uv run --locked sql-clarify resume chinook.db a02.json --choice genre_units
uv run --locked sql-clarify start chinook.db 'How are recent sales doing?' > a03.json
uv run --locked sql-clarify resume chinook.db a03.json --choice revenue_30
uv run --locked pytest -q
```

Initialize only once if a pinned fixture does not already exist. The known ambiguity rule returns pending state even if the database is missing. Pending state has null generation and zero model calls. Resumption requires the exact currently offered option ID; it calls the previous real generator with a resolved question and preserves the original question, clarification asked, answer and resolved text. A model or upstream glossary clarification can instead request a complete restatement via `--restated-question` (the caller may revise the original intent; semantic equivalence is not proved).

## Public API and boundaries

`start(path, question, provider) -> Session` and `resume(path, session, answer, provider, restated=False) -> Session`. `dump_session` and `load_session` serialize/validate versioned state with bounded history (three answers) and 16 KiB size, strict fields and duplicate-key rejection. Caller-controlled JSON is not authenticated storage or a server-enforced global budget. Known choices are recomputed from trusted source on resume. Unknown or longer phrases are not silently truncated to a matched variant; the previous real generator and a conservative recent-period guard handle fallback clarification. Unsupported questions or malformed provider replies can fail. No general ambiguity classifier or guarantee of semantic equivalence.

Scripted default uses the ten supported explicit resolutions plus previous development fixture questions. The optional `--live` flag on start and resume selects the actual D04-M05 local Ollama provider. See the previous project's setup for the server/model. No actual model inference was tested. Scripted drafts are not model accuracy results, and no generated SQL executes. SQL AST validation and authorization are the next project.

## Verification

43 pytest tests verify three original benchmark pauses and resumes, all ten options with real schema-linked context, malformed input, tampered options, repeat and turn limits, and actual SQLite trace equivalence to linking-only context with unchanged database bytes. SQL text is inspected, not executed or scored against gold SQL. From repository root:

```bash
node tests/verify-ambiguous-clarification.cjs
```

The simulator is static replay with 117 guided steps: 83 code edits, 32 terminal steps, one final output and one confidence checklist. All source snapshots correspond to runnable source. Generated uv.lock is committed separately.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m06-ambiguous-question-clarification/#step=0)
