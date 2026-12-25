import argparse
import sqlite3
import sys
from pathlib import Path

from sql_draft.provider import OllamaClient
from .fixture import ResolvedFixture
from .session import start, resume
from .state import MAX_STATE_BYTES, dump_session, load_session


def main() -> int:
    parser = argparse.ArgumentParser(description="Clarify questions before generating SQL drafts.")
    sub = parser.add_subparsers(dest="command", required=True)
    first = sub.add_parser("start")
    first.add_argument("database", type=Path)
    first.add_argument("question")
    first.add_argument("--live", action="store_true")
    next_turn = sub.add_parser("resume")
    next_turn.add_argument("database", type=Path)
    next_turn.add_argument("session", type=Path)
    choices = next_turn.add_mutually_exclusive_group(required=True)
    choices.add_argument("--choice")
    choices.add_argument("--restated-question")
    next_turn.add_argument("--live", action="store_true")
    args = parser.parse_args()
    provider = OllamaClient() if args.live else ResolvedFixture()
    try:
        if args.command == "start":
            state = start(args.database, args.question, provider)
        else:
            with args.session.open("rb") as handle:
                raw = handle.read(MAX_STATE_BYTES + 1)
            saved = load_session(raw.decode("utf-8"))
            answer = args.choice if args.choice is not None else args.restated_question
            state = resume(args.database, saved, answer, provider, restated=args.restated_question is not None)
        print(dump_session(state))
    except (ValueError, OSError, sqlite3.Error):
        print("Error: Clarification transition rejected; check question, saved state, answer or provider.", file=sys.stderr)
        return 1
    return 0
