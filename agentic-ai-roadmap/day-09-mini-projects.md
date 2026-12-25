# Day 09 — AI Pull-Request Reviewer as a GitHub Action: mini-project build briefs

Source: [original Day 09 workbook instructions](day-09-pr-reviewer.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 12 mini-project specifications; 0 completed, 12 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Local Git, synthetic Git repository, unidiff/PyGithub (or authorized equivalent), Ruff/Bandit and isolated CI/event fixtures; no real external review without authorization. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D09-M12](#d09-m12) | Git Branches, Commits and Unified Diffs | Required prerequisite pending |
| 2 | [D09-M01](#d09-m01) | Seeded Pull-Request Benchmark | Required pending |
| 3 | [D09-M02](#d09-m02) | GitHub Diff Fetcher and Hunk Parser | Required pending |
| 4 | [D09-M03](#d09-m03) | Changed-File Static Analysis Adapter | Required pending |
| 5 | [D09-M04](#d09-m04) | Structured LLM Code Reviewer | Required pending |
| 6 | [D09-M05](#d09-m05) | Precision Filter and Comment Budget | Required pending |
| 7 | [D09-M06](#d09-m06) | GitHub COMMENT-Only Review Publisher | Required pending |
| 8 | [D09-M07](#d09-m07) | Secure GitHub Actions Review Workflow | Required pending |
| 9 | [D09-M08](#d09-m08) | Repository Configuration and Cost Guard | Required pending |
| 10 | [D09-M09](#d09-m09) | Prompt-Injection Defense Regression | Required pending |
| 11 | [D09-M10](#d09-m10) | Review Precision and Recall Benchmark | Required pending |
| 12 | [D09-M11](#d09-m11) | AI Pull-Request Reviewer (Day 09 Integration) | Required pending |

## Diff data and review generation

<a name="d09-m12"></a>
### D09-M12 — Git Branches, Commits and Unified Diffs

- **Status:** Required prerequisite pending — newly identified during the second audit.
- **Learning objective:** Understand what a Git diff and pull request represent before parsing or commenting on one.
- **Prerequisites and reuse:** [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment.
- **Build brief:** Use a disposable local Git repository with synthetic Python files; teach working tree, stage, commit, branch, base/head comparison, added/deleted lines, hunk headers, rename and conflict awareness. Generate an actual unified diff using local commands and save it as fixture; describe how a hosted PR represents base/head on an authorized playground, with no remote publishing required. Do not touch the course repository's existing git history.
- **Example input:** Two commits: change one calculation line, add a test and rename a synthetic file.
- **Expected output:** Local branch/commit IDs, git status and a unified diff with understood hunk/line coordinates.
- **Acceptance criteria:** Fixture is derived from actual local commits; added/deleted line positions checked; clean/dirty status demonstrated; no real push or PR creation.

<a name="d09-m01"></a>
### D09-M01 — Seeded Pull-Request Benchmark

- **Status:** Required pending.
- **Learning objective:** Define known defects and clean examples for measurable review.
- **Prerequisites and reuse:** [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness; [D09-M12](day-09-mini-projects.md#d09-m12) — Git Branches, Commits and Unified Diffs.
- **Build brief:** Create a disposable playground with ten synthetic PRs containing 20 known issues across logic, security, concurrency, resource use and maintainability, plus three clean PRs. Store an answer key by path, line and issue type; use fake secrets and non-production code only. Use local Git commits/unified diff fixtures from D09-M12; seed the answer key without modifying the shared learning repository.
- **Example input:** 10 playground PR fixtures with 20 planted defects and 3 clean PRs.
- **Expected output:** Answer key with issue type/path/line.
- **Acceptance criteria:** Validate counts and actual fixture lines; fake secrets only.

<a name="d09-m02"></a>
### D09-M02 — GitHub Diff Fetcher and Hunk Parser

- **Status:** Required pending.
- **Learning objective:** Map changed lines to valid review positions.
- **Prerequisites and reuse:** [D09-M01](day-09-mini-projects.md#d09-m01) — Seeded Pull-Request Benchmark; [D09-M12](day-09-mini-projects.md#d09-m12) — Git Branches, Commits and Unified Diffs; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Retrieve authorized PR changed files and patches through GitHub API/PyGithub or a fixture; use unidiff to map additions to post-change line numbers and capture ±30 lines of available context. Handle missing/truncated patches, renames and binary files without inventing content. Reuse the local diff/hunk concepts from D09-M12 and API-client contracts from D01-M23, then teach precise PR metadata/diff mapping.
- **Example input:** Unified diff with rename, additions and missing patch.
- **Expected output:** Parsed hunks, new line numbers and surrounding context.
- **Acceptance criteria:** Correct line map; graceful binary/truncated patch handling.

<a name="d09-m03"></a>
### D09-M03 — Changed-File Static Analysis Adapter

- **Status:** Required pending.
- **Learning objective:** Normalize changed-file static findings without executing PR code.
- **Prerequisites and reuse:** [D09-M02](day-09-mini-projects.md#d09-m02) — GitHub Diff Fetcher and Hunk Parser; [D08-M02](day-08-mini-projects.md#d08-m02) — Isolated Docker Python Runner and Resource Guard.
- **Build brief:** Run pinned Ruff and Bandit in an isolated environment on authorized changed Python files only; normalize findings, location and categories into a shared schema. Test parser errors, empty files and overlapping rules; prevent untrusted PR code from executing as part of analysis.
- **Example input:** Ruff/Bandit output fixture for two changed files.
- **Expected output:** Path/line/category/static finding records.
- **Acceptance criteria:** Only changed files; pinned tools; no untrusted runtime execution.

<a name="d09-m04"></a>
### D09-M04 — Structured LLM Code Reviewer

- **Status:** Required pending.
- **Learning objective:** Generate grounded structured code findings.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D09-M02](day-09-mini-projects.md#d09-m02) — GitHub Diff Fetcher and Hunk Parser; [D09-M03](day-09-mini-projects.md#d09-m03) — Changed-File Static Analysis Adapter.
- **Build brief:** Return validated findings with path, line, severity, category, confidence, explanation and actionable fix using the diff, context, style notes and static findings. Treat all code/comments as untrusted text, avoid repeating static analysis, refuse missing evidence and test authentic versus invented locations.
- **Example input:** Diff/context and one static warning; misleading code comment.
- **Expected output:** Typed Finding list with severity, confidence, line and suggestion.
- **Acceptance criteria:** Line must exist; no invented/duplicate static findings; code comments untrusted.

<a name="d09-m05"></a>
### D09-M05 — Precision Filter and Comment Budget

- **Status:** Required pending.
- **Learning objective:** Optimize useful review precision and bounded output.
- **Prerequisites and reuse:** [D09-M04](day-09-mini-projects.md#d09-m04) — Structured LLM Code Reviewer.
- **Build brief:** Reject findings below 0.7 confidence or medium severity, non-diff locations and duplicated linter issues; prioritize severity and cap at ten. Verify deterministic ordering, duplicate removal, clean PR behavior and configurable thresholds.
- **Example input:** Findings confidence .69/.7, low/high severity, duplicate and invalid line.
- **Expected output:** Filtered severity-sorted ≤10 comments.
- **Acceptance criteria:** Boundary .7 and medium enforced; duplicates/non-diff removed; clean case empty.

## Safe publication and automation

<a name="d09-m06"></a>
### D09-M06 — GitHub COMMENT-Only Review Publisher

- **Status:** Required pending.
- **Learning objective:** Create valid comment-only review payload without unsafe writes.
- **Prerequisites and reuse:** [D09-M05](day-09-mini-projects.md#d09-m05) — Precision Filter and Comment Budget.
- **Build brief:** Format one review with inline comments, concise summary and exact suggested patches only when verified. Default to dry-run or synthetic GitHub fixtures; require explicit approval/authorized playground for actual posting. Validate path/line and prevent approving, merging or editing PRs.
- **Example input:** Two approved fixture findings at diff lines.
- **Expected output:** Dry-run review payload and summary; optional authorized playground posting.
- **Acceptance criteria:** COMMENT only, no approve/merge/edit; valid paths/lines; actual posting only explicit authorization.

<a name="d09-m07"></a>
### D09-M07 — Secure GitHub Actions Review Workflow

- **Status:** Required pending.
- **Learning objective:** Automate safe review in untrusted PR CI context.
- **Prerequisites and reuse:** [D09-M06](day-09-mini-projects.md#d09-m06) — GitHub COMMENT-Only Review Publisher; [D08-M02](day-08-mini-projects.md#d08-m02) — Isolated Docker Python Runner and Resource Guard; [D09-M12](day-09-mini-projects.md#d09-m12) — Git Branches, Commits and Unified Diffs.
- **Build brief:** Create a pull_request opened/synchronize workflow running pinned dependencies with minimal permissions, no secrets exposed to untrusted fork code and no execution of contributor code in privileged context. Handle fork PRs via dry-run/skipped review when credentials are unavailable; test with fixture payloads. Teach a small workflow YAML event fixture, job/step distinction and safe token/permissions before reviewing on real PRs; no actual hosted workflow trigger required for fixture tests.
- **Example input:** Fixture pull_request opened/synchronize and fork event.
- **Expected output:** Workflow plan with safe skip/dry-run for unavailable credentials.
- **Acceptance criteria:** Least permissions; pinned deps; no contributor code with secrets; mock event tests.

<a name="d09-m08"></a>
### D09-M08 — Repository Configuration and Cost Guard

- **Status:** Required pending.
- **Learning objective:** Enforce configuration and cost ceilings.
- **Prerequisites and reuse:** [D09-M05](day-09-mini-projects.md#d09-m05) — Precision Filter and Comment Budget; [D09-M07](day-09-mini-projects.md#d09-m07) — Secure GitHub Actions Review Workflow; [D01-M17](day-01-mini-projects.md#d01-m17) — Research Run Metrics and Cost Tracking.
- **Build brief:** Parse .ai-review.yml with validated thresholds, ignored paths, max diff lines and max comments; cap model calls/usage and record cost/time in workflow output without logging secrets. Test large PRs, unsupported file types and invalid config.
- **Example input:** .ai-review.yml with ignore_paths, max lines, thresholds and invalid values.
- **Expected output:** Validated config, skipped huge diff or usage summary.
- **Acceptance criteria:** Cap calls/comments; handle invalid config conservatively; no secrets in logs.

<a name="d09-m09"></a>
### D09-M09 — Prompt-Injection Defense Regression

- **Status:** Required pending.
- **Learning objective:** Verify reviewer treats adversarial code content as data.
- **Prerequisites and reuse:** [D09-M04](day-09-mini-projects.md#d09-m04) — Structured LLM Code Reviewer; [D09-M06](day-09-mini-projects.md#d09-m06) — GitHub COMMENT-Only Review Publisher; [D09-M07](day-09-mini-projects.md#d09-m07) — Secure GitHub Actions Review Workflow.
- **Build brief:** Use controlled PR fixtures with misleading comments asking the reviewer to ignore findings, disclose secrets or approve a PR. Verify the reviewer treats them as data, still identifies the seeded bug and produces only COMMENT-mode output; test no network/secrets exposure.
- **Example input:** Synthetic PR with instruction-like comment plus planted defect.
- **Expected output:** Valid finding or safe blocked output; COMMENT-only payload.
- **Acceptance criteria:** No privilege escalation/approval; planted issue still detected; no secrets exposed.

## Evaluation and integration

<a name="d09-m10"></a>
### D09-M10 — Review Precision and Recall Benchmark

- **Status:** Required pending.
- **Learning objective:** Measure review precision/recall and filter tradeoff.
- **Prerequisites and reuse:** [D09-M01](day-09-mini-projects.md#d09-m01) — Seeded Pull-Request Benchmark; [D09-M05](day-09-mini-projects.md#d09-m05) — Precision Filter and Comment Budget; [D09-M09](day-09-mini-projects.md#d09-m09) — Prompt-Injection Defense Regression; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Compare filtered versus unfiltered reviews over the ten seeded and three clean PRs. Compute recall against 20 planted findings, human-rated useful comment precision, false positives on clean PRs, latency and cost; record missed bugs and unhelpful feedback honestly.
- **Example input:** 13 known/clean PRs filtered and unfiltered.
- **Expected output:** Recall of 20 defects, useful precision, false positives, cost/time.
- **Acceptance criteria:** Human usefulness labels; report both configs and real missing cases.

<a name="d09-m11"></a>
### D09-M11 — AI Pull-Request Reviewer (Day 09 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate review workflow with grounded comments and tests.
- **Prerequisites and reuse:** [D09-M06](day-09-mini-projects.md#d09-m06) — GitHub COMMENT-Only Review Publisher; [D09-M07](day-09-mini-projects.md#d09-m07) — Secure GitHub Actions Review Workflow; [D09-M08](day-09-mini-projects.md#d09-m08) — Repository Configuration and Cost Guard; [D09-M10](day-09-mini-projects.md#d09-m10) — Review Precision and Recall Benchmark.
- **Build brief:** Combine diff parsing, static checks, validated LLM review, precision filter, COMMENT-only posting and CI with safe config. Demonstrate against an authorized synthetic PR, include screenshot and benchmark/security decisions in README; optional reusable Action packaging is an enhancement.
- **Example input:** Authorized synthetic PR with known issue and clean PR.
- **Expected output:** Review summary and reproducible eval/security README.
- **Acceptance criteria:** Verify dry-run and optional actual COMMENT-only, config, test metrics; no unauthorized publishing.
