# Day 14 — Build Your Own MCP Job-Application Tracker Server: mini-project build briefs

Source: [original Day 14 workbook instructions](day-14-mcp-server.md). Prerequisites: Reuse [Day 04](day-04-mini-projects.md) SQLite validation/API, [Day 10](day-10-mini-projects.md) approval and identity, [Day 12](day-12-mini-projects.md) CrewAI.

**Scope:** 12 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Protocol and data layer

| Mini-project | Build brief |
|---|---|
| **01 — MCP Interface Contract** | Design explicit tool/action, read-only resource URI and reusable prompt contracts for a job tracker. Document input schemas, side effects, confirmation requirements, output limits and error states, using synthetic records for tests. |
| **02 — Validated SQLite Application Tracker** | Create local applications, interviews and contacts tables with allowed status transitions, validated URLs, lengths and due dates. Implement add/update/list/log interview/followups/delete data functions and test consistent IDs, filters and invalid transitions. |
| **03 — FastMCP Read and Write Tools** | Expose validated application tracker functions via FastMCP typed tool declarations, clear descriptions and concise structured results. Ensure calls operate only on the authorized tracker DB and test via a protocol client, not only direct function invocation. |
| **04 — MCP Resources and Prompt Templates** | Expose application://{id} and pipeline summary as read-only resources, plus weekly_review and prep_for_interview(company) prompt templates. Limit output to authorized relevant records and demonstrate URI lookup, unknown ID, prompt parameters and rendering. |
| **05 — MCP Destructive-Action and Input Safety** | Require explicit confirmation and matching company for deletion, validate all parameters, rate-limit writes and audit call timestamp/client with redacted metadata. Verify denied deletion, stale confirmation, invalid URL/status and no secret exposure. |
| **06 — Stdio Transport and Inspector Contract Testing** | Launch the local server over stdio and connect with MCP Inspector; invoke each tool, read resources and render prompts using the protocol. Verify discovery/schema consistency and fix confusing descriptions; retain reproducible test transcripts. |

## Three clients and authenticated remote access

| Mini-project | Build brief |
|---|---|
| **07 — IDE or Claude Desktop MCP Client** | Configure one supported user-controlled client (Claude Desktop or VS Code/Cursor) for the local stdio server. Demonstrate an authorized synthetic application add/list request and verify the actual SQLite record; do not claim access to a client that was not tested. |
| **08 — Authenticated Streamable HTTP Transport** | Serve the same MCP interface over streamable HTTP, requiring scoped bearer auth for write-capable remote use, explicit origin/access rules and environment config. Test unauthorized, expired/invalid credential and authorized requests using fixtures; keep secrets server-side. |
| **09 — LangGraph MCP Client Adapter** | Connect a LangChain/LangGraph agent using MultiServerMCPClient to discover tools from the actual server and produce a weekly pipeline summary from authorized synthetic records. Test resource/tool permissions and transport errors without replacing protocol calls with local wrappers. |
| **10 — CrewAI MCP Client Adapter** | Use the CrewAI MCPServerAdapter with the permitted server transport to discover tools and build a coach that reads due follow-ups and drafts reminders. Demonstrate real protocol integration against fixtures; no email sending. |

## Deployment and integration

| Mini-project | Build brief |
|---|---|
| **11 — Cross-Client Contract and Security Regression** | Start the MCP server in tests and invoke tools, resources and prompts over supported transports. Check input/auth, explicit destructive confirmations, rate limits, least privilege, no leaked secrets and suspicious tool descriptions/poisoning; verify changes made in one authorized client are visible in another. |
| **12 — MCP Job-Application Tracker (Day 14 Integration)** | Package the SQLite FastMCP server and both transports, connect all three clients, add Dockerfile and optional authenticated cloud deployment instructions. Demonstrate a synthetic application lifecycle and weekly review; document interface table, client configurations/screenshots, security and measured tests without exposing secrets or deploying without authorization. |
