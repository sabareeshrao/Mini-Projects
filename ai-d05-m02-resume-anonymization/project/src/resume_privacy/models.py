from dataclasses import dataclass


@dataclass(frozen=True, repr=False)
class ContactInfo:
    names: tuple[str, ...] = ()
    emails: tuple[str, ...] = ()
    phones: tuple[str, ...] = ()
    addresses: tuple[str, ...] = ()


@dataclass(frozen=True)
class RedactedEvidence:
    locator: str
    text: str


@dataclass(frozen=True, repr=False)
class Separation:
    contact: ContactInfo
    evidence: tuple[RedactedEvidence, ...]
    status: str
