import argparse
import contextlib
import io
import json
import logging
from pathlib import Path
from tempfile import TemporaryDirectory

from resume_extract.extract import extract
from .demo import make_demo
from .redact import preview, separate


class PrivateParser(argparse.ArgumentParser):
    def error(self, message):
        self.exit(2, "Invalid command. Use --help.\n")


def inspect(path: Path) -> dict:
    # Suppress extractor diagnostics that may include private paths or text.
    previous = logging.root.manager.disable
    try:
        logging.disable(logging.CRITICAL)
        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):
            result = separate(extract(path))
    except Exception:
        return {"status": "blocked", "evidence": []}
    finally:
        logging.disable(previous)
    return preview(result)


def main() -> int:
    parser = PrivateParser(description="Local resume privacy preview; never sends data.")
    sub = parser.add_subparsers(dest="command", required=True)
    file = sub.add_parser("preview")
    file.add_argument("path", type=Path)
    demo = sub.add_parser("demo")
    demo.add_argument("format", choices=["pdf", "docx", "blocked"])
    args = parser.parse_args()
    if args.command == "preview":
        output = inspect(args.path)
    else:
        with TemporaryDirectory() as folder:
            suffix = "pdf" if args.format == "pdf" else "docx"
            path = Path(folder) / f"fixture.{suffix}"
            make_demo(path, blocked=args.format == "blocked")
            output = inspect(path)
    print(json.dumps(output, indent=2, ensure_ascii=False))
    logging.warning("Local preview status: %s", output["status"])
    return 1 if output["status"] == "blocked" else 0


if __name__ == "__main__":
    raise SystemExit(main())
