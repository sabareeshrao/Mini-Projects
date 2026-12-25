# DAY 20 · Capstone: AI Career Copilot, Deployed End to End (integrates your previous projects)

> Source: [Day 20 · Capstone Copilot](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 4 · Production &amp; capstone   ·   Difficulty: Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B25` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 19](day-19-guardrails.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
System integration · long-running agent workflows · long-term user memory · reusing components (research, matching, writing, MCP tracker, guardrails) · deployment (Docker, cloud) · auth, rate limits &amp; per-user budgets · CI with eval gate · tracing · product demo &amp; portfolio storytelling

### Tech stack
LangGraph / LangChain v1 (or Deep Agents), FastAPI, Streamlit (or Next.js), Postgres (checkpointer + app data), your MCP server, Langfuse/LangSmith, Docker Compose, a cloud host, GitHub Actions

### Why this gets interviews
Hiring managers don't just want to see 19 separate demos; they want proof you can assemble components into a product that real people use. NextRole (in the repo, actively maintained) is a great reference architecture. Your version reuses your own components, it's deployed, it's evaluated, and you use it for your actual job search, which gives you a true story with real numbers.

### What you'll build
Paste a job-posting URL or text. The Copilot: (1) extracts the JD (Day 5 schema); (2) matches it to your stored profile and resume (Day 5 scorer) and shows gaps; (3) researches the company: product, news, culture signals, interview-process mentions (Day 1 research agent); (4) drafts tailored, truthful resume bullets and a cover letter, refined by the critic loop (Day 6); (5) generates an interview-prep pack: likely questions, STAR stories drawn from your real experience, questions to ask; (6) logs the application in your MCP tracker (Day 14) with follow-up dates. It remembers your profile and preferences across sessions, runs every input through your guardrails (Day 19), is traced (Day 18), and has an eval suite gating deploys (Day 17). Deployed publicly with login and per-user limits.

### Architecture (flow)
Frontend (Streamlit or Next.js, login) → FastAPI (auth, rate limits, per-user token budget) → Orchestrator graph (LangGraph; Postgres checkpointer) → [JD extract → Match &amp; gaps → Company research (parallel) → Writer + Critic loop → Interview pack] → Guardrails wrapper on input/output/tools → MCP client → Job-tracker MCP server → Long-term memory (user profile, preferences, past applications) → Tracing (Langfuse/LangSmith) ║ CI: tests + eval smoke gate → Docker images → cloud deploy

### Base project (from the repo)
[NextRole: AI career assistant (multi-agent, MCP + A2A; listed in the repo)  ↗](https://github.com/tam159/next-role)

### Current references
[Deep Agents (LangChain's long-running agent harness)  ↗](https://github.com/langchain-ai/deepagents)

[FastAPI  ↗](https://github.com/fastapi/fastapi)

[Streamlit  ↗](https://github.com/streamlit/streamlit)

[LangGraph Quickstart  ↗](https://docs.langchain.com/oss/python/langgraph/quickstart)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Study NextRole's architecture (1 hour max)

Read its README and AGENTS.md: how it splits agents, keeps long-term memory, renders documents, and exposes MCP + A2A. Note 3 ideas to borrow and 3 things you'll do differently. Don't copy its code; build from your own components.

**Command / config**

```text
git clone https://github.com/tam159/next-role.git
```

### 2. Create the monorepo

copilot/ with packages: core/ (your Day 1, 5, 6 modules), guardrails/ (Day 19), evals/ (Day 17), api/, ui/, mcp_tracker/ (Day 14) as a service.

**Command / config**

```text
uv init career-copilot && mkdir -p core guardrails evals api ui deploy
```

### 3. Infrastructure locally

docker-compose.yml with postgres, api, ui, mcp-tracker (and langfuse if self-hosting).

**Command / config**

```text
docker compose up -d postgres
```

### 4. Pick a host

Any container host with a free or cheap tier works (e.g., Render, Railway, Fly.io, or a small cloud VM). Set a hard monthly spend limit on your LLM provider account before going public.


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Write the product spec (30 min)

**Block:** A · 08:00–08:30

**Exactly what to do:** One page: user, problem, 5 core flows, non-goals (no auto-applying, no fabricated experience), success metrics (time to tailored application, interview rate on your own search). This page goes into the README.

**Done when…:** SPEC.md.

### 2. Refactor past projects into importable modules

**Block:** C · 09:30–12:30

**Exactly what to do:** Each component gets a clean function interface: research_company(name) → Brief; match(jd, profile) → Scorecard; write_materials(jd, profile, brief) → Drafts; tracker via MCP client. Add unit tests at the interfaces.

**Done when…:** core/ imports work; tests green.

### 3. Orchestrator graph

**Block:** C · 09:30–12:30

**Exactly what to do:** A LangGraph graph with a Postgres checkpointer: extract JD → match (stop early with advice if the match is very low) → research (parallel with matching where possible) → write + critique (max 2 rounds) → interview pack → save to tracker. Stream progress events.

**Done when…:** End-to-end run from a JD URL.

### 4. User profile memory

**Block:** C · 09:30–12:30

**Exactly what to do:** Onboarding parses your resume into the Day 5 schema and stores it; preferences (target roles, locations, tone) go in a store namespaced by user. Every output must trace claims back to the profile; the writer cannot invent experience (validated by checking that bullets reference profile entries).

**Done when…:** Second session uses stored profile.

### 5. Guardrails + tracing

**Block:** C · 09:30–12:30

**Exactly what to do:** Wrap input, tools and output with your Day 19 guardrails; add Langfuse/LangSmith tracing with user/session/version tags (Day 18).

**Done when…:** Traces visible; PII redacted in traces.

### 6. API + UI

**Block:** D · 13:15–15:15

**Exactly what to do:** FastAPI: POST /analyze (start a run, returns run_id), GET /runs/{id} (status + results via polling or SSE), GET /applications (from the MCP tracker). UI: paste JD → live progress → tabs for Match, Company brief, Resume bullets, Cover letter, Interview pack, each with copy/download.

**Done when…:** Full flow works locally in the browser.

### 7. Auth, limits, budgets

**Block:** D · 13:15–15:15

**Exactly what to do:** Simple auth (hosted auth provider or password-protected demo accounts), per-user rate limits, and a per-user daily token budget enforced in the API. A public demo without budgets is how people get surprise bills.

**Done when…:** Budget exceed → friendly error.

### 8. CI/CD

**Block:** D · 13:15–15:15

**Exactly what to do:** GitHub Actions: lint + unit tests + Day 17-style smoke eval (5 JDs with expected properties: no fabricated skills, all must-haves addressed, guardrail tests pass) → build Docker images → deploy on main.

**Done when…:** Green pipeline; a deliberately broken prompt fails CI.

### 9. Deploy

**Block:** D · 13:15–15:15

**Exactly what to do:** Deploy containers to your host with secrets configured; run a smoke test against the live URL. Add a /health endpoint and basic uptime monitoring.

**Done when…:** Live URL works.

### 10. Measure with real use

**Block:** E · 15:15–16:15

**Exactly what to do:** Use it for your own applications for the rest of your search. Track time per tailored application (before vs. after), applications sent, response/interview rate, cost per application. Even small numbers from real use beat big made-up ones.

**Done when…:** Usage table started in README.

### 11. Demo video + portfolio README

**Block:** F · 16:15–17:15

**Exactly what to do:** Record a 2–3 minute video: the problem, a live run, the architecture diagram, one eval/guardrail highlight, and results. Write a portfolio README (or GitHub profile README) linking all 20 projects with a one-line result each. Pin the capstone first.

**Done when…:** Video uploaded; portfolio README live.

### 12. Launch post + interview prep

**Block:** G · 17:15–18:00

**Exactly what to do:** This post links your whole 20-day journey. Rehearse the “walk me through your capstone” answer until it's a crisp 2 minutes.

**Done when…:** Post published; 2-minute pitch rehearsed.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ It's deployed, gated by evals in CI, traced, guarded, and budget-limited: a production checklist, not a demo.

- ★ It reuses your earlier components, proving you build systems, not one-offs.

- ★ Real usage metrics from your own job search.

- ★ A portfolio README connecting all 20 projects into one story.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Time per tailored application | Before (manual) vs. after (Copilot), on your real applications. |
| 2 | Fabrication rate | Claims in drafts not traceable to your profile (target 0). |
| 3 | Cost per application | From traces. |
| 4 | Outcome metrics | Applications sent, responses, interviews, tracked honestly over your search. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Integration hell from copy-pasted code | Refactor components behind clean interfaces with tests first. |
| 2 | Writer embellishes experience | Profile-grounding check: every bullet must map to a profile entry. |
| 3 | Surprise LLM bills from a public demo | Per-user budgets, rate limits, and a hard provider spend limit. |
| 4 | Long runs time out HTTP requests | Background runs + polling/SSE; checkpointer for resumability. |
| 5 | Scope creep | Stick to the 5 flows in SPEC.md; list everything else as future work. |

## 6 · WHAT YOU'LL LEARN

- • Turning components into a product: interfaces, orchestration, state.

- • Deployment fundamentals for agent apps: containers, secrets, health checks, CI/CD.

- • Multi-user concerns: auth, isolation, rate limits, budgets.

- • Grounded generation for personal data (no fabrication).

- • Product storytelling: spec, demo, metrics.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Reduced time to produce a tailored application package (resume bullets, cover letter, company brief, interview prep) from ~[2.5] hours to ~[20] minutes by building and deploying an AI Career Copilot that orchestrates [5] in-house agent components with LangGraph.

**Impact once implemented:** A product people can use today; the same architecture applies to any knowledge-work copilot.

### 2

Shipped a production-style agent app (FastAPI, Postgres checkpointing, Docker, CI with an eval gate, Langfuse tracing, guardrails, per-user budgets) and used it for [X] real applications at ~$[0.XX] per application.

**Impact once implemented:** Demonstrates end-to-end ownership: build, ship, operate, measure.

### 3

Held fabricated claims in generated materials to [0] across [N] runs by grounding every bullet in a structured user profile and enforcing the check in CI.

**Impact once implemented:** Trustworthy generation is what makes personal-data copilots safe to use.

### 4

Integrated [6] previously built components (research, matching, critique, MCP tracker, guardrails, evals) into one system behind clean, tested interfaces.

**Impact once implemented:** Shows you build reusable platforms, not throwaway demos.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. Walk me through your capstone in 2 minutes.

**Strong answer (rewrite in your own words, with your numbers):** Problem: tailoring applications well takes hours, so people send generic ones. My Copilot takes a job posting, matches it to my stored profile, researches the company in parallel, drafts truthful resume bullets and a cover letter refined by a critic loop, builds an interview-prep pack, and logs everything in my job tracker through an MCP server I built. Architecture: a LangGraph orchestrator with a Postgres checkpointer, components from earlier projects behind tested interfaces, guardrails on every boundary, tracing, and a CI eval gate. It's deployed with auth and per-user budgets. Results: about [20] minutes per application instead of [2.5] hours, $[0.XX] each, zero fabricated claims in testing, and I've used it for [X] real applications.

**How to shine:** Practice until it's under 2 minutes. This is often the first question.

### 2. What was the hardest part?

**Strong answer (rewrite in your own words, with your numbers):** [Pick your real answer.] For me it was integration: earlier projects had different assumptions about state and data formats. I fixed it by defining clean interfaces and schemas between components and adding tests at those boundaries before wiring the graph. The second hardest was preventing embellishment: the writer wanted to make me sound better than my experience, so I added a grounding check that maps every bullet to a profile entry, enforced in CI.

**How to shine:** Be specific and honest; interviewers can tell.

### 3. How did you make it production-ready?

**Strong answer (rewrite in your own words, with your numbers):** Reliability: Postgres checkpointing so long runs survive restarts, background runs with progress streaming, health checks. Safety: guardrails on input, tools, output and memory, plus a no-fabrication check. Cost: per-user budgets, rate limits, model tiering, caching. Quality: an eval smoke suite gating every deploy. Operations: tracing with cost and latency dashboards. Each of these was its own project earlier, which is the point of the 20-day progression.

**How to shine:** Map each concern to a mechanism.

### 4. What would you do next with more time?

**Strong answer (rewrite in your own words, with your numbers):** Real user testing with other job seekers; A2A or MCP exposure so other assistants can call the Copilot, as NextRole does; better document rendering (PDF resumes); and a feedback loop where interview outcomes update which stories and skills the Copilot emphasizes. I'd also do a fairness review of any scoring before letting others rely on it.

**How to shine:** Show product sense and responsibility.

### 5. How is your project different from NextRole, which inspired it?

**Strong answer (rewrite in your own words, with your numbers):** NextRole is a polished product with a large architecture. I studied its README to understand its agent split, memory and MCP/A2A exposure. Mine is built from components I wrote and measured myself over 20 days, with an emphasis on evaluation, guardrails and observability, and I use it on my own search. The goal wasn't to out-feature it but to demonstrate I can design, build, ship and operate this class of system.

**How to shine:** Crediting inspiration honestly reflects well on you.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
20 days. 20 agentic AI projects. And the last one is helping me land my next role. 🚀

Over the past 20 days I built:
🔎 Research agents · 📚 RAG systems · 🗄️ Text-to-SQL · 🤖 Multi-agent teams
🔌 My own MCP server · 🌐 A browser agent · 🎙️ A meeting assistant
🧪 An eval harness · 📈 Observability · 🛡️ A security layer

Today they came together as my capstone: an AI Career Copilot.

Paste a job posting → it:
1️⃣ Matches it to my profile and shows gaps
2️⃣ Researches the company
3️⃣ Drafts truthful, tailored resume bullets + a cover letter (a critic agent reviews them)
4️⃣ Builds an interview-prep pack with STAR stories from my real experience
5️⃣ Logs it in my job tracker (via MCP)

Production checklist: deployed ✅ auth + budgets ✅ guardrails ✅ tracing ✅ evals gating every deploy ✅

Real results so far:
• ~[2.5] hours → ~[20] minutes per tailored application
• ~$[0.XX] per application
• 0 fabricated claims (enforced in CI)

All 20 projects + code: [portfolio link]
Demo video: [link]

I'm looking for [Agentic AI Engineer / AI Engineer] roles. If your team is building with agents, I'd love to talk. 🙌

#AgenticAI #AIEngineering #OpenToWork #LangGraph #BuildInPublic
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
