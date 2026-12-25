# D05-M02 — Local Resume Contact Separation and Anonymization

Separate contact information locally **before** a model receives resume evidence.
This educational tool supports the labelled English resume fixtures from D05-M01
and additional entirely fictional contacts. It does not score, rank, hire,
reject, contact or upload anything; it contains no model or network client.

## Install and run

Clone the full Mini-Projects repository at a revision containing this project.
Use Python 3.12, Bash/Git Bash and uv 0.13.15.

```bash
cd ai-d05-m02-resume-anonymization/project
uv sync --locked --python 3.12
uv run --locked resume-privacy demo pdf
uv run --locked resume-privacy demo docx
uv run --locked resume-privacy demo blocked  # expected exit 1
uv run --locked pytest -q
```

For an authorized local resume only, run
`uv run --locked resume-privacy preview /path/to/document.pdf`.
Do not commit real resumes, contact records or local output.
Shell histories can themselves record filenames; use a nonidentifying filename
and a private working folder if practicing with your own document.

## Versioned upstream contract

Reuses the actual `resume-extract==0.1.0` package from D05-M01
(commit `c9207826896c92c82fd878688daa9cae17aa8551`) via editable sibling
path and uv.lock, not a copied reader. Its dependencies
`page-aware-ingestion==0.1.0` and `corpus-benchmark==0.1.0` resolve through
the same sibling paths. To upgrade, re-run integration tests.

```python
from pathlib import Path
from resume_extract.extract import extract
from resume_privacy.redact import separate, preview, approved_payload, quote_exists

result = separate(extract(Path("authorized-resume.pdf")))
local_preview = preview(result)
# A trusted local user reviews every line before explicitly approving.
# Only after that separate review, if result.status == "review_required":
# payload = approved_payload(result, reviewed=True)
# quote_exists(payload, "page:1", "Built a local tool.")
```

The 0.1.0 `ContactInfo` frozen dataclass in models.py is the only private
contact representation. It contains tuples of names, emails, phones,
addresses. Keep it in memory; do not serialize it into a model request.
`Separation` contains contact, redacted evidence and status. `preview`
returns only status plus evidence; no original filename, raw text or
private fields. Each evidence item contains `locator` (the upstream
page/paragraph/table key) and `text` (redacted normalized text).
Unknown lines, invalid documents and invalid locators block the entire view.
A nonblocked result is always **review_required**, never automatically safe.
`approved_payload` rejects blocked or unapproved records, returning only
evidence after explicit local review; it does not itself verify human consent
or contact any service. Future callers must enforce that review separately.
`quote_exists` checks exact nonblank substrings against the redacted
evidence at the original location, not raw text or semantic support.

## Boundary and limitations

Rules collect labelled names, email, phone and address values over the
whole document before filtering; remove explicit identity, photo and
graduation lines; redact known repeated values, recognized contact patterns,
links and gendered pronouns; remove years in labelled education fields;
retain role dates. The local CLI logs only fixed status labels and suppresses
potentially sensitive extractor diagnostics during single-process extraction.
The CLI emits redacted preview JSON; it does not emit the private contact
record or claim a preview is approved for sharing.

Rules are not general-purpose PII detection or guaranteed anonymity.
Unlabelled names inside allowed text, indirect identifiers (employer, school,
rare projects), obfuscated contacts, images, multilingual formats and
two-column reading order can defeat heuristics. Unknown non-allowlisted lines
block the complete preview; even an allowlisted line can contain identity.
A person must review all preview text and decline any residual identifiers
before invoking the explicit approval API. Do not treat anonymization as a
fairness guarantee; no scoring or hiring decisions are performed.
The upstream reader does not OCR images.

## Verification

41 pytest cases include actual contact-bearing PDF and DOCX generation,
all 20 upstream synthetic profiles and five invalid documents, repeated
contact references, full ISO role dates, education years, name/pronoun
variants, malformed/unknown input, quote matching, approval gating and
CLI stdout/stderr privacy for synthetic inputs. These checks establish
only fixture behavior, not general privacy accuracy.
