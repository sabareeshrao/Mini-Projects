"""Parse a deliberately small citation-markdown grammar."""
import re
from dataclasses import dataclass

# A backslash escapes its next character; other unescaped brackets are reserved.
TOKEN = re.compile(r"\\.|\[[^\[\]\n]*(?:\]|(?=\[|$))|\]")
NUMBER = re.compile(r"\[([1-9][0-9]{0,8})\]")
END = re.compile(r"[.!?](?=\s|$)")
BULLET = re.compile(r"^\s*(?:[-*+]\s+|[0-9]+\.\s+)")


@dataclass(frozen=True)
class Marker:
    start: int
    end: int
    raw: str
    source_id: int | None


def markers(text: str) -> list[Marker]:
    result = []
    for token in TOKEN.finditer(text):
        raw = token.group()
        if raw.startswith("\\"):
            continue
        match = NUMBER.fullmatch(raw)
        number = int(match.group(1)) if match else None
        result.append(Marker(token.start(), token.end(), raw, number))
    return result


def sentence_units(line: str) -> list[str]:
    """Split at punctuation outside markers; attach trailing citations left."""
    text = BULLET.sub("", line).strip()
    found = markers(text)
    masked = list(text)
    starts = {}
    for marker in found:
        masked[marker.start:marker.end] = " " * (marker.end - marker.start)
        starts[marker.start] = marker.end
    result = []
    start = 0
    for boundary in END.finditer("".join(masked)):
        if boundary.end() <= start:
            continue
        stop = boundary.end()
        while stop < len(text):
            if text[stop].isspace():
                stop += 1
            elif stop in starts:
                stop = starts[stop]
            else:
                break
        result.append(text[start:stop].strip())
        start = stop
    if text[start:].strip():
        result.append(text[start:].strip())
    return result


def claim_text(unit: str, references: list[Marker]) -> str:
    """Remove markers, not punctuation or escaped brackets."""
    parts = []
    start = 0
    for marker in references:
        parts.append(unit[start:marker.start])
        start = marker.end
    parts.append(unit[start:])
    clean = " ".join("".join(parts).split())
    return re.sub(r"\s+([.!?,;:])", r"\1", clean)
