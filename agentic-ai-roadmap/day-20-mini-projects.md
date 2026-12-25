# Day 20 — Capstone — AI Career Copilot: mini-project build briefs

Source: [original Day 20 workbook instructions](day-20-capstone-copilot.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 13 mini-project specifications; 0 completed, 13 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** All reused interface contracts, local Postgres/Docker/FastAPI/frontend and approved auth provider for future hosted release; credentials, budgets and deployment only with explicit authorization. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D20-M01](#d20-m01) | Product Spec and Component Contracts | Required pending |
| 2 | [D20-M02](#d20-m02) | Persistent User Profile Onboarding | Required pending |
| 3 | [D20-M03](#d20-m03) | Job Posting Intake and Match Workflow | Required pending |
| 4 | [D20-M04](#d20-m04) | Parallel Company Research Module | Required pending |
| 5 | [D20-M05](#d20-m05) | Tailored Materials and Interview Prep Module | Required pending |
| 6 | [D20-M06](#d20-m06) | MCP Application Tracking and Review Gate | Required pending |
| 7 | [D20-M07](#d20-m07) | Durable Capstone LangGraph Orchestrator | Required pending |
| 8 | [D20-M08](#d20-m08) | Capstone Guardrails and End-to-End Traces | Required pending |
| 9 | [D20-M09](#d20-m09) | Authenticated API and Per-User Budgets | Required pending |
| 10 | [D20-M10](#d20-m10) | Career Copilot User Interface | Required pending |
| 11 | [D20-M11](#d20-m11) | CI/CD Eval Gate and Deployment Package | Required pending |
| 12 | [D20-M12](#d20-m12) | Real-Use Outcome and Cost Evaluation | Required pending |
| 13 | [D20-M13](#d20-m13) | AI Career Copilot (Day 20 Integration) | Required pending |

## Reusable modules and secure workflow

<a name="d20-m01"></a>
### D20-M01 — Product Spec and Component Contracts

- **Status:** Required pending.
- **Learning objective:** Specify career copilot and stabilize reusable module interfaces.
- **Prerequisites and reuse:** [D01-M20](day-01-mini-projects.md#d01-m20) — Deep Research Agent with Verified Citations; [D05-M12](day-05-mini-projects.md#d05-m12) — Resume-to-JD Matcher (Day 05 Integration); [D06-M11](day-06-mini-projects.md#d06-m11) — Self-Critiquing Technical Writer (Day 06 Integration); [D14-M12](day-14-mini-projects.md#d14-m12) — MCP Job-Application Tracker (Day 14 Integration); [D19-M10](day-19-mini-projects.md#d19-m10) — Reusable Agent Guardrails Layer (Day 19 Integration).
- **Build brief:** Write a one-page spec for job-seeker ingestion, fit, company research, tailored materials, interview prep and tracking; identify non-goals, permissions and realistic success measures. Refactor previous modules into importable typed interfaces (research, match, write and tracker) with dependency-injection fixtures and interface tests.
- **Example input:** One fictional JD, profile, research brief, tracking fixture.
- **Expected output:** Product spec and typed contracts/module adapter tests.
- **Acceptance criteria:** Define no auto-applying/fabrication; existing modules reused via stable interfaces; no changes to published lessons.

<a name="d20-m02"></a>
### D20-M02 — Persistent User Profile Onboarding

- **Status:** Required pending.
- **Learning objective:** Persist authorized profile and preferences by user.
- **Prerequisites and reuse:** [D05-M02](day-05-mini-projects.md#d05-m02) — Local Resume Contact Separation and Anonymization; [D05-M03](day-05-mini-projects.md#d05-m03) — Strict Candidate Schema and Retrying Extraction; [D10-M09](day-10-mini-projects.md#d10-m09) — Customer-Scoped Long-Term Memory; [D20-M01](day-20-mini-projects.md#d20-m01) — Product Spec and Component Contracts.
- **Build brief:** Parse authorized resume using Day 05 Candidate schema, store privacy-minimized profile and preferences (roles, location, tone) under authenticated user namespace. Support explicit correction/deletion and verify cross-user isolation; preserve evidence IDs for every experience and skill.
- **Example input:** Synthetic resume for user A, correction/delete and user B access.
- **Expected output:** User-scoped validated profile with evidence IDs and preferences.
- **Acceptance criteria:** No cross-user read/write; correction/deletion; model never sees private contact unless permitted.

<a name="d20-m03"></a>
### D20-M03 — Job Posting Intake and Match Workflow

- **Status:** Required pending.
- **Learning objective:** Analyze pasted/permitted JD and identify evidence gaps.
- **Prerequisites and reuse:** [D05-M04](day-05-mini-projects.md#d05-m04) — Structured Job Description Parser; [D05-M07](day-05-mini-projects.md#d05-m07) — Verified Requirement Rubric and Fit Scorecard; [D15-M02](day-15-mini-projects.md#d15-m02) — Structured Job Posting Extraction; [D20-M02](day-20-mini-projects.md#d20-m02) — Persistent User Profile Onboarding.
- **Build brief:** Accept pasted JD or permitted public URL, use validated extraction and Day 05 fit scoring against the user's own profile. Return must-haves, evidence gaps and clear low-fit early stop/advice option; handle unavailable URLs and missing data without inventing requirements.
- **Example input:** JD text with must-have Python/SQL and profile evidence only Python.
- **Expected output:** JD and grounded match/gaps, low-fit early-stop state.
- **Acceptance criteria:** No invented job requirement or experience; handle unavailable URL; consent gates.

<a name="d20-m04"></a>
### D20-M04 — Parallel Company Research Module

- **Status:** Required pending.
- **Learning objective:** Research company with verified sources in parallel where safe.
- **Prerequisites and reuse:** [D01-M20](day-01-mini-projects.md#d01-m20) — Deep Research Agent with Verified Citations; [D11-M02](day-11-mini-projects.md#d11-m02) — Company Web Research Specialist; [D20-M01](day-20-mini-projects.md#d20-m01) — Product Spec and Component Contracts.
- **Build brief:** Reuse Day 01 verified research to collect product, current dated news, culture-related evidence and public interview-process mentions, with source links and uncertainty. Keep only permitted research, distinguish reported claims from confirmed facts and return partial results on bounded failure.
- **Example input:** Fictional company product/news/culture/interview snippets.
- **Expected output:** Dated company brief with claim/source IDs and gaps.
- **Acceptance criteria:** Evidence verified; distinguish reported signals; bounded searches, no guesswork.

<a name="d20-m05"></a>
### D20-M05 — Tailored Materials and Interview Prep Module

- **Status:** Required pending.
- **Learning objective:** Draft materials and interview preparation grounded in real profile.
- **Prerequisites and reuse:** [D05-M08](day-05-mini-projects.md#d05-m08) — Gap Analysis and Truthful Bullet Rewriter; [D06-M11](day-06-mini-projects.md#d06-m11) — Self-Critiquing Technical Writer (Day 06 Integration); [D20-M02](day-20-mini-projects.md#d20-m02) — Persistent User Profile Onboarding; [D20-M03](day-20-mini-projects.md#d20-m03) — Job Posting Intake and Match Workflow; [D20-M04](day-20-mini-projects.md#d20-m04) — Parallel Company Research Module.
- **Build brief:** Combine matched evidence and company brief with Day 06 bounded critic/reviser (max two revisions) for truthful resume bullets and cover letter. Produce interview practice questions, STAR outlines grounded in actual profile entries and questions for employer; label suggestions and missing evidence, never fabricate experience.
- **Example input:** JD, two profile evidence IDs, source brief and missing skill.
- **Expected output:** Truthful bullets, cover draft, STAR stories/likely questions and gaps.
- **Acceptance criteria:** Every experience claim maps to profile; max two critique revisions; no invented metrics or stories.

<a name="d20-m06"></a>
### D20-M06 — MCP Application Tracking and Review Gate

- **Status:** Required pending.
- **Learning objective:** Propose and record reviewed tracker changes with stable protocol.
- **Prerequisites and reuse:** [D14-M11](day-14-mini-projects.md#d14-m11) — Cross-Client Contract and Security Regression; [D15-M05](day-15-mini-projects.md#d15-m05) — MCP Tracker Integration; [D20-M03](day-20-mini-projects.md#d20-m03) — Job Posting Intake and Match Workflow.
- **Build brief:** Connect to Day 14 tracker through actual MCP adapter and propose status/follow-up dates with user review before a real write. Verify idempotency, user ownership and failure recovery; do not submit applications, send follow-ups or report an unperformed external action as done. Use the Day 14 shared tracker contract, with status found, nullable fit_score and rubric/evidence reference, canonical URL and applied_on=null until user explicitly confirms actual submission. Keep user ownership server-side.
- **Example input:** Discovered canonical posting URL score 74, rubric/evidence, no applied date.
- **Expected output:** Review proposal and authorized found record with stable ID.
- **Acceptance criteria:** Actual MCP; approval on real writes, idempotent; no external submission or follow-up send.

<a name="d20-m07"></a>
### D20-M07 — Durable Capstone LangGraph Orchestrator

- **Status:** Required pending.
- **Learning objective:** Orchestrate durable job-analysis graph with progress and resume.
- **Prerequisites and reuse:** [D10-M08](day-10-mini-projects.md#d10-m08) — Durable Conversation Checkpointer; [D20-M03](day-20-mini-projects.md#d20-m03) — Job Posting Intake and Match Workflow; [D20-M04](day-20-mini-projects.md#d20-m04) — Parallel Company Research Module; [D20-M05](day-20-mini-projects.md#d20-m05) — Tailored Materials and Interview Prep Module; [D20-M06](day-20-mini-projects.md#d20-m06) — MCP Application Tracking and Review Gate.
- **Build brief:** Connect JD intake, match and optionally parallel research, materials/critique, interview prep and tracker proposal in a Postgres-checkpointed graph. Stream progress, enforce retry/step limits, persist per-user/thread state and resume safely after interruption; test low-fit, partial research and approved tracking paths.
- **Example input:** Low-fit, full fit and interrupted research fixtures for two users.
- **Expected output:** Run state, streamed progress, partial/complete result and review proposal.
- **Acceptance criteria:** Postgres saver with isolation; capped retries; resume safely; no unapproved tracker write.

## Service, safety and release quality

<a name="d20-m08"></a>
### D20-M08 — Capstone Guardrails and End-to-End Traces

- **Status:** Required pending.
- **Learning objective:** Apply guardrails and traces consistently to composed modules.
- **Prerequisites and reuse:** [D18-M11](day-18-mini-projects.md#d18-m11) — Agent Observability and Optimization Suite (Day 18 Integration); [D19-M10](day-19-mini-projects.md#d19-m10) — Reusable Agent Guardrails Layer (Day 19 Integration); [D20-M07](day-20-mini-projects.md#d20-m07) — Durable Capstone LangGraph Orchestrator.
- **Build brief:** Wrap each input, tool, memory and output with Day 19 controls and Day 18 redacted tracing tagged by version/session/pseudonymous user. Test source injection, identity violations, fabricated experience and fail-closed behavior at component boundaries.
- **Example input:** Prompt-injected JD, unauthorized tracker, fabricated bullet and valid run.
- **Expected output:** Blocked/verified outcome, redacted nested traces.
- **Acceptance criteria:** No prohibited action or cross-user data; guard exceptions fail closed; preserve audit IDs.

<a name="d20-m09"></a>
### D20-M09 — Authenticated API and Per-User Budgets

- **Status:** Required pending.
- **Learning objective:** Expose authenticated run API with quotas.
- **Prerequisites and reuse:** [D04-M11](day-04-mini-projects.md#d04-m11) — Authenticated FastAPI Text-to-SQL Service; [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership; [D20-M07](day-20-mini-projects.md#d20-m07) — Durable Capstone LangGraph Orchestrator; [D20-M08](day-20-mini-projects.md#d20-m08) — Capstone Guardrails and End-to-End Traces; [D10-M15](day-10-mini-projects.md#d10-m15) — Authentication, Sessions and Role Boundaries.
- **Build brief:** Expose FastAPI POST /analyze returning run ID, GET /runs/{id} for authorized status/results via polling or SSE, GET /applications and /health. Enforce login, resource ownership, rate limiting and daily token budgets server-side; test another user's run access, exhausted budget and invalid credentials. Reuse the authentication/session context contract from D10-M15, issue and verify actual server-side identity through a supported provider in the future release, and verify all run/application ownership, expiry and quotas.
- **Example input:** POST /analyze, GET run/applications for rightful and wrong user; exhausted budget.
- **Expected output:** run_id, scoped status/results or denied/rate-limited response.
- **Acceptance criteria:** Server-side auth/ownership and daily token/rate limit; health endpoint; no secrets.

<a name="d20-m10"></a>
### D20-M10 — Career Copilot User Interface

- **Status:** Required pending.
- **Learning objective:** Show source-linked career workflow in reviewable UI.
- **Prerequisites and reuse:** [D02-M16](day-02-mini-projects.md#d02-m16) — Streamlit Document Q&A Explorer; [D10-M11](day-10-mini-projects.md#d10-m11) — Customer Chat and Approval Console; [D20-M09](day-20-mini-projects.md#d20-m09) — Authenticated API and Per-User Budgets.
- **Build brief:** Build Streamlit or a visually distinct frontend with login, JD entry, live progress and tabs for Match, Company brief, Resume bullets, Cover letter, Interview pack and tracker review, with copy/download actions. Make source evidence and explicit pending/failed states visible; no UI-only authorization.
- **Example input:** Synthetic JD and profile, partial research, tracker approval pending.
- **Expected output:** Match/company/materials/interview tabs, copy/download and progress.
- **Acceptance criteria:** No UI-only authorization; pending/failed state explicit; user confirms real actions.

<a name="d20-m11"></a>
### D20-M11 — CI/CD Eval Gate and Deployment Package

- **Status:** Required pending.
- **Learning objective:** Gate release on tests and secure deployment readiness.
- **Prerequisites and reuse:** [D17-M08](day-17-mini-projects.md#d17-m08) — CI Smoke Evaluation Gate; [D19-M09](day-19-mini-projects.md#d19-m09) — Guardrail Effectiveness and Residual Risk Evaluation; [D20-M08](day-20-mini-projects.md#d20-m08) — Capstone Guardrails and End-to-End Traces; [D20-M09](day-20-mini-projects.md#d20-m09) — Authenticated API and Per-User Budgets; [D20-M10](day-20-mini-projects.md#d20-m10) — Career Copilot User Interface; [D17-M10](day-17-mini-projects.md#d17-m10) — Reusable Agent Evaluation Harness (Day 17 Integration); [D02-M19](day-02-mini-projects.md#d02-m19) — Local Docker Service Lifecycle and Persistent Volumes; [D09-M12](day-09-mini-projects.md#d09-m12) — Git Branches, Commits and Unified Diffs.
- **Build brief:** Run lint, unit/interface tests and a five-JD Day 17 smoke suite checking truthful skills, must-have coverage, guardrails and permissions before Docker build. Prepare environment-based secrets, health and monitoring; optional authorized deployment with login/budgets and live smoke test, never publish private user data. Future release acceptance: after explicit authorization for a deployment, require a reachable HTTPS test URL, authenticated test account, healthy endpoint, verified isolated user data and budget limits, passing smoke/eval/guardrail gate and rollback procedure. Until the future deploy occurs, mark deployment pending and do not invent a live URL. Use the actual reusable D17-M10 harness adapter and the tested container lifecycle prior to CI/CD. A smoke check alone does not claim full held-out evaluation or verified deployment.
- **Example input:** Five synthetic JD smoke cases, Docker config and future test credentials when authorized.
- **Expected output:** CI pass/fail, image and deployment checklist; after authorization verified HTTPS URL.
- **Acceptance criteria:** Fail on fabrication/guard/ownership checks; smoke live auth/health/limits and rollback if deployed; otherwise pending.

<a name="d20-m12"></a>
### D20-M12 — Real-Use Outcome and Cost Evaluation

- **Status:** Required pending.
- **Learning objective:** Evaluate time and cost on permitted real or synthetic workflow use.
- **Prerequisites and reuse:** [D20-M03](day-20-mini-projects.md#d20-m03) — Job Posting Intake and Match Workflow; [D20-M05](day-20-mini-projects.md#d20-m05) — Tailored Materials and Interview Prep Module; [D20-M06](day-20-mini-projects.md#d20-m06) — MCP Application Tracking and Review Gate; [D20-M09](day-20-mini-projects.md#d20-m09) — Authenticated API and Per-User Budgets; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** With consent, compare the user's own time per tailored application before/after, cost, application count and observed response/interview rate, with sample size and limitations. Use synthetic demo data if real outcomes are unavailable, never infer future success or fabricate metrics.
- **Example input:** User-authorized before/after times or explicitly synthetic demo tasks.
- **Expected output:** Time/application, cost, observed response/interview metrics if available.
- **Acceptance criteria:** Report sample size and limitations; no fabricated outcomes or success prediction.

<a name="d20-m13"></a>
### D20-M13 — AI Career Copilot (Day 20 Integration)

- **Status:** Required pending.
- **Learning objective:** Deliver auditable secure capstone without duplicating past builds.
- **Prerequisites and reuse:** [D20-M07](day-20-mini-projects.md#d20-m07) — Durable Capstone LangGraph Orchestrator; [D20-M08](day-20-mini-projects.md#d20-m08) — Capstone Guardrails and End-to-End Traces; [D20-M10](day-20-mini-projects.md#d20-m10) — Career Copilot User Interface; [D20-M11](day-20-mini-projects.md#d20-m11) — CI/CD Eval Gate and Deployment Package; [D20-M12](day-20-mini-projects.md#d20-m12) — Real-Use Outcome and Cost Evaluation.
- **Build brief:** Assemble the secure end-to-end application from reusable modules, persistent profile, bounded graph, guardrails, traces, MCP review, authenticated API/UI and CI release checks. Deliver a 2–3 minute demo plan/recording of authorized data, architecture diagram, portfolio README linking the 20 major projects, measured eval/cost and optional live demo only with permission and safe access controls. Record the exact release commit and verified hosted URL only after the authorized future deployment passes the release checklist; otherwise label the capstone a local verified demo. Record any blocked checks.
- **Example input:** Authorized/synthetic posting with grounded profile, approved tracker review.
- **Expected output:** Complete run, verified resume materials/brief/interview pack, portfolio/demo plan and docs.
- **Acceptance criteria:** All integration and safety gates; exact commit and URL only after authorized verified release; otherwise label local verified demo.
