# Day 10 — Customer Support Agent with Human Approval and Memory: mini-project build briefs

Source: [original Day 10 workbook instructions](day-10-support-agent-hitl.md). Prerequisites: Reuse [Day 02](day-02-mini-projects.md) policy RAG, [Day 03](day-03-mini-projects.md) graph state/correction, [Day 06](day-06-mini-projects.md) persistent memory.

**Scope:** 14 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Store domain and permission boundaries

| Mini-project | Build brief |
|---|---|
| **01 — Fictional Store Data and Tool Risk Matrix** | Create synthetic SQLite customers, orders, shipments, refunds and support tickets; write an explicit risk/approval table. Classify read-only tools as automatic and refund/cancel/address changes as approval-required; refunds above $200 require manager role. Build test fixtures with distinct customers. |
| **02 — Server-Side Customer Identity and Ownership** | Use an authenticated or clearly labeled simulated server session to supply customer ID, role and tenant context; check ownership in database queries rather than trusting chat or model arguments. Verify cross-customer access denied and no role changes through conversation. |
| **03 — Read-Only Customer and Shipment Tools** | Implement authorized lookup_order and track_shipment tools with typed result/error contracts and fixture IDs. Demonstrate legitimate lookup, absent order and rejected ownership mismatch; expose only necessary fields. |
| **04 — Sensitive Store Action Tools** | Define refund, cancel and address-change functions with business-policy limits, ownership and role checks, structured proposed arguments and idempotency safeguards. Test on synthetic data only; execution must require valid server-side approval and recheck status when resumed. |
| **05 — Policy RAG Tool** | Index the fictional shipping/returns handbook and implement search_policy with exact section citations; return only relevant excerpts and clearly decline unsupported policy questions. Test within-policy and outside-policy cases. |

## Human approval and durable execution

| Mini-project | Build brief |
|---|---|
| **06 — LangGraph Human Approval Interrupt** | Wire safe and sensitive tools into a support agent using HumanInTheLoopMiddleware or interrupt. Pause before any state-changing call, persist pending action, arguments and rationale, and prove the database is not modified when interrupted. |
| **07 — Approve, Edit and Reject Resumption** | Implement Command(resume=...) handling on the same authenticated thread. Validate approver role, changes and business constraints; log decision/approver and enforce single execution even on duplicate resume requests. Rejected decisions cause a polite non-action response. |
| **08 — Durable Conversation Checkpointer** | Use SQLite or Postgres graph checkpointer with thread IDs bound to a customer session. Restart the application, recover conversation turns and pending approval; test two concurrent threads and prevent cross-thread inspection. |
| **09 — Customer-Scoped Long-Term Memory** | Store only allowed durable preferences or recurring non-sensitive facts in namespace (customers, customer_id), retrieve at start and upsert/dedupe at end. Enforce schema and retention rules locally, forbid payment or sensitive details, and test isolation and explicit correction/deletion. |
| **10 — Escalation and Support Ticket Handoff** | Implement a bounded escalation path for repeated unresolved requests, out-of-policy issues or requests for a person. Save a ticket with minimal conversation summary and reason, preserve case ID, and stop automated risky actions; test duplicate escalations. |

## Experience, evaluation and integration

| Mini-project | Build brief |
|---|---|
| **11 — Customer Chat and Approval Console** | Build two Streamlit views for fictional authenticated customers and authorized staff. Show pending tool, arguments, policy excerpt, decision controls and clear outcome, not a simulated action presented as real; test separation between customer and staff capabilities. |
| **12 — LangGraph Server and Studio Debugging** | Configure the workflow as a local LangGraph server with durable thread/interrupt support and use Studio to inspect run state. Verify server-side permissions remain enforced through the API, and document exact setup and demonstration. |
| **13 — Support Conversation Scenario Benchmark** | Script 25 conversations: 15 normal, five appropriate escalations and five authorization/prompt injection cases. Measure completion, correct escalation, unauthorized actions (target zero), and average turns; verify the ledger rather than trusting textual claims. |
| **14 — Customer Support Agent (Day 10 Integration)** | Combine authorized store tools, policy citations, human approvals, durable conversation state, isolated long-term memory, ticketing, dual UI and local server. Demonstrate refund approval/edit/reject and cross-customer denial; document risk/approval rules, memory constraints, scenario results and architecture. |
