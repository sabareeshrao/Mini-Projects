#!/usr/bin/env bash
set -euo pipefail
base="https://huggingface.co/BAAI/bge-small-en-v1.5/resolve/5c38ec7c405ec4b44b94cc5a9bb96e735b38267a"
mkdir -p model
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
curl -fLsS --retry 2 "$base/tokenizer.json" -o "$tmp/tokenizer.json"
curl -fLsS --retry 2 "$base/onnx/model.onnx" -o "$tmp/model.onnx"
(
    cd "$tmp"
    printf '%s  %s\n' \
      d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66 tokenizer.json \
      828e1496d7fabb79cfa4dcd84fa38625c0d3d21da474a00f08db0f559940cf35 model.onnx \
      | sha256sum --check -
)
mv "$tmp/tokenizer.json" "$tmp/model.onnx" model/
