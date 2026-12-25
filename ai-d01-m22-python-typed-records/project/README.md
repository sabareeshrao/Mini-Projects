# D01-M22 — Python Typed Records and JSON Serialization

Day 01, learning-order position 3. Prerequisite: D01-M21, Modular Python
Project and Reproducible Test Environment, package version 0.1.0 at commit
`58e3f7bc8446b3e27b269315140de787dbe8fd98`. This is a knowledge prerequisite:
reuse its src layout, pinned setuptools/pytest, and locked uv workflow; no
runtime dependency on the prompt formatter is needed.

## Goal and input contract

Build a local record inspector before introducing Pydantic, LLM outputs or
graph state. The input is a JSON array of source objects:

- `id`: required, nonempty string, unique within the catalog; surrounding
  whitespace is rejected rather than silently changing a stable ID.
- `title`: required nonblank string, trimmed.
- `tags`: required array of nonblank strings (an empty array is allowed).
  Trim each tag; keep the first appearance of each distinct, case-sensitive
  value, preserving order. Store the result as an immutable tuple.
- `url`: optional string or null. If absent, normalize to null. URL text is
  trimmed, not verified or fetched. No claim about real source provenance.
- Unknown fields, malformed records, duplicate IDs and invalid JSON fail
  explicitly. Validation completes before any output is written.

`SourceRecord` is a frozen dataclass; `SourceJSON` is a TypedDict describing
the normalized serializable dictionary. Neither annotation nor dataclass
construction alone guarantees runtime input validity. Use `parse_record`
or `parse_catalog` at the trust boundary rather than constructing records
directly from untrusted input.

## Run from this directory (Bash/Git Bash)

Python 3.12 and uv are required; verified with Python 3.12.16 and uv 0.13.15.
The initial environment setup uses the package registry.

```bash
python --version
uv --version
uv sync --locked --python 3.12
uv run --locked source-catalog examples/catalog.json
uv run --locked source-catalog examples/catalog.json --tag AI
uv run --locked source-catalog examples/catalog.json --id E2
uv run --locked source-catalog examples/catalog.json --output normalized.json
cat normalized.json
```

The first command produces a normalized array:

```json
[
  {"id": "E1", "title": "Intro", "tags": ["AI", "Research"], "url": null},
  {"id": "E2", "title": "Python", "tags": ["Python"], "url": "https://example.org/python"}
]
```

The actual CLI prints indented JSON. The tag selects only E1; the ID selects
only E2. An unrecognized selector value returns an empty JSON array. The
optional output path is created exclusively; an existing output is never
overwritten. Choose a new output filename for subsequent runs. The example
URL is synthetic and no network call is made.

```bash
uv run --locked source-catalog examples/invalid.json
```

Expected: no stdout, stderr `Error: Record 2: Missing required fields: id.`,
exit 1. Missing input files and malformed JSON also produce a controlled error.

## Tests and verified interface (v0.1.0)

```bash
uv run --locked pytest -q
```

Expected: **17 passed** (including parameterized invalid record cases).
The replay verifier also exercises the installed command and pytest from an
unrelated temporary directory: `node tests/verify-typed-records.cjs` from
the repository root.

- `source_catalog.records.parse_record(raw: object) -> SourceRecord`:
  validates a decoded JSON object, raising ValueError for invalid fields.
- `source_catalog.records.to_json(record: SourceRecord) -> SourceJSON`:
  returns an explicit normalized dictionary, preserving IDs and nulls and
  converting tags from tuple to list.
- `source_catalog.catalog.parse_catalog(raw: object) -> list[SourceRecord]`:
  validates the array and enforces unique identifiers.
- `load_catalog(path: Path)`: opens UTF-8 JSON, parses and validates; raises
  OSError for file problems or ValueError (including JSONDecodeError).
- `index_by_id(records)`: returns a dictionary keyed by stable source ID;
  duplicate IDs raise ValueError.
- `filter_by_tag(records, tag)`: returns a new list of matching typed records.
- `dump_catalog(records)`: produces readable JSON string;
  `write_catalog(path, text)`: writes to a new file via exclusive creation.

No LLM, Pydantic or runtime third-party dependency. The source URLs are
plain metadata, not fetched evidence. The generated `uv.lock` is included
with the runnable source; the static replay teaches authored files and
shows expected terminal outputs rather than executing Python.
