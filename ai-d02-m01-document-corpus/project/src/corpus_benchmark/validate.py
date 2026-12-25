import hashlib
import json
from collections import Counter
from pathlib import Path

from pypdf import PdfReader

FULL_COUNTS = {"single": 20, "multi": 5, "unanswerable": 5}
FIXTURE_COUNTS = {"single": 1, "multi": 1, "unanswerable": 1}


def normalize(text: str) -> str:
    return " ".join(text.casefold().split())


def load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:
    docs = json.loads(manifest.read_text(encoding="utf-8"))
    minimum = 1 if fixture else 3
    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:
        raise ValueError("Unexpected number of PDF documents.")
    readers = {}
    pages = 0
    for doc in docs:
        if not isinstance(doc, dict) or set(doc) != {"file", "pages", "sha256", "url"}:
            raise ValueError("Invalid document manifest record.")
        name = doc["file"]
        if not isinstance(name, str) or Path(name).name != name or not name.endswith(".pdf") or name in readers:
            raise ValueError("Invalid or duplicate PDF filename.")
        if type(doc["pages"]) is not int or doc["pages"] < 1:
            raise ValueError(f"Invalid expected page count: {name}")
        if not fixture and (not isinstance(doc["url"], str) or not doc["url"].startswith("https://")):
            raise ValueError(f"Missing HTTPS source URL: {name}")
        path = folder / name
        if hashlib.sha256(path.read_bytes()).hexdigest() != doc["sha256"]:
            raise ValueError(f"PDF checksum mismatch: {name}")
        reader = PdfReader(path)
        if len(reader.pages) != doc["pages"]:
            raise ValueError(f"PDF page count mismatch: {name}")
        readers[name] = reader
        pages += len(reader.pages)
    if not fixture and pages < 300:
        raise ValueError("Full corpus must contain at least 300 PDF pages.")
    return readers


def check_evidence(gold: list, readers: dict, kind: str) -> None:
    if not isinstance(gold, list):
        raise ValueError("Gold evidence must be a list.")
    minimum = 2 if kind == "multi" else 1
    if (kind == "single" and len(gold) != 1) or len(gold) < minimum:
        raise ValueError("Wrong number of supporting pages.")
    seen = set()
    for item in gold:
        if not isinstance(item, dict) or set(item) != {"file", "page", "anchor"}:
            raise ValueError("Invalid evidence record.")
        name, page, anchor = item["file"], item["page"], item["anchor"]
        if not isinstance(name, str) or name not in readers:
            raise ValueError("Unknown evidence file.")
        if type(page) is not int or not 1 <= page <= len(readers[name].pages):
            raise ValueError("Evidence page out of bounds.")
        if (name, page) in seen:
            raise ValueError("Duplicate evidence page.")
        seen.add((name, page))
        if not isinstance(anchor, str) or not anchor.strip():
            raise ValueError("Evidence anchor must be nonempty.")
        text = readers[name].pages[page - 1].extract_text() or ""
        if normalize(anchor) not in normalize(text):
            raise ValueError(f"Anchor not found: {name} page {page}.")


def validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:
    counts = Counter()
    ids, questions = set(), set()
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        try:
            row = json.loads(line)
            if not isinstance(row, dict) or set(row) != {"id", "kind", "question", "reference_answer", "gold"}:
                raise ValueError("Invalid Q&A schema.")
            identity, kind, question = row["id"], row["kind"], row["question"]
            if not isinstance(identity, str) or not identity.strip() or identity in ids:
                raise ValueError("Invalid or duplicate question ID.")
            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:
                raise ValueError("Invalid or duplicate question.")
            if not isinstance(kind, str) or kind not in FULL_COUNTS:
                raise ValueError("Unknown question kind.")
            ids.add(identity)
            questions.add(normalize(question))
            if kind == "unanswerable":
                if row["reference_answer"] is not None or row["gold"] != []:
                    raise ValueError("Unanswerable rows must have null answer and empty gold.")
            else:
                answer = row["reference_answer"]
                if not isinstance(answer, str) or not answer.strip():
                    raise ValueError("Answerable rows need a reference answer.")
                check_evidence(row["gold"], readers, kind)
            counts[kind] += 1
        except (ValueError, TypeError, KeyError) as exc:
            raise ValueError(f"Row {number}: {exc}") from exc
    expected = FIXTURE_COUNTS if fixture else FULL_COUNTS
    if counts != Counter(expected):
        raise ValueError(f"Expected question counts {expected}; got {dict(counts)}.")
    return counts
