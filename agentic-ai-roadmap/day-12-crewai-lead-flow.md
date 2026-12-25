# DAY 12 · CrewAI Sales Lead-Scoring Flow with Human Review

> Source: [Day 12 · CrewAI Lead Flow](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 3 · Multi-agent systems   ·   Difficulty: Intermediate   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B17` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 11](day-11-multi-agent-team.md) · [Next →](day-13-debate-fact-check.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Role-based crews · CrewAI Flows (event-driven, typed state, routers) · YAML-configured agents &amp; tasks · structured task outputs · human review step · business-process automation · CrewAI vs. LangGraph trade-offs

### Tech stack
CrewAI (Flows + Crews), crewai-tools, a web-search tool, Pydantic, pandas, Streamlit (review UI)

### Why this gets interviews
Many companies hiring “AI engineers” really want business-process automation: sales, marketing and ops workflows that save hours every week. CrewAI is popular in that world, and Flows are its production-grade pattern. Knowing a second framework well, and being able to say when you'd pick it over LangGraph, makes you more hireable.

### What you'll build
Input: a CSV of 50 inbound leads (company, website, contact role, form message). The Flow enriches each lead with company-level research, scores it against an Ideal Customer Profile (ICP) rubric with structured reasoning, and routes it: hot (≥ 80) → personalized email draft; warm (50–79) → nurture-sequence tag; cold (&lt; 50) → logged with the reason. The top leads go to a human review step where you approve, edit or send back with feedback (the crew rewrites). Output: a scored CSV, email drafts, and a run report with cost per lead. Upgrades over the example: current CrewAI version, a written ICP rubric, structured outputs everywhere, a routing step, a web review UI, and agreement with human scoring measured.

### Architecture (flow)
Flow state (Pydantic: leads, scores, drafts, feedback) → @start load_leads (CSV) → for each lead: Enrichment Crew (Researcher → company summary: industry, size signals, tech stack hints, recent news) → Scoring Crew (Analyst → LeadScore{score, tier, reasons[], risks[]} via output_pydantic) → @router by tier → hot: Email Crew (Writer → draft) │ warm: tag │ cold: log → Human review (approve / edit / feedback → rewrite) → save CSV + report

### Base project (from the repo)
[CrewAI example: lead-score-flow (linked from the repo)  ↗](https://github.com/crewAIInc/crewAI-examples/tree/main/flows/lead-score-flow)

### Current references
[CrewAI Flows docs  ↗](https://docs.crewai.com/concepts/flows)

[CrewAI framework  ↗](https://github.com/crewAIInc/crewAI)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install CrewAI

The example pins an older crewai release; build on the current one. Python version limits are listed in the CrewAI README.

**Command / config**

```text
uv tool install crewai
crewai create flow lead_scoring
cd lead_scoring && crewai install
```

### 2. Search tool key

The example uses SerperDevTool (SERPER_API_KEY). Or write a small custom tool around Tavily from Day 1.

**Command / config**

```text
OPENAI_API_KEY=...
SERPER_API_KEY=...   # or TAVILY_API_KEY
```

### 3. Create synthetic leads

50 leads with realistic but fictional contacts at real or fictional companies. Research companies, not private individuals; don't scrape people's personal profiles.

**Command / config**

```text
data/leads.csv  # company, website, contact_role, message
```

### 4. Read the example

Open the lead-score-flow folder: see how main.py defines the Flow, and how crews keep agents/tasks in config/agents.yaml and tasks.yaml.

**Command / config**

```text
git clone https://github.com/crewAIInc/crewAI-examples.git
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Write the ICP rubric

**Block:** A · 08:00–08:30

**Exactly what to do:** A 100-point rubric: industry fit (25), company size (20), role seniority/buying power (20), stated need or urgency in the message (20), tech/fit signals (15). Define what full, half and zero points look like for each. Score 30 leads yourself first; that's your ground truth.

**Done when…:** rubric.md + evals/human_scores.csv.

### 2. Typed Flow state

**Block:** C · 09:30–12:30

**Exactly what to do:** class LeadState(BaseModel): leads, results: dict[id → LeadResult], feedback. Flows pass this state between steps; typed state catches bugs early.

**Done when…:** Flow runs @start and prints loaded leads.

### 3. Enrichment crew

**Block:** C · 09:30–12:30

**Exactly what to do:** Researcher agent (role, goal, backstory in agents.yaml) with a search tool; task: produce CompanyProfile via output_pydantic. Limit tool use per lead (max_iter on the agent) to control cost.

**Done when…:** Profiles for 5 leads look right.

### 4. Scoring crew

**Block:** C · 09:30–12:30

**Exactly what to do:** Analyst agent with the rubric in its task description. Output LeadScore{score, tier, criterion_scores, reasons, risks}. Ask it to cite profile facts for each criterion.

**Done when…:** Scores for 10 leads, each with reasons.

### 5. Router + email crew

**Block:** C · 09:30–12:30

**Exactly what to do:** Use @router to return "hot" / "warm" / "cold" based on the score, and @listen("hot") to trigger the email crew: a Writer agent drafts a 120-word email referencing one specific fact from the profile. Ban fake familiarity (“I loved your recent post”) unless it's in the data.

**Done when…:** Drafts for hot leads in /out.

### 6. Concurrency + cost

**Block:** C · 09:30–12:30

**Exactly what to do:** Process leads in batches (e.g., 5 at a time) and record tokens per lead from CrewAI's usage metrics. Write cost per lead into the run report.

**Done when…:** 50 leads processed; cost recorded.

### 7. Human review step

**Block:** D · 13:15–15:15

**Exactly what to do:** Current CrewAI Flows have a @human_feedback decorator (CrewAI 1.8.0+) that pauses the flow, collects feedback, and can route to outcomes; check the Flows docs page for its exact parameters. Use it to review the top leads: approve, edit, or give feedback that triggers a rewrite of that lead's email. Fallback if your version differs: a terminal prompt like the original example, or a small Streamlit page that writes decisions to a JSON file the Flow reads.

**Done when…:** Approve, edit and feedback paths demonstrated.

### 8. Outputs

**Block:** D · 13:15–15:15

**Exactly what to do:** scored_leads.csv (all fields + tier + reasons), emails/{lead}.md, and run_report.md (counts per tier, cost, time, top reasons hot leads were hot).

**Done when…:** Files in /samples.

### 9. Agreement with human scoring

**Block:** E · 15:15–16:15

**Exactly what to do:** Compare agent vs. your scores on the 30 labeled leads: mean absolute difference, tier agreement %, and Spearman correlation. Read the biggest disagreements; fix the rubric or prompt, re-run once, and report both runs.

**Done when…:** Agreement table in README.

### 10. Email quality check

**Block:** E · 15:15–16:15

**Exactly what to do:** Rate 10 drafts 1–5 on relevance, specificity and tone; count any hallucinated personal claims (target 0).

**Done when…:** Ratings recorded.

### 11. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: Flow diagram (CrewAI can plot flows; or draw it), rubric, agreement results, cost per lead, CrewAI vs. LangGraph notes from your experience.

**Done when…:** Repo public + pinned.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A written ICP rubric plus measured agreement with human scoring.

- ★ Cost per lead and time per batch: business people think in unit costs.

- ★ Responsible enrichment: company-level research only, no personal profiling.

- ★ A personal CrewAI vs. LangGraph comparison after building in both.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Tier agreement with human | % of 30 leads where agent tier = your tier. |
| 2 | Mean absolute score difference | Agent vs. human on the 100-point scale. |
| 3 | Cost per lead / time per 50 leads | From usage metrics + wall clock. |
| 4 | Email quality | Mean 1–5 rating; hallucinated personal claims (target 0). |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Old example pins an old crewai version | Build on the current version; check the docs if decorators changed. |
| 2 | Agents loop on search | Set max_iter and tool limits; give precise task descriptions. |
| 3 | Scores drift from the rubric | Put the rubric in the task, ask for per-criterion scores, compare to human labels. |
| 4 | Emails invent personal details | Only reference facts from the profile; check for invented specifics. |
| 5 | Scraping individuals' data | Company-level enrichment only; it's both an ethical and a legal (privacy) issue. |

## 6 · WHAT YOU'LL LEARN

- • CrewAI's model: agents (role/goal/backstory), tasks, crews, and Flows for control.

- • Event-driven flows with typed state and routers.

- • Turning a business process into an agent workflow with a measurable rubric.

- • Human review loops in business automation.

- • Framework trade-offs from hands-on experience.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Automated inbound lead qualification for [50] leads in [X] min at ~$[0.0X] per lead by building a CrewAI Flow that enriches companies, scores them against a 100-point ICP rubric, and drafts personalized emails for hot leads.

**Impact once implemented:** Sales reps spend time on the right leads instead of researching every form fill.

### 2

Reached [83]% tier agreement and a mean absolute difference of [7] points against human scoring on [30] labeled leads by enforcing per-criterion structured scoring and iterating on the rubric.

**Impact once implemented:** Shows the automation makes decisions sales leaders can trust.

### 3

Added a human review step with approve / edit / feedback-rewrite paths, keeping a person in control of all outbound emails.

**Impact once implemented:** Protects brand and deliverability, which most sales teams insist on.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. CrewAI vs. LangGraph: when would you choose each?

**Strong answer (rewrite in your own words, with your numbers):** CrewAI is fastest when the work maps naturally to roles and tasks, like a researcher, analyst and writer, and when business stakeholders benefit from reading YAML role definitions. Flows give it the control layer it used to lack: typed state, routing, events. LangGraph gives finer control over state, interrupts, persistence and complex loops, which I preferred for the support agent with approvals. Having built both, I'd pick CrewAI for business-process automation with clear roles and LangGraph when I need precise control flow and durable human-in-the-loop.

**How to shine:** Opinions grounded in your own builds are far more convincing.

### 2. How did you know the scores were any good?

**Strong answer (rewrite in your own words, with your numbers):** I wrote an explicit 100-point rubric and scored 30 leads myself before running the agent. Then I measured tier agreement ([83]%), mean absolute difference ([7] points) and rank correlation. The biggest disagreements came from [e.g., vague messages where urgency was ambiguous], so I tightened that criterion's definition and re-ran.

**How to shine:** Show the iteration: measure, find disagreements, fix, re-measure.

### 3. Why a Flow instead of one big crew?

**Strong answer (rewrite in your own words, with your numbers):** A crew is great for a collaborative task, but the overall process here is deterministic: load, enrich, score, branch on score, review. Putting that in a Flow means the branching logic is code, not something an agent might skip, and state is typed and inspectable. Crews do the parts that need judgment.

**How to shine:** Same principle as Day 4: control where it matters, autonomy where it helps.

### 4. What are the ethics and compliance concerns of AI lead enrichment?

**Strong answer (rewrite in your own words, with your numbers):** Privacy laws like GDPR apply to personal data, so I enrich companies, not individuals, and avoid scraping personal profiles. Outbound emails need human approval and must follow anti-spam rules (opt-outs, honest sender identity). And emails must not fabricate familiarity; I check drafts for invented personal claims.

**How to shine:** Mention GDPR by name; it's expected in many companies.

### 5. How would you deploy this for a real sales team?

**Strong answer (rewrite in your own words, with your numbers):** Trigger the Flow from the CRM when a new lead arrives (webhook), write scores and drafts back to CRM fields, and put the review step inside the tool reps already use. I'd track conversion rate by tier over time; that's the real validation of the rubric, and it gives data to recalibrate it.

**How to shine:** Closing the loop with conversion data shows business thinking.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
I automated the most tedious part of sales: figuring out which leads are worth calling. 📈

Today's build: a CrewAI Flow that:
🔎 Researches each inbound lead's company
🧮 Scores it 0–100 against a written Ideal Customer Profile rubric (with reasons for every point)
🔀 Routes: hot → personalized email draft, warm → nurture, cold → logged with why
🙋 Puts every email in front of a human before it goes anywhere

Results on [50] leads:
• ~$[0.0X] and ~[X] seconds per lead
• [83]% tier agreement with my own manual scoring on [30] leads
• 0 made-up personal details in email drafts (I checked)

Biggest lesson: write the rubric BEFORE building the agent. Without one, "lead quality" is just vibes, and so is your AI.

Also: having built in both CrewAI and LangGraph now, I'd pick CrewAI for role-based business workflows and LangGraph for complex control flow. Both are worth knowing.

Code: [GitHub link]

#CrewAI #SalesAutomation #AgenticAI #AIEngineering #RevOps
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
