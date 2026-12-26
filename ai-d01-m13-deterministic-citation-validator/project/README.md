# D01-M13 — Deterministic Citation Validator

Day 01, learning-order position 19. Interface version 0.1.0.
Prerequisites: D01-M06 search evidence registry, D01-M12 citation-aware
report writer, D01-M25 evaluation metric formulas. All three actual
versioned sibling packages are installed via uv; no source is copied.

## Goal

Reject missing, malformed and unregistered citation markers in research
drafts. Keep structural citation integrity distinct from semantic support:
a known source number does not prove a statement is supported or true.

## Run

Use Bash/Git Bash from this project directory with Python 3.12 and uv
0.13.15. The initial dependency install needs registry access.

```bash
uv sync --locked --python 3.12
uv run --locked validate-citations --case demo
uv run --locked validate-citations --case writer
uv run --locked validate-citations --case tampered
uv run --locked validate-citations --case empty
uv run --locked pytest -q
```

- **demo** uses the actual M06 EvidenceStore and M12 final source numbering
  with one synthetic hit. Three candidate claims, two numeric-marker-bearing
  sentences, one registered-marker-bearing sentence, one unknown reference,
  one uncited sentence. Citation coverage 2/3, registered coverage 1/3,
  broken-citation rate 1/2. Exits 1.
- **writer** runs the real M11 bounded research fixture and M12 writer.
  All six findings have registered citations with matching source list,
  100% coverage and 0 broken references. Exits 0.
- **tampered** mutates the first citation in that actual Markdown to [99].
  Unknown ID and source-list mismatch are reported. Exits 1.
- **empty** runs the real insufficient-evidence writer output. No candidate
  claims or citations, rate denominators zero so rates are null. Structurally
  valid, not a successful research answer. Exits 0.

The output is a JSON report on stdout even for invalid citation content; the
exit code makes the pass/fail distinction useful to an orchestration graph.
An invalid API argument or unsupported writer layout raises ValueError.
The CLI fixtures are entirely local; no LLM, search API or paid call occurs.
There is a single upstream LangGraph serialization deprecation warning.

## Public interface

`validate(markdown: str, registry: dict[int, cited_report.contracts.Source],
mode="plain" | "writer") -> Validation` returns immutable claims with
1-based physical line and sentence number, citation IDs (registered only,
deduplicated per sentence, in encounter order), issue records, counts, rates
and the `valid` property. A no-location issue uses line/sentence 0;
source-list issues use sentence 0.

Use the actual M12 registry for M12 Markdown. `registry_from_store(store)`
converts an M06 EvidenceStore snapshot by URL into the M12 sorted-URL source
numbering. Do NOT reinterpret M06 insertion-order IDs as M12 IDs; call this
adapter before drafting, not to renumber already-rendered citations.
M12's `evidence_index([], registry)` verifies registry shape, IDs and source
contract. The new validator never fetches URLs.

## Coverage rules and limits

This is a deliberately restricted grammar, not a general Markdown parser,
natural-language factual classifier or security boundary. Treat all unescaped
square brackets outside canonical source entries as possible reference tokens.
Only [n] with 1–9 ASCII digits and no leading zero is accepted; repeated
occurrences count separately. Backslash-escaped brackets are literal text
and ignored. Combined [1,2], unknown [99], [0], [01], unmatched brackets and
nonnumeric markers are errors. A marker alone without claim text is an error.
Not intended for arbitrary Markdown links, footnotes, code fences or lists
of bracketed literals. Use the writer's escaping for authored literal text.

- **Plain mode:** each nonblank nonheading line is a prose/bullet unit.
  Split at . ! ? followed by whitespace/end, ignoring marker contents;
  citations directly following punctuation attach to the preceding sentence.
  A unit with alphanumerics after marker removal is a factual *candidate*.
- **Writer mode:** require unique ordered Findings, What we don't know and
  Sources headings. Apply the same factual-candidate rule only inside Findings;
  headings, question, status, and unknowns are not claims for coverage.
  Still validate unescaped inline reference tokens outside the source list.
  For an insufficient report, require the exact M12 no-findings message.
  Validate source entries separately against registry title/URL and check
  their ID set equals the inline referenced registry IDs; reject repeats and
  malformed entries. An empty source section needs its explicit no-sources
  message. No automatic factual inference, abbreviation/quoted punctuation
  handling, paragraph reflow or semantic entailment is claimed.

| Metric | Denominator and policy |
|---|---|
| Citation coverage | factual candidates with at least one well-formed numeric marker / factual candidates (unknown numbers still count syntactically) |
| Registered coverage | factual candidates with at least one known source ID / factual candidates |
| Broken-citation rate | unknown + malformed inline marker occurrences / all inline marker occurrences |
| Null rates | zero denominators yield None via the actual M25 ratio helper, not an invented perfect score |

Source-list entry errors fail the report but do not inflate inline marker counts.
A raw empty draft is invalid; a genuine writer insufficient-evidence report
may pass structural validation with null coverage. The later semantic checker
must independently evaluate source support, and the integration gate must
handle evidence insufficiency separately. No live inference or production
accuracy claim is made.

## Verification

24 pytest cases cover the requested draft, citation placement, malformed
markers, repeated and unknown references, escaped brackets, empty denominators,
orphan references, actual M06 remapping, actual M12 complete/tampered/empty
reports, source-list exclusion, title/URL consistency, duplicate and missing
entries, and sentence boundaries. The browser shows a static source replay;
Python runtime and test execution were verified separately.
