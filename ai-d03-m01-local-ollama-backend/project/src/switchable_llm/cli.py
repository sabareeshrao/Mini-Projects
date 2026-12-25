import argparse
import sys

from .adapter import get_llm
from .config import BackendError


def main() -> int:
    parser = argparse.ArgumentParser(description="Ask a local or explicit API chat model.")
    parser.add_argument("prompt")
    parser.add_argument("--structured", action="store_true")
    parser.add_argument("--fixture", action="store_true")
    args = parser.parse_args()
    try:
        reply = get_llm(fixture=args.fixture).ask(args.prompt, args.structured)
    except BackendError as error:
        print(f"Error [{error.code}]: {error}", file=sys.stderr)
        return 1
    print(f"Backend: {reply.backend} | Model: {reply.model} | Mode: {reply.mode}")
    print(reply.data.model_dump_json() if reply.data else reply.text)
    return 0
