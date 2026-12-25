import hashlib
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

from .records import Embedding
from .similarity import unit

REPO = "BAAI/bge-small-en-v1.5"
REVISION = "5c38ec7c405ec4b44b94cc5a9bb96e735b38267a"
MODEL_ID = f"{REPO}@{REVISION}:cls-l2-query-prefix-v1"
PREFIX = "Represent this sentence for searching relevant passages: "
MAX_TOKENS = 512
DIMENSIONS = 384
FILES = {
    "tokenizer.json": "d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66",
    "model.onnx": "828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35",
}


def verify_model(folder: Path) -> None:
    for name, expected in FILES.items():
        with (folder / name).open("rb") as handle:
            actual = hashlib.file_digest(handle, "sha256").hexdigest()
        if actual != expected:
            raise ValueError(f"Model artifact checksum mismatch: {name}")


class BgeEncoder:
    model_id = MODEL_ID

    def __init__(self, folder: Path):
        verify_model(folder)
        self.tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
        self.tokenizer.no_padding()
        self.tokenizer.no_truncation()
        options = ort.SessionOptions()
        options.intra_op_num_threads = 2
        self.session = ort.InferenceSession(
            str(folder / "model.onnx"), sess_options=options,
            providers=["CPUExecutionProvider"],
        )

    def encode(self, text: str, *, query: bool = False) -> Embedding:
        if not text.strip():
            raise ValueError("Text must not be empty.")
        encoded = self.tokenizer.encode(PREFIX + text if query else text)
        if len(encoded.ids) > MAX_TOKENS:
            raise ValueError("Input exceeds BGE's 512-token limit; re-chunk before encoding.")
        feed = {
            "input_ids": np.array([encoded.ids], dtype=np.int64),
            "attention_mask": np.array([encoded.attention_mask], dtype=np.int64),
            "token_type_ids": np.array([encoded.type_ids], dtype=np.int64),
        }
        hidden = self.session.run(["last_hidden_state"], feed)[0]
        if hidden.shape != (1, len(encoded.ids), DIMENSIONS):
            raise ValueError("Unexpected BGE hidden-state shape.")
        values = tuple(float(value) for value in hidden[0, 0, :])
        return Embedding(self.model_id, unit(values))
