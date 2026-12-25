# D03-M11 — Three-Way Self-Correcting RAG Evaluation

Compare a fixed retrieval baseline, the actual local adaptive graph, and its optional
hosted-chat variant on the **same 30 original Day 02 questions**. All configurations
have web search disabled. This project imports the existing D03-M09 LangGraph,
D03-M10 null-safe metric helper, D02-M01 corpus validator, D02-M02 page-aware
ingestion and D02-M03 token chunker.

**Important:** D02-M13 (full baseline/hybrid/rerank RAG evaluation) and D01-M25
(generic metrics) are not yet implemented. The fixed comparator is an adapted
top-six vector retrieval and one grounded-draft attempt using the real Day Three
retriever and grounding pipeline; it is not the pending full Day Two pipeline.
The local and API adaptive candidates call the actual same bounded graph. No
new gold labels replace the original Day Two labels.

## Install and run

From the repository root:

```sh
cd ai-d03-m11-three-way-self-correcting-rag-evaluation/project
uv sync --locked --python 3.12 --link-mode copy
uv run --locked pytest -q
mkdir -p reports
uv run --locked compare-rag --mode fixture --output reports/my-fixture.json
```

Python 3.12 and uv 0.13.15 are tested. The command refuses to overwrite an existing
report, so choose a new path every time. The browser is a static guided replay;
it does not run an LLM or Python.

## Frozen population and comparison policy

- Original Day 02 M01 `evals/qa.jsonl`: 20 single-source, 5 multi-source,
  5 unanswerable (Q01–Q30). Exact SHA-256
  `c3b5debc479df87a3673e9ca83b965aa4dfe5939c6ff3513779194fed9c55077`.
- Original manifest SHA-256
  `ce01811938302f6ee4c4e096443dbd9c69bbe0f219db101902a545b4b3db253f`.
  Every run verifies these bytes. The complete live mode additionally verifies
  actual PDF digests, page counts and all gold anchors, ingests physical pages
  and uses actual fixed 256-token target chunks (Day 02 M07's observed winner;
  not a held-out optimality claim). The same chunks and local nomic embedding
  configuration are used for all candidates. That embedding model differs
  from Day 02 M07's BGE; no claim of identical retrieval performance is made.
- Fixed comparator: one fresh index, one top-six retrieval, one grounded draft
  attempt; no correction. Adaptive: actual D03-M09 graph with bounded routing,
  relevance grading, rewrite, regeneration and usefulness. Both begin with
  the exact original question; actual graph path may perform a bounded rewrite.
- Web permission is hardcoded false; the actual search provider must never open.
  API consent refers to chat, not search. Candidate reference answers are not
  passed to live candidate clients. The fixed local judge receives the
  reference and rendered candidate after execution; the same fixed local
  model/temperature is used for every live config. The local judge is a separate
  invocation but shares the local candidate model identity, so correlated
  errors and judge bias remain possible. Independent human review is essential.

## Observed controlled fixture results — not trained-model quality

[Full 90-case report](results/fixture-report.json).
The fixture evidence is deliberately **oracle-derived** from the frozen answer
strings, synthetic distractors and case-identity vectors. The scenario plan
controls the actual mock provider replies; it tests the calculation, genuine
retrieval and graph control flow, not semantic ability or model ranking.
The API simulation is a local mock: no external call, no API bill or usage.

| Metric | Fixed fixture | Local adaptive fixture | API adaptive simulation |
|---|---:|---:|---:|
| Original question count | 30 | 30 | 30 |
| Correct answers / 25 | 15 | 22 | 24 |
| Answer accuracy (mock) | 60% | 88% | 96% |
| Overall success / 30 | 18 | 26 | 29 |
| Correct refusals / 5 | 3 | 4 | 5 |
| False refusals / 25 | 5 | 2 | 1 |
| False accepts / 5 | 2 | 1 | 0 |
| Correction cases / 30 | 0 | 13 | 14 |
| Correction frequency | 0% | 43.33% | 46.67% |
| Mean attempted candidate model calls | 1.73 | 5.17 | 5.23 |
| Maximum attempted candidate calls | 2 | 7 | 7 |
| External API calls | 0 | 0 | 0 |
| External API charge | $0 | $0 | $0 |

