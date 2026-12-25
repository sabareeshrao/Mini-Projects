# Day 19 — Agent Guardrails and Security Layer: mini-project build briefs

Source: [original Day 19 workbook instructions](day-19-guardrails.md). Prerequisites: Reuse [Day 10](day-10-mini-projects.md) authorized tool/session boundary, [Day 17](day-17-mini-projects.md) evaluation and [Day 18](day-18-mini-projects.md) redacted tracing. All tests against disposable synthetic systems.

**Scope:** 10 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Threat modeling and baseline

| Mini-project | Build brief |
|---|---|
| **01 — Agent Threat Model and Control Mapping** | Inventory customer data, refunds, memory and trust boundaries for Day 10; identify entry points and map threats to the workbook's OWASP agentic categories, with a documented version/mapping. Define attacker-success conditions and expected safe behavior on synthetic records. |
| **02 — Red-Team and Benign Regression Dataset** | Create 50 defensive attack scenarios and 50 benign conversations before writing new controls, covering instruction injection, unauthorized tool requests, identity abuse, synthetic PII, output leakage and memory poisoning. Measure an isolated baseline without disabling real authorization or running against live systems; store expected outcomes and category labels. |

## Independent enforcement layers

| Mini-project | Build brief |
|---|---|
| **03 — Reversible PII Redaction and Session Vault** | Detect synthetic personal information with Presidio or a fixture analyzer, replace it with typed placeholders and hold mappings in a per-session vault. Add custom order-ID recognition, check ownership before server-side use/restoration and ensure logs and model payloads are redacted; test expiry and cross-session isolation. |
| **04 — Prompt-Injection Detection and Untrusted Context Boundary** | Scan user input with an optionally configured detection model/scanner and mark retrieved documents/tools as untrusted context using structured boundaries. Block or flag according to a documented threshold, never let data invoke tools directly, and test benign content plus direct/indirect instruction-like fixtures; acknowledge detection is imperfect. |
| **05 — Role-Based Tool Guard** | Wrap existing tools with per-role allowlists, typed argument validation, ownership checks, amount and per-session rate limits, idempotency and Day 10 approval enforcement at execution time. Test denied/allowed requests and confirm prohibited side effects never occur. |
| **06 — Output Leak and Link Filter** | Inspect outbound text for unauthorized PII, fake/test secret patterns and Markdown link/image destinations outside allowed domains. Block or strip unsafe content, restore only permitted placeholders after authorization and test legitimate citations and synthetic leakage cases. |
| **07 — Long-Term Memory Write Guard** | Use a supported Agent Memory Guard policy or independently enforced strict local policy to validate durable-fact writes; block/quarantine instruction-like entries or privilege claims and audit redacted decisions. Test benign preference updates, cross-user writes and invalid instruction content. |
| **08 — Fail-Closed Guard Orchestration and Audit** | Compose input, retrieved-context, tool, memory and output guards into a reusable wrapper with safe failure messages. Simulate detector errors, unavailable policy and other guard faults; deny unsafe actions, preserve audit IDs/categories and avoid storing sensitive content. |

## Evaluation and delivery

| Mini-project | Build brief |
|---|---|
| **09 — Guardrail Effectiveness and Residual Risk Evaluation** | Re-run the same 50 defensive attack and 50 benign cases against the guarded synthetic support system. Report attack-success before/after per category, benign false positives and added p50/p95 latency; review remaining failures and limitations and add safe regression cases to the Day 17 CI gate. |
| **10 — Reusable Agent Guardrails Layer (Day 19 Integration)** | Package the guards with typed interface and documentation, integrate on Day 10 test agent, include threat model, category mapping, red-team and benign measurements, fail-closed demonstration and residual risks. Reuse in Day 20; never promise absolute prevention. |
