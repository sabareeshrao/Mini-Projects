# D02-M05 — Persistent Qdrant Document Index

Continue from D02-M03 (actual page-aware chunks), D02-M04 (fixture and pinned BGE encoder), and D02-M19 (local Docker lifecycle). Store source chunks using LlamaIndex `TextNode` and `QdrantVectorStore.add`, with one named cosine vector per Qdrant point. Qdrant 1.16 collection metadata persists the full model identity, dimensions and schema; incompatible collections are rejected, never deleted or silently rebuilt. The SHA-256 source ID maps deterministically to a valid UUID point ID; the original ID, file, physical page, printed label, offsets, text and remaining chunk provenance are retained.

## Prerequisites and setup

Keep the sibling projects in the same checkout. Python 3.12, uv 0.13.15, Bash/Git Bash. Dependency and tokenizer cache setup needs internet; fixture mode needs no ONNX weights. Use copy mode to preserve independent tokenizer resource files. No paid API, model credentials or cloud.

```bash
uv sync --locked --python 3.12 --link-mode copy
uv run --locked pytest -q
uv run --locked qdrant-index seed --fixture
uv run --locked qdrant-index inspect --fixture
uv run --locked qdrant-index lookup --fixture
uv run --locked qdrant-index seed --fixture
```

The default path `.qdrant-index` is a **real local Qdrant client disk store**, not a network database or a simulated dictionary. Separate invocations release and re-open the directory. Three fixture vectors reside in collection `documents`; seeding again retains exactly three points because stable UUIDs upsert. The lookup of "fast database lookups" returns demo.pdf physical page 1, score 1.0 for the fixed geometry (not model inference).

## Encode with the actual BGE model

Download the pinned artifacts from the previous lesson if absent:

```bash
(cd ../../ai-d02-m04-local-text-embedding/project && bash scripts/download-model.sh)
model_dir=../../ai-d02-m04-local-text-embedding/project/model
uv run --locked qdrant-index seed --collection documents_bge --model-dir "$model_dir"
uv run --locked qdrant-index inspect --collection documents_bge --model-dir "$model_dir"
uv run --locked qdrant-index lookup --collection documents_bge --model-dir "$model_dir"
uv run --locked qdrant-index seed --collection documents_bge --fixture
```

The last command must fail with model/schema identity mismatch: a collection trained/embedded with a different model cannot safely mix vectors of the same or different length. Use a fresh collection; no deletion code exists. The actual BGE disk-mode lookup ranked the index passage first at 0.7857 (cosine similarity, not probability). Seed real existing chunk JSONL using `--chunks path/to/chunks.jsonl` with `--model-dir`; the real encoder refuses overlong model inputs. The fixture deliberately only knows three sample passages and one query.

## Actual Qdrant server and named-volume persistence

Docker Engine/Desktop 28+ with Linux containers, Python 3.12, curl, Bash, and local Docker access required. Do not point this exercise at a remote or shared Docker daemon. The pinned public `qdrant/qdrant:v1.16.3-unprivileged` image has UID:GID 1000:1000; only its HTTP port is published on host loopback. It is not privileged, drops all capabilities, disables telemetry, uses no bind/secret mounts and stores data in a fresh named `/qdrant/storage` volume. Qdrant manages other writable runtime paths (unlike the previous tiny fixture's read-only root). No production authentication/TLS is claimed; the CLI accepts only explicit HTTP 127.0.0.1 local URLs.

```bash
bash scripts/service-cycle.sh
```

This is the concrete reuse of M19's lifecycle: unique names, bounded real readiness polling, actual mapped port, inspected identity/mount/security settings, real BGE seed and lookup, incompatible model refusal, restart and stop/remove/recreate with the **same volume**. The script verifies point count, provenance and lookup after restart and after recreation; it removes only the disposable container and volume (keeps the image cached). No blanket prune. GitHub Actions runs the real Docker script; local authoring shell lacks Docker. The browser never runs containers or embedding models. Native observations and all seven successful actual service checkpoints are captured from [GitHub Actions](https://github.com/sabareeshrao/Mini-Projects/actions/runs/51710074333/job/159851881369) (Docker server 29.4.2).

## Reusable interface and boundaries

- `Contract` validates model identity, dimensions and nonzero normalized vectors.
- `DocumentIndex(client,name,contract,create=True)` creates a collection with named cosine vector and persisted metadata, or refuses mismatched existing schema. Seed is additive/upsert, not a collection replacement; old chunks are not implicitly deleted.
- `add(items)` validates the full batch, detects duplicate source IDs, then calls actual LlamaIndex store; `count()` is exact; `inspect()` reads real point payload.
- `lookup(embedding)` is a minimal one-result persistence smoke lookup; returns a typed hit including original source and span or None for empty collection. D02-M06 expands to full top-k retrieval.
- One local writer at a time. No transaction across multiple batches, concurrent schema migrations, full corpus refresh, ANN benchmark, authorization or production deployment. The browser replay is static.

Sources: [Qdrant 1.16 metadata](https://qdrant.tech/blog/qdrant-1.16.x/), [local quickstart](https://qdrant.tech/documentation/quick_start/), [LlamaIndex Qdrant adapter](https://docs.llamaindex.ai/en/stable/api_reference/storage/vector_store/qdrant/).
