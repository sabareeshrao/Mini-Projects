# D03-M02 — Local Embedding and Retrieval Baseline

**Status:** implemented; synthetic retrieval and actual SDK wire contracts verified. Real local inference and the original Day 02 comparison are pending. See the [interactive GradStudio lesson](https://sabareeshrao.github.io/Mini-Projects/ai-d03-m02-local-embedding-retrieval/#step=0).

## Goal

Retrieve up to six ranked page-linked evidence chunks from the same corpus and embedding representation, independently of chat selection. The source imports the real D03-M01 `switchable_llm.config.Settings` and `load_settings` from the sibling package (interface version 0.1.0, originally published at commit `9d0394c2dd770c174004e8acedf3ed24445300d5`). It never constructs a chat client. The real embedding SDK defaults to the fixed loopback daemon and `nomic-embed-text`. The actual LangChain `InMemoryVectorStore` ranks cosine scores; ties are sorted by stable ID.

## Setup and verified fixture run

From a clone of the repository:

```bash
cd ai-d03-m02-local-embedding-retrieval/project
uv sync --locked --python 3.12
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture "index query"
MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture "index query"
uv run --locked pytest -q
```

Use Python 3.12 and uv 0.13.15. Initial installation requires package access. The second command uses fake settings only; no external chat or model call is issued. The fixture is eight fixed term counters, not trained embeddings. Observed ranking: E8 (1.0), E2 (0.707107), E1 (0.5), E5 (0.5), E3 (0), E4 (0). The result includes the chat configuration label, declared embedding identity, dimension, canonical corpus SHA-256, and each hit's ID, filename, page, exact text and score. All evidence is identical across both backend labels. The 16 automated checks use real LangChain ranking and mock HTTP transport for the actual embedding SDK.

## Reuse from Python

```python
from pathlib import Path
from switchable_llm.config import load_settings
from local_retrieval.records import load_chunks
from local_retrieval.embeddings import get_embeddings
from local_retrieval.retrieval import build_index, retrieve

chunks = load_chunks(Path("fixtures/chunks.json"))
embeddings = get_embeddings(fixture=True)
index = build_index(chunks, embeddings)
reply = retrieve(index, "index query", embeddings, load_settings())
```

Chunks must be a nonempty JSON array, each with exactly `id`, `file`, `page` (positive integer), and `text` (nonblank). IDs must be trimmed and unique. A query must use the original bound provider, declared identity and dimension. Embedding results require finite numbers, nonzero finite norms, and uniform dimensions. Scores are not evidence relevance decisions; a zero score is not proof of support.

## Optional real local run — not yet verified

If Ollama is installed, use an existing local daemon or start `ollama serve` in a separate terminal. Only if authorized and with appropriate network/disk space, obtain `ollama pull nomic-embed-text`. Then run:

```bash
env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json "index query"
```

Expected: local model embeddings and actual cosine ranking, with the same metadata contract; the fixture ranking is not guaranteed. No real model was downloaded or successfully exercised during verification. Failure returns a controlled error, without fallback. The fixed model tag is a declared identity, not a cryptographic digest of its weights. Rebuild if weights change; the in-memory index is not persistent.

## Day 02 dependency and evaluation boundary

D02-M01 now supplies a real corpus specification and gold dataset, and D02-M02 supplies page ingestion. D02-M03, D02-M04 and D02-M05 are still pending. The real Day 02 gold labels refer to that different corpus, so the synthetic labels here are not substituted for them. The eight fictional page-linked chunks and 30 synthetic labeled questions (20 single, 5 multi, 5 unanswerable) are separate stand-ins, not real Day 02 data. The question set is checked for shape and evidence labels, not evaluated for accuracy. Real local embeddings, original corpus and baseline evaluation remain acceptance gates. This project does not claim that D03-M02 is fully completed according to the original roadmap.

## Files

- `src/local_retrieval/records.py`: typed records and validation
- `src/local_retrieval/embeddings.py`: local SDK, fixture and vector checks
- `src/local_retrieval/retrieval.py`: in-memory index and top-six evidence
- `src/local_retrieval/cli.py`: installed command and safe JSON/errors
- `fixtures/`: explicitly synthetic corpus and questions
- `tests/test_retrieval.py`: deterministic and actual SDK mock-transport tests
- `uv.lock`: generated dependency lockfile

Branch CI verifies the installed command, replay snapshots, mentor material and tests with no real model calls.
