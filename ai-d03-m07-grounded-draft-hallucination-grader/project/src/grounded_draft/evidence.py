import re
import unicodedata
from web_fallback.schema import Evidence, FallbackState
from web_search_tool.search import validate_url
from .schema import GroundedDraft


def usable_text(text: str, limit: int) -> bool:
    return isinstance(text, str) and 0 < len(text.strip()) <= limit and len(text) <= limit

def select_evidence(state: FallbackState) -> tuple[Evidence, ...]:
    if state.status == "local_evidence" and state.route == "vectorstore":
        rows = state.local_evidence
    elif state.status == "web_evidence" and state.web_allowed is True and state.web_evidence:
        rows = state.local_evidence + state.web_evidence
    else:
        return ()
    if len(rows) > 11:
        raise ValueError("invalid_evidence")
    seen = set()
    for row in rows:
        if not isinstance(row, Evidence) or not isinstance(row.id, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,160}", row.id):
            raise ValueError("invalid_evidence")
        if row.id in seen or not usable_text(row.text, 4000):
            raise ValueError("invalid_evidence")
        seen.add(row.id)
        if row.source_type == "local":
            if not usable_text(row.file, 4000) or type(row.page) is not int or row.page < 1 or row.url is not None:
                raise ValueError("invalid_evidence")
        elif row.source_type == "web" and state.status == "web_evidence" and state.web_allowed is True:
            if not usable_text(row.url, 4000) or not usable_text(row.title, 4000) or row.file is not None or row.page is not None:
                raise ValueError("invalid_evidence")
            validate_url(row.url)
        else:
            raise ValueError("invalid_evidence")
    if sum(len(row.text) for row in rows) > 24000:
        raise ValueError("invalid_evidence")
    return rows

def validate_citations(draft: GroundedDraft, evidence: tuple[Evidence, ...]) -> tuple[Evidence, ...]:
    by_id = {row.id: row for row in evidence}
    cited = []
    for claim in draft.claims:
        if not claim.text.strip() or any(c in "[]" or unicodedata.category(c).startswith("C") for c in claim.text):
            raise ValueError("invalid_claim_text")
        if len(set(claim.citation_ids)) != len(claim.citation_ids):
            raise ValueError("duplicate_citation")
        for id in claim.citation_ids:
            if id not in by_id:
                raise ValueError("unknown_citation")
            if by_id[id] not in cited:
                cited.append(by_id[id])
    return tuple(cited)

def render(draft: GroundedDraft) -> str:
    return "\n".join(c.text + " " + " ".join(f"[{id}]" for id in c.citation_ids) for c in draft.claims)
