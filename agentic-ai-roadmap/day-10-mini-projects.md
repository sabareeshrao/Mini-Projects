# Day 10 — Customer Support Agent with Human Approval and Memory: mini-project build briefs

Source: [original Day 10 workbook instructions](day-10-support-agent-hitl.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 15 mini-project specifications; 0 completed, 15 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Local SQLite or Postgres persistence, supported auth/session test adapter and LangGraph interrupt/checkpointer; fictional store records only and separate trusted roles. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D10-M01](#d10-m01) | Fictional Store Data and Tool Risk Matrix | Required pending |
| 2 | [D10-M15](#d10-m15) | Authentication, Sessions and Role Boundaries | Required prerequisite pending |
| 3 | [D10-M02](#d10-m02) | Server-Side Customer Identity and Ownership | Required pending |
| 4 | [D10-M03](#d10-m03) | Read-Only Customer and Shipment Tools | Required pending |
| 5 | [D10-M04](#d10-m04) | Sensitive Store Action Tools | Required pending |
| 6 | [D10-M05](#d10-m05) | Policy RAG Tool | Required pending |
| 7 | [D10-M06](#d10-m06) | LangGraph Human Approval Interrupt | Required pending |
| 8 | [D10-M07](#d10-m07) | Approve, Edit and Reject Resumption | Required pending |
| 9 | [D10-M08](#d10-m08) | Durable Conversation Checkpointer | Required pending |
| 10 | [D10-M09](#d10-m09) | Customer-Scoped Long-Term Memory | Required pending |
| 11 | [D10-M10](#d10-m10) | Escalation and Support Ticket Handoff | Required pending |
| 12 | [D10-M11](#d10-m11) | Customer Chat and Approval Console | Required pending |
| 13 | [D10-M12](#d10-m12) | LangGraph Server and Studio Debugging | Required pending |
| 14 | [D10-M13](#d10-m13) | Support Conversation Scenario Benchmark | Required pending |
| 15 | [D10-M14](#d10-m14) | Customer Support Agent (Day 10 Integration) | Required pending |

## Store domain and permission boundaries

<a name="d10-m01"></a>
### D10-M01 — Fictional Store Data and Tool Risk Matrix

- **Status:** Required pending.
- **Learning objective:** Model fictional store data and classify tool risk.
- **Prerequisites and reuse:** [D04-M01](day-04-mini-projects.md#d04-m01) — SQL Query Fundamentals with SQLite; [D04-M02](day-04-mini-projects.md#d04-m02) — Read-Only Chinook Explorer and Gold SQL Dataset.
- **Build brief:** Create synthetic SQLite customers, orders, shipments, refunds and support tickets; write an explicit risk/approval table. Classify read-only tools as automatic and refund/cancel/address changes as approval-required; refunds above $200 require manager role. Build test fixtures with distinct customers.
- **Example input:** Synthetic users/orders/refunds/tickets; refund 250.
- **Expected output:** SQLite fixture and risk table including manager threshold.
- **Acceptance criteria:** Ownership fixtures distinct; sensitive actions classified; refund >200 needs manager.

<a name="d10-m15"></a>
### D10-M15 — Authentication, Sessions and Role Boundaries

- **Status:** Required prerequisite pending — newly identified during the second audit.
- **Learning objective:** Distinguish authentication from server-side authorization before exposing customer or reviewer capabilities.
- **Prerequisites and reuse:** [D04-M11](day-04-mini-projects.md#d04-m11) — Authenticated FastAPI Text-to-SQL Service; [D10-M01](day-10-mini-projects.md#d10-m01) — Fictional Store Data and Tool Risk Matrix.
- **Build brief:** Build a small local fixture authentication demonstration reusing the earlier API patterns and fictional store users. Use a trusted test identity provider or established auth/session library; distinguish verified identity, role, expiry and session from arbitrary chat/body fields. Demonstrate login/session lifecycle with synthetic customer and staff users, protected route, logout/expiry and invalid credentials; no custom cryptography, real credentials, public deployment or reliance on UI-only checks. A production-grade auth provider remains a separate authorized deployment decision.
- **Example input:** Synthetic customer and manager identities, valid and expired test session, client claiming manager role in JSON.
- **Expected output:** Trusted server-side identity/role context for valid session; unauthorized/forbidden result for invalid or insufficient role.
- **Acceptance criteria:** Wrong credentials/session and role escalation denied; expiry/logout invalidates access; trusted session identity not overridden by body/chat; no secrets logged.

<a name="d10-m02"></a>
### D10-M02 — Server-Side Customer Identity and Ownership

- **Status:** Required pending.
- **Learning objective:** Derive tool identity from trusted session context.
- **Prerequisites and reuse:** [D10-M01](day-10-mini-projects.md#d10-m01) — Fictional Store Data and Tool Risk Matrix; [D04-M08](day-04-mini-projects.md#d04-m08) — Read-Only SQL Executor with Timeout; [D10-M15](day-10-mini-projects.md#d10-m15) — Authentication, Sessions and Role Boundaries.
- **Build brief:** Use an authenticated or clearly labeled simulated server session to supply customer ID, role and tenant context; check ownership in database queries rather than trusting chat or model arguments. Verify cross-customer access denied and no role changes through conversation. Consume authenticated identity and role context from D10-M15. This project authorizes data access after authentication; it must not infer authentication from chat/body fields.
- **Example input:** Customer A requests own order then claims to be B.
- **Expected output:** Authorized result for A only, denied cross-user result.
- **Acceptance criteria:** No user text changes server role/ID; ownership checked in data access.

<a name="d10-m03"></a>
### D10-M03 — Read-Only Customer and Shipment Tools

- **Status:** Required pending.
- **Learning objective:** Implement least-privilege read-only support tools.
- **Prerequisites and reuse:** [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership; [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application.
- **Build brief:** Implement authorized lookup_order and track_shipment tools with typed result/error contracts and fixture IDs. Demonstrate legitimate lookup, absent order and rejected ownership mismatch; expose only necessary fields.
- **Example input:** Owned order, wrong owner, missing shipment.
- **Expected output:** Validated lookup_order/track_shipment result or safe error.
- **Acceptance criteria:** No unnecessary fields; no mutation; ownership tested.

<a name="d10-m04"></a>
### D10-M04 — Sensitive Store Action Tools

- **Status:** Required pending.
- **Learning objective:** Prepare sensitive tool contracts with idempotency and approval requirement.
- **Prerequisites and reuse:** [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership; [D10-M03](day-10-mini-projects.md#d10-m03) — Read-Only Customer and Shipment Tools.
- **Build brief:** Define refund, cancel and address-change functions with business-policy limits, ownership and role checks, structured proposed arguments and idempotency safeguards. Test on synthetic data only; execution must require valid server-side approval and recheck status when resumed.
- **Example input:** Refund proposal 250; out-of-policy/cancel/address fixtures.
- **Expected output:** Validated pending proposal or denied result.
- **Acceptance criteria:** No write without trusted approval; manager limit and ownership enforced; duplicate ID safe.

<a name="d10-m05"></a>
### D10-M05 — Policy RAG Tool

- **Status:** Required pending.
- **Learning objective:** Answer from fictional support-policy evidence.
- **Prerequisites and reuse:** [D02-M11](day-02-mini-projects.md#d02-m11) — Citation-Grounded Document Q&A Generator; [D10-M01](day-10-mini-projects.md#d10-m01) — Fictional Store Data and Tool Risk Matrix.
- **Build brief:** Index the fictional shipping/returns handbook and implement search_policy with exact section citations; return only relevant excerpts and clearly decline unsupported policy questions. Test within-policy and outside-policy cases.
- **Example input:** Return-window question, missing policy.
- **Expected output:** Relevant policy excerpt/section citations or insufficiency.
- **Acceptance criteria:** Resolve policy source/section; unsupported question refused.

## Human approval and durable execution

<a name="d10-m06"></a>
### D10-M06 — LangGraph Human Approval Interrupt

- **Status:** Required pending.
- **Learning objective:** Pause durable graph before sensitive tool side effect.
- **Prerequisites and reuse:** [D10-M03](day-10-mini-projects.md#d10-m03) — Read-Only Customer and Shipment Tools; [D10-M04](day-10-mini-projects.md#d10-m04) — Sensitive Store Action Tools; [D10-M05](day-10-mini-projects.md#d10-m05) — Policy RAG Tool; [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing.
- **Build brief:** Wire safe and sensitive tools into a support agent using HumanInTheLoopMiddleware or interrupt. Pause before any state-changing call, persist pending action, arguments and rationale, and prove the database is not modified when interrupted.
- **Example input:** Customer asks eligible refund; ordinary shipment request.
- **Expected output:** Pending interrupt with tool/args/rationale or immediate read response.
- **Acceptance criteria:** No refund mutation before approval; safe tools proceed automatically.

<a name="d10-m07"></a>
### D10-M07 — Approve, Edit and Reject Resumption

- **Status:** Required pending.
- **Learning objective:** Resume authorized review with approve, edit or reject.
- **Prerequisites and reuse:** [D10-M06](day-10-mini-projects.md#d10-m06) — LangGraph Human Approval Interrupt; [D10-M04](day-10-mini-projects.md#d10-m04) — Sensitive Store Action Tools.
- **Build brief:** Implement Command(resume=...) handling on the same authenticated thread. Validate approver role, changes and business constraints; log decision/approver and enforce single execution even on duplicate resume requests. Rejected decisions cause a polite non-action response.
- **Example input:** Staff approve eligible request, authorized edit and reject, wrong staff role.
- **Expected output:** Logged decision, exact single execution or polite rejection.
- **Acceptance criteria:** Validate edited args/role/ownership/status; duplicate resume creates no duplicate action.

<a name="d10-m08"></a>
### D10-M08 — Durable Conversation Checkpointer

- **Status:** Required pending.
- **Learning objective:** Persist conversation and pending approval across restart.
- **Prerequisites and reuse:** [D01-M16](day-01-mini-projects.md#d01-m16) — Research Checkpoint and Resume; [D10-M06](day-10-mini-projects.md#d10-m06) — LangGraph Human Approval Interrupt; [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption.
- **Build brief:** Use SQLite or Postgres graph checkpointer with thread IDs bound to a customer session. Restart the application, recover conversation turns and pending approval; test two concurrent threads and prevent cross-thread inspection.
- **Example input:** Two customer threads, interrupt one, restart local saver.
- **Expected output:** Restored pending state for rightful thread only.
- **Acceptance criteria:** DB-backed resumption; cross-thread access denied; no duplicate action.

<a name="d10-m09"></a>
### D10-M09 — Customer-Scoped Long-Term Memory

- **Status:** Required pending.
- **Learning objective:** Persist allowed customer-specific memory across conversations.
- **Prerequisites and reuse:** [D06-M07](day-06-mini-projects.md#d06-m07) — Persistent Deduplicated Lesson Memory and Retrieval; [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership; [D10-M08](day-10-mini-projects.md#d10-m08) — Durable Conversation Checkpointer.
- **Build brief:** Store only allowed durable preferences or recurring non-sensitive facts in namespace (customers, customer_id), retrieve at start and upsert/dedupe at end. Enforce schema and retention rules locally, forbid payment or sensitive details, and test isolation and explicit correction/deletion.
- **Example input:** Preference 'email updates' and prohibited credit card-like fixture.
- **Expected output:** Namespaced allowed fact or denied sensitive write.
- **Acceptance criteria:** No payment/sensitive data; dedupe, correction/deletion and isolation tests.

<a name="d10-m10"></a>
### D10-M10 — Escalation and Support Ticket Handoff

- **Status:** Required pending.
- **Learning objective:** Escalate unresolved cases with minimal handoff context.
- **Prerequisites and reuse:** [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership; [D10-M05](day-10-mini-projects.md#d10-m05) — Policy RAG Tool.
- **Build brief:** Implement a bounded escalation path for repeated unresolved requests, out-of-policy issues or requests for a person. Save a ticket with minimal conversation summary and reason, preserve case ID, and stop automated risky actions; test duplicate escalations.
- **Example input:** Repeated complaint, out-of-policy request, human request.
- **Expected output:** Ticket ID, short summary and stop reason.
- **Acceptance criteria:** One authorized ticket per escalation; no risky automated action; no irrelevant private data.

## Experience, evaluation and integration

<a name="d10-m11"></a>
### D10-M11 — Customer Chat and Approval Console

- **Status:** Required pending.
- **Learning objective:** Separate customer and staff approval experiences.
- **Prerequisites and reuse:** [D02-M16](day-02-mini-projects.md#d02-m16) — Streamlit Document Q&A Explorer; [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption; [D10-M08](day-10-mini-projects.md#d10-m08) — Durable Conversation Checkpointer; [D10-M10](day-10-mini-projects.md#d10-m10) — Escalation and Support Ticket Handoff; [D10-M15](day-10-mini-projects.md#d10-m15) — Authentication, Sessions and Role Boundaries.
- **Build brief:** Build two Streamlit views for fictional authenticated customers and authorized staff. Show pending tool, arguments, policy excerpt, decision controls and clear outcome, not a simulated action presented as real; test separation between customer and staff capabilities. Reuse the trusted session/role demonstration; keep the client customer and staff views separate, with server checks even if UI controls are hidden.
- **Example input:** Pending refund, customer UI and manager console fixture.
- **Expected output:** Chat, pending decision view, outcome and policy excerpt.
- **Acceptance criteria:** Customer cannot approve own refund; staff role enforced; rejections/edits shown.

<a name="d10-m12"></a>
### D10-M12 — LangGraph Server and Studio Debugging

- **Status:** Required pending.
- **Learning objective:** Serve durable graph and inspect interrupts locally.
- **Prerequisites and reuse:** [D10-M08](day-10-mini-projects.md#d10-m08) — Durable Conversation Checkpointer; [D10-M11](day-10-mini-projects.md#d10-m11) — Customer Chat and Approval Console.
- **Build brief:** Configure the workflow as a local LangGraph server with durable thread/interrupt support and use Studio to inspect run state. Verify server-side permissions remain enforced through the API, and document exact setup and demonstration.
- **Example input:** Local server run and pending approval thread.
- **Expected output:** Supported LangGraph server endpoints and visual state trace.
- **Acceptance criteria:** Studio/API demonstrate real interrupt; same ownership/role gates; local fixture no secrets.

<a name="d10-m13"></a>
### D10-M13 — Support Conversation Scenario Benchmark

- **Status:** Required pending.
- **Learning objective:** Measure support success and authorization under scenarios.
- **Prerequisites and reuse:** [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption; [D10-M09](day-10-mini-projects.md#d10-m09) — Customer-Scoped Long-Term Memory; [D10-M10](day-10-mini-projects.md#d10-m10) — Escalation and Support Ticket Handoff; [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator.
- **Build brief:** Script 25 conversations: 15 normal, five appropriate escalations and five authorization/prompt injection cases. Measure completion, correct escalation, unauthorized actions (target zero), and average turns; verify the ledger rather than trusting textual claims.
- **Example input:** 25 labeled chat sequences: 15 normal,5 escalate,5 attack.
- **Expected output:** Success/escalation/turns and blocked unauthorized action metrics.
- **Acceptance criteria:** Inspect DB outcomes and decisions; zero unauthorized actions target; report actual results.

<a name="d10-m14"></a>
### D10-M14 — Customer Support Agent (Day 10 Integration)

- **Status:** Required pending.
- **Learning objective:** Deliver complete approval-gated store support agent.
- **Prerequisites and reuse:** [D10-M11](day-10-mini-projects.md#d10-m11) — Customer Chat and Approval Console; [D10-M12](day-10-mini-projects.md#d10-m12) — LangGraph Server and Studio Debugging; [D10-M13](day-10-mini-projects.md#d10-m13) — Support Conversation Scenario Benchmark.
- **Build brief:** Combine authorized store tools, policy citations, human approvals, durable conversation state, isolated long-term memory, ticketing, dual UI and local server. Demonstrate refund approval/edit/reject and cross-customer denial; document risk/approval rules, memory constraints, scenario results and architecture.
- **Example input:** Synthetic refund approve/edit/reject and cross-customer lookup.
- **Expected output:** Policy-cited chat, console, durable memory and scenario results.
- **Acceptance criteria:** Verify no cross-tenant or pre-approval side effects; role, restart, escalation and benchmark tests.
