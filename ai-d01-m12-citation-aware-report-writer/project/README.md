# Citation-Aware Report Writer (D01-M12)

Turn real D01-M11 research-loop state and D01-M07 exact grounded findings into a balanced Markdown research brief. The default demonstration uses script-generated local evidence and a local structured writer. The browser is a static developer replay, not a live Python process.

## Run locally

In this project directory, from the cloned Mini-Projects repository:

```bash
uv sync --locked --python 3.12
uv run --locked cited-report --case early
uv run --locked cited-report --case recover
uv run --locked cited-report --case persistent
uv run --locked cited-report --case empty
uv run --locked cited-report --case forged  # intentional nonzero exit
uv run --locked pytest -q
```

| Case | Report status | Cited findings | Behavior |
| --- | --- | ---: | --- |
| early | complete | 6 | Initial evidence across benefit, transport and distributional-risk topics |
| recover | complete | 6 | Actual recovered gap appears alongside earlier findings |
| persistent | partial | 4 | Unanswered question and insufficiency warning; no invented answer |
| empty | insufficient | 0 | No model call, no factual report and no cited sources |
| forged | rejected | 0 | Unknown source ID fails before Markdown is rendered |

## Reuse and contract

- `numbered_registry(state["sources"])` maps the previous exact URL → title registry to a stable one-based order sorted by URL, independent of completion order. These numbers are stable for a finalized snapshot, **not** stable under insertion of new lexically earlier URLs into a later snapshot. Branch-local evidence IDs are never mistaken for global citations.
- `write_report(model, question, findings, registry, gaps=[...], research_done=False)` accepts typed `grounded_claims.extract.Finding` objects and a caller-provided numbered `dict[int, Source]` (positive integer keys; exact unique registered URLs). It checks complete verbatim source sentences via the actual prior `sentences` function. It trusts upstream evidence authenticity, does not fetch external sources or certify real-world truth. The bounded contract admits at most 60 findings, 15 topics, 5 gaps and 300 registry entries; input/output lexical budgets are not provider token counts.
- The injected structured model receives only the question, topic, exact evidence sentence and allowed numeric IDs as data. It can arrange the order of topics and sentences. This deliberately extractive lesson does **not** allow unconstrained paraphrases or model-invented synthesis. A strict `Draft` must cover every distinct topic and sentence with exactly its supporting registered IDs. Repeated identical sentences in one topic are combined with their supporting IDs. Duplicate sections, claims, IDs, invented text, misattribution, omitted evidence, extra fields and malformed outputs are rejected. No raw model Markdown is rendered.
- Deterministic rendering places each sentence's numeric citations at its end, renders only cited registry entries, escapes literal Markdown-sensitive characters in prose and titles, and displays registered URLs as code. The unknowns section is constructed independently from actual gaps and research status. Escaped bracket text inside literal evidence is distinct from generated reference syntax. No findings means no model call; incomplete upstream state is labeled partial, never complete. A prior done flag is not a guarantee of empirical sufficiency.
- `report_from_state(model, state)` adapts the actual D01-M11 loop state without modifying any prior packages. The default CLI executes the real bounded loop for its fixture research scenarios before writing the brief.

## Optional explicitly selected stronger model

The same structured interface accepts LangChain's pinned `ChatOpenAI` SDK. Research remains local scripted evidence, while only the writer is live when explicitly requested. Set your own API key in the environment (never commit it) and select your available stronger writer model:

```bash
uv run --locked cited-report --case recover --live --strong-model YOUR_MODEL_ID
```

This optional path sends the selected fixture evidence to OpenAI and can incur charges. No live API call was made for verification; the configuration boundary is tested with an injected fake. The local fixture is the default. All outputs from the writer must pass identical strict validation. Incompatible provider/schema outputs fail closed. Semantic paraphrase support, independent Markdown citation parsing and semantic support checking belong to subsequent projects.

## Verification

34 pytest cases pass, including actual loop integration, recovered gaps, counter-evidence topic coverage, stable registry numbering, exact citation coverage, duplicated sources, forged or wrong registered IDs, omission, injected text, malformed schema, explicit unknowns, input and output bounds and optional SDK configuration. One existing LangGraph upstream pending-deprecation warning is nonblocking.
