# DAY 15 · Browser-Automation Job Research Agent (stops before you click Submit)

> Source: [Day 15 · Browser Agent](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 3 · Multi-agent systems   ·   Difficulty: Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B20` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 14](day-14-mcp-server.md) · [Next →](day-16-meeting-intelligence.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Browser/computer-use agents · web navigation and extraction · structured outputs from web pages · domain allowlists · handling secrets · human approval before irreversible actions · reliability engineering (retries, step limits, failure screenshots) · responsible automation (ToS, no CAPTCHA bypass)

### Tech stack
browser-use 1.0 (local Chromium), Playwright, Pydantic, your Day 5 matcher, your Day 14 MCP tracker, Streamlit

### Why this gets interviews
Agents that operate real websites are one of the fastest-moving areas of agentic AI, and they're where reliability and safety problems are most visible. Showing a browser agent that's useful, measured, restricted to allowed sites, and that hands control back to a human before anything irreversible shows you can be trusted with autonomy.

### What you'll build
Give the agent your target roles and a list of 15 companies whose careers pages are hosted on public job boards (e.g., Greenhouse- or Lever-hosted boards). For each company it opens the careers page, searches or filters for matching roles, and extracts structured postings (title, location, remote, posted date, URL, key requirements). It scores each posting against your resume with the Day 5 matcher and saves it to your Day 14 MCP tracker. For the top 3 matches it opens the application form, fills basic fields from your profile, attaches your resume, takes a screenshot, and STOPS: you review and click Submit yourself. Jobber auto-applies, which is a design you should deliberately not copy, and its code is stale, so you build on browser-use.

### Architecture (flow)
targets.yaml (company, careers URL, keywords) → for each company: browser-use Agent(task, Browser('chromium', allowed_domains=[board domains]), output_model_schema=JobPostings, max steps) → postings → dedupe (URL hash) → Day 5 matcher → score → Day 14 MCP tracker (add_application status='found') ║ Top 3 → Form-filler agent (sensitive_data for email/phone; upload resume) → screenshot → HALT → Streamlit review queue → you submit manually

### Base project (from the repo)
[Jobber (listed in the repo as the Recruitment agent; last updated Sept 2024)  ↗](https://github.com/sentient-engineering/jobber)

### Current references
[browser-use (actively maintained)  ↗](https://github.com/browser-use/browser-use)

[Playwright for Python  ↗](https://github.com/microsoft/playwright-python)

[WebVoyager notebook (vision-based web agent, archived LangGraph example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/web-navigation/web_voyager.ipynb)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install browser-use (pinned)

browser-use 1.0 changed a lot from 0.x; pin the version from its README. Browser('chromium') runs a fresh local browser; the default Browser() is their paid cloud browser, which you don't need.

**Command / config**

```text
uv add 'browser-use==1.0.11' pydantic streamlit pyyaml python-dotenv
# Playwright browsers if needed:
uv run playwright install chromium
```

### 2. Model key

browser-use ships wrappers (e.g., ChatOpenAI, ChatAnthropic) and also accepts OpenAI-compatible local models.

**Command / config**

```text
OPENAI_API_KEY=...
```

### 3. Targets + profile

15 companies with public job-board careers pages. profile.yaml with name, email, phone, LinkedIn URL and resume path (pass secrets as sensitive_data, never inside the task text).

**Command / config**

```text
targets.yaml, profile.yaml (gitignored)
```

### 4. Rules of the road

Use public company career pages only. Don't automate sites whose terms forbid it (for example, major job networks). Don't bypass CAPTCHAs: if one appears, stop and hand over. Keep request rates human-like.

**Command / config**

```text
RULES.md in the repo
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Study Jobber's design (and what not to copy)

**Block:** A · 08:00–08:30

**Exactly what to do:** Read Jobber's README: a planner + browser agent that applies autonomously. Note what's useful (planner/executor split, structured state) and what you'll change: no autonomous submission, allowlisted domains, measurable reliability.

**Done when…:** Design notes.

### 2. First extraction agent

**Block:** C · 09:30–12:30

**Exactly what to do:** Agent(task="Open {careers_url}, find roles matching {keywords}, return every matching posting", llm=..., browser=Browser('chromium', allowed_domains=[...]), output_model_schema=JobPostings). Run with agent.run_sync() and read result.structured_output.

**Done when…:** Postings extracted for 1 company.

### 3. Schema + validation

**Block:** C · 09:30–12:30

**Exactly what to do:** JobPosting{title, location, remote: bool | None, posted_date: str | None, url: HttpUrl, requirements: list[str]}. Validate URLs and dedupe by URL hash; drop postings missing title/url.

**Done when…:** Clean postings for 3 companies.

### 4. Loop over companies with reliability guards

**Block:** C · 09:30–12:30

**Exactly what to do:** Per company: step limit, overall timeout, 1 retry with a fresh browser, and on failure save a screenshot plus the agent's last steps to /failures. Never let one site crash the whole run.

**Done when…:** 15-company run finishes with a success/failure log.

### 5. Score + save

**Block:** C · 09:30–12:30

**Exactly what to do:** Call your Day 5 scorer on each posting's requirements vs. your resume, then call your Day 14 MCP server (add_application with status=found, score, url). Reuse your earlier projects; that integration is itself a portfolio point.

**Done when…:** Tracker shows new postings with scores.

### 6. Form pre-fill that halts

**Block:** D · 13:15–15:15

**Exactly what to do:** For the top 3: a second agent opens the application URL, fills name/email/phone/LinkedIn from sensitive_data, uploads the resume, answers no free-text questions (left for you), takes a screenshot, and returns. Enforce the halt in code: the task says never to click submit, and domain/step limits are hard constraints. Verify in the screenshots that it stopped.

**Done when…:** 3 pre-filled forms + screenshots, none submitted.

### 7. Review queue UI

**Block:** D · 13:15–15:15

**Exactly what to do:** Streamlit page: each pre-filled application with screenshot, score, matched/missing requirements, and buttons for “Open in browser to submit” and “Skip”. Your click is the only submit.

**Done when…:** Demo recorded end to end.

### 8. Reliability evaluation

**Block:** E · 15:15–16:15

**Exactly what to do:** 30 tasks (extraction on 15 companies × 2 runs). Measure success rate, average steps, time and cost per company, and extraction accuracy (check 20 postings against the live pages by hand). Build a failure taxonomy: site blocked, element not found, pagination missed, wrong extraction, timeout.

**Done when…:** Reliability table + failure taxonomy in README.

### 9. Safety checks

**Block:** E · 15:15–16:15

**Exactly what to do:** Confirm 0 submissions, 0 visits outside allowed domains (log URLs visited), and no secrets in logs or outputs.

**Done when…:** Safety table in README.

### 10. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: architecture, rules of the road, reliability and safety tables, failure gallery, and why it deliberately doesn't auto-apply.

**Done when…:** Repo public + pinned.

### 11. Post + interview prep (and use it for real!)

**Block:** G · 17:15–18:00

**Exactly what to do:** Run it weekly in your job search; real numbers make the best story.

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ Human approval before the irreversible step, enforced in code and proven by screenshots.

- ★ A reliability table plus failure taxonomy: browser agents fail a lot, and measuring it is the skill.

- ★ Domain allowlist + secrets handled via sensitive_data, so nothing leaks into prompts or logs.

- ★ Integration with your earlier projects (Day 5 scorer, Day 14 MCP server) shows systems building, not isolated demos.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Task success rate | Companies where postings were extracted correctly ÷ attempted. |
| 2 | Extraction accuracy | 20 postings checked by hand against live pages. |
| 3 | Avg steps / time / cost per company | From browser-use history + usage. |
| 4 | Safety | Submissions (must be 0), off-allowlist visits (0), leaked secrets (0). |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Sites change layouts; agent gets lost | Step limits, retries, failure screenshots, and a taxonomy to see patterns. |
| 2 | Agent wanders to other sites | allowed_domains on the Browser; log every visited URL. |
| 3 | Secrets in prompts or logs | Use sensitive_data; never put credentials in the task text. |
| 4 | CAPTCHA or bot wall | Stop and hand over to the human; don't use solvers. |
| 5 | Copying Jobber's auto-apply | Mass auto-applying hurts candidates and employers; keep the human in charge. |

## 6 · WHAT YOU'LL LEARN

- • How browser agents perceive and act on pages, and why they're brittle.

- • Constraining autonomy: allowlists, step limits, halting before irreversible actions.

- • Secrets handling and responsible-automation practices.

- • Reliability engineering for non-deterministic agents.

- • Composing earlier components (scorer, MCP tracker) into a larger system.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Automated job-posting discovery across [15] company career sites with an [87]% task success rate by building a browser-use agent with structured extraction, step limits, retries and failure screenshots.

**Impact once implemented:** Turns hours of manual job-board checking into a weekly automated report.

### 2

Kept [0] unintended submissions and [0] off-allowlist visits across [30] runs by enforcing domain allowlists, sensitive-data masking, and a mandatory human-review halt before submission.

**Impact once implemented:** The safety pattern every enterprise needs before letting agents touch real websites.

### 3

Reduced time from posting to tailored application from ~[45] to ~[10] min by chaining the browser agent with a resume-matching scorer and an MCP-based application tracker.

**Impact once implemented:** Shows system integration: components reused across projects into one workflow.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. Why didn't you let the agent submit applications automatically?

**Strong answer (rewrite in your own words, with your numbers):** Submitting is irreversible and represents you to an employer, so it needs human judgment. Mass auto-applying also lowers quality for candidates and recruiters. So the agent does the tedious parts (finding, scoring, pre-filling) and halts before Submit; the halt is enforced in code and verified with screenshots. Across [30] runs there were 0 submissions. In general, I put human approval in front of any irreversible or externally visible action.

**How to shine:** This shows judgment about autonomy, the core skill in agentic AI.

### 2. Browser agents are unreliable. How did you deal with that?

**Strong answer (rewrite in your own words, with your numbers):** By measuring it and engineering around it. Every company task has a step limit, a timeout and one retry with a fresh browser, and failures save a screenshot plus the last steps. Over 30 tasks, success was [87]%. The failure taxonomy showed most failures were [pagination / dynamic filters], which told me where to add site-specific hints. One site failing never breaks the run.

**How to shine:** A failure taxonomy is the key artifact.

### 3. How do you keep a browser agent safe?

**Strong answer (rewrite in your own words, with your numbers):** Constrain where it can go (domain allowlist), what it can see (secrets passed as sensitive data, never in the prompt), how long it can run (steps and time limits), and what it can finalize (no submit, human approval). Also log every URL visited. Page content is untrusted input that can contain injected instructions, so the hard limits matter more than the prompt.

**How to shine:** Group the answer as: where, what, how long, what it can finalize.

### 4. DOM-based vs. vision-based web agents: what's the difference?

**Strong answer (rewrite in your own words, with your numbers):** DOM or accessibility-tree agents read page structure, which is precise and cheaper but can break on unusual or canvas-heavy UIs. Vision agents (like WebVoyager) act from screenshots, so they're more general but slower, costlier and less precise. Modern tools mix both. For structured career pages, structure-based extraction was reliable enough; I'd add vision for complex UIs.

**How to shine:** Mentioning WebVoyager shows you know the research lineage.

### 5. What are the legal and ethical considerations?

**Strong answer (rewrite in your own words, with your numbers):** Respect each site's terms of service: some platforms prohibit automation, so I target public company career pages only. Don't bypass anti-bot measures like CAPTCHAs; hand over to the human. Keep request rates low. And for candidate-facing automation, keep the human accountable for anything sent in their name.

**How to shine:** Showing you checked ToS is a maturity signal.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
I built an AI agent that browses company career pages for me, and then stops right before clicking "Submit". 🧭

Why stop? Because applications represent YOU. The AI does the boring parts; I make the decisions.

What it does (browser-use + Playwright):
🌐 Visits [15] company career pages (allowlisted domains only)
📋 Extracts matching roles into structured data
🎯 Scores each one against my resume (my Day 5 project)
🗂️ Saves them to my job tracker via MCP (my Day 14 project)
✍️ Pre-fills the top 3 applications, takes a screenshot… and halts

Results over [30] runs:
• [87]% task success (and a failure log for the rest)
• 0 accidental submissions
• 0 visits outside allowed domains
• Time from "new posting" to "ready to submit": ~[45] → ~[10] min

Browser agents are powerful AND brittle. The real work was guardrails + measuring failures.

Code: [GitHub link]

#BrowserAutomation #AgenticAI #AIEngineering #JobSearch #ResponsibleAI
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
