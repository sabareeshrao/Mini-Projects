import json
from dataclasses import asdict
from pathlib import Path

from corpus_benchmark.validate import normalize

from .cleanup import clean_document
from .extract import extract_pages
from .records import PageRecord


def ingest_corpus(readers: dict) -> list[PageRecord]:
    records = []
    for filename, reader in readers.items():
        records.extend(clean_document(extract_pages(filename, reader)))
    return records


def verify_gold_preserved(records: list[PageRecord], qa_path: Path) -> int:
    index = {(record.file, record.page): record for record in records}
    verified = 0
    for line in qa_path.read_text(encoding="utf-8").splitlines():
        row = json.loads(line)
        for evidence in row["gold"]:
            record = index.get((evidence["file"], evidence["page"]))
            anchor = normalize(evidence["anchor"])
            if record is None or anchor not in normalize(record.raw_text or ""):
                raise ValueError(f"Original evidence missing: {row['id']}")
            if anchor not in normalize(record.cleaned_text or ""):
                raise ValueError(f"Cleanup removed gold evidence: {row['id']}")
            verified += 1
    return verified


def write_records(records: list[PageRecord], output: Path) -> None:
    with output.open("x", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(asdict(record), ensure_ascii=False) + "\n")
