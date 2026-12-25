import os
import tomllib
from pathlib import Path


def load_model(config_path: Path) -> str:
    model = os.getenv("FORMAT_MODEL")
    if model is None:
        with config_path.open("rb") as handle:
            model = tomllib.load(handle).get("model")
    if not isinstance(model, str) or not model.strip():
        raise ValueError("Model must be nonempty text.")
    return model.strip()
