# Setup Guide: one-time setup + standards used in every project

> Source: [Setup Guide](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.

[All 20 projects](README.md)


## 1 · ONE-TIME SETUP (≈2 hours, the day before Day 1)

**#** | **Install / account** | **Why + notes** | **Command**

### 1 · Python 3.12 + uv

uv manages Python versions, virtual environments and dependencies quickly. Every project uses `uv init` + `uv add`. (Agent Framework needs 3.11+.)

```text
curl -LsSf https://astral.sh/uv/install.sh | sh
uv python install 3.12
```

### 2 · Git, GitHub account, GitHub CLI

One public repo per project. Use a professional GitHub profile with a photo, bio and a profile README that will link all 20 projects.

```text
gh auth login
```

### 3 · Editor

VS Code or Cursor with the Python and Jupyter extensions.

### 4 · Docker Desktop

Used for Qdrant (Day 2), the code sandbox (Day 8), Langfuse (Day 18) and deployment (Days 14, 20).

```text
docker run hello-world
```

### 5 · LLM API key + spend limit

Get a key from an LLM provider (OpenAI, Anthropic, etc.). Set a hard monthly spend limit in its dashboard before you start. Model names change often: pick from your provider's current model list and keep them in .env (LLM_MODEL for strong, FAST_MODEL for cheap).

```text
OPENAI_API_KEY=...
LLM_MODEL=openai:<strong model>
FAST_MODEL=openai:<cheap model>
```

### 6 · Search key

Tavily (free tier) for web-research agents (Days 1, 3, 6, 7, 11, 13).

```text
TAVILY_API_KEY=...
```

### 7 · Tracing

LangSmith or Langfuse. Turn tracing on from Day 1; the traces become README screenshots and debugging gold.

```text
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=...
```

### 8 · Ollama

Local models for Day 3 (and a free fallback anywhere).

```text
ollama pull llama3.1:8b
ollama pull nomic-embed-text
```

### 9 · Node.js 18+

Needed for MCP Inspector (Day 14).

```text
node --version
```

### 10 · ffmpeg

Audio/video processing for Day 16.

```text
brew install ffmpeg  |  sudo apt install ffmpeg
```

### 11 · Clone the source repo once

You'll run several of its agents as “before” baselines.

```text
git clone https://github.com/ashishpatel26/500-AI-Agents-Projects.git
```


## 2 · STANDARD PROJECT LAYOUT (use for every project)

```text
my-agent-project/
├── src/my_agent/        # graph.py / agent.py, tools.py, prompts.py, schemas.py, config.py
├── api/main.py          # FastAPI service (when the day calls for it)
├── ui/app.py            # Streamlit demo
├── evals/               # datasets (.jsonl/.yaml) + run_evals.py + results/
├── tests/               # pytest: tools, guardrails, graders
├── baseline/            # outputs from the repo's original agent ("before")
├── docs/                # architecture diagram, screenshots, demo GIF
├── .env.example         # every key the project needs (never commit .env)
├── pyproject.toml       # pinned dependencies (uv)
├── Dockerfile / docker-compose.yml
└── README.md
```


## 3 · README TEMPLATE (recruiters read the first screen; put results there)

### 1 · Title + one-line pitch

“A deep-research agent that refuses to cite sources it didn't read.”

### 2 · Results table (top of README)

Before (repo baseline) vs. after (your version) on your eval set: 3–5 metrics with real numbers.

### 3 · Demo

GIF or 60–90 second video: input → output → one metric.

### 4 · Architecture

Mermaid diagram (LangGraph can print one for you) + 4–6 lines explaining the flow.

### 5 · Key design decisions

3–5 bullets: what you chose, the alternative, and why. This is what interviewers ask about.

### 6 · How to run

Clone → .env from .env.example → uv sync → one command. Test it on a clean machine or Codespace.

### 7 · Evaluation

Dataset description, metrics, how measured, full results, failure analysis.

### 8 · Limitations &amp; next steps

Honest list. It reads as maturity, not weakness.

### 9 · Credits

Link the original project from the 500-agents repo and any references you used.


## 4 · RESUME BULLETS: the Google XYZ formula

### 1 · The formula

“Accomplished [X] as measured by [Y], by doing [Z].” X = the outcome, Y = the number that proves it, Z = what you built and how.

### 2 · Where the numbers come from

From the evaluation step (block E) of each day. Keep a results.md in every repo; your resume numbers must match it exactly.

### 3 · Brackets

Every [number] in this workbook is a target or example. Replace it with your measured value, or rewrite the bullet. Never inflate.

### 4 · Choosing bullets

Put 4–6 projects on your resume, chosen to match each job description: RAG-heavy role → Days 2, 3, 10; platform/infra role → Days 17, 18, 19, 20; multi-agent role → Days 11, 12, 13, 14.

### 5 · Impact column

Each bullet on the day tabs has an “impact” note. Use it when talking about the bullet in interviews: it's the business reason the metric matters.


## 5 · INTERVIEW PREP METHOD

### 1 · 2-minute project walkthrough

Problem → architecture (1 sentence per component) → the hardest decision and why → results with numbers → what you'd do next. Rehearse it for your top 6 projects.

### 2 · Answer shape for technical questions

Direct answer first, then the trade-off, then evidence from your project (“on my 30-question set, X went from A to B”).

### 3 · Model answers on the day tabs

They're written from the perspective of someone who built the project. Rewrite them in your own words with your real numbers; never recite them word for word.

### 4 · Daily practice

Block G each day: answer that day's questions out loud, time yourself (60–90 s each), and note any answer you couldn't support with your own data.


## 6 · LINKEDIN POSTS

### 1 · Customize

Replace every [bracket]. Rewrite the hook in your own voice. Keep 3–5 hashtags.

### 2 · Always attach

A demo video/GIF or an architecture image. Posts with a visual are much easier to understand at a glance.

### 3 · Link

Put the GitHub link in the post (or first comment), and make sure the README's first screen shows results.

### 4 · Engage

Reply to every comment. Comments from people working in AI are your best route to referrals.

### 5 · Day 20

Your capstone post links all 20 projects and states the role you're looking for.


## 7 · COST CONTROL

### 1 · Hard spend limit

Set one in your provider dashboard on day 0.

### 2 · Cheap model by default

Develop with FAST_MODEL; switch to LLM_MODEL only where quality matters (final synthesis, judges).

### 3 · Cache

Cache search results and tool outputs during development; re-runs become free and reproducible.

### 4 · Local models

Ollama (Day 3) for graders and experiments.

### 5 · Small eval sets first

Run 5 cases while iterating; the full set once at the end of block E.
