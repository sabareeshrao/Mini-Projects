from dataclasses import dataclass


@dataclass(frozen=True)
class RemovedEdge:
    edge: str
    line: int
    text: str


@dataclass(frozen=True)
class PageRecord:
    file: str
    page: int
    page_label: str
    label_source: str
    status: str
    raw_text: str | None
    cleaned_text: str | None
    removed_edges: tuple[RemovedEdge, ...] = ()
    error: str | None = None
