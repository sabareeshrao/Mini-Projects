import re
import unicodedata


def parse_allow_web(value: str | None) -> bool:
    if value is None:
        return False
    if value.strip().lower() not in {"true", "false"}:
        raise ValueError("ALLOW_WEB must be true or false.")
    return value.strip().lower() == "true"

BLOCK_MARKERS = re.compile(
    r"\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|"
    r"private[ _-]?key|ssn|social security|credit card|account number|medical record|"
    r"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|"
    r"home address|private address|employee id|routing number)\b", re.I,
)

REDACTIONS = (
    (r"(?i)\b(?:https?://|www\.)\S+", "url"),
    (r"(?i)[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}", "email"),
    (r"(?<!\w)(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}(?!\w)", "phone"),
    (r"(?<!\w)(?:\d{1,3}\.){3}\d{1,3}(?!\w)", "ip"),
    (r"(?<!\w)\d(?:[ -]?\d){3,}(?!\w)", "numeric_id"),
)

def sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:
    if not isinstance(original, str) or not original.strip() or len(original) > 4000:
        raise ValueError("invalid_query")
    value = unicodedata.normalize("NFKC", original)
    if not value.isascii() or any(unicodedata.category(c).startswith("C") for c in value):
        raise ValueError("unsafe_query")
    if BLOCK_MARKERS.search(value):
        raise ValueError("unsafe_query")
    kinds = []
    for pattern, kind in REDACTIONS:
        value, count = re.subn(pattern, " ", value)
        if count:
            kinds.append(kind)
    value = " ".join(value.split()).strip(" ,;.-")
    if not value or len(value) > 400 or not re.fullmatch(r"[A-Za-z0-9 .,?!'()_-]+", value):
        raise ValueError("unsafe_query")
    if not re.search(r"[A-Za-z]{2,}", value) or re.search(r"[A-Za-z0-9_-]{24,}", value):
        raise ValueError("unsafe_query")
    return value, tuple(kinds)
