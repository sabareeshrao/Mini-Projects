# Day 09 — AI Pull-Request Reviewer as a GitHub Action: mini-project build briefs

Source: [original Day 09 workbook instructions](day-09-pr-reviewer.md). Prerequisites: Reuse [Day 01](day-01-mini-projects.md) structured findings and [Day 04](day-04-mini-projects.md) validation, [Day 08](day-08-mini-projects.md) isolation.

**Scope:** 11 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Diff data and review generation

| Mini-project | Build brief |
|---|---|
| **01 — Seeded Pull-Request Benchmark** | Create a disposable playground with ten synthetic PRs containing 20 known issues across logic, security, concurrency, resource use and maintainability, plus three clean PRs. Store an answer key by path, line and issue type; use fake secrets and non-production code only. |
| **02 — GitHub Diff Fetcher and Hunk Parser** | Retrieve authorized PR changed files and patches through GitHub API/PyGithub or a fixture; use unidiff to map additions to post-change line numbers and capture ±30 lines of available context. Handle missing/truncated patches, renames and binary files without inventing content. |
| **03 — Changed-File Static Analysis Adapter** | Run pinned Ruff and Bandit in an isolated environment on authorized changed Python files only; normalize findings, location and categories into a shared schema. Test parser errors, empty files and overlapping rules; prevent untrusted PR code from executing as part of analysis. |
| **04 — Structured LLM Code Reviewer** | Return validated findings with path, line, severity, category, confidence, explanation and actionable fix using the diff, context, style notes and static findings. Treat all code/comments as untrusted text, avoid repeating static analysis, refuse missing evidence and test authentic versus invented locations. |
| **05 — Precision Filter and Comment Budget** | Reject findings below 0.7 confidence or medium severity, non-diff locations and duplicated linter issues; prioritize severity and cap at ten. Verify deterministic ordering, duplicate removal, clean PR behavior and configurable thresholds. |

## Safe publication and automation

| Mini-project | Build brief |
|---|---|
| **06 — GitHub COMMENT-Only Review Publisher** | Format one review with inline comments, concise summary and exact suggested patches only when verified. Default to dry-run or synthetic GitHub fixtures; require explicit approval/authorized playground for actual posting. Validate path/line and prevent approving, merging or editing PRs. |
| **07 — Secure GitHub Actions Review Workflow** | Create a pull_request opened/synchronize workflow running pinned dependencies with minimal permissions, no secrets exposed to untrusted fork code and no execution of contributor code in privileged context. Handle fork PRs via dry-run/skipped review when credentials are unavailable; test with fixture payloads. |
| **08 — Repository Configuration and Cost Guard** | Parse .ai-review.yml with validated thresholds, ignored paths, max diff lines and max comments; cap model calls/usage and record cost/time in workflow output without logging secrets. Test large PRs, unsupported file types and invalid config. |
| **09 — Prompt-Injection Defense Regression** | Use controlled PR fixtures with misleading comments asking the reviewer to ignore findings, disclose secrets or approve a PR. Verify the reviewer treats them as data, still identifies the seeded bug and produces only COMMENT-mode output; test no network/secrets exposure. |

## Evaluation and integration

| Mini-project | Build brief |
|---|---|
| **10 — Review Precision and Recall Benchmark** | Compare filtered versus unfiltered reviews over the ten seeded and three clean PRs. Compute recall against 20 planted findings, human-rated useful comment precision, false positives on clean PRs, latency and cost; record missed bugs and unhelpful feedback honestly. |
| **11 — AI Pull-Request Reviewer (Day 09 Integration)** | Combine diff parsing, static checks, validated LLM review, precision filter, COMMENT-only posting and CI with safe config. Demonstrate against an authorized synthetic PR, include screenshot and benchmark/security decisions in README; optional reusable Action packaging is an enhancement. |
