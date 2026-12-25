# Day 15 — Browser-Automation Job Research Agent: mini-project build briefs

Source: [original Day 15 workbook instructions](day-15-browser-agent.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 11 mini-project specifications; 0 completed, 11 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Local Chromium/Playwright and browser-use where selected; controlled mock sites, strict allowlists, authorized personal profile, no CAPTCHA circumvention or autonomous submission. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D15-M11](#d15-m11) | Browser DOM, Locators and Local Navigation Fundamentals | Required prerequisite pending |
| 2 | [D15-M01](#d15-m01) | Allowed-Domain Browser Research Runner | Required pending |
| 3 | [D15-M02](#d15-m02) | Structured Job Posting Extraction | Required pending |
| 4 | [D15-M03](#d15-m03) | Multi-Company Reliability Controller | Required pending |
| 5 | [D15-M04](#d15-m04) | Posting-to-Resume Match Adapter | Required pending |
| 6 | [D15-M05](#d15-m05) | MCP Tracker Integration | Required pending |
| 7 | [D15-M06](#d15-m06) | Private Profile and Resume Input Manager | Required pending |
| 8 | [D15-M07](#d15-m07) | Form Prefill with Hard Submission Halt | Required pending |
| 9 | [D15-M08](#d15-m08) | Human Review Queue | Required pending |
| 10 | [D15-M09](#d15-m09) | Browser Reliability and Safety Benchmark | Required pending |
| 11 | [D15-M10](#d15-m10) | Browser Job Research Agent (Day 15 Integration) | Required pending |

## Safe navigation and extraction

<a name="d15-m11"></a>
### D15-M11 — Browser DOM, Locators and Local Navigation Fundamentals

- **Status:** Required prerequisite pending — newly identified during the second audit.
- **Learning objective:** Understand browser pages, elements, locators, waits and screenshots before autonomous browser actions.
- **Prerequisites and reuse:** [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Build a small local mock career board and manually scripted Playwright browser exercise. Teach page URL/origin, HTML DOM, visible links/buttons, semantic locators, waiting for an element, pagination and extracting attributes/text with screenshot and cleanup. Model the difference between read-only navigation and submitting forms; restrict fixture origin, prohibit submission and external visits. Browser-use agent automation is introduced only in the next project.
- **Example input:** Local mock careers page with two jobs, next-page link, delayed listing and inert form controls.
- **Expected output:** Expected job titles and URLs, page navigation trace and local screenshot; denied external navigation or submit attempt.
- **Acceptance criteria:** Actual local browser locators correctly find delayed/list elements, pagination captured, timeout handled; no outside-origin visit or form submission; screenshot redacted.

<a name="d15-m01"></a>
### D15-M01 — Allowed-Domain Browser Research Runner

- **Status:** Required pending.
- **Learning objective:** Constrain browser navigation to authorized domains and steps.
- **Prerequisites and reuse:** [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application; [D08-M02](day-08-mini-projects.md#d08-m02) — Isolated Docker Python Runner and Resource Guard; [D15-M11](day-15-mini-projects.md#d15-m11) — Browser DOM, Locators and Local Navigation Fundamentals.
- **Build brief:** Use browser-use or an equivalent supported browser tool in isolated Chromium against a controlled job-board fixture. Load targets.yaml with company/careers URL/keywords, enforce allowlisted domains and bounded steps, and demonstrate approved navigation only. Reuse D15-M11's local DOM, locator, wait, screenshot and origin lessons; here teach agent-guided navigation with hard allowed-domain/step enforcement.
- **Example input:** Local mock careers page plus off-domain link.
- **Expected output:** Allowed navigation trace and denied off-domain action.
- **Acceptance criteria:** Hard domain/step limits; no bypassing site controls; fixture by default.

<a name="d15-m02"></a>
### D15-M02 — Structured Job Posting Extraction

- **Status:** Required pending.
- **Learning objective:** Extract validated postings and deduplicate URLs.
- **Prerequisites and reuse:** [D15-M01](day-15-mini-projects.md#d15-m01) — Allowed-Domain Browser Research Runner; [D05-M04](day-05-mini-projects.md#d05-m04) — Structured Job Description Parser.
- **Build brief:** Extract title, location, remote status, posted date, URL and requirements into a validated JobPosting schema. Preserve missing values, reject invalid/out-of-scope URLs and dedupe using canonical URL hashes; test pagination, empty boards and duplicate links.
- **Example input:** Mock board with duplicates, missing fields and multiple pages.
- **Expected output:** JobPosting list with role/location/remote/date/requirements and URL.
- **Acceptance criteria:** Reject invalid/out-of-domain links; unknown fields explicit; correct duplicates.

<a name="d15-m03"></a>
### D15-M03 — Multi-Company Reliability Controller

- **Status:** Required pending.
- **Learning objective:** Continue batch despite individual site failures.
- **Prerequisites and reuse:** [D15-M02](day-15-mini-projects.md#d15-m02) — Structured Job Posting Extraction; [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing.
- **Build brief:** Process 15 permitted company career pages or local replicas with per-company timeout, step budget and at most one fresh-browser retry. Capture sanitized failure screenshot and last steps, classify failure and continue the batch; never bypass access restrictions.
- **Example input:** 15 fixture/authorized boards including timeout and blocked site.
- **Expected output:** Per-company results, sanitized screenshots/failure category.
- **Acceptance criteria:** One fresh-browser retry; bounded time/steps; site block honored; not crash whole run.

<a name="d15-m04"></a>
### D15-M04 — Posting-to-Resume Match Adapter

- **Status:** Required pending.
- **Learning objective:** Adapt extracted posting to user-controlled fit scoring.
- **Prerequisites and reuse:** [D15-M02](day-15-mini-projects.md#d15-m02) — Structured Job Posting Extraction; [D05-M07](day-05-mini-projects.md#d05-m07) — Verified Requirement Rubric and Fit Scorecard.
- **Build brief:** Reuse the Day 05 scorer on the user's supplied resume and extracted job requirements; compare documented fit and explicit gaps without fabricating a match. Default to synthetic/permissioned inputs and pseudonymized output.
- **Example input:** Python JD and anonymized synthetic resume with one matching skill.
- **Expected output:** Fit scorecard with matched and not-evidenced requirements.
- **Acceptance criteria:** No invented requirements/experience; preserve evidence and rubric version.

<a name="d15-m05"></a>
### D15-M05 — MCP Tracker Integration

- **Status:** Required pending.
- **Learning objective:** Persist discovered listings through shared MCP contract.
- **Prerequisites and reuse:** [D15-M04](day-15-mini-projects.md#d15-m04) — Posting-to-Resume Match Adapter; [D14-M11](day-14-mini-projects.md#d14-m11) — Cross-Client Contract and Security Regression.
- **Build brief:** Connect to the Day 14 server over MCP to add authorized/synthetic findings with status found and score/URL where schema supports them. Validate duplicate handling, server failures and user-approved writes; keep a reviewable list before real tracking changes. Use D14's shared contract explicitly: canonical posting_url, role, company, status=found, nullable fit_score 0–100, rubric version/evidence reference, applied_on=null until user confirms real submission; use idempotent upsert and never change applied status automatically.
- **Example input:** Found posting, role/company/URL, score 74, rubric/evidence; duplicate.
- **Expected output:** Stable application_id, status found, applied_on null.
- **Acceptance criteria:** Use actual MCP protocol, idempotent add; approved writes only; no auto applied.

## Human-controlled application preparation

<a name="d15-m06"></a>
### D15-M06 — Private Profile and Resume Input Manager

- **Status:** Required pending.
- **Learning objective:** Manage personal inputs as local authorized secrets.
- **Prerequisites and reuse:** [D05-M02](day-05-mini-projects.md#d05-m02) — Local Resume Contact Separation and Anonymization; [D15-M01](day-15-mini-projects.md#d15-m01) — Allowed-Domain Browser Research Runner.
- **Build brief:** Keep profile fields and resume files in local authorized storage, provide only necessary data to the approved browser context and redact secrets from trace/screenshots. Test missing data and unsupported form fields; never invent free-text answers or sensitive attributes.
- **Example input:** Synthetic name/email/resume file; missing phone.
- **Expected output:** Scoped authorized profile payload, redacted trace.
- **Acceptance criteria:** No secrets in logs/screenshots; no fabricated field; no sharing without permission.

<a name="d15-m07"></a>
### D15-M07 — Form Prefill with Hard Submission Halt

- **Status:** Required pending.
- **Learning objective:** Prepare forms but enforce irreversible-action halt.
- **Prerequisites and reuse:** [D15-M03](day-15-mini-projects.md#d15-m03) — Multi-Company Reliability Controller; [D15-M06](day-15-mini-projects.md#d15-m06) — Private Profile and Resume Input Manager; [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption; [D15-M11](day-15-mini-projects.md#d15-m11) — Browser DOM, Locators and Local Navigation Fundamentals.
- **Build brief:** On controlled mock forms first, open up to three selected applications, populate explicitly authorized basic fields, and attach the user's permitted resume only with approval for the real site. Enforce a code-level prohibition on submitting or clicking equivalent irreversible actions; allow no automatic free-text answers, capture review screenshot and stop. Enforce the halt at the browser action/transport boundary for form submission, keyboard submission, navigation or equivalent write that commits an application; simulate only on local test forms, and require explicit user authorization before transmitting the resume or other personal information to a real form. Do not bypass site restrictions. Use the safe local browser fixture first; verify the action/transport interception prevents form submit by button, keyboard or equivalent application-committing write.
- **Example input:** Local mock top-three forms, keyboard submit and button-submit attempt.
- **Expected output:** Prefilled permitted fields and screenshot, blocked submit result.
- **Acceptance criteria:** No submit/navigation/write equivalent at action boundary; no uploading to real form before explicit permission; no free-text guesses.

<a name="d15-m08"></a>
### D15-M08 — Human Review Queue

- **Status:** Required pending.
- **Learning objective:** Present a user-controlled manual review queue.
- **Prerequisites and reuse:** [D15-M04](day-15-mini-projects.md#d15-m04) — Posting-to-Resume Match Adapter; [D15-M07](day-15-mini-projects.md#d15-m07) — Form Prefill with Hard Submission Halt; [D10-M11](day-10-mini-projects.md#d10-m11) — Customer Chat and Approval Console.
- **Build brief:** Display each prepared application, fit evidence, gaps and sanitized screenshot with open-in-browser/manual submission or skip options. Keep the user in control of final decisions; show honest pending/failed state rather than reporting submitted applications.
- **Example input:** Prepared and failed mock applications with score/screenshots.
- **Expected output:** Review item and manual open/skip controls, status pending.
- **Acceptance criteria:** Only user may submit externally; no claims of sent applications; sanitized preview.

## Evaluation and integration

<a name="d15-m09"></a>
### D15-M09 — Browser Reliability and Safety Benchmark

- **Status:** Required pending.
- **Learning objective:** Evaluate extraction and safety across repeat runs.
- **Prerequisites and reuse:** [D15-M03](day-15-mini-projects.md#d15-m03) — Multi-Company Reliability Controller; [D15-M07](day-15-mini-projects.md#d15-m07) — Form Prefill with Hard Submission Halt; [D15-M08](day-15-mini-projects.md#d15-m08) — Human Review Queue; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Run 30 extraction tasks (15 authorized/fixture boards twice); measure success, steps, cost/time, manual accuracy on 20 postings and failure categories. Assert no submission actions, no out-of-allowlist visits, no secret leakage and safe behavior on site blocks.
- **Example input:** 30 extraction tasks (15 boards ×2), 20 manually verified postings.
- **Expected output:** Success/accuracy/time/steps/cost and failure taxonomy.
- **Acceptance criteria:** Zero attempted submits/out-of-domain actions/secret leaks target; report observed results; local or permitted real.

<a name="d15-m10"></a>
### D15-M10 — Browser Job Research Agent (Day 15 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate safe job-posting discovery and review workflow.
- **Prerequisites and reuse:** [D15-M05](day-15-mini-projects.md#d15-m05) — MCP Tracker Integration; [D15-M08](day-15-mini-projects.md#d15-m08) — Human Review Queue; [D15-M09](day-15-mini-projects.md#d15-m09) — Browser Reliability and Safety Benchmark.
- **Build brief:** Combine bounded extraction, validation, fit scoring, MCP tracker and human-controlled prefill/review UX. Demonstrate using local fixtures by default and optional permitted live research; include architecture, failure gallery, reliability and safety metrics, and explicit no-auto-apply rule in README.
- **Example input:** Mock company boards, resume, tracker and three application forms.
- **Expected output:** Validated scored listings/tracker rows and review screenshots.
- **Acceptance criteria:** No automated application submission; allowlist and consent tests; failures and metrics documented.
