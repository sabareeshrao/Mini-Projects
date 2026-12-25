# DAY 18 · Observability &amp; Cost Optimization for a Multi-Agent System

> Source: [Day 18 · Observability](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 4 · Production &amp; capstone   ·   Difficulty: Intermediate–Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B23` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 17](day-17-eval-harness.md) · [Next →](day-19-guardrails.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Tracing (spans for agents, tools, LLM calls) · OpenTelemetry · token &amp; cost attribution · latency percentiles · failure analysis from traces · model tiering · caching · parallelism · context trimming · proving optimizations didn't hurt quality

### Tech stack
Langfuse (self-hosted via Docker Compose, or cloud) or LangSmith, OpenTelemetry, your Day 11 multi-agent system (LangChain) and Day 13 system (Agent Framework), pandas, matplotlib

### Why this gets interviews
Agents in production are expensive, slow and fail in surprising ways. The engineers companies trust are the ones who can open a trace, find the expensive or failing step, fix it, and prove the fix didn't make quality worse. This project gives you a concrete before/after story with dollars and seconds, which is very persuasive.

### What you'll build
Instrument your Day 11 competitive-intel team (and optionally your Day 13 Agent Framework system via OpenTelemetry) so every run produces a trace: supervisor decisions, each subagent, each tool and LLM call with tokens, cost, latency and errors, tagged with version, user and session. Build a dashboard (cost per run, tokens by agent, p50/p95 latency by step, error and tool-failure rates). Then run an optimization sprint driven by the data (model tiering, caching, parallelism, context trimming) and prove with a quality eval that the savings didn't cost accuracy.

### Architecture (flow)
Agents (LangChain/LangGraph callbacks · Agent Framework OpenTelemetry) → traces/spans → Langfuse (self-hosted) or LangSmith → dashboards: cost/run, tokens by agent, latency p50/p95 by node, error rates ║ export traces → pandas analysis → hotspots → optimizations (tiering, caching, parallel calls, trimmed context) → re-run 20 tasks → compare cost/latency + quality eval (no regression) → alert script (cost/run or error-rate thresholds)

### Base project (from the repo)
[AutoGen notebook: tracking LLM calls &amp; errors with AgentOps (archived framework)  ↗](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_agentops.ipynb)

### Current references
[Langfuse (open-source LLM observability)  ↗](https://github.com/langfuse/langfuse)

[LangSmith observability docs  ↗](https://docs.langchain.com/langsmith/observability)

[Agent Framework observability samples (OpenTelemetry)  ↗](https://github.com/microsoft/agent-framework/tree/main/python/samples/02-agents/observability)

[Arize Phoenix (alternative)  ↗](https://github.com/Arize-ai/phoenix)

[OpenLLMetry (OTel for LLMs)  ↗](https://github.com/traceloop/openllmetry)

[AgentOps  ↗](https://github.com/AgentOps-AI/agentops)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Run Langfuse locally

The Langfuse repo ships a docker-compose.yml for self-hosting; follow its README for the current setup and env vars. Cloud free tier is fine too. LangSmith is an equally good choice: pick one.

**Command / config**

```text
git clone https://github.com/langfuse/langfuse.git
cd langfuse && docker compose up -d
```

### 2. Install SDKs

—

**Command / config**

```text
uv add langfuse opentelemetry-sdk opentelemetry-exporter-otlp pandas matplotlib
```

### 3. Keys

Create a project in the Langfuse UI to get keys.

**Command / config**

```text
LANGFUSE_PUBLIC_KEY=...
LANGFUSE_SECRET_KEY=...
LANGFUSE_HOST=http://localhost:3000
```

### 4. Fix a workload

20 fixed tasks for the Day 11 system (e.g., 20 market/competitor sets). The same 20 run before and after optimization.

**Command / config**

```text
evals/workload.jsonl
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Read the AgentOps notebook + pick your tool

**Block:** A · 08:00–08:30

**Exactly what to do:** The notebook shows the idea: wrap agent runs so every LLM call, tool use and error is recorded with cost. Decide between Langfuse, LangSmith, Phoenix or AgentOps, and write 3 sentences on why (open source/self-host, framework support, cost).

**Done when…:** Decision in README.

### 2. Instrument the LangChain/LangGraph system

**Block:** C · 09:30–12:30

**Exactly what to do:** Attach the Langfuse callback handler (or enable LangSmith tracing) at the top-level invoke so all nested agents and tools appear as child spans. Add metadata: app_version, prompt_version, session_id, user_id, task_id.

**Done when…:** One run shows a full nested trace.

### 3. Instrument the Agent Framework system (OTel)

**Block:** C · 09:30–12:30

**Exactly what to do:** Follow the Agent Framework observability samples to enable OpenTelemetry, and export via OTLP to Langfuse (or Phoenix). Now both frameworks report into one place, which is the real-world situation.

**Done when…:** Day 13 traces visible next to Day 11.

### 4. Baseline run + dashboard

**Block:** C · 09:30–12:30

**Exactly what to do:** Run the 20 tasks. Build dashboard views (or export to pandas and chart): cost per run, tokens by agent, latency p50/p95 by node, error/retry counts, tool failure rate. Screenshot it.

**Done when…:** Baseline numbers + screenshots.

### 5. Find the hotspots

**Block:** C · 09:30–12:30

**Exactly what to do:** Export traces and rank steps by total cost and by latency. Typical findings: one subagent using the big model for simple summarization, repeated identical searches, sequential calls that could be parallel, prompts carrying full transcripts.

**Done when…:** Top 5 hotspots listed with evidence.

### 6. Optimization 1: model tiering

**Block:** D · 13:15–15:15

**Exactly what to do:** Move simple steps (summaries, classification, extraction) to a cheaper model; keep the supervisor/writer on the strong one. Make the model per role a config value.

**Done when…:** Change committed with config.

### 7. Optimization 2: caching

**Block:** D · 13:15–15:15

**Exactly what to do:** Cache search/fetch results by normalized query (TTL ~1 day). Keep long static instructions at the start of prompts so provider-side prompt caching can apply where your provider supports it.

**Done when…:** Cache hit rate logged.

### 8. Optimization 3: parallelism + context trimming

**Block:** D · 13:15–15:15

**Exactly what to do:** Make independent subagent calls run in parallel; cap summaries passed between agents; drop raw tool outputs from the supervisor's context.

**Done when…:** Traces show parallel spans.

### 9. Alerts

**Block:** D · 13:15–15:15

**Exactly what to do:** A small scheduled script queries recent traces through your tool's API and flags runs over a cost threshold, error-rate spikes, or p95 latency regressions (print or send to a webhook).

**Done when…:** Alert fires on a synthetic expensive run.

### 10. After run + quality check

**Block:** E · 15:15–16:15

**Exactly what to do:** Re-run the same 20 tasks. Compare cost/run, p50/p95 latency, and quality with your Day 11 coverage checklist and spot-checked accuracy (or a Day 17-style judge). An optimization that reduces quality isn't an optimization; report it honestly if one did.

**Done when…:** Before/after table in README.

### 11. Failure analysis

**Block:** E · 15:15–16:15

**Exactly what to do:** Pull all failed or retried spans, group them by error type or tool, and write the top 3 failure modes with fixes.

**Done when…:** Failure table in README.

### 12. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: dashboard screenshots, hotspot analysis, before/after table (cost, latency, quality), alert logic, and a short “observability checklist for agents”.

**Done when…:** Repo public + pinned.

### 13. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A before/after table in dollars and seconds, with quality held constant.

- ★ Two frameworks (LangChain + Agent Framework) reporting into one tracing backend via OpenTelemetry.

- ★ Hotspot analysis from traces instead of guesswork.

- ★ Alerting on cost and latency, which is what on-call teams actually need.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Cost per run | Average over 20 tasks, before vs. after. |
| 2 | Latency p50 / p95 | End-to-end and per node. |
| 3 | Quality held constant | Coverage + accuracy (or judge score), before vs. after. |
| 4 | Cache hit rate &amp; error rate | From traces. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Traces are disconnected fragments | Pass the callback/handler at the top-level call; propagate context. |
| 2 | Optimizing without a fixed workload | Same 20 tasks before and after, or the comparison is meaningless. |
| 3 | Cheaper model silently lowers quality | Always re-run the quality eval; report regressions. |
| 4 | Sensitive data stored in traces | Mask PII in traces (Day 19); set retention policies. |
| 5 | Stale cache answers | TTL + include date-sensitive parameters in the cache key. |

## 6 · WHAT YOU'LL LEARN

- • Tracing concepts: traces, spans, attributes, and OpenTelemetry.

- • Cost and latency attribution in multi-agent systems.

- • Data-driven optimization: tiering, caching, parallelism, context trimming.

- • Guarding quality while optimizing (eval-backed changes).

- • Operating agents: dashboards, alerts, failure analysis.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Cut cost per run by [58]% (from $[0.31] to $[0.13]) and p95 latency by [41]% for a multi-agent system with no loss in report coverage, by tracing every agent/tool/LLM span in Langfuse and applying model tiering, result caching and parallel delegation.

**Impact once implemented:** At 10,000 runs a month, that's real savings, and faster answers for users.

### 2

Unified tracing for LangChain and Microsoft Agent Framework agents via OpenTelemetry into a single self-hosted Langfuse instance, with dashboards for cost, latency and error rates.

**Impact once implemented:** One pane of glass for heterogeneous agent stacks, which is the reality in most companies.

### 3

Reduced tool-failure retries by [X]% by grouping failed spans by error type and fixing the top 3 failure modes.

**Impact once implemented:** Fewer retries means lower cost and more predictable latency.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. What do you monitor for an agent in production?

**Strong answer (rewrite in your own words, with your numbers):** Four groups. Cost: tokens and dollars per run, broken down by agent and model. Latency: p50/p95 end to end and per step. Reliability: error rates, retries, tool failures, loop or budget hits. Quality: eval scores on sampled traffic, user feedback, escalation rate. All of it tagged by app and prompt version so I can tie a change to its effect. In my project, tracing showed [one subagent] was [X]% of cost, which made the fix obvious.

**How to shine:** Have the four groups ready; then give your example.

### 2. How did you reduce cost without hurting quality?

**Strong answer (rewrite in your own words, with your numbers):** Data first: I ranked spans by cost and latency over a fixed 20-task workload. Then three changes: cheaper models for simple roles like summarizing, caching repeated searches, and parallel plus trimmed context between agents. I re-ran the same 20 tasks and checked quality (coverage and spot-checked accuracy) to confirm no regression. Cost dropped [58]% and p95 latency [41]%.

**How to shine:** Emphasize fixed workload + quality check.

### 3. What is OpenTelemetry and why use it for agents?

**Strong answer (rewrite in your own words, with your numbers):** OpenTelemetry is a vendor-neutral standard for traces, metrics and logs. Using it means instrumentation isn't locked to one backend: my Agent Framework agents emit OTel spans that I can send to Langfuse, Phoenix or a company's existing observability stack. In multi-framework environments that's what lets you see one end-to-end trace.

**How to shine:** Vendor-neutral is the key phrase.

### 4. A user reports “the agent was super slow yesterday”. How do you investigate?

**Strong answer (rewrite in your own words, with your numbers):** Filter traces by that user or session and time window, open the slow runs, and look at the span waterfall: was it one slow tool (an external API), extra loop iterations, a long queue, or a provider latency spike? Compare with the p95 baseline for that version. Then fix the cause, or add a timeout or fallback, and add an alert so we see it before users do next time.

**How to shine:** Walking through a concrete investigation shows on-call readiness.

### 5. How do you avoid leaking sensitive data into your observability tool?

**Strong answer (rewrite in your own words, with your numbers):** Mask or redact PII before it's logged (I reuse the Day 19 guardrail layer), restrict access to the tracing backend, set retention periods, and for highly sensitive deployments, self-host it, which is one reason I chose self-hosted Langfuse.

**How to shine:** Linking projects together shows system thinking.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
My multi-agent system was costing $[0.31] per run. I didn't guess why; I traced it. 🔬

Today I instrumented every agent, tool call and LLM call (Langfuse + OpenTelemetry) and ran the same [20] tasks before and after optimizing.

What the traces showed:
💸 One summarizer agent was using the most expensive model for simple work
🔁 The same searches were running again and again
🐢 Independent agents were running one after another

Fixes:
→ Model tiering (cheap model for simple roles)
→ Caching search results
→ Parallel delegation + shorter context between agents

Results on the same 20 tasks:
• Cost per run: $[0.31] → $[0.13] (−[58]%)
• p95 latency: −[41]%
• Report coverage: unchanged ✅ (I re-ran the quality checks, because an optimization that hurts quality isn't one)

Bonus: LangChain agents and Microsoft Agent Framework agents now report into the same dashboard via OpenTelemetry.

Code + dashboards: [GitHub link]

#LLMOps #Observability #AgenticAI #OpenTelemetry #AIEngineering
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
