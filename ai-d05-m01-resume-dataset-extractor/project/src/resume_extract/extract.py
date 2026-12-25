import re
from dataclasses import dataclass
from pathlib import Path

from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph
from docx.opc.exceptions import PackageNotFoundError
from pypdf import PdfReader
from pypdf.errors import PdfReadError
from zipfile import BadZipFile
from lxml.etree import XMLSyntaxError
from page_ingest.extract import extract_pages


@dataclass(frozen=True)
class Evidence:
    locator: str
    raw: str
    text: str
    flags: tuple[str, ...] = ()


@dataclass(frozen=True)
class Extraction:
    file: str
    status: str
    units: tuple[Evidence, ...]
    flags: tuple[str, ...] = ()


def normalize(raw: str) -> str:
    raw = raw.replace("\u00a0", " ").replace("•", "-").replace("▪", "-")
    lines = [re.sub(r"[^\S\n]+", " ", line).strip() for line in raw.splitlines()]
    return "\n".join(line for line in lines if line)


def pdf_units(path: Path) -> tuple[Evidence, ...]:
    reader = PdfReader(path, strict=True)
    if reader.is_encrypted:
        raise ValueError("encrypted PDF")
    units = []
    for record in extract_pages(path.name, reader):
        locator = f"page:{record.page}"
        raw = record.raw_text or ""
        text = normalize(raw)
        flags = ()
        if record.status != "text":
            names = {"image_only": "image_only_or_scanned", "no_text": "no_text", "unreadable": "page_unreadable"}
            flags = (names[record.status],)
        elif len(text) < 20:
            flags = ("sparse_text_review",)
        else:
            try:
                layout = reader.pages[record.page - 1].extract_text(extraction_mode="layout")
                if any(re.search(r"\S {4,}\S", line) for line in layout.splitlines()):
                    flags = ("possible_columns_review",)
            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):
                flags = ("layout_unreadable",)
        units.append(Evidence(locator, raw, text, flags))
    return tuple(units)


def docx_units(path: Path) -> tuple[Evidence, ...]:
    document = Document(path)
    units = []
    for number, block in enumerate(document.iter_inner_content(), 1):
        if isinstance(block, Paragraph):
            raw = block.text
            units.append(Evidence(f"paragraph:{number}", raw, normalize(raw)))
        elif isinstance(block, Table):
            for row, cells in enumerate(block.rows, 1):
                for col, cell in enumerate(cells.cells, 1):
                    for paragraph, item in enumerate(cell.paragraphs, 1):
                        locator = f"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}"
                        raw = item.text
                        units.append(Evidence(locator, raw, normalize(raw), ("table_order_review",)))
    return tuple(units)


def extract(path: Path) -> Extraction:
    path = Path(path)
    if path.suffix.lower() not in {".pdf", ".docx"}:
        return Extraction(path.name, "invalid", (), ("unsupported_format",))
    try:
        units = pdf_units(path) if path.suffix.lower() == ".pdf" else docx_units(path)
    except (OSError, ValueError, KeyError, TypeError, PdfReadError, PackageNotFoundError, BadZipFile, XMLSyntaxError):
        return Extraction(path.name, "invalid", (), ("unreadable_or_encrypted",))
    flags = tuple(dict.fromkeys(flag for unit in units for flag in unit.flags))
    if not any(unit.text for unit in units):
        return Extraction(path.name, "invalid", units, flags or ("no_text",))
    status = "review" if flags else "ok"
    return Extraction(path.name, status, units, flags)
