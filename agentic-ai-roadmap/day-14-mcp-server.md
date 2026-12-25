# DAY 14 · Build Your Own MCP Server (Job-Application Tracker) and Connect 3 Different Agent Clients

> Source: [Day 14 · MCP Server](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 3 · Multi-agent systems   ·   Difficulty: Intermediate–Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B19` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 13](day-13-debate-fact-check.md) · [Next →](day-15-browser-agent.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Model Context Protocol: tools, resources, prompts · stdio vs. streamable HTTP transports · authentication · MCP Inspector · connecting Claude Desktop/IDE, CrewAI and LangGraph clients · tool-description security (tool poisoning) · deploying an MCP server

### Tech stack
FastMCP (Python), SQLite, MCP Inspector, langchain-mcp-adapters, crewai-tools MCPServerAdapter, Docker

### Why this gets interviews
MCP has become the standard way to plug tools and data into AI apps, supported by major assistants and IDEs. Building a server, not just using one, and showing the same server working in three different clients proves you understand interoperability. It's also an easy concept to demo in a 30-second video.

### What you'll build
An MCP server for tracking your job search, which you'll actually use during the job hunt. Tools: add_application, update_status, list_applications(filter), log_interview, get_followups_due, delete_application (needs explicit confirmation). Resources: application://{id} (full record) and a pipeline summary. Prompts: weekly_review, prep_for_interview(company). Runs over stdio (local assistants/IDEs) and streamable HTTP with a bearer token (remote agents). Connected to Claude Desktop (or VS Code/Cursor), a CrewAI agent and a LangGraph agent. Note: the repo's lesson_03 pins 2024-era versions and its CrewAI agent mirrors the tools with wrappers instead of connecting to the server; your build connects for real.

### Architecture (flow)
SQLite (applications, interviews, contacts) ← FastMCP server [tools · resources · prompts; input validation; confirm-required destructive tool; bearer auth on HTTP] → transports: stdio ║ streamable HTTP (/mcp) → Clients: (1) Claude Desktop / VS Code via stdio config · (2) CrewAI agent via MCPServerAdapter · (3) LangGraph/LangChain agent via MultiServerMCPClient → same tools, three clients

### Base project (from the repo)
[Repo course: crewai_mcp_course / lesson_03 (FastMCP server)  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/crewai_mcp_course/lesson_03)

[Agno MCP example (current location; repo's Agno links are broken)  ↗](https://github.com/agno-agi/agno/blob/main/cookbook/91_tools/mcp/airbnb.py)

### Current references
[Model Context Protocol (official site)  ↗](https://modelcontextprotocol.io)

[FastMCP  ↗](https://github.com/jlowin/fastmcp)

[MCP Python SDK  ↗](https://github.com/modelcontextprotocol/python-sdk)

[MCP Inspector  ↗](https://github.com/modelcontextprotocol/inspector)

[LangChain MCP adapters  ↗](https://github.com/langchain-ai/langchain-mcp-adapters)

[CrewAI MCPServerAdapter source  ↗](https://github.com/crewAIInc/crewAI/blob/main/lib/crewai-tools/src/crewai_tools/adapters/mcp_adapter.py)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install packages

Use current fastmcp (the lesson pins a very old version).

**Command / config**

```text
uv add fastmcp langchain-mcp-adapters langchain langgraph "langchain[openai]" crewai crewai-tools pydantic
```

### 2. Node for the Inspector

MCP Inspector runs via npx (Node.js 18+).

**Command / config**

```text
npx @modelcontextprotocol/inspector
```

### 3. Read the lesson + MCP docs

Read lesson_03/mcp_server.py and agent.py in the repo, then the modelcontextprotocol.io intro and the build-a-server guide linked from it.

**Command / config**

```text
cd 500-AI-Agents-Projects/crewai_mcp_course/lesson_03
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Design the interface like an API

**Block:** A · 08:00–08:30

**Exactly what to do:** List tools (actions), resources (read-only data addressed by URI) and prompts (reusable templates). Write each tool's description for a model to read: what it does, when to use it, arguments, and side effects. Tool descriptions are your public contract and an attack surface.

**Done when…:** interface.md.

### 2. Data layer

**Block:** C · 09:30–12:30

**Exactly what to do:** SQLite tables: applications(id, company, role, url, status, applied_on, next_step, next_step_due, notes), interviews, contacts. Use Pydantic models for validation; status must be one of the allowed values.

**Done when…:** CRUD functions unit-tested.

### 3. FastMCP server

**Block:** C · 09:30–12:30

**Exactly what to do:** mcp = FastMCP("job-tracker"). Decorate functions with @mcp.tool (type hints + docstrings become the schema), @mcp.resource("application://{id}"), and @mcp.prompt. Return structured, concise results, not giant blobs.

**Done when…:** Server starts locally with mcp.run() (stdio).

### 4. Safety in the server

**Block:** C · 09:30–12:30

**Exactly what to do:** delete_application requires confirm: bool = True plus the company name typed back, otherwise it refuses with an explanation. Validate every input (URL format, allowed statuses, max lengths). Rate-limit writes. Log every tool call with timestamp and client.

**Done when…:** Bad inputs rejected with helpful errors.

### 5. Test with MCP Inspector

**Block:** C · 09:30–12:30

**Exactly what to do:** Run the Inspector, connect to your server, call every tool, read resources, and render prompts. Fix descriptions that are confusing.

**Done when…:** Inspector screenshot for README.

### 6. Client 1: Claude Desktop or your IDE (stdio)

**Block:** D · 13:15–15:15

**Exactly what to do:** Add the server to the client's MCP config (for Claude Desktop, an entry under mcpServers with the command that launches your server). Ask in natural language: “Add my application to Acme for ML Engineer, applied today, follow up next Friday.”

**Done when…:** Screen recording of the assistant using your tools.

### 7. Streamable HTTP + auth

**Block:** D · 13:15–15:15

**Exactly what to do:** Run mcp.run(transport="http", host="0.0.0.0", port=8000) and require a bearer token (FastMCP has auth providers; at minimum check an Authorization header in middleware). Never expose an unauthenticated write-capable server.

**Done when…:** Requests without a token get 401.

### 8. Client 2: LangGraph agent

**Block:** D · 13:15–15:15

**Exactly what to do:** Use MultiServerMCPClient from langchain_mcp_adapters with your server's URL and transport, get_tools(), then create_agent(model, tools). Ask it to prepare a weekly pipeline summary using the weekly_review prompt.

**Done when…:** Agent calls tools over HTTP.

### 9. Client 3: CrewAI agent

**Block:** D · 13:15–15:15

**Exactly what to do:** Use MCPServerAdapter from crewai_tools (stdio params or your server URL) as a context manager and pass its tools to a CrewAI Agent. A “Job-search coach” crew reads due follow-ups and drafts follow-up emails.

**Done when…:** Crew run log shows MCP tool calls.

### 10. Contract tests + security review

**Block:** E · 15:15–16:15

**Exactly what to do:** pytest that starts the server and calls each tool through an MCP client (not direct Python calls). Security checklist: input validation, auth on HTTP, destructive-tool confirmation, no secrets in tool output, descriptions free of hidden instructions (tool poisoning), least privilege (the server only touches its own DB).

**Done when…:** Tests green; checklist in README.

### 11. Deploy + ship

**Block:** F · 16:15–17:15

**Exactly what to do:** Dockerfile; deploy the HTTP server to a small cloud service (e.g., Render, Railway or Fly.io) with the token as a secret. README: interface table, a client screenshot for each, security checklist, and how to add it to your own assistant.

**Done when…:** Public repo; optional live endpoint.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ One server, three different clients, all on video. That's the interoperability story MCP exists for.

- ★ Proper use of all three primitives: tools, resources, prompts.

- ★ Security choices: auth on HTTP, confirm-required delete, validated inputs, tool-poisoning awareness.

- ★ You'll use it daily in your job search, which makes for a genuine story in interviews.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Clients connected | 3 (assistant/IDE, CrewAI, LangGraph). |
| 2 | Contract tests | Every tool + resource tested through an MCP client. |
| 3 | Security checks | Unauthenticated, malformed and destructive requests all handled correctly. |
| 4 | Personal usage | Applications tracked through it during your search (a real metric!). |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Printing to stdout breaks stdio transport | Log to stderr or a file; stdout carries the protocol. |
| 2 | Old tutorial APIs (lesson pins fastmcp 0.4) | Use the current FastMCP docs/README. |
| 3 | Model picks the wrong tool | Sharper descriptions, fewer overlapping tools, clear argument names. |
| 4 | Exposing an HTTP server without auth | Require a token; restrict CORS; run behind HTTPS. |
| 5 | Huge tool outputs | Paginate list_applications; return summaries plus resource URIs for details. |

## 6 · WHAT YOU'LL LEARN

- • MCP architecture: hosts, clients, servers; tools vs. resources vs. prompts.

- • Transports (stdio vs. streamable HTTP) and when to use each.

- • Designing tool interfaces for models (descriptions as contracts).

- • MCP security: auth, confirmation for destructive actions, tool poisoning.

- • Framework-agnostic integration: the same tools in Claude, CrewAI and LangGraph.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Built a production-style MCP server (FastMCP; 6 tools, 2 resources, 2 prompts) and integrated it with [3] different agent clients (Claude Desktop, CrewAI, LangGraph) without changing server code.

**Impact once implemented:** Write a tool once and use it in every AI app the company adopts: less duplicated integration work.

### 2

Secured the HTTP transport with token auth, input validation and confirmation-gated destructive tools, passing [100]% of [12] contract and abuse tests run through a real MCP client.

**Impact once implemented:** MCP servers expose real actions; security-first design is what makes them deployable.

### 3

Tracked [X] job applications and [Y] interviews through the server during my own search, using an agent to surface overdue follow-ups weekly.

**Impact once implemented:** Real usage beats demos: proof the tool solves an actual problem.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. What is MCP, and why does it matter?

**Strong answer (rewrite in your own words, with your numbers):** MCP is an open protocol that standardizes how AI applications connect to tools and data. Before it, every app had custom integrations for every tool: N apps × M tools. With MCP, a tool provider writes one server and any MCP-capable client can use it. I proved it with my job-tracker server working unchanged in Claude Desktop, a CrewAI agent and a LangGraph agent.

**How to shine:** The N×M framing is the clearest explanation.

### 2. Tools vs. resources vs. prompts: what's the difference?

**Strong answer (rewrite in your own words, with your numbers):** Tools are actions the model can invoke, possibly with side effects, like add_application. Resources are read-only data addressed by URI that the client or model can load as context, like application://42. Prompts are reusable templates the user can pick, like weekly_review. Using the right primitive matters: putting read-only data in resources keeps the tool list small, which helps the model choose correctly.

**How to shine:** Give an example of each from your server.

### 3. stdio or HTTP: when do you use which?

**Strong answer (rewrite in your own words, with your numbers):** stdio when the server runs locally as a subprocess of the client, like a desktop assistant or IDE: simple, no network exposure. Streamable HTTP when the server is remote or shared by several clients or agents, which then needs authentication, HTTPS, rate limits and proper deployment. I support both; the HTTP version requires a bearer token.

**How to shine:** Mention that HTTP brings security obligations.

### 4. What are the security risks of MCP?

**Strong answer (rewrite in your own words, with your numbers):** Several. Tool poisoning: a malicious server can hide instructions in tool descriptions, so you only connect to trusted servers and review descriptions. Over-privileged servers: a server should access only what it needs. Destructive tools: require confirmation or human approval. Unauthenticated remote servers. And prompt injection through tool outputs: data returned by tools must be treated as untrusted. My server validates inputs, gates delete, and requires auth over HTTP.

**How to shine:** Naming tool poisoning specifically shows you're current.

### 5. How would you roll MCP out inside a company?

**Strong answer (rewrite in your own words, with your numbers):** Start with a few internal read-only servers (docs search, ticket lookup), run them behind company auth (SSO/OAuth), keep an internal registry of approved servers, and log every tool call centrally. Then add write-capable tools with approval gates. The big win is that every team's AI tools (assistants, IDE agents, internal agents) reuse the same servers.

**How to shine:** Registry + auth + logging = enterprise readiness.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
I built one tool and plugged it into three different AI agents. Zero code changes. 🔌

That's the promise of MCP (Model Context Protocol), so today I built my own MCP server: a job-application tracker (very on-brand for my current job hunt 😄).

What it exposes:
🛠️ Tools: add / update / list applications, log interviews, find overdue follow-ups
📄 Resources: each application as a readable record
📝 Prompts: "weekly review", "prep for interview at X"

Then I connected it to:
1️⃣ Claude Desktop (local, stdio)
2️⃣ A LangGraph agent (over HTTP)
3️⃣ A CrewAI "job-search coach" crew that drafts follow-up emails

Security wasn't optional: token auth on HTTP, input validation, and "delete" requires typed confirmation.

I'm now using it daily: [X] applications tracked so far.

Code: [GitHub link]

What would you build an MCP server for?

#MCP #ModelContextProtocol #AgenticAI #AIEngineering #CrewAI #LangGraph
```

```text
Attach your demo video/GIF or architecture diagram. Rewrite the first line in your own voice. Reply to every comment.
```


## 10 · END-OF-DAY CHECKLIST

- [ ] Repo is public and pinned on your GitHub profile
- [ ] README first screen: one-line pitch + results table (baseline vs. yours) + demo GIF
- [ ] Architecture diagram + key design decisions in README
- [ ] Eval numbers saved in results.md (the source for every number you'll quote)
- [ ] Resume bullets updated: every [bracket] replaced with a measured number
- [ ] LinkedIn post scheduled for tomorrow morning
- [ ] Interview answers rehearsed out loud (60–90 s each)
- [ ] Status set to Done on the Calendar tab + hours logged
