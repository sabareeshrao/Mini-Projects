import csv
from pathlib import Path

import pytest

from resume_extract.extract import extract, normalize
from resume_extract.fixtures import generate, read_profiles

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def corpus(tmp_path_factory):
    folder = tmp_path_factory.mktemp("corpus") / "resumes"
    assert generate(ROOT / "data/profiles.tsv", folder) == 20
    return folder


def test_normalize():
    assert normalize("  Hello\u00a0 world\n\n • item\t here ") == "Hello world\n- item here"


def test_corpus_and_labels(corpus):
    rows = read_profiles(ROOT / "data/profiles.tsv")
    assert len(rows) == len({row["id"] for row in rows}) == 20
    assert {row["level"] for row in rows} == {"Junior", "Mid", "Senior"}
    assert {row["layout"] for row in rows} == {"single", "columns", "table", "multipage"}
    assert len(list(corpus.glob("R*.pdf"))) == 10
    assert len(list(corpus.glob("R*.docx"))) == 10
    for row in rows:
        result = extract(corpus / f"{row['id']}.{row['format']}")
        assert result.status in {"ok", "review"}
        assert result.units and all(unit.locator for unit in result.units)
        assert all(unit.text == normalize(unit.raw) for unit in result.units)
    with (ROOT / "evals/gold.tsv").open() as handle:
        gold = list(csv.DictReader(handle, delimiter="\t"))
    assert len(gold) == len({row["id"] for row in gold}) == 15
    for record in gold:
        path = next(corpus.glob(record["id"] + ".*"))
        text = "\n".join(unit.text for unit in extract(path).units)
        for field in ("title", "company", "start", "end"):
            assert record[field] in text
        assert all(skill in text for skill in record["skills"].split(";"))


def test_manual_order_and_jds():
    with (ROOT / "evals/manual-fit.tsv").open() as handle:
        order = list(csv.DictReader(handle, delimiter="\t"))
    ids = {row["id"] for row in read_profiles(ROOT / "data/profiles.tsv")}
    assert [int(row["position"]) for row in order] == list(range(1, 11))
    assert len({row["id"] for row in order}) == 10
    assert all(row["id"] in ids and row["rationale"] for row in order)
    assert len(list((ROOT / "data").glob("jd-*.txt"))) == 2


def test_pdf_page_evidence(corpus):
    result = extract(corpus / "R01.pdf")
    assert result.status == "ok"
    assert result.units[0].locator == "page:1"
    assert "Python Developer" in result.units[0].raw


def test_multipage(corpus):
    result = extract(corpus / "R03.pdf")
    assert [unit.locator for unit in result.units] == ["page:1", "page:2"]
    assert "Backend Engineer" in result.units[0].text
    assert "Skills: Python, REST, Docker" in result.units[1].text


def test_two_columns(corpus):
    result = extract(corpus / "R05.pdf")
    assert result.status == "review"
    assert "possible_columns_review" in result.flags
    assert "Analytics Engineer" in result.units[0].text
    assert "SQL, Python, Pandas" in result.units[0].text


def test_docx_paragraphs(corpus):
    result = extract(corpus / "R02.docx")
    assert result.status == "ok"
    assert result.units[1].locator == "paragraph:2"
    assert result.units[1].text == "Title: Data Engineer"
    assert "•" in result.units[-1].raw
    assert result.units[-1].text.startswith("- ")


def test_docx_table(corpus):
    result = extract(corpus / "R06.docx")
    assert "table_order_review" in result.flags
    assert result.units[4].locator == "table:5/row:1/cell:1/paragraph:1"
    assert "Kubernetes" in result.units[4].text


@pytest.mark.parametrize("name, flag", [
    ("blank.pdf", "no_text"),
    ("empty.docx", "no_text"),
    ("scanned.pdf", "image_only_or_scanned"),
    ("corrupt.pdf", "unreadable_or_encrypted"),
    ("corrupt.docx", "unreadable_or_encrypted"),
    ("missing.pdf", "unreadable_or_encrypted"),
    ("file.txt", "unsupported_format"),
])
def test_invalid(corpus, name, flag):
    result = extract(corpus / name)
    assert result.status == "invalid"
    assert flag in result.flags
    assert not any(unit.text for unit in result.units)


def test_generate_no_overwrite(corpus):
    with pytest.raises(FileExistsError):
        generate(ROOT / "data/profiles.tsv", corpus)


def test_reject_unsafe_id(tmp_path):
    source = tmp_path / "bad.tsv"
    text = (ROOT / "data/profiles.tsv").read_text()
    source.write_text(text.replace("R01", "../escape"))
    output = tmp_path / "safe"
    with pytest.raises(ValueError):
        generate(source, output)
    assert not output.exists()


def test_upstream_page_contract(corpus):
    from page_ingest.extract import extract_pages
    from pypdf import PdfReader

    path = corpus / "R03.pdf"
    upstream = extract_pages(path.name, PdfReader(path, strict=True))
    result = extract(path)
    assert [unit.raw for unit in result.units] == [row.raw_text for row in upstream]
    assert [unit.locator for unit in result.units] == [f"page:{row.page}" for row in upstream]
