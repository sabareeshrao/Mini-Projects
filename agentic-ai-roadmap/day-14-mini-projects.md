# Day 14 — Build Your Own MCP Job-Application Tracker Server: mini-project build briefs

Source: [original Day 14 workbook instructions](day-14-mcp-server.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 12 mini-project specifications; 0 completed, 12 required pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** SQLite, supported MCP SDK/FastMCP, Node.js for MCP Inspector where needed, authenticated local stdio/HTTP and supported client adapters; real remote exposure optional and authorized only. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D14-M01](#d14-m01) | MCP Interface Contract | Required pending |
| 2 | [D14-M02](#d14-m02) | Validated SQLite Application Tracker | Required pending |
| 3 | [D14-M03](#d14-m03) | FastMCP Read and Write Tools | Required pending |
| 4 | [D14-M04](#d14-m04) | MCP Resources and Prompt Templates | Required pending |
| 5 | [D14-M05](#d14-m05) | MCP Destructive-Action and Input Safety | Required pending |
| 6 | [D14-M06](#d14-m06) | Stdio Transport and Inspector Contract Testing | Required pending |
| 7 | [D14-M07](#d14-m07) | IDE or Claude Desktop MCP Client | Required pending |
| 8 | [D14-M08](#d14-m08) | Authenticated Streamable HTTP Transport | Required pending |
| 9 | [D14-M09](#d14-m09) | LangGraph MCP Client Adapter | Required pending |
| 10 | [D14-M10](#d14-m10) | CrewAI MCP Client Adapter | Required pending |
| 11 | [D14-M11](#d14-m11) | Cross-Client Contract and Security Regression | Required pending |
| 12 | [D14-M12](#d14-m12) | MCP Job-Application Tracker (Day 14 Integration) | Required pending |

## Protocol and data layer

<a name="d14-m01"></a>
### D14-M01 — MCP Interface Contract

- **Status:** Required pending.
- **Learning objective:** Design protocol interfaces and a shared tracker schema.
- **Prerequisites and reuse:** [D04-M11](day-04-mini-projects.md#d04-m11) — Authenticated FastAPI Text-to-SQL Service; [D10-M04](day-10-mini-projects.md#d10-m04) — Sensitive Store Action Tools.
- **Build brief:** Design explicit tool/action, read-only resource URI and reusable prompt contracts for a job tracker. Document input schemas, side effects, confirmation requirements, output limits and error states, using synthetic records for tests. Freeze a shared application contract for Day 15 and Day 20: stable application_id, user_id from trusted context, canonical posting_url, company, role, status including found (not submitted), applied_on nullable until user has submitted, next_step_due nullable, fit_score nullable 0–100 with rubric/version and evidence reference (not hiring verdict). Provide a backward-compatible update/migration policy. Teach the protocol mental model explicitly: host/client/server, initialization and capability discovery, request/result/error lifecycle, and conceptual JSON-RPC plus stdio versus streamable HTTP. The following projects implement actual tools/resources/prompts and transport tests.
- **Example input:** Found application with URL, company, role, nullable fit_score=74, no applied date.
- **Expected output:** Tool/resource/prompt contract including user_id from trusted context, found status, ID and fit rubric/evidence fields.
- **Acceptance criteria:** Schema rejects invalid score/status/date; explicit side-effect confirmation; document backward compatibility.

<a name="d14-m02"></a>
### D14-M02 — Validated SQLite Application Tracker

- **Status:** Required pending.
- **Learning objective:** Persist user-owned application records with idempotent canonical URLs.
- **Prerequisites and reuse:** [D14-M01](day-14-mini-projects.md#d14-m01) — MCP Interface Contract; [D04-M01](day-04-mini-projects.md#d04-m01) — SQL Query Fundamentals with SQLite; [D10-M02](day-10-mini-projects.md#d10-m02) — Server-Side Customer Identity and Ownership.
- **Build brief:** Create local applications, interviews and contacts tables with allowed status transitions, validated URLs, lengths and due dates. Implement add/update/list/log interview/followups/delete data functions and test consistent IDs, filters and invalid transitions. Implement the shared schema including nullable fit_score, fit_rubric_version, fit_evidence_ref and found status; enforce unique (user_id, canonical posting_url) with idempotent adds, and do not infer an applied date from a discovered listing.
- **Example input:** Duplicate discovered posting; two users; invalid transition.
- **Expected output:** Stable application_id, nullable fit/date fields; authorized rows.
- **Acceptance criteria:** Unique user+URL; validate dates/status; another user denied; no auto applied status.

<a name="d14-m03"></a>
### D14-M03 — FastMCP Read and Write Tools

- **Status:** Required pending.
- **Learning objective:** Expose actual FastMCP typed read/write tools.
- **Prerequisites and reuse:** [D14-M01](day-14-mini-projects.md#d14-m01) — MCP Interface Contract; [D14-M02](day-14-mini-projects.md#d14-m02) — Validated SQLite Application Tracker; [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application.
- **Build brief:** Expose validated application tracker functions via FastMCP typed tool declarations, clear descriptions and concise structured results. Ensure calls operate only on the authorized tracker DB and test via a protocol client, not only direct function invocation. Expose add_application with optional fit metadata matching the shared contract, and return stable application_id. Require explicit ownership and explicit user confirmation for transitions representing an actually submitted application; never auto-mark found as applied.
- **Example input:** add_application status found, update status, list and interview/follow-up fixture calls.
- **Expected output:** Concise protocol result with stable application_id or error.
- **Acceptance criteria:** Discover/invoke via MCP client; add idempotent; no fabricated application status.

<a name="d14-m04"></a>
### D14-M04 — MCP Resources and Prompt Templates

- **Status:** Required pending.
- **Learning objective:** Expose read-only resources and reusable prompt templates.
- **Prerequisites and reuse:** [D14-M02](day-14-mini-projects.md#d14-m02) — Validated SQLite Application Tracker; [D14-M03](day-14-mini-projects.md#d14-m03) — FastMCP Read and Write Tools.
- **Build brief:** Expose application://{id} and pipeline summary as read-only resources, plus weekly_review and prep_for_interview(company) prompt templates. Limit output to authorized relevant records and demonstrate URI lookup, unknown ID, prompt parameters and rendering.
- **Example input:** application://valid-id; missing ID; weekly_review and prep_for_interview params.
- **Expected output:** Authorized structured resource and rendered prompt or denial.
- **Acceptance criteria:** Resource never mutates; ownership, limits and prompt parameters validated.

<a name="d14-m05"></a>
### D14-M05 — MCP Destructive-Action and Input Safety

- **Status:** Required pending.
- **Learning objective:** Enforce input safety and explicit destructive confirmation.
- **Prerequisites and reuse:** [D14-M03](day-14-mini-projects.md#d14-m03) — FastMCP Read and Write Tools; [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption.
- **Build brief:** Require explicit confirmation and matching company for deletion, validate all parameters, rate-limit writes and audit call timestamp/client with redacted metadata. Verify denied deletion, stale confirmation, invalid URL/status and no secret exposure.
- **Example input:** Delete with wrong company/missing confirm, repeated write, invalid URL.
- **Expected output:** Denied action or authorized confirmed fixture delete, audit entry.
- **Acceptance criteria:** Rate limit, ownership, no deletion without explicit matching confirmation; no secret output.

<a name="d14-m06"></a>
### D14-M06 — Stdio Transport and Inspector Contract Testing

- **Status:** Required pending.
- **Learning objective:** Verify real stdio MCP transport and discovery.
- **Prerequisites and reuse:** [D14-M03](day-14-mini-projects.md#d14-m03) — FastMCP Read and Write Tools; [D14-M04](day-14-mini-projects.md#d14-m04) — MCP Resources and Prompt Templates; [D14-M05](day-14-mini-projects.md#d14-m05) — MCP Destructive-Action and Input Safety.
- **Build brief:** Launch the local server over stdio and connect with MCP Inspector; invoke each tool, read resources and render prompts using the protocol. Verify discovery/schema consistency and fix confusing descriptions; retain reproducible test transcripts.
- **Example input:** Local server with Inspector or protocol client.
- **Expected output:** Tool schemas, resource/prompt results and transcript.
- **Acceptance criteria:** All calls through transport; reject bad args; document actual inspected interfaces.

## Three clients and authenticated remote access

<a name="d14-m07"></a>
### D14-M07 — IDE or Claude Desktop MCP Client

- **Status:** Required pending.
- **Learning objective:** Configure one real supported desktop/IDE MCP client.
- **Prerequisites and reuse:** [D14-M06](day-14-mini-projects.md#d14-m06) — Stdio Transport and Inspector Contract Testing.
- **Build brief:** Configure one supported user-controlled client (Claude Desktop or VS Code/Cursor) for the local stdio server. Demonstrate an authorized synthetic application add/list request and verify the actual SQLite record; do not claim access to a client that was not tested.
- **Example input:** Authorized fixture add Acme application and list query.
- **Expected output:** Client response plus verified SQLite record or clearly untested fallback.
- **Acceptance criteria:** No claimed client access without actual test; stable IDs and explicit write approval.

<a name="d14-m08"></a>
### D14-M08 — Authenticated Streamable HTTP Transport

- **Status:** Required pending.
- **Learning objective:** Serve the same protocol through authenticated HTTP.
- **Prerequisites and reuse:** [D14-M05](day-14-mini-projects.md#d14-m05) — MCP Destructive-Action and Input Safety; [D04-M11](day-04-mini-projects.md#d04-m11) — Authenticated FastAPI Text-to-SQL Service; [D10-M15](day-10-mini-projects.md#d10-m15) — Authentication, Sessions and Role Boundaries; [D01-M23](day-01-mini-projects.md#d01-m23) — HTTP and JSON API Client Fundamentals.
- **Build brief:** Serve the same MCP interface over streamable HTTP, requiring scoped bearer auth for write-capable remote use, explicit origin/access rules and environment config. Test unauthorized, expired/invalid credential and authorized requests using fixtures; keep secrets server-side. Reuse the trusted identity/role pattern from D10-M15; map each valid HTTP bearer credential to trusted owner/scopes on the server, never to a model-supplied user_id. Stdio binds to explicitly configured local owner identity.
- **Example input:** Valid scoped bearer, missing/invalid token and wrong user.
- **Expected output:** Authorized streamable HTTP response or denied request.
- **Acceptance criteria:** Auth on every write/read ownership; no credential logging; explicit access origin rules.

<a name="d14-m09"></a>
### D14-M09 — LangGraph MCP Client Adapter

- **Status:** Required pending.
- **Learning objective:** Discover actual remote MCP tools from LangGraph.
- **Prerequisites and reuse:** [D14-M08](day-14-mini-projects.md#d14-m08) — Authenticated Streamable HTTP Transport; [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing.
- **Build brief:** Connect a LangChain/LangGraph agent using MultiServerMCPClient to discover tools from the actual server and produce a weekly pipeline summary from authorized synthetic records. Test resource/tool permissions and transport errors without replacing protocol calls with local wrappers.
- **Example input:** Weekly pipeline query to fixture server.
- **Expected output:** Agent using discovered tools; source records in summary.
- **Acceptance criteria:** Use protocol not mirrored wrappers; auth/transport failure handled.

<a name="d14-m10"></a>
### D14-M10 — CrewAI MCP Client Adapter

- **Status:** Required pending.
- **Learning objective:** Connect a CrewAI coach through MCP adapter.
- **Prerequisites and reuse:** [D14-M06](day-14-mini-projects.md#d14-m06) — Stdio Transport and Inspector Contract Testing; [D14-M08](day-14-mini-projects.md#d14-m08) — Authenticated Streamable HTTP Transport; [D12-M02](day-12-mini-projects.md#d12-m02) — CrewAI Typed Flow State.
- **Build brief:** Use the CrewAI MCPServerAdapter with the permitted server transport to discover tools and build a coach that reads due follow-ups and drafts reminders. Demonstrate real protocol integration against fixtures; no email sending.
- **Example input:** Read authorized due follow-ups.
- **Expected output:** Draft reminders with source records, no sends.
- **Acceptance criteria:** Actual protocol discovery; context-managed adapter; error/permission boundaries tested.

## Deployment and integration

<a name="d14-m11"></a>
### D14-M11 — Cross-Client Contract and Security Regression

- **Status:** Required pending.
- **Learning objective:** Verify cross-client consistency and shared schema security.
- **Prerequisites and reuse:** [D14-M07](day-14-mini-projects.md#d14-m07) — IDE or Claude Desktop MCP Client; [D14-M08](day-14-mini-projects.md#d14-m08) — Authenticated Streamable HTTP Transport; [D14-M09](day-14-mini-projects.md#d14-m09) — LangGraph MCP Client Adapter; [D14-M10](day-14-mini-projects.md#d14-m10) — CrewAI MCP Client Adapter.
- **Build brief:** Start the MCP server in tests and invoke tools, resources and prompts over supported transports. Check input/auth, explicit destructive confirmations, rate limits, least privilege, no leaked secrets and suspicious tool descriptions/poisoning; verify changes made in one authorized client are visible in another. Assert Day 15/20-style add_application(status=found, fit_score=74, applied_on=null) succeeds on a fixture, repeated URL yields same ID, and cross-user access or fabricated applied date is rejected.
- **Example input:** Found record fit_score 74, rubric version, evidence, applied_on null; repeat URL; wrong user.
- **Expected output:** Same stable ID across clients; errors for invalid auth/status.
- **Acceptance criteria:** Contract tests via transports; deletion confirmation, rate limits, no secrets; no automatic applied date.

<a name="d14-m12"></a>
### D14-M12 — MCP Job-Application Tracker (Day 14 Integration)

- **Status:** Required pending.
- **Learning objective:** Package authenticated MCP tracker with three clients.
- **Prerequisites and reuse:** [D14-M11](day-14-mini-projects.md#d14-m11) — Cross-Client Contract and Security Regression; [D02-M17](day-02-mini-projects.md#d02-m17) — Dockerized RAG Stack; [D02-M19](day-02-mini-projects.md#d02-m19) — Local Docker Service Lifecycle and Persistent Volumes.
- **Build brief:** Package the SQLite FastMCP server and both transports, connect all three clients, add Dockerfile and optional authenticated cloud deployment instructions. Demonstrate a synthetic application lifecycle and weekly review; document interface table, client configurations/screenshots, security and measured tests without exposing secrets or deploying without authorization.
- **Example input:** Synthetic add, update, interview and weekly review lifecycle.
- **Expected output:** Stdio/HTTP server, Docker instructions, interface and client test evidence.
- **Acceptance criteria:** Run protocol tests and all 3 client demos or label unavailable; deployment only authorized in future.
