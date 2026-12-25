# DAY 05 · Resume ↔ Job Description Matcher: Structured Extraction with Validation &amp; Retries

> Source: [Day 05 · Resume Matcher](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 1 · Foundations   ·   Difficulty: Intermediate   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B10` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 04](day-04-text-to-sql.md) · [Next →](day-06-reflexion-writer.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Structured output · Pydantic validation · retry-on-validation-error · document parsing · what to compute in code vs. ask the model · evidence-grounded scoring · bias testing · batch processing &amp; cost tracking

### Tech stack
Python, Pydantic v2, instructor (or LangChain structured output), pypdf, python-docx, rapidfuzz, pandas, Streamlit

### Why this gets interviews
Turning messy documents into reliable structured data is the most common “boring but valuable” LLM job inside companies: invoices, contracts, claims, resumes. Interviewers want to hear about schemas, validation, retries, what you compute in code vs. ask the model, and how you checked accuracy. And since you're job-hunting, you'll use this tool yourself, which makes a great story.

### What you'll build
Upload a JD and 20–50 resumes (PDF/DOCX). Get a structured profile per resume, a must-have / nice-to-have breakdown of the JD, an explainable match score with evidence quotes, a gap list, and truthful bullet-rewrite suggestions. Upgrades over the repo version: strict schemas with validators, automatic retries when output fails validation, years of experience computed in code, normalized skills, anonymized scoring with a fairness test, batch mode with cost tracking, and field-level accuracy measured on hand-labeled data.

### Architecture (flow)
Files → text extraction (pypdf / python-docx; flag scanned PDFs) → contact info split off (never sent to the scorer) → LLM extraction → Pydantic Candidate (validators: dates parse, end ≥ start, skills cleaned) → ValidationError? → re-ask with the error text (max 3) → skill normalizer (alias map + fuzzy match) ║ JD → JobSpec (must_have, nice_to_have, min_years) ║ Scorer: deterministic coverage + years (code) + LLM rubric with evidence quotes (each quote must be an exact substring of the resume) → Scorecard → CSV + Streamlit

### Base project (from the repo)
[Repo agent: 09-resume-parser-agent  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/09-resume-parser-agent)

[LangGraph “extraction with retries” notebook (archived example)  ↗](https://github.com/langchain-ai/langgraph/blob/main/examples/extraction/retries.ipynb)

### Current references
[Structured output (current LangChain docs)  ↗](https://docs.langchain.com/oss/python/langchain/structured-output)

[instructor (validated structured outputs)  ↗](https://github.com/567-labs/instructor)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install packages

—

**Command / config**

```text
uv add pydantic instructor openai pypdf python-docx rapidfuzz pandas scipy streamlit python-dotenv
```

### 2. Get data responsibly

Use your own resume, a few friends' resumes (with permission), and 20–40 synthetic resumes you generate with an LLM across seniority levels and formats. Don't scrape real people's resumes. Pick 2 real JDs for roles you actually want.

**Command / config**

```text
mkdir -p data/resumes data/jds evals
```

### 3. Run the repo baseline

Run 09-resume-parser-agent on 3 resumes and save its JSON output, so you can show what “unvalidated extraction” gets wrong.

**Command / config**

```text
cd 500-AI-Agents-Projects/agents/09-resume-parser-agent && pip install -r requirements.txt && python agent.py
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Design the schemas first

**Block:** A · 08:00–08:30

**Exactly what to do:** Candidate: summary, skills: list[str], experience: list[Role{title, company, start: date, end: date | None, bullets}], education, certifications. Keep contact info in a separate model. JobSpec: title, must_have, nice_to_have, min_years, responsibilities. Write Field(description=...) for every field; descriptions act as instructions to the model.

**Done when…:** schemas.py reviewed; sample JSON validates.

### 2. Text extraction

**Block:** C · 09:30–12:30

**Exactly what to do:** pypdf for PDFs (page.extract_text()) and python-docx for DOCX. If a PDF yields almost no text, flag it as scanned instead of guessing. Normalize whitespace and bullet characters.

**Done when…:** All files in data/ extract or are flagged.

### 3. Validators

**Block:** C · 09:30–12:30

**Exactly what to do:** @field_validator to parse dates (“Present” → None, “Mar 2022” → date) and to trim/dedupe skills; @model_validator so end ≥ start. Every rule you add here is a hallucination you won't ship.

**Done when…:** Unit tests for 10 date formats pass.

### 4. Extraction with automatic retries

**Block:** C · 09:30–12:30

**Exactly what to do:** With instructor: client = instructor.from_openai(OpenAI()) (newer versions also offer from_provider), then client.chat.completions.create(model=..., response_model=Candidate, max_retries=3, messages=[...]). On a ValidationError, instructor re-asks with the error text. Log the retry count per file; it's a metric. (LangChain alternative: with_structured_output + your own retry loop, as in the archived notebook.)

**Done when…:** Retry counts logged for every resume.

### 5. Compute in code, not in the model

**Block:** C · 09:30–12:30

**Exactly what to do:** Years of experience = merge overlapping date ranges, then sum durations. Skill coverage = |must_have ∩ candidate skills| ÷ |must_have| after normalization. Never ask an LLM to do arithmetic you can do exactly.

**Done when…:** Years match your manual count on 5 resumes.

### 6. Skill normalization

**Block:** C · 09:30–12:30

**Exactly what to do:** skills_map.yaml with canonical names and aliases (JS → JavaScript, k8s → Kubernetes, GenAI → Generative AI), then rapidfuzz for near-misses (score ≥ 90). Record how each skill matched (exact / alias / fuzzy).

**Done when…:** Normalizer tested on 30 messy skill strings.

### 7. LLM rubric with evidence quotes

**Block:** C · 09:30–12:30

**Exactly what to do:** For each must-have, return {requirement, met: yes | partial | no, evidence_quote}. Then check in code that every evidence_quote is an exact substring of the resume text; if not, mark it unverified and set met = no. Final score = e.g. 60% deterministic coverage + 40% rubric, documented in the README.

**Done when…:** No scorecard contains an unverifiable quote.

### 8. Bias test (anonymized scoring)

**Block:** D · 13:15–15:15

**Exactly what to do:** Score from an anonymized view: remove name, photo text, address, graduation years and gendered pronouns before the scoring call. Test: make 5 copies of the same resume with different names and genders; scores should be identical or within 1 point. Report the maximum difference.

**Done when…:** Fairness test in tests/ and result in README.

### 9. Gap analysis + truthful rewrites

**Block:** D · 13:15–15:15

**Exactly what to do:** For missing or partial requirements, suggest rewrites that use only what's already in the resume (“If you did X, phrase it as Y”). Hard rule in the prompt and README: never invent experience.

**Done when…:** Suggestions reviewed on 3 resumes.

### 10. Batch mode + cost tracking

**Block:** D · 13:15–15:15

**Exactly what to do:** Process a folder concurrently (asyncio with a semaphore of 5). Read token usage from each API response and compute cost per resume. Output a ranked CSV plus a markdown scorecard per candidate.

**Done when…:** 50 resumes processed; total cost recorded.

### 11. Field-level accuracy + ranking agreement

**Block:** E · 15:15–16:15

**Exactly what to do:** Hand-label 15 resumes (titles, companies, start/end dates, skills). Compute precision/recall per field and exact-date accuracy. Rank 10 resumes yourself and compare with the tool's ranking (Spearman correlation via scipy, or top-3 overlap).

**Done when…:** Accuracy table in README.

### 12. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** Streamlit UI: upload JD + resumes → ranked table → click for scorecard. README: schema diagram, accuracy table, fairness test, cost per resume, limitations (two-column layouts, non-English resumes).

**Done when…:** Repo public + pinned.

### 13. Post + interview prep. Then use it on your own resume!

**Block:** G · 17:15–18:00

**Exactly what to do:** Run your resume against 3 target JDs and fix the gaps it finds. That's your LinkedIn story.

**Done when…:** Your own resume improved.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ Evidence quotes verified as exact substrings, so fabricated evidence is impossible by construction.

- ★ A name-swap fairness test in the test suite.

- ★ Years of experience computed deterministically (merging overlapping roles).

- ★ Cost per resume and time per 50 resumes, because businesses buy throughput.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Field-level precision / recall | Against 15 hand-labeled resumes. |
| 2 | Retries per document | Average validation retries; falling numbers mean better prompts. |
| 3 | Fairness delta | Max score difference across name-swapped copies. |
| 4 | Cost per resume / time per batch | From API usage + wall-clock time. |
| 5 | Ranking agreement | Spearman correlation vs. your manual ranking of 10. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Model invents dates or skills | Validators + substring-verified evidence. |
| 2 | Two-column PDFs scramble text | Test several layouts; try a layout-aware extractor; list it as a limitation. |
| 3 | LLM does the years math | Compute in code. |
| 4 | Score is a black box | Show the components (coverage, years, rubric) and the evidence. |
| 5 | Sending PII to the API unnecessarily | Split contact details before any LLM call. |

## 6 · WHAT YOU'LL LEARN

- • Schema-first design and validation-driven retry loops.

- • Splitting work between deterministic code and LLM judgment.

- • Evidence grounding as a hallucination killer.

- • Fairness testing for AI that affects people's opportunities.

- • Batch economics: concurrency, cost per item, throughput.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Cut resume screening time from ~[6] min to ~[20] s per candidate across a [50]-resume batch by building an LLM extraction-and-scoring pipeline with Pydantic schemas and automatic validation retries.

**Impact once implemented:** Recruiters review a ranked, evidence-backed shortlist instead of a stack of PDFs.

### 2

Reached [94]% field-level extraction accuracy on [15] hand-labeled resumes by combining schema validators, retry-on-error re-asking, and deterministic date/experience calculations.

**Impact once implemented:** Reliable extraction is the foundation for any document-automation product (claims, invoices, contracts).

### 3

Held name-driven score variance to ≤[1] point on a 100-point scale by scoring anonymized profiles and adding a name-swap fairness test to CI.

**Impact once implemented:** Hiring tools are increasingly audited for bias; a built-in fairness test is the evidence compliance teams ask for.

### 4

Made every score explainable by requiring evidence quotes verified as exact substrings of the source document, eliminating fabricated evidence in testing.

**Impact once implemented:** Explainability turns an AI score into something a recruiter can defend.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. How do you get reliable structured output from an LLM?

**Strong answer (rewrite in your own words, with your numbers):** Four things. A strict Pydantic schema with field descriptions; validators that encode business rules (dates parse, end after start); automatic re-asking with the validation error when output fails, capped at 3 retries; and keeping anything computable out of the model. I also log retry counts per document: a rising retry rate is an early warning that a prompt or model change made extraction worse. On my set, the average was [X] retries and [Y]% needed none.

**How to shine:** Mention the retry-count metric. It shows operational thinking.

### 2. What did you compute in code vs. with the LLM, and why?

**Strong answer (rewrite in your own words, with your numbers):** The LLM does what needs language understanding: pulling roles out of messy text, and judging whether a bullet shows evidence of a requirement. Code does everything exact: date parsing, merging overlapping roles into total years, skill normalization and coverage math, and checking that every evidence quote really exists in the resume. Code is free, deterministic and testable, so the rule is: if it can be computed, compute it.

**How to shine:** That one-line rule at the end is memorable.

### 3. How did you test for bias?

**Strong answer (rewrite in your own words, with your numbers):** I score an anonymized view without name, address, photo text, graduation years or gendered pronouns. Then I test it: five copies of the same resume with different names and genders should get the same score, and the max difference was [X] points. I'd extend this with more attributes and with real audits of outcomes over time. I also designed the tool as decision support, with evidence shown, not an auto-reject system.

**How to shine:** Interviewers increasingly ask about responsible AI. Have this ready.

### 4. How would you scale this to 100,000 documents a day?

**Strong answer (rewrite in your own words, with your numbers):** Queue-based workers with idempotent jobs keyed by document hash, provider batch APIs for non-urgent work since they're cheaper, a smaller model for extraction with a larger one only for hard cases (routing by validation failures), and caching. For monitoring: validation-failure rate, retry rate, cost per document, plus random sampling of outputs for human QA to catch drift.

**How to shine:** Mention routing hard cases to bigger models. It's a common production pattern.

### 5. Without labels in production, how do you know extraction is correct?

**Strong answer (rewrite in your own words, with your numbers):** Proxy signals plus sampling. Proxies: validation failures, retries, empty fields, and distribution shifts (suddenly 30% of resumes have no dates). Sampling: a small weekly random sample reviewed by a human, which also keeps growing the labeled set. Disagreements between a cheap and an expensive model on the same doc are another good flag for review.

**How to shine:** “Model disagreement as a review trigger” is a nice advanced touch.

### 6. Should AI rank job candidates at all?

**Strong answer (rewrite in your own words, with your numbers):** I think it's acceptable as decision support with guardrails, not as an autonomous gatekeeper. My tool shows evidence for every score, hides identity attributes during scoring, has a fairness test, and never rejects anyone on its own; a person makes every decision. I'd also want candidate transparency and periodic outcome audits before using something like it at scale.

**How to shine:** A balanced, specific answer beats both “AI is great” and “AI is dangerous”.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
I built an AI tool to screen resumes. Then I ran it on my own resume and it caught [3] gaps I'd missed. 😅

Resume ↔ Job Description Matcher:
📄 Extracts resumes into a strict schema (Pydantic), with automatic retries when the output fails validation
🧮 Calculates years of experience in code, not by the LLM (merging overlapping roles)
🔍 Every "meets requirement" claim needs an evidence quote, and the code checks that the quote really exists in the resume
⚖️ Scores an anonymized version, with a name-swap fairness test (max difference: [X] points)

Results:
• [94]% field-level accuracy on [15] hand-labeled resumes
• ~[20] seconds and ~$[0.00X] per resume
• [50] resumes ranked in [X] minutes

My rule from this project: if it can be computed, don't ask the LLM.

Code: [GitHub link]

Recruiters, what would you need to see before trusting a tool like this?

#AIEngineering #LLM #Pydantic #ResponsibleAI #JobSearch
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
