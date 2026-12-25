import argparse
import json
import sys
from pathlib import Path

from local_text_embedding.bge import BgeEncoder

from .benchmark import freeze_corpus, run_benchmark
from .window import WindowEncoder


def main() -> int:
    parser = argparse.ArgumentParser(description="Run the frozen three-size retrieval benchmark.")
    parser.add_argument("--corpus-project", type=Path, required=True)
    parser.add_argument("--model-dir", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    try:
        if args.output.exists():
            raise ValueError("Output already exists; choose a new report path.")
        pages, questions, fingerprint = freeze_corpus(args.corpus_project)
        encoder = WindowEncoder(BgeEncoder(args.model_dir))
        report = run_benchmark(pages, questions, fingerprint, encoder,
                               progress=lambda message: print(message, file=sys.stderr, flush=True))
        with args.output.open("x", encoding="utf-8") as handle:
            json.dump(report, handle, indent=2, ensure_ascii=False)
            handle.write("\n")
        summary = [{key: c[key] for key in ("chunk_size", "target_overlap", "point_count",
                    "multi_window_chunks", "hit_count", "question_count", "hit_rate_at_5")}
                   for c in report["configs"]]
        print(json.dumps({"configs": summary, "winning_sizes": report["winning_sizes"]}, indent=2))
    except (OSError, ValueError, RuntimeError, KeyError, TypeError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
