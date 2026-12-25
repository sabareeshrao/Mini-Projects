# Agentic AI mini-project implementation contract

This is a documentation-only handoff for future contributors. It does not change the repository's simulator, application code, CI, or deployment configuration.

## Start here

1. Read [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) in full, inspect the canonical reference projects, and follow the existing GradStudio replay and verification requirements. Use the actual language and tools of the selected project: for the predominantly Python agentic AI track, verify Python/package management and the appropriate runtime rather than requiring Java/Maven for a Python-only project. The existing Java projects and their checks remain unchanged.
2. Open the requested project ID in the [roadmap](README.md), read its entire brief, its original workbook reference and the explicitly linked prerequisite briefs. These are direct dependencies, not a requirement to rebuild every preceding project.
3. Check whether the exact requested project and its required upstream components are implemented. If any are missing, identify the missing IDs and ask before deviating from the requested implementation order; create only the selected project. Never mark a description or mock result as completed implementation.
4. There is no minimum or maximum number of projects or replay steps. Each ID has a distinct learning objective; supporting functions, configuration, tests, integration plumbing and setup belong inside the relevant project. Add a distinct prerequisite only when justified by learner understanding or a real interface dependency. Preserve already-published IDs and code; when adding a future brief, allocate a new stable ID and update the explicit dependency links, not existing published IDs.


## Prerequisite audit and just-in-time readiness

The stable project ID is an identifier, not a sequence number. A newly discovered foundation is inserted in the learning-order index before the first project that needs it using a new ID, preserving existing IDs, direct references and completed artifacts. Follow the index and the actual dependency links. Before coding, distinguish:

- A **knowledge prerequisite**: demonstrate the earlier concept with its runnable fixture; reuse it instead of teaching the same material again. A learner who already knows the concept may elect to skip its lesson, but this does not mark the source implementation completed.
- A **component prerequisite**: verify the prior public interface, pinned version and tests; a fixture may stand in for it only when clearly labeled and the actual integration remains unverified. Do not claim downstream implementation is complete when required real integration has never been exercised.
- A **tool/readiness prerequisite**: check the platform, package install, runtime and optional permissions/credentials just before use, using the per-day readiness note. Do not install all cloud/model/media dependencies on day one or spend money without permission. If a required tool cannot run, keep results as mock/expected and state what needs actual verification.

The second audit identified these prerequisite mini-projects; check the linked day specification for each current implementation status:

