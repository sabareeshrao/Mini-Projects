from pathlib import Path

from resume_extract.fixtures import write_docx, write_pdf


LINES = [
    "Name: Avery Example",
    "Email: avery@example.invalid",
    "Phone: +1 (512) 555-0100",
    "Address: 42 Fiction Lane",
    "Pronouns: she/her",
    "Photo: portrait of a woman",
    "Title: Python Developer",
    "Company: Demo Studio",
    "Dates: 2022-01 to 2025-06",
    "Skills: Python, SQL",
    "Education: Demo College, 2019",
    "- She built an inventory tool.",
    "- Contact avery@example.invalid for details.",
]


def make_demo(path: Path, blocked: bool = False) -> None:
    lines = LINES + (["Unrecognized private heading"] if blocked else [])
    if path.suffix == ".pdf":
        write_pdf(path, lines)
    else:
        write_docx(path, lines)
