# D02-M04 — Local Text Embedding and Semantic Similarity

Learn vector dimensions, vector norm, dot product and cosine similarity before using a real embedding model. The local CPU model is **BAAI/bge-small-en-v1.5**, pinned to Hugging Face revision `5c38ec7c405ec4b44b94cc5a9bb96e735b38267a`. The model card and CLS pooling configuration are at [the pinned source](https://huggingface.co/BAAI/bge-small-en-v1.5/tree/5c38ec7c405ec4b44b94cc5a9bb96e735b38267a). Model artifacts are downloaded separately (approximately 128 MiB) and checked against SHA-256 before inference. No model weights, paid APIs, GPUs, secrets or vector database are required in the repository.

## Set up

Keep D02-M01 through D02-M04 together in the same checkout. Use Python 3.12, uv 0.13.15 and Bash/Git Bash (curl, sha256sum). The real document-chunker 0.1.0 and transitive ingestion/benchmark packages are installed from their source directories. D01-M22 is a knowledge prerequisite: the project reuses its immutable typed-record approach rather than depending on an unrelated catalog application. First setup needs internet for dependencies and the upstream tokenizer resources. After these are cached the geometry fixture works without model weights or model network requests. Copy mode avoids tokenizer resource hardlink security failures.

```bash
uv sync --locked --python 3.12 --link-mode copy
uv run --locked text-embedding --fixture
uv run --locked pytest -q
bash scripts/download-model.sh
uv run --locked text-embedding --model-dir model
BGE_MODEL_DIR="$PWD/model" uv run --locked pytest -q tests/live_model.py
```

The model download script writes only the local ignored `model/` directory after verifying both artifacts. The browser simulator is a static guided replay, not live model execution.

## Hand computation before the model

The fixed query vector (3,4,0) has norm 5. The matching passage vector (6,8,0) has norm 10 and dot product 50, so cosine is 1. The related backup vector (0,5,0) has norm 5 and dot product 20, so cosine is 0.8. The unrelated vector (0,0,1) is orthogonal, producing 0. These are deliberate geometry fixtures, not predictions or measured model scores. Cosine is directional similarity in [-1,1], not confidence or a probability.

The real local BGE run on the same three passages was:

| Passage | Cosine (actual CPU run) |
|---|---:|
| Database index / quick lookup | 0.7857 |
| Database backups / storage | 0.6031 |
| Parrot / berries | 0.3662 |

The real encoder produces 384 dimensions, uses the first-token CLS hidden state and L2 normalization, and applies the documented query prefix only to the query. Scores may vary slightly across platforms; tests require the correct ordering and dimensions, not exact floating-point equality across hardware. No retrieval performance threshold is inferred from three examples.

## Reuse the previous chunker

Generate page-aware chunks using the actual D02-M03 package. Run from this project directory, using a new output filename:

```bash
uv run --locked document-chunker --fixture --size 256 --output chunks.jsonl
uv run --locked text-embedding --model-dir model --chunks chunks.jsonl --query "where is the emergency recovery key stored"
```

`--chunks` accepts the prior actual JSONL chunk contract, retaining filename, physical page, label, offsets and stable node IDs on every ranked hit. Chunker sizes count cl100k_base tokens, while BGE uses its own tokenizer; **512 BGE tokens including special tokens and any query prefix is a different limit**. The encoder rejects larger input rather than silently dropping evidence. Re-chunk appropriately before encoding.

## Reusable API

- `Embedding(model_id, values)` stores an immutable finite vector and real encoding identity (checkpoint plus pooling/normalization/query policy).
- `BgeEncoder(Path("model")).encode(text, query=False)` returns a local normalized embedding; `query=True` uses the query prefix.
- `embed_chunks(chunks, encoder)` returns typed EmbeddedChunk objects containing both original Chunk and Embedding.
- `cosine(left, right)` checks model identity, dimensions and nonzero finite norm before the normalized dot product.
- `rank(query_embedding, embedded_chunks)` orders by decreasing score, then deterministic stable node ID; rejects duplicate IDs and empty inputs.
- `search(query, chunks, encoder)` encodes the query and passages with the same selected encoder, verifies returned model IDs, and returns the query vector and ranked hits.

18 deterministic/contract tests and four separate real-model tests are supplied. The real model must be downloaded for the latter. No vector index, model training, or RAG answer generation is implemented here.
