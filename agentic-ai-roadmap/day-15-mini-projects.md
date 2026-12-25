# Day 15 — Browser-Automation Job Research Agent: mini-project build briefs

Source: [original Day 15 workbook instructions](day-15-browser-agent.md). Prerequisites: Reuse [Day 05](day-05-mini-projects.md) job-requirement fit, [Day 10](day-10-mini-projects.md) human gates and [Day 14](day-14-mini-projects.md) MCP tracker. Respect website rules, no bypassing CAPTCHA or submissions.

**Scope:** 10 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Safe navigation and extraction

| Mini-project | Build brief |
|---|---|
| **01 — Allowed-Domain Browser Research Runner** | Use browser-use or an equivalent supported browser tool in isolated Chromium against a controlled job-board fixture. Load targets.yaml with company/careers URL/keywords, enforce allowlisted domains and bounded steps, and demonstrate approved navigation only. |
| **02 — Structured Job Posting Extraction** | Extract title, location, remote status, posted date, URL and requirements into a validated JobPosting schema. Preserve missing values, reject invalid/out-of-scope URLs and dedupe using canonical URL hashes; test pagination, empty boards and duplicate links. |
| **03 — Multi-Company Reliability Controller** | Process 15 permitted company career pages or local replicas with per-company timeout, step budget and at most one fresh-browser retry. Capture sanitized failure screenshot and last steps, classify failure and continue the batch; never bypass access restrictions. |
| **04 — Posting-to-Resume Match Adapter** | Reuse the Day 05 scorer on the user's supplied resume and extracted job requirements; compare documented fit and explicit gaps without fabricating a match. Default to synthetic/permissioned inputs and pseudonymized output. |
| **05 — MCP Tracker Integration** | Connect to the Day 14 server over MCP to add authorized/synthetic findings with status found and score/URL where schema supports them. Validate duplicate handling, server failures and user-approved writes; keep a reviewable list before real tracking changes. |

## Human-controlled application preparation

| Mini-project | Build brief |
|---|---|
| **06 — Private Profile and Resume Input Manager** | Keep profile fields and resume files in local authorized storage, provide only necessary data to the approved browser context and redact secrets from trace/screenshots. Test missing data and unsupported form fields; never invent free-text answers or sensitive attributes. |
| **07 — Form Prefill with Hard Submission Halt** | On controlled mock forms first, open up to three selected applications, populate explicitly authorized basic fields, and attach the user's permitted resume only with approval for the real site. Enforce a code-level prohibition on submitting or clicking equivalent irreversible actions; allow no automatic free-text answers, capture review screenshot and stop. |
| **08 — Human Review Queue** | Display each prepared application, fit evidence, gaps and sanitized screenshot with open-in-browser/manual submission or skip options. Keep the user in control of final decisions; show honest pending/failed state rather than reporting submitted applications. |

## Evaluation and integration

| Mini-project | Build brief |
|---|---|
| **09 — Browser Reliability and Safety Benchmark** | Run 30 extraction tasks (15 authorized/fixture boards twice); measure success, steps, cost/time, manual accuracy on 20 postings and failure categories. Assert no submission actions, no out-of-allowlist visits, no secret leakage and safe behavior on site blocks. |
| **10 — Browser Job Research Agent (Day 15 Integration)** | Combine bounded extraction, validation, fit scoring, MCP tracker and human-controlled prefill/review UX. Demonstrate using local fixtures by default and optional permitted live research; include architecture, failure gallery, reliability and safety metrics, and explicit no-auto-apply rule in README. |
