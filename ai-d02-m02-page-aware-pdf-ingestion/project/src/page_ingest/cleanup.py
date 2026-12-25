from collections import Counter
from dataclasses import replace
from math import ceil

from corpus_benchmark.validate import normalize

from .records import PageRecord, RemovedEdge


def edge_candidates(raw: str) -> tuple[list[str], int, int] | None:
    lines = raw.splitlines(keepends=True)
    nonblank = [index for index, line in enumerate(lines) if line.strip()]
    if len(nonblank) < 4:
        return None
    return lines, nonblank[0], nonblank[-1]


def clean_document(records: list[PageRecord]) -> list[PageRecord]:
    eligible = {}
    headers, footers = Counter(), Counter()
    for index, record in enumerate(records):
        if record.status != "text" or record.raw_text is None:
            continue
        candidate = edge_candidates(record.raw_text)
        if candidate is None:
            continue
        lines, first, last = candidate
        eligible[index] = candidate
        headers[normalize(lines[first])] += 1
        footers[normalize(lines[last])] += 1
    threshold = max(2, ceil(len(eligible) * 0.6))
    repeated_headers = {text for text, count in headers.items() if count >= threshold}
    repeated_footers = {text for text, count in footers.items() if count >= threshold}
    output = []
    for index, record in enumerate(records):
        if index not in eligible:
            output.append(record)
            continue
        lines, first, last = eligible[index]
        removed = []
        if normalize(lines[first]) in repeated_headers:
            removed.append(RemovedEdge("header", first + 1, lines[first]))
        if normalize(lines[last]) in repeated_footers:
            removed.append(RemovedEdge("footer", last + 1, lines[last]))
        removed_indices = {edge.line - 1 for edge in removed}
        clean = "".join(line for number, line in enumerate(lines) if number not in removed_indices)
        output.append(replace(record, cleaned_text=clean, removed_edges=tuple(removed)))
    return output
