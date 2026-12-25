# Day 05 — Resume ↔ Job Description Matcher: mini-project build briefs

Source: [original Day 05 workbook instructions](day-05-resume-matcher.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 12 mini-project specifications; 2 completed, 10 required pending. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** pypdf/python-docx, Pydantic, RapidFuzz, pandas and scipy where needed; synthetic/authorized documents and local redaction before optional model calls. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D05-M01](#d05-m01) | [Resume Dataset and PDF/DOCX Text Extractor](../ai-d05-m01-resume-dataset-extractor/) | Completed |
| 2 | [D05-M02](#d05-m02) | [Local Resume Contact Separation and Anonymization](../ai-d05-m02-resume-anonymization/) | Completed |
| 3 | [D05-M03](#d05-m03) | Strict Candidate Schema and Retrying Extraction | Required pending |
| 4 | [D05-M04](#d05-m04) | Structured Job Description Parser | Required pending |
| 5 | [D05-M05](#d05-m05) | Canonical Skill Normalizer | Required pending |
| 6 | [D05-M06](#d05-m06) | Experience Duration and Requirement Coverage Calculator | Required pending |
| 7 | [D05-M07](#d05-m07) | Verified Requirement Rubric and Fit Scorecard | Required pending |
| 8 | [D05-M08](#d05-m08) | Gap Analysis and Truthful Bullet Rewriter | Required pending |
| 9 | [D05-M09](#d05-m09) | Anonymized Scoring Invariance Test | Required pending |
| 10 | [D05-M10](#d05-m10) | Concurrent Resume Batch Processor and Cost Tracker | Required pending |
| 11 | [D05-M11](#d05-m11) | Field-Level Extraction and Match Agreement Evaluation | Required pending |
| 12 | [D05-M12](#d05-m12) | Resume-to-JD Matcher (Day 05 Integration) | Required pending |

## Private document extraction

<a name="d05-m01"></a>
### D05-M01 — [Resume Dataset and PDF/DOCX Text Extractor](../ai-d05-m01-resume-dataset-extractor/)

- **Status:** Completed — 20 fictional resumes (10 PDF, 10 DOCX), five edge cases, two synthetic JDs, 15 authored gold labels, ten manual document-fit references, 18 pytest cases and 108 replay steps. D02-M02 became available during implementation; the actual page extraction package is reused and its raw-page contract verified. [Runnable source](../ai-d05-m01-resume-dataset-extractor/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d05-m01-resume-dataset-extractor/#step=0).
- **Learning objective:** Extract structured-ready resume text from varied local files.
- **Prerequisites and reuse:** [D02-M02](day-02-mini-projects.md#d02-m02) — Page-Aware PDF Ingestion and Cleanup.
- **Build brief:** Create 20–40 synthetic resumes plus explicitly permitted real inputs if provided, diverse formats and seniority, and two target JDs. Hand-label 15 profile records and manually order ten synthetic profiles for documented JD fit before tuning. Use pypdf/python-docx to extract and normalize page/paragraph text, flag scanned/unreadable docs, and test two-column, empty, corrupt and normal files; don't scrape real resumes.
- **Example input:** Synthetic PDF/DOCX corpus, scanned/invalid sample, two JDs; 15 gold labels.
- **Expected output:** Normalized evidence text or flagged invalid file; benchmark labels.
- **Acceptance criteria:** Test diverse layouts/empty files; preserve paragraph/page evidence; no scraping or invented data.

<a name="d05-m02"></a>
### D05-M02 — [Local Resume Contact Separation and Anonymization](../ai-d05-m02-resume-anonymization/)

- **Status:** Completed — actual D05-M01 reader reused via locked sibling dependency; private ContactInfo record, redacted evidence and explicit local review gate, 41 passing tests and 84 replay steps. Heuristic rules cover the supported synthetic fixtures, not universal anonymity; no model calls. [Runnable source](../ai-d05-m02-resume-anonymization/project/README.md) · [Simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d05-m02-resume-anonymization/#step=0).
- **Learning objective:** Separate private contact info before model extraction or scoring.
- **Prerequisites and reuse:** [D05-M01](day-05-mini-projects.md#d05-m01) — Resume Dataset and PDF/DOCX Text Extractor.
- **Build brief:** Locally separate identifying contact data into a private ContactInfo model before any optional model call. Create an anonymized scoring view excluding names, contact details, address, photo descriptions, education graduation years and gendered pronouns while retaining job-relevant role dates and experience. Test redaction on synthetic documents and prove scoring payloads/logs omit identifying fields; preserve a redacted evidence text for exact quote checks. Define a minimal local ContactInfo dataclass here or import the versioned contract before calling any model; the next project extends it into strict Pydantic. Do not keep a second competing contact representation in shared modules.
- **Example input:** Synthetic name/email/phone/pronouns and project/role history.
- **Expected output:** Private ContactInfo and anonymized evidence-bearing scoring text.
- **Acceptance criteria:** Assert identity/contact removed from payload/logs; job-relevant dates retained; local only by default.

<a name="d05-m03"></a>
### D05-M03 — Strict Candidate Schema and Retrying Extraction

- **Status:** Required pending.
- **Learning objective:** Define strict candidate contracts and bounded repair.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D05-M02](day-05-mini-projects.md#d05-m02) — Local Resume Contact Separation and Anonymization; [D01-M22](day-01-mini-projects.md#d01-m22) — Python Typed Records and JSON Serialization.
- **Build brief:** Define Pydantic v2 Candidate, Role, ContactInfo (separate) and JobSpec with field descriptions, dates/Present handling, trimmed/deduped skills, valid interval order and explicit unknowns. Test ten date formats and invalid records. Extract only anonymized text using instructor or LangChain; retry on sanitized structured validation failures at most three times, log per-file outcome and verify factual fields against text. Use fixtures for repair/exhaustion and opt-in live calls.
- **Example input:** Scripted invalid date, duplicate skills, corrected output and exhaustion.
- **Expected output:** Candidate/Role/ContactInfo/JobSpec schema, validated candidate or explicit failure.
- **Acceptance criteria:** Date tests ≥10 formats; end≥start; no guessed fields; max three retries; retain evidence.

<a name="d05-m04"></a>
### D05-M04 — Structured Job Description Parser

- **Status:** Required pending.
- **Learning objective:** Extract job requirements without elevating preferences.
- **Prerequisites and reuse:** [D05-M03](day-05-mini-projects.md#d05-m03) — Strict Candidate Schema and Retrying Extraction.
- **Build brief:** Convert a JD into validated JobSpec, separating explicit must-haves, nice-to-haves, years requirements and responsibilities. Preserve original requirement wording and source text, do not promote preferences to mandatory criteria or infer unspecified years; test ambiguous requirements, duplicated skills and multiple target JDs.
- **Example input:** JD with 'Python required', 'Docker preferred', no min years.
- **Expected output:** JobSpec with must_have, nice_to_have and unknown years.
- **Acceptance criteria:** Verify source wording, no invented minimum; invalid structured response handled.

## Matching and actionable evidence

<a name="d05-m05"></a>
### D05-M05 — Canonical Skill Normalizer

- **Status:** Required pending.
- **Learning objective:** Normalize skills conservatively with auditable matching.
- **Prerequisites and reuse:** [D05-M03](day-05-mini-projects.md#d05-m03) — Strict Candidate Schema and Retrying Extraction; [D05-M04](day-05-mini-projects.md#d05-m04) — Structured Job Description Parser.
- **Build brief:** Create `skills_map.yaml` with canonical skill names and aliases such as JS → JavaScript and k8s → Kubernetes. Normalize exact/alias matches first, then use RapidFuzz with threshold at least 90 for near-misses; record original term, normalized term, match method and confidence, retaining unknown or ambiguous skills rather than forcing a match. Verify 30 messy strings and misleading lookalikes such as Java versus JavaScript.
- **Example input:** JS, JavaScript, k8s, Java, ambiguous typo.
- **Expected output:** Canonical skill records with match method/confidence.
- **Acceptance criteria:** 30 fixture strings; ≥90 fuzzy threshold; avoid Java↔JavaScript false match; unknown retained.

<a name="d05-m06"></a>
### D05-M06 — Experience Duration and Requirement Coverage Calculator

- **Status:** Required pending.
- **Learning objective:** Compute years and must-have coverage in code.
- **Prerequisites and reuse:** [D05-M03](day-05-mini-projects.md#d05-m03) — Strict Candidate Schema and Retrying Extraction; [D05-M05](day-05-mini-projects.md#d05-m05) — Canonical Skill Normalizer.
- **Build brief:** Compute total experience by merging overlapping role date ranges and summing nonoverlapping durations with an explicit as-of date for open roles. Calculate required-skill coverage from canonical sets (handle zero requirements explicitly), and show relevant years/minimum-years comparisons without LLM arithmetic. Verify duration against five manually counted synthetic resumes, including overlapping and missing-date cases.
- **Example input:** Overlapping Jan–Dec roles; required {Python,SQL}, observed {Python}.
- **Expected output:** Merged experience duration and 50% required coverage.
- **Acceptance criteria:** No double-count; open-role as-of date; missing dates and zero requirements explicit; five manual cases.

<a name="d05-m07"></a>
### D05-M07 — Verified Requirement Rubric and Fit Scorecard

- **Status:** Required pending.
- **Learning objective:** Combine requirement evidence and deterministic fit weighting.
- **Prerequisites and reuse:** [D05-M04](day-05-mini-projects.md#d05-m04) — Structured Job Description Parser; [D05-M05](day-05-mini-projects.md#d05-m05) — Canonical Skill Normalizer; [D05-M06](day-05-mini-projects.md#d05-m06) — Experience Duration and Requirement Coverage Calculator; [D01-M14](day-01-mini-projects.md#d01-m14) — Semantic Citation Support Checker.
- **Build brief:** Return a structured per-must-have met/partial/not-evidenced rubric with exact quote from anonymized text; verify substring and semantic relevance, mark unverifiable items and never equate missing evidence with confirmed lack of skill. Compute documented configurable weighting (example 60% coverage, 40% rubric), show evidence, years and nice-to-haves separately. Test fabricated/unrelated quote, zero requirements and hand-calculated score; measure document fit, not employability or hiring suitability.
- **Example input:** JD Python/SQL; resume quote for Python only.
- **Expected output:** Verified rubric, weighted config score, gaps, years comparison and sources.
- **Acceptance criteria:** Check exact substring and semantic support; reject fabricated quote; hand-check 60/40 weight; advisory only.

<a name="d05-m08"></a>
### D05-M08 — Gap Analysis and Truthful Bullet Rewriter

- **Status:** Required pending.
- **Learning objective:** Suggest truthful self-improvement from actual evidence.
- **Prerequisites and reuse:** [D05-M07](day-05-mini-projects.md#d05-m07) — Verified Requirement Rubric and Fit Scorecard.
- **Build brief:** Reuse the evidence scorecard to identify missing and partially evidenced requirements, suggest learning or portfolio actions, and rewrite existing resume bullets without adding unsupported accomplishments, employers, years or metrics. Ground each suggestion in original evidence and label conditional suggestions as such; review three sample resumes. Use the output for the job seeker's self-improvement, not automated selection.
- **Example input:** Partial Python project and missing SQL requirement.
- **Expected output:** Grounded rewrite suggestions and learning gaps.
- **Acceptance criteria:** No fabricated metrics/years/experience; conditional advice marked; review three fixtures.

## Evaluation and delivery

<a name="d05-m09"></a>
### D05-M09 — Anonymized Scoring Invariance Test

- **Status:** Required pending.
- **Learning objective:** Test invariant scores under identity-only changes.
- **Prerequisites and reuse:** [D05-M02](day-05-mini-projects.md#d05-m02) — Local Resume Contact Separation and Anonymization; [D05-M07](day-05-mini-projects.md#d05-m07) — Verified Requirement Rubric and Fit Scorecard.
- **Build brief:** Construct five synthetic versions of an identical resume differing only in names and gendered wording; compare anonymized payloads and scores under fixed model settings across controlled runs. Report maximum score difference and whether it stays within one point, investigate differences and test that protected or identifying traits never enter score features; explain that a narrow name-swap check does not establish overall fairness.
- **Example input:** Five synthetic name/pronoun variants of otherwise identical profile.
- **Expected output:** Max score delta and observed payload differences.
- **Acceptance criteria:** Protected identity excluded; compare fixed-model results target within one point; report limitations.

<a name="d05-m10"></a>
### D05-M10 — Concurrent Resume Batch Processor and Cost Tracker

- **Status:** Required pending.
- **Learning objective:** Process resumes concurrently with per-file cost accounting.
- **Prerequisites and reuse:** [D05-M03](day-05-mini-projects.md#d05-m03) — Strict Candidate Schema and Retrying Extraction; [D05-M07](day-05-mini-projects.md#d05-m07) — Verified Requirement Rubric and Fit Scorecard; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking; [D01-M24](day-01-mini-projects.md#d01-m24) — Asynchronous I/O and Bounded Task Concurrency.
- **Build brief:** Process a local folder of up to 50 synthetic/authorized documents using asyncio with a semaphore of five, isolated per-file errors, progress and retries. Record token usage and estimated API cost per document plus batch wall-clock time; export pseudonymized JD-fit comparison CSV and Markdown evidence scorecards. Demonstrate partial failures and 50-file throughput with fixtures; distinguish mock usage from real charges.
- **Example input:** 50 synthetic files including malformed document.
- **Expected output:** Pseudonymized fit CSV, Markdown scorecards, retries/cost/time.
- **Acceptance criteria:** Semaphore ≤5; partial failure does not stop batch; no PII or false API charges.

<a name="d05-m11"></a>
### D05-M11 — Field-Level Extraction and Match Agreement Evaluation

- **Status:** Required pending.
- **Learning objective:** Measure extraction and matching against human-labeled benchmark.
- **Prerequisites and reuse:** [D05-M01](day-05-mini-projects.md#d05-m01) — Resume Dataset and PDF/DOCX Text Extractor; [D05-M03](day-05-mini-projects.md#d05-m03) — Strict Candidate Schema and Retrying Extraction; [D05-M07](day-05-mini-projects.md#d05-m07) — Verified Requirement Rubric and Fit Scorecard; [D05-M09](day-05-mini-projects.md#d05-m09) — Anonymized Scoring Invariance Test; [D05-M10](day-05-mini-projects.md#d05-m10) — Concurrent Resume Batch Processor and Cost Tracker; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Run the workbook's original 09-resume-parser-agent baseline on three synthetic resumes in an isolated environment; compare with the validated extractor using the 15 hand-labeled resumes. Report field-level precision/recall, exact-date accuracy, retries, missing/extraneous fields and error analysis; compare the ten synthetic profiles' job-requirement-fit scores with manual rubric order via Spearman correlation or top-three overlap. Record actual fairness and batch metrics separately; agreement is not proof of hiring quality.
- **Example input:** 15 labeled resumes and ten rubric-fit profiles; baseline three examples.
- **Expected output:** Field precision/recall, exact-date accuracy, ranking agreement and errors.
- **Acceptance criteria:** Actual baseline versus validated extractor; report no evidence and fairness metrics separately.

<a name="d05-m12"></a>
### D05-M12 — Resume-to-JD Matcher (Day 05 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate private job-seeker match and review workflow.
- **Prerequisites and reuse:** [D02-M16](day-02-mini-projects.md#d02-m16) — Streamlit Document Q&A Explorer; [D05-M08](day-05-mini-projects.md#d05-m08) — Gap Analysis and Truthful Bullet Rewriter; [D05-M10](day-05-mini-projects.md#d05-m10) — Concurrent Resume Batch Processor and Cost Tracker; [D05-M11](day-05-mini-projects.md#d05-m11) — Field-Level Extraction and Match Agreement Evaluation.
- **Build brief:** Build the Streamlit job-seeker tool accepting a JD and 20–50 resumes, combining safe parsing, contact separation, validated extraction/retries, skill normalization, merged experience durations, transparent evidence scorecards and truthful gap suggestions. Provide user-reviewed comparisons and local CSV/Markdown exports, with no automated hiring, rejection or external data sharing; demonstrate the user's resume versus three target JDs only if supplied, otherwise use synthetic fixtures. Include schema diagram, accuracy, invariance, cost/throughput and limitations for two-column or non-English documents in README.
- **Example input:** Synthetic JD plus 20–50 permitted resumes; invalid input.
- **Expected output:** Fit scorecards/gaps, batch export and review UI.
- **Acceptance criteria:** Ensure redaction, quote verification, truthfulness, bounded retries/cost and no automated hiring decisions.
