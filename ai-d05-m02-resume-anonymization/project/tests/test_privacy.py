import json
import subprocess
from pathlib import Path

import pytest
from resume_extract.extract import Evidence, Extraction, extract
from resume_privacy.demo import LINES, make_demo
from resume_privacy.redact import approved_payload, preview, quote_exists, separate


UPSTREAM = Path(__file__).resolve().parents[3] / "ai-d05-m01-resume-dataset-extractor/project/data/resumes"
PRIVATE = ("Avery", "Example", "avery@example.invalid", "555-0100", "Fiction Lane",
           "portrait of a woman", "2019", "she/her")


def record(*lines: str, status: str = "ok", locator: str = "page:1") -> Extraction:
    text = "\n".join(lines)
    return Extraction("Avery Example.pdf", status, (Evidence(locator, text, text),))


@pytest.mark.parametrize("suffix", ["pdf", "docx"])
def test_real_documents(tmp_path, suffix):
    path = tmp_path / f"Avery Example.{suffix}"
    make_demo(path)
    result = separate(extract(path))
    assert result.contact.names == ("Avery Example",)
    assert result.contact.addresses == ("42 Fiction Lane",)
    assert "avery@example.invalid" in result.contact.emails
    assert "+1 (512) 555-0100" in result.contact.phones
    data = approved_payload(result, reviewed=True)
    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)
    assert "2022-01 to 2025-06" in json.dumps(data)
    assert "Python, SQL" in json.dumps(data)
    assert set(data) == {"evidence"}
    assert all(set(unit) == {"locator", "text"} for unit in data["evidence"])


@pytest.mark.parametrize("path", sorted(UPSTREAM.glob("R*")))
def test_existing_corpus(path):
    result = separate(extract(path))
    assert result.status == "review_required"
    payload = approved_payload(result, reviewed=True)
    assert "Dates:" in json.dumps(payload)
    assert "SYNTHETIC RESUME" not in json.dumps(payload)


@pytest.mark.parametrize("name", ["blank.pdf", "empty.docx", "scanned.pdf", "corrupt.pdf", "corrupt.docx"])
def test_existing_invalid(name):
    assert preview(separate(extract(UPSTREAM / name))) == {"status": "blocked", "evidence": []}


def test_inline_references_removed():
    result = separate(record(*LINES, "- Avery assisted her team.",
                             "- See https://example.invalid/avery and 512-555-0100."))
    payload = json.dumps(approved_payload(result, reviewed=True))
    assert "Avery" not in payload and "avery" not in payload
    assert "512-555-0100" not in payload and " her " not in payload


def test_dates_remain_and_education_years_removed():
    result = separate(record("Dates: 2020-01-01 to 2025-06-30",
                             "Education: BSc 2018-05-01", "Graduation year: 2018"))
    text = json.dumps(preview(result))
    assert "2020-01-01 to 2025-06-30" in text
    assert "2018" not in text


def test_identity_only_variants():
    first = separate(record("Name: Avery Example", "Pronouns: she/her", "- She built SQL tools."))
    second = separate(record("Name: Morgan Fiction", "Pronouns: he/him", "- He built SQL tools."))
    assert preview(first) == preview(second)


@pytest.mark.parametrize("line", ["Unlabeled Person", "Unknown address 123", "Name:",
                                 "Skills: Python\u200b", "No recognized section"])
def test_unknown_lines_block_entire_view(line):
    result = separate(record("Skills: SQL", line))
    assert preview(result) == {"status": "blocked", "evidence": []}
    with pytest.raises(ValueError, match="privacy review"):
        approved_payload(result, reviewed=True)


def test_approval_gate_and_quote():
    result = separate(record("Name: Avery Example", "- She built SQL tools."))
    with pytest.raises(ValueError, match="privacy review"):
        approved_payload(result)
    payload = approved_payload(result, reviewed=True)
    assert quote_exists(payload, "page:1", "built SQL tools.")
    assert not quote_exists(payload, "page:2", "built SQL tools.")
    assert not quote_exists(payload, "page:1", "She built SQL tools.")
    assert not quote_exists(payload, "page:1", " ")


def test_private_record_repr():
    result = separate(record(*LINES))
    assert "Avery" not in repr(result)
    assert "Avery" not in repr(result.contact)


def test_untrusted_locator_blocked():
    result = separate(record("Skills: Python", locator="Avery Example"))
    assert result.status == "blocked"


def test_cli_no_private_diagnostics(tmp_path):
    path = tmp_path / "Avery Example.pdf"
    path.write_bytes(b"Not a PDF; Avery Example, avery@example.invalid")
    process = subprocess.run(["resume-privacy", "preview", str(path)],
                             capture_output=True, text=True, check=False)
    assert process.returncode == 1
    assert json.loads(process.stdout) == {"status": "blocked", "evidence": []}
    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)


def test_cli_only_allowlisted_output(tmp_path):
    path = tmp_path / "Avery Example.docx"
    make_demo(path)
    process = subprocess.run(["resume-privacy", "preview", str(path)],
                             capture_output=True, text=True, check=True)
    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)
    assert "Local preview status: review_required" in process.stderr
    assert set(json.loads(process.stdout)) == {"status", "evidence"}


def test_cli_invalid_argument_never_echoed():
    process = subprocess.run(["resume-privacy", "Avery Example"], capture_output=True, text=True)
    assert process.returncode == 2
    assert "Avery" not in process.stderr
