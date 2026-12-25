import csv
import re
from pathlib import Path

from docx import Document
from PIL import Image, ImageDraw
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader


def read_profiles(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle, delimiter="\t"))


def resume_lines(row: dict[str, str]) -> list[str]:
    return [
        f"SYNTHETIC RESUME {row['id']} | {row['level']}",
        f"Title: {row['title']}",
        f"Company: {row['company']}",
        f"Dates: {row['start']} to {row['end']}",
        "Skills: " + ", ".join(row["skills"].split(";")),
        "• " + row["bullet"],
    ]


def write_pdf(path: Path, lines: list[str], layout: str = "single") -> None:
    pdf = canvas.Canvas(str(path), invariant=1)
    for index, line in enumerate(lines):
        if layout == "multipage" and index == 4:
            pdf.showPage()
        if layout == "columns" and index >= 4:
            x, y = 310, 750 - (index - 4) * 40
        else:
            x, y = 42, 790 - index * 40
        pdf.drawString(x, y, line.replace("•", "-"))
    pdf.showPage()
    pdf.save()


def write_docx(path: Path, lines: list[str], table: bool = False) -> None:
    doc = Document()
    for line in lines[:4] if table else lines:
        doc.add_paragraph(line)
    if table:
        cells = doc.add_table(rows=1, cols=2).rows[0].cells
        for cell, line in zip(cells, lines[4:]):
            cell.text = line
    doc.save(path)


def write_edge_cases(folder: Path) -> None:
    write_pdf(folder / "blank.pdf", [])
    write_docx(folder / "empty.docx", [])
    image = Image.new("RGB", (320, 80), "white")
    ImageDraw.Draw(image).text((12, 28), "Synthetic scanned text", fill="black")
    pdf = canvas.Canvas(str(folder / "scanned.pdf"), invariant=1)
    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)
    pdf.showPage()
    pdf.save()
    (folder / "corrupt.pdf").write_bytes(b"not a PDF")
    (folder / "corrupt.docx").write_bytes(b"not a DOCX")


def generate(profiles: Path, folder: Path) -> int:
    rows = read_profiles(profiles)
    required = {"id", "level", "title", "company", "start", "end", "skills", "format", "layout", "bullet"}
    seen = set()
    for row in rows:
        if set(row) != required or not all(row.values()):
            raise ValueError("invalid synthetic profile")
        if not re.fullmatch(r"R[0-9]{2,3}", row["id"]) or row["id"] in seen:
            raise ValueError("invalid or duplicate profile ID")
        seen.add(row["id"])
        layouts = {"pdf": {"single", "columns", "multipage"}, "docx": {"single", "table"}}
        if row["layout"] not in layouts.get(row["format"], set()):
            raise ValueError("invalid format or layout")
    folder.mkdir(parents=True, exist_ok=False)
    for row in rows:
        path = folder / f"{row['id']}.{row['format']}"
        lines = resume_lines(row)
        if row["format"] == "pdf":
            write_pdf(path, lines, row["layout"])
        else:
            write_docx(path, lines, row["layout"] == "table")
    write_edge_cases(folder)
    return len(rows)
