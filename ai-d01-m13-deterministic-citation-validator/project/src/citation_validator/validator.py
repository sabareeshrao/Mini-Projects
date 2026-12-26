"""Check mechanical reference integrity, not semantic support."""
import re
from dataclasses import dataclass
from cited_report.contracts import Source, evidence_index, numbered_registry
from cited_report.writer import escape
from evidence_store.store import EvidenceStore
from eval_metrics.metrics import ratio
from .parsing import NUMBER, markers, sentence_units, claim_text

SOURCE_LINE = re.compile(r"^- (\[[1-9][0-9]{0,8}\]) (.+) — `([^`]+)`$")
SECTIONS = ("## Findings", "## What we don't know", "## Sources")
EMPTY_FINDINGS = "No verified findings were supplied; no factual report can be written."


@dataclass(frozen=True)
class Issue:
    code: str
    line: int
    sentence: int
    marker: str = ""


@dataclass(frozen=True)
class Claim:
    line: int
    sentence: int
    text: str
    source_ids: tuple[int, ...]


@dataclass(frozen=True)
class Validation:
    claims: tuple[Claim, ...]
    issues: tuple[Issue, ...]
    factual_sentences: int
    cited_sentences: int
    registered_cited_sentences: int
    reference_count: int
    unknown_count: int
    malformed_count: int
    citation_coverage: float | None
    registered_coverage: float | None
    broken_citation_rate: float | None

    @property
    def valid(self) -> bool:
        return not self.issues


def registry_from_store(store: EvidenceStore) -> dict[int, Source]:
    """Convert M06's URL-bearing snapshot into M12's final numbering."""
    sources = store.snapshot()["sources"]
    return numbered_registry({item["url"]: item["title"] for item in sources.values()})


def writer_sections(lines: list[str]) -> tuple[int, int, int]:
    positions = []
    for heading in SECTIONS:
        matches = [i for i, line in enumerate(lines) if line.strip() == heading]
        if len(matches) != 1:
            raise ValueError("writer_section_missing_or_repeated")
        positions.append(matches[0])
    if positions != sorted(positions):
        raise ValueError("writer_sections_out_of_order")
    return tuple(positions)


def validate(markdown: str, registry: dict[int, Source],
             *, mode: str = "plain") -> Validation:
    if not isinstance(markdown, str) or len(markdown) > 60000:
        raise ValueError("invalid_report")
    if mode not in ("plain", "writer"):
        raise ValueError("invalid_mode")
    evidence_index([], registry)  # Reuse M12's strict source contract.
    lines = markdown.splitlines()
    issues = []
    claims = []
    cited = registered = refs = unknown = malformed = 0
    used = set()
    listed = set()
    empty_source_lines = 0
    insufficient = False
    if mode == "writer":
        findings, unknowns, sources = writer_sections(lines)
        insufficient = "**Evidence status:** insufficient" in lines[:findings]
        finding_content = [line.strip() for line in lines[findings + 1:unknowns]
                           if line.strip()]
        if insufficient and finding_content != [EMPTY_FINDINGS]:
            issues.append(Issue("invalid_insufficient_findings", findings + 1, 0))
    else:
        findings, unknowns, sources = -1, len(lines), len(lines)

    for index, original in enumerate(lines):
        line = original.strip()
        number = index + 1
        if not line:
            continue
        if mode == "writer" and index > sources:
            if line == "No sources cited.":
                empty_source_lines += 1
                continue
            match = SOURCE_LINE.fullmatch(line)
            if not match:
                issues.append(Issue("malformed_source_entry", number, 0, line))
                continue
            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))
            source = registry.get(source_id)
            if source_id in listed:
                issues.append(Issue("duplicate_source_entry", number, 0, match.group(1)))
            listed.add(source_id)
            if source is None:
                issues.append(Issue("unknown_source_entry", number, 0, match.group(1)))
            elif (escape(source.title), source.url) != match.group(2, 3):
                issues.append(Issue("source_metadata_mismatch", number, 0, match.group(1)))
            continue

        factual_scope = findings < index < unknowns and not line.startswith("#")
        if mode == "writer" and insufficient and line == EMPTY_FINDINGS:
            factual_scope = False
        for sentence, unit in enumerate(sentence_units(line), 1):
            found = markers(unit)
            guesses = []
            valid_ids = []
            for marker in found:
                refs += 1
                source_id = marker.source_id
                if source_id is None:
                    malformed += 1
                    issues.append(Issue("malformed_marker", number, sentence, marker.raw))
                else:
                    guesses.append(source_id)
                    if source_id not in registry:
                        unknown += 1
                        issues.append(Issue("unknown_id", number, sentence, marker.raw))
                    else:
                        valid_ids.append(source_id)
                        used.add(source_id)
            text = claim_text(unit, found)
            if found and not any(char.isalnum() for char in text):
                issues.append(Issue("orphan_marker", number, sentence, unit))
            if not factual_scope or not any(char.isalnum() for char in text):
                continue
            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))
            cited += bool(guesses)
            registered += bool(valid_ids)
            if not guesses:
                issues.append(Issue("uncited_assertion", number, sentence))

    if mode == "writer" and used != listed:
        issues.append(Issue("source_list_mismatch", sources + 1, 0))
    if mode == "writer" and (empty_source_lines != int(not listed)):
        issues.append(Issue("invalid_empty_source_list", sources + 1, 0))
    if not claims and not (mode == "writer" and insufficient):
        issues.append(Issue("empty_claims", 0, 0))
    return Validation(tuple(claims), tuple(issues), len(claims), cited, registered,
                      refs, unknown, malformed, ratio(cited, len(claims)),
                      ratio(registered, len(claims)), ratio(unknown + malformed, refs))
