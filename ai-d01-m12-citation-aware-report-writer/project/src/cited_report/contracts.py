from dataclasses import dataclass

from pydantic import BaseModel, Field
from grounded_claims.extract import Finding, STRICT, sentences
from web_search_tool.search import validate_url


MAX_FINDINGS = 60
MAX_TOPICS = 15
MAX_GAPS = 5


@dataclass(frozen=True)
class Source:
    title: str
    url: str


def plain_text(value: str, *, maximum: int = 4000) -> None:
    if (not isinstance(value, str) or not value.strip() or len(value) > maximum
            or any(ord(c) < 32 or ord(c) == 127 for c in value)):
        raise ValueError("invalid_text")


def check_source(source: Source) -> None:
    if not isinstance(source, Source):
        raise ValueError("invalid_source")
    plain_text(source.title, maximum=500)
    plain_text(source.url, maximum=2000)
    validate_url(source.url)
    if any(c in source.url for c in "`<>"):
        raise ValueError("invalid_source_url")


def numbered_registry(sources: dict[str, str]) -> dict[int, Source]:
    if not isinstance(sources, dict):
        raise ValueError("invalid_registry")
    for url, title in sources.items():
        check_source(Source(title, url))
    return {i: Source(sources[url], url) for i, url in enumerate(sorted(sources), 1)}


def evidence_index(findings: list[Finding], registry: dict[int, Source]) -> dict:
    if not isinstance(registry, dict) or len(registry) > 300:
        raise ValueError("invalid_registry")
    by_url = {}
    for number, source in registry.items():
        if type(number) is not int or number < 1:
            raise ValueError("invalid_source_id")
        check_source(source)
        if source.url in by_url:
            raise ValueError("duplicate_source_url")
        by_url[source.url] = number
    if not isinstance(findings, list) or len(findings) > MAX_FINDINGS:
        raise ValueError("invalid_findings")
    expected = {}
    for finding in findings:
        if not isinstance(finding, Finding):
            raise ValueError("invalid_finding")
        plain_text(finding.sub_question, maximum=400)
        plain_text(finding.claim)
        if finding.url not in by_url:
            raise ValueError("unregistered_finding")
        if finding.claim not in sentences(finding.supporting_snippet):
            raise ValueError("unsupported_finding")
        key = (finding.sub_question, finding.claim)
        expected.setdefault(key, set()).add(by_url[finding.url])
    if len({topic for topic, _ in expected}) > MAX_TOPICS:
        raise ValueError("too_many_topics")
    return expected


class CitedSentence(BaseModel):
    model_config = STRICT
    text: str = Field(min_length=1, max_length=4000)
    source_ids: list[int] = Field(min_length=1, max_length=MAX_FINDINGS)


class Section(BaseModel):
    model_config = STRICT
    topic: str = Field(min_length=1, max_length=400)
    sentences: list[CitedSentence] = Field(min_length=1, max_length=MAX_FINDINGS)


class Draft(BaseModel):
    model_config = STRICT
    sections: list[Section] = Field(min_length=1, max_length=MAX_TOPICS)