| Stable ID | Before learning |
|---|---|
| [D01-M21](day-01-mini-projects.md#d01-m21) | Modular Python packaging and pytest |
| [D01-M22](day-01-mini-projects.md#d01-m22) | Python records, typing, JSON and structured model schemas |
| [D01-M26](day-01-mini-projects.md#d01-m26) | Model message roles, prompt templates and token/response controls |
| [D01-M23](day-01-mini-projects.md#d01-m23) | HTTP request/response client behavior |
| [D01-M24](day-01-mini-projects.md#d01-m24) | Asynchronous task execution and concurrency |
| [D01-M25](day-01-mini-projects.md#d01-m25) | Reusable evaluation math/dataset hygiene |
| [D02-M19](day-02-mini-projects.md#d02-m19) | Container lifecycle, local port and persistent volume |
| [D04-M15](day-04-mini-projects.md#d04-m15) | DataFrame operations and charts |
| [D08-M12](day-08-mini-projects.md#d08-m12) | Agent Framework agent/client/tool basics |
| [D09-M12](day-09-mini-projects.md#d09-m12) | Git commits, branches and unified diff |
| [D10-M15](day-10-mini-projects.md#d10-m15) | Trusted authentication/session/role boundary |
| [D12-M11](day-12-mini-projects.md#d12-m11) | CrewAI agent/task/crew before Flows |
| [D15-M11](day-15-mini-projects.md#d15-m11) | Browser DOM and local navigation before browser agent |
| [D16-M11](day-16-mini-projects.md#d16-m11) | Local media inspection/extraction before Whisper |

Shared foundations must be used downstream rather than reimplemented as repetitive tutorials. In particular, reuse the generic eval metrics and dataset IDs when implementing RAG, grading, reviewer, support, fact-checking or security evaluation; add only the domain-specific metrics. Reuse HTTP contracts, container lifecycle, data transformations, auth session context and local framework setup where applicable. Distinguish actual runtime/verified source from expected simulator output.

## Standard description fields

- **Learning objective:** the specific skill the learner should be able to demonstrate.
- **Prerequisites and reuse:** exact roadmap IDs with links; inspect the linked runnable source and pin it by version or commit. Reuse its tested contract, not a fresh duplicate tutorial. Examples are runnable in isolation with clearly labeled dependency fixtures or optional adapters.
- **Build brief:** feature requirements, constraints and original workbook-specific deliverables.
- **Example input / expected output:** minimal reproducible fixture; sample values illustrate behavior, not claimed live results.
- **Acceptance criteria:** required positive, failure, edge and safety checks in addition to the build brief. If a benchmark target is not met, report the measured result and limitations; never adjust or fabricate data to make it pass.
- **Status:** completed only after source and tests are verified, required pending, or optional stretch pending. A required project must never depend on an optional stretch.

## Reuse and interface policy

- Use a stable directory name for each new project, e.g. ai-d01-m02-structured-output-generator, unless an existing canonical directory already implements that ID. Keep the existing Basic LLM Application in its existing directory. Each mini-project must remain independently runnable after installing explicitly documented dependencies.
- When a component will be reused, expose a small typed public interface and document its schema, version, example and error semantics in its own project README. Reuse the actual versioned source via an importable package or a documented process/protocol adapter. A later mini-project may provide a deterministic fixture implementing that same interface for isolated teaching, but must label it and test the real integration when available. Do not modify, republish or copy the complete code/replay of previously completed lessons to manufacture a new project.
- Before introducing a replacement schema or provider, preserve compatibility with downstream consumers or supply a versioned adapter/migration and contract tests. Never silently change a field name, units, status or evidence semantics. Reuse the earlier model adapter, tool registry, evidence/citation contracts, graph/state helpers, evaluation runner, API/UI templates and guardrails where applicable; only the new learning objective should require new code and replay steps.
- Prerequisites are direct dependencies and transitive through their own linked briefs. The optional extensions do not block the core integration. If the workbook describes a demo or publication step, it is a future deliverable, not permission to act on external services.

## Core implementation and delivery gate

When separately asked to build a particular mini-project, first define its input/output contract and fixture, then implement in small progressive changes using the repository's approved shell and mentor structure. Include a runnable source tree, local README, pinned dependencies, positive/negative tests, actual test and runtime commands, captured expected output, true source snapshots, replay verification, final output preview and self-assessment checklist. Keep secrets out of files and logs; default to local fixtures and no paid calls. Use authorized services only, keep tenant and approval boundaries enforced server-side and confirm before side effects such as external publishing, real sends, writes, uploads or deployment. Respect the project's non-goals and scope.

For integration projects, verify upstream interface compatibility, actual tool calls and side effects rather than just persuasive text; record benchmark dataset, configuration and real measurements. For future hosted release, obtain authorization and verify health, authentication, limits, smoke/eval, rollback and exact live URL. If unavailable, state the explicit blocker and do not claim success.

After verifying a separately requested implementation, update only its status and legitimate catalog/release entries in accordance with [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Preserve the source workbook markdown and all unrelated projects.

## Shared cross-day data contracts

- **Evidence and citations (D01/D02):** stable evidence ID, exact supplied snippet, source URI/URL, source title, page/timestamp when relevant, claim mapping and source date if known; unknown and unverified states remain explicit.
- **Model/tool execution (D01/D03/D07):** typed model response, approved tool name/arguments, execution/call ID, result or error, usage/time and provenance. Honor explicit budgets and distinguish synthetic fixtures from live calls.
- **Job fit (D05):** validated Candidate and JobSpec, anonymized evidence-bearing scoring input, canonical skills, documented fit score 0–100, rubric version, evidence references and gaps. Documented fit to a JD is not a hiring decision.
- **Tracker (D14/D15/D20):** stable application_id; trusted server-side user_id; canonical posting_url; company, role, status including found; nullable applied_on until explicit confirmation of actual submission; nullable next_step_due; nullable fit_score 0–100, fit_rubric_version and fit_evidence_ref. Add is idempotent by user and URL. Only authorized user confirmation may mark submission; never auto-apply.
- **Support scenarios (D10/D17):** customer identity/role and independent authorized staff identity originate in trusted server context. Approval decisions are separate from customer turns; validate pending arguments and role upon resume; deterministic grading checks state and forbidden side effects, not just dialogue.
- **Privacy and release (D18–D20):** pseudonymous trace IDs, redacted logs, explicit permission, fail-closed policy, per-user resource ownership and quota. No unsupported claims about deployment, model quality or benchmark results.