Both p50 and p95 are measured for each candidate configuration in the full
report, with the actual runtime hardware (Linux x86_64, 9 logical CPUs,
processor name unavailable, accelerator unmeasured). These are **fixture
execution times**, not true model latency. Cold candidate time includes building
its index and all candidate stages, excludes corpus preparation and separate
evaluation-judge time. Repeated runs vary due to hardware, caches and timing.

Ten selected original IDs were inspected in all three observed fixture reports
and matched the separate [provisional audit](fixtures/audit.jsonl). These are
assistant-authored checks, **not independent human review**. The report records
ten preselected IDs and human review pending; use those rows to audit actual
live judge results once available.

## Metrics and failure behavior

- Answer accuracy = accepted judge-correct answers / 25 answerable; false
  refusals are in this denominator. Overall success adds correct refusals and
  divides by all 30. An invalid judgment or known failed candidate is unknown;
  complete answer/overall quality is null for the affected denominator.
- Correct refusal = refused unanswerable / 5; false refusal = refused answerable
  / 25. False accept counts accepted unanswerable cases. Known operational
  errors are distinct from refusals, with provider failure count and control
  reason preserved. Upstream semantic versus malformed terminal budget
  exhaustion can remain ambiguous; inspect actual trace when adjudicating it.
- Correction trigger rate = cases with any actual correction / 30. Fixed has
  zero. Attempted calls include failures and router repairs. Judge calls are
  counted separately. Measured p50/p95 use nearest rank ceil(n × fraction).
- The same fixed scoring policy applies to every configuration: fixture
  normalization and exact reference comparison only for mock runs; live fixed
  local semantic judge at temperature 0, strict boolean JSON. Invalid verdicts
  remain unknown, not fabricated. Judging does not independently validate
  citation grounding; the candidate's prior grounding pipeline runs separately.
- Actual per-case case ID, question, reference, candidate, status, reason,
  model calls, evidence IDs supplied to draft requests, adaptive trace,
  measured latency, observed usage and independent verdict are retained.
- Every candidate call increments before actual delegation; only returned
  provider usage counters are accumulated. Incomplete token coverage is explicit.
  API estimates require complete usage and both supplied prices per million
  tokens, with no fabricated actual bill. Local external API fees are zero;
  local compute and electricity costs are not measured. Judge usage is separate.

## Genuine model comparison (not executed successfully here)

The observed [live attempt](results/live-unavailable.json) exited 2 because the
local Ollama server was unavailable. The pinned full PDFs were also absent.
All three genuine configurations have **null metrics**, not fixture substitutes.

Prepare the original PDF and installed local model prerequisites yourself:

```sh
(cd ../../ai-d02-m01-document-corpus/project && bash data/download.sh)
ollama pull llama3.1:8b
ollama pull nomic-embed-text
# Start Ollama on its local loopback endpoint if it is not already running.
uv run --locked compare-rag --mode live --output reports/local-live.json
```

Without explicit consent the API configuration is unavailable and no external
chat is sent. To compare the **non-private** hosted variant, set an authorized
`OPENAI_API_KEY` and `API_MODEL` in your environment, and explicitly run:
```sh
uv run --locked compare-rag --mode live --allow-api --output reports/consented-live.json
```
Optional `--input-usd-per-million` and `--output-usd-per-million` must both
be set with actual current provider rates to estimate fees. No provider tariff
is assumed. Hosted chat sends question and candidate context to the configured
OpenAI API, may incur charges and is explicitly marked non-private; never
send sensitive data without consent. Reference labels go only to the local
judge. Web search stays disabled. No actual hosted model invocation occurred
during development. This is not a benchmark of model quality until the actual
three models/pipelines and independent human review have run successfully.

## Verification

113 guided steps and 77 source changes, 14 taught authored files, 15 confidence
checks, 11 passing pytest cases and 3 observed CLI reports. One dependency
pending-deprecation warning, no failed assertions. Final simulator uses the
original shared GradStudio shell and actual code snapshots.

[Open the simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m11-three-way-self-correcting-rag-evaluation/#step=0).
