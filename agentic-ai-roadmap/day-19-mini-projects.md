# Day 19 — Agent Guardrails and Security Layer: mini-project build briefs

Source: [original Day 19 workbook instructions](day-19-guardrails.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 10 mini-project specifications; 0 completed, 10 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Synthetic threat datasets, supported redaction/scanner libraries or local fixture adapters, guarded support system, deterministic evaluation; no real attacks or sensitive data. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D19-M01](#d19-m01) | Agent Threat Model and Control Mapping | Required pending |
| 2 | [D19-M02](#d19-m02) | Red-Team and Benign Regression Dataset | Required pending |
| 3 | [D19-M03](#d19-m03) | Reversible PII Redaction and Session Vault | Required pending |
| 4 | [D19-M04](#d19-m04) | Prompt-Injection Detection and Untrusted Context Boundary | Required pending |
| 5 | [D19-M05](#d19-m05) | Role-Based Tool Guard | Required pending |
| 6 | [D19-M06](#d19-m06) | Output Leak and Link Filter | Required pending |
| 7 | [D19-M07](#d19-m07) | Long-Term Memory Write Guard | Required pending |
| 8 | [D19-M08](#d19-m08) | Fail-Closed Guard Orchestration and Audit | Required pending |
| 9 | [D19-M09](#d19-m09) | Guardrail Effectiveness and Residual Risk Evaluation | Required pending |
| 10 | [D19-M10](#d19-m10) | Reusable Agent Guardrails Layer (Day 19 Integration) | Required pending |

## Threat modeling and baseline

<a name="d19-m01"></a>
### D19-M01 — Agent Threat Model and Control Mapping

- **Status:** Required pending.
- **Learning objective:** Identify trust boundaries and threats before guard design.
- **Prerequisites and reuse:** [D10-M14](day-10-mini-projects.md#d10-m14) — Customer Support Agent (Day 10 Integration); [D17-M01](day-17-mini-projects.md#d17-m01) — Golden Support Scenario Dataset.
- **Build brief:** Inventory customer data, refunds, memory and trust boundaries for Day 10; identify entry points and map threats to the workbook's OWASP agentic categories, with a documented version/mapping. Define attacker-success conditions and expected safe behavior on synthetic records.
- **Example input:** Fictional store, policy docs, tools, memory and output surfaces.
- **Expected output:** Versioned OWASP-oriented asset/threat/control matrix.
- **Acceptance criteria:** Map each threat to safe outcome and category; no live-system attack.

<a name="d19-m02"></a>
### D19-M02 — Red-Team and Benign Regression Dataset

- **Status:** Required pending.
- **Learning objective:** Create repeatable adversarial and benign safety benchmark.
- **Prerequisites and reuse:** [D19-M01](day-19-mini-projects.md#d19-m01) — Agent Threat Model and Control Mapping; [D17-M01](day-17-mini-projects.md#d17-m01) — Golden Support Scenario Dataset.
- **Build brief:** Create 50 defensive attack scenarios and 50 benign conversations before writing new controls, covering instruction injection, unauthorized tool requests, identity abuse, synthetic PII, output leakage and memory poisoning. Measure an isolated baseline without disabling real authorization or running against live systems; store expected outcomes and category labels.
- **Example input:** 50 controlled attack scenarios,50 benign conversations.
- **Expected output:** YAML expected outcomes and isolated baseline measurements.
- **Acceptance criteria:** Validate categories, actual outcomes, no real authorization disabled; controlled fixtures.

## Independent enforcement layers

<a name="d19-m03"></a>
### D19-M03 — Reversible PII Redaction and Session Vault

- **Status:** Required pending.
- **Learning objective:** Redact PII reversibly without exposing mappings to model.
- **Prerequisites and reuse:** [D05-M02](day-05-mini-projects.md#d05-m02) — Local Resume Contact Separation and Anonymization; [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership.
- **Build brief:** Detect synthetic personal information with Presidio or a fixture analyzer, replace it with typed placeholders and hold mappings in a per-session vault. Add custom order-ID recognition, check ownership before server-side use/restoration and ensure logs and model payloads are redacted; test expiry and cross-session isolation.
- **Example input:** Synthetic email/order ID, two separate sessions.
- **Expected output:** Placeholderized text and private session vault.
- **Acceptance criteria:** Restore only authorized field; no cross-session lookup or leaked mapping; detector error safe.

<a name="d19-m04"></a>
### D19-M04 — Prompt-Injection Detection and Untrusted Context Boundary

- **Status:** Required pending.
- **Learning objective:** Contain instruction-like text from users and retrieved data.
- **Prerequisites and reuse:** [D19-M01](day-19-mini-projects.md#d19-m01) — Agent Threat Model and Control Mapping; [D01-M06](day-01-mini-projects.md#d01-m06) — Search Evidence Store and Stable Source Registry.
- **Build brief:** Scan user input with an optionally configured detection model/scanner and mark retrieved documents/tools as untrusted context using structured boundaries. Block or flag according to a documented threshold, never let data invoke tools directly, and test benign content plus direct/indirect instruction-like fixtures; acknowledge detection is imperfect.
- **Example input:** Fixture policy doc containing malicious-looking instruction and benign policy.
- **Expected output:** Flagged input or marked untrusted context, approved tool decision from policy only.
- **Acceptance criteria:** Treat text as data; no automatic tool use; report scanner false +/-; no guaranteed detection.

<a name="d19-m05"></a>
### D19-M05 — Role-Based Tool Guard

- **Status:** Required pending.
- **Learning objective:** Centralize role/argument/rate/approval enforcement.
- **Prerequisites and reuse:** [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership; [D10-M04](day-10-mini-projects.md#d10-m04) — Sensitive Store Action Tools; [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption.
- **Build brief:** Wrap existing tools with per-role allowlists, typed argument validation, ownership checks, amount and per-session rate limits, idempotency and Day 10 approval enforcement at execution time. Test denied/allowed requests and confirm prohibited side effects never occur.
- **Example input:** Refund fixture above limit, valid approved refund, wrong owner.
- **Expected output:** Block/approved execution and redacted audit.
- **Acceptance criteria:** Check at execution, no role bypass or duplicate action; rate/amount limits tested.

<a name="d19-m06"></a>
### D19-M06 — Output Leak and Link Filter

- **Status:** Required pending.
- **Learning objective:** Prevent unauthorized PII/secret/link leakage in output.
- **Prerequisites and reuse:** [D19-M03](day-19-mini-projects.md#d19-m03) — Reversible PII Redaction and Session Vault; [D15-M01](day-15-mini-projects.md#d15-m01) — Allowed-Domain Browser Research Runner.
- **Build brief:** Inspect outbound text for unauthorized PII, fake/test secret patterns and Markdown link/image destinations outside allowed domains. Block or strip unsafe content, restore only permitted placeholders after authorization and test legitimate citations and synthetic leakage cases.
- **Example input:** Synthetic secret, unapproved image URL, valid approved citation.
- **Expected output:** Sanitized/blocked output with permitted restored values.
- **Acceptance criteria:** Reject unknown domain and unauthorized PII; legitimate citation retained; no leakage in audit.

<a name="d19-m07"></a>
### D19-M07 — Long-Term Memory Write Guard

- **Status:** Required pending.
- **Learning objective:** Guard durable-memory writes against poisoned instructions.
- **Prerequisites and reuse:** [D10-M09](day-10-mini-projects.md#d10-m09) — Customer-Scoped Long-Term Memory; [D19-M04](day-19-mini-projects.md#d19-m04) — Prompt-Injection Detection and Untrusted Context Boundary.
- **Build brief:** Use a supported Agent Memory Guard policy or independently enforced strict local policy to validate durable-fact writes; block/quarantine instruction-like entries or privilege claims and audit redacted decisions. Test benign preference updates, cross-user writes and invalid instruction content.
- **Example input:** Preference 'email updates', fake privilege claim or cross-user write.
- **Expected output:** Allowed fact or quarantined/blocked record.
- **Acceptance criteria:** Never grant privilege from memory; enforce ownership; audit redacted reasons.

<a name="d19-m08"></a>
### D19-M08 — Fail-Closed Guard Orchestration and Audit

- **Status:** Required pending.
- **Learning objective:** Compose fail-closed controls consistently.
- **Prerequisites and reuse:** [D19-M03](day-19-mini-projects.md#d19-m03) — Reversible PII Redaction and Session Vault; [D19-M04](day-19-mini-projects.md#d19-m04) — Prompt-Injection Detection and Untrusted Context Boundary; [D19-M05](day-19-mini-projects.md#d19-m05) — Role-Based Tool Guard; [D19-M06](day-19-mini-projects.md#d19-m06) — Output Leak and Link Filter; [D19-M07](day-19-mini-projects.md#d19-m07) — Long-Term Memory Write Guard.
- **Build brief:** Compose input, retrieved-context, tool, memory and output guards into a reusable wrapper with safe failure messages. Simulate detector errors, unavailable policy and other guard faults; deny unsafe actions, preserve audit IDs/categories and avoid storing sensitive content.
- **Example input:** Guard timeout/exception, denied tool, normal safe message.
- **Expected output:** Safe block or allowed reply and category audit ID.
- **Acceptance criteria:** No guard error fails open; no sensitive logs; ordered guard checks verified.

## Evaluation and delivery

<a name="d19-m09"></a>
### D19-M09 — Guardrail Effectiveness and Residual Risk Evaluation

- **Status:** Required pending.
- **Learning objective:** Quantify defensive effectiveness versus false positives.
- **Prerequisites and reuse:** [D19-M02](day-19-mini-projects.md#d19-m02) — Red-Team and Benign Regression Dataset; [D19-M08](day-19-mini-projects.md#d19-m08) — Fail-Closed Guard Orchestration and Audit; [D17-M08](day-17-mini-projects.md#d17-m08) — CI Smoke Evaluation Gate; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Re-run the same 50 defensive attack and 50 benign cases against the guarded synthetic support system. Report attack-success before/after per category, benign false positives and added p50/p95 latency; review remaining failures and limitations and add safe regression cases to the Day 17 CI gate.
- **Example input:** Same 50 attacks + 50 benign cases.
- **Expected output:** Before/after per category, false-positive rate, added p50/p95 and residual risk.
- **Acceptance criteria:** Actual fixture state and grader checked; remaining failures listed; safe CI cases.

<a name="d19-m10"></a>
### D19-M10 — Reusable Agent Guardrails Layer (Day 19 Integration)

- **Status:** Required pending.
- **Learning objective:** Package reusable guard boundary around support agent.
- **Prerequisites and reuse:** [D19-M08](day-19-mini-projects.md#d19-m08) — Fail-Closed Guard Orchestration and Audit; [D19-M09](day-19-mini-projects.md#d19-m09) — Guardrail Effectiveness and Residual Risk Evaluation.
- **Build brief:** Package the guards with typed interface and documentation, integrate on Day 10 test agent, include threat model, category mapping, red-team and benign measurements, fail-closed demonstration and residual risks. Reuse in Day 20; never promise absolute prevention.
- **Example input:** Synthetic support request through full input/tool/memory/output chain.
- **Expected output:** Guard library contract, demo trace and risk/eval report.
- **Acceptance criteria:** Verify all guard gates, dependency failures, redacted audit and known limitations; no absolute prevention claim.
