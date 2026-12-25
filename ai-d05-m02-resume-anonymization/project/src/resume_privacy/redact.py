import re
import unicodedata
from dataclasses import asdict

from resume_extract.extract import Extraction
from .models import ContactInfo, RedactedEvidence, Separation


CONTACT = re.compile(r"^(name|e-?mail|phone|mobile|address)\s*:\s*(.+)$", re.I)
EMAIL = re.compile(r"[\w.+%'-]+@[\w.-]+\.[a-z]{2,}", re.I)
PHONE = re.compile(r"(?<!\w)(?:\+?\d[\d ().-]{5,}\d)(?!\w)")
LINK = re.compile(r"(?:https?://|www\.)\S+|\b(?:linkedin|github)\.com/\S+", re.I)
IDENTITY = re.compile(r"\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\b", re.I)
DROP = re.compile(r"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\s+year)?|graduated|class of|date of birth|dob)\b", re.I)
EDUCATION = re.compile(r"^education\s*:", re.I)
YEAR = re.compile(r"\b(?:19|20)\d{2}(?:[-/]\d{1,2}){0,2}\b")
ISO_DATE = re.compile(r"(?:19|20)\d{2}[-/]\d{2}[-/]\d{2}")
PUBLIC = re.compile(r"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\s*:|^-\s", re.I)
LOCATOR = re.compile(r"(?:page|paragraph):[1-9]\d*|table:[1-9]\d*/row:[1-9]\d*/cell:[1-9]\d*/paragraph:[1-9]\d*")
SYNTHETIC = re.compile(r"^SYNTHETIC RESUME R\d{2,3} \| (?:Junior|Mid|Senior)$")


def phone_matches(text: str) -> list[str]:
    return [m.group() for m in PHONE.finditer(text)
            if 7 <= sum(c.isdigit() for c in m.group()) <= 15
            and not ISO_DATE.fullmatch(m.group())]


def canonical(text: str) -> str:
    return unicodedata.normalize("NFKC", text)


def collect(lines: list[str]) -> ContactInfo:
    fields: dict[str, list[str]] = {k: [] for k in ("names", "emails", "phones", "addresses")}
    for line in lines:
        entry = CONTACT.fullmatch(line)
        if entry:
            label, value = entry.groups()
            key = {"name": "names", "email": "emails", "phone": "phones",
                   "mobile": "phones", "address": "addresses"}[label.lower().replace("-", "")]
            fields[key].append(value)
        fields["emails"].extend(EMAIL.findall(line))
        fields["phones"].extend(phone_matches(line))
    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})


def replace_known(text: str, contact: ContactInfo) -> str:
    values = list(contact.names + contact.emails + contact.phones + contact.addresses)
    values.extend(part for name in contact.names for part in re.findall(r"[^\W\d_]+", name)
                  if len(part) > 1)
    for value in sorted(set(values), key=len, reverse=True):
        text = re.sub(r"(?<!\w)" + re.escape(value) + r"(?!\w)", "[redacted]", text, flags=re.I)
    return text


def redact_line(line: str, contact: ContactInfo) -> str:
    line = replace_known(line, contact)
    line = EMAIL.sub("[redacted]", line)
    for phone in phone_matches(line):
        line = line.replace(phone, "[redacted]")
    line = LINK.sub("[redacted]", line)
    line = IDENTITY.sub("[redacted]", line)
    if EDUCATION.match(line):
        line = YEAR.sub("[redacted]", line)
    return line


def separate(extraction: Extraction) -> Separation:
    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]
    lines = [line.strip() for _, group in units for line in group if line.strip()]
    contact = collect(lines)
    if extraction.status not in {"ok", "review"}:
        return Separation(contact, (), "blocked")
    evidence = []
    for locator, group in units:
        if not LOCATOR.fullmatch(locator):
            return Separation(contact, (), "blocked")
        allowed = []
        for line in map(str.strip, group):
            if not line or SYNTHETIC.fullmatch(line):
                continue
            if CONTACT.fullmatch(line) or DROP.match(line):
                continue
            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):
                continue
            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith("C") for c in line):
                return Separation(contact, (), "blocked")
            if re.search(r"\b(?:photo|picture|gender|graduation|graduated|class of|address)\b", line, re.I):
                continue
            clean = redact_line(line, contact)
            allowed.append(clean)
        if allowed:
            evidence.append(RedactedEvidence(locator, "\n".join(allowed)))
    if not evidence:
        return Separation(contact, (), "blocked")
    return Separation(contact, tuple(evidence), "review_required")


def preview(result: Separation) -> dict:
    return {"status": result.status, "evidence": [asdict(item) for item in result.evidence]}


def approved_payload(result: Separation, *, reviewed: bool = False) -> dict:
    if result.status != "review_required" or reviewed is not True:
        raise ValueError("Local privacy review required.")
    return {"evidence": [asdict(item) for item in result.evidence]}


def quote_exists(payload: dict, locator: str, quote: str) -> bool:
    return bool(quote.strip()) and any(
        item["locator"] == locator and quote in item["text"]
        for item in payload["evidence"]
    )
