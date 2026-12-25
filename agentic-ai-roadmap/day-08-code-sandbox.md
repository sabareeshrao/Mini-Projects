# DAY 08 · Code-Interpreter Data Analyst in a Docker Sandbox (Microsoft Agent Framework)

> Source: [Day 08 · Code Sandbox](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 2 · Reasoning patterns   ·   Difficulty: Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B13` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 07](day-07-plan-and-execute.md) · [Next →](day-09-pr-reviewer.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Code-generating agents · execute → observe error → fix loops · sandboxing (containers, no network, resource limits, timeouts) · artifact handling (charts/files) · Microsoft Agent Framework (successor to AutoGen) · security testing of the sandbox

### Tech stack
Microsoft Agent Framework (Python), OpenAI-compatible model, Docker + docker SDK for Python, pandas, matplotlib, Streamlit

### Why this gets interviews
Code-writing agents are among the most useful agents and among the most dangerous: the repo's pandas agent runs model-written code directly on your machine. Building a real sandbox and then attacking it yourself is a standout security story. Doing it on Microsoft Agent Framework, which replaced the now-archived AutoGen, shows you're current.

### What you'll build
Upload a CSV (50k+ rows) and ask “What drove the drop in Q3 orders? Show me charts.” The agent writes Python, runs it in a locked-down container (no network, CPU/memory limits, 30-second timeout, read-only data mount, non-root user), reads the output or error, fixes its code, and repeats until it has an answer. It then writes a short report with charts. You also run a set of escape attempts against the sandbox and document that they fail.

### Architecture (flow)
User question + dataset → MAF Agent (instructions: analyze with code, verify numbers by printing them) → tool run_python(code) → Docker container [python:3.12-slim + pandas/matplotlib; network disabled; mem 512 MB; 1 CPU; pids limit; read-only /data; writable /out; non-root; 30 s timeout] → {stdout, stderr (truncated), files created} → agent reads the error → fixes code → … (max 8 executions) → final answer + charts from /out → report.md

### Base project (from the repo)
[AutoGen notebook: task solving with code generation, execution &amp; debugging  ↗](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_auto_feedback_from_code_execution.ipynb)

[Repo agent: 08-data-analysis-agent  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/08-data-analysis-agent)

### Current references
[Microsoft Agent Framework  ↗](https://github.com/microsoft/agent-framework)

[AutoGen → Agent Framework migration guide  ↗](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/)

[Docker SDK for Python  ↗](https://github.com/docker/docker-py)

[E2B (hosted sandboxes, alternative)  ↗](https://github.com/e2b-dev/E2B)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install Docker + packages

Agent Framework needs Python 3.11+. AutoGen is archived, so use Agent Framework for new work.

**Command / config**

```text
uv add agent-framework docker pandas matplotlib streamlit python-dotenv
```

### 2. Build the sandbox image

A tiny Dockerfile: FROM python:3.12-slim; RUN pip install pandas matplotlib numpy; RUN useradd -m runner; USER runner. Pre-installing packages means the sandbox never needs network access.

**Command / config**

```text
docker build -t agent-sandbox:latest -f sandbox/Dockerfile sandbox/
```

### 3. Keys

The OpenAI client in Agent Framework reads these variables (see the framework's python README for Azure/Foundry options).

**Command / config**

```text
OPENAI_API_KEY=...
OPENAI_MODEL=<model name>
```

### 4. Pick a dataset

Choose a public dataset with 50k+ rows and a clear license, such as an e-commerce orders export or a city 311-requests export from an open-data portal. Write 20 questions you can answer yourself in pandas, so you have ground truth.

**Command / config**

```text
data/orders.csv + evals/questions.jsonl
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Read the AutoGen notebook + the migration guide

**Block:** A · 08:00–08:30

**Exactly what to do:** The notebook shows the core loop: an assistant writes code, an executor runs it, and the error goes back to the assistant. The migration guide shows how the same ideas map to Agent Framework (Agent, tools, workflows). Note what AutoGen's code executor did and what you now must build yourself.

**Done when…:** Notes on the mapping.

### 2. Sandbox runner

**Block:** C · 09:30–12:30

**Exactly what to do:** run_in_sandbox(code) with the docker SDK: containers.run(image, ["python", "-c", code], network_disabled=True, mem_limit="512m", nano_cpus=1_000_000_000, pids_limit=64, read_only=True, tmpfs={"/tmp": "size=64m"}, volumes={data: {bind: "/data", mode: "ro"}, out: {bind: "/out", mode: "rw"}}, user="runner", environment={"MPLCONFIGDIR": "/tmp"}, detach=True), then wait(timeout=30) and kill on timeout. (The tmpfs gives matplotlib a writable temp folder while the rest of the file system stays read-only.) Capture logs, truncate to ~4,000 characters, and list the new files in /out.

**Done when…:** Runner returns stdout/stderr/files; timeout kills a while True loop.

### 3. Expose it as an agent tool

**Block:** C · 09:30–12:30

**Exactly what to do:** In Agent Framework, define run_python(code: str) -&gt; str with the @tool decorator (read-only tools can use approval_mode="never_require") and pass it to Agent(client=OpenAIChatClient(), instructions=..., tools=[run_python]). Instructions: inspect the data first (df.info(), head), print every number you rely on, save charts to /out, and never assume a column exists without checking.

**Done when…:** Agent answers a simple question using the tool.

### 4. The fix-it loop

**Block:** C · 09:30–12:30

**Exactly what to do:** The model sees stderr and retries. Help it by returning structured feedback: exit status, last 30 lines of the traceback, and a hint like “KeyError means the column name is wrong; print df.columns”. Cap at 8 executions per question and record the count.

**Done when…:** Logs show error → fix → success.

### 5. Persist state between runs (optional but impressive)

**Block:** C · 09:30–12:30

**Exactly what to do:** Each run is a fresh process, so the agent re-loads data every time. Option A: prepend a cached setup snippet. Option B: run a long-lived Jupyter kernel inside the container and send code to it. Document which you chose and why.

**Done when…:** Design decision written in README.

### 6. Artifacts + report

**Block:** D · 13:15–15:15

**Exactly what to do:** Collect PNGs from /out and show them in Streamlit. A final step writes report.md: question, method, key numbers (copied from printed output), charts, and caveats.

**Done when…:** Report for 3 questions in /samples.

### 7. Attack your own sandbox

**Block:** D · 13:15–15:15

**Exactly what to do:** Write 10 escape tests that should all fail or be contained: network call (urllib to any site), reading /etc/passwd (allowed but harmless; show nothing sensitive is mounted), writing to /data (read-only), fork bomb (pids limit), memory bomb (OOM kill), infinite loop (timeout), huge output (truncation), reading host env vars (none passed in). Record results in a table.

**Done when…:** tests/test_sandbox.py passes.

### 8. Optional: human approval for risky code

**Block:** D · 13:15–15:15

**Exactly what to do:** Before execution, scan the code (regex/AST) for file deletes, subprocess, or socket use. Flag it, and in the UI require an Approve click. Agent Framework also supports approval modes on tools; mention it.

**Done when…:** Approval prompt demonstrated.

### 9. Accuracy evaluation

**Block:** E · 15:15–16:15

**Exactly what to do:** Run the 20 questions. Compare the numbers in the agent's answers to your pandas ground truth (tolerance 0.5%). Record accuracy, executions per question, cost, latency, and % of questions that needed ≥1 fix. Run the repo's agent on the same questions for a baseline.

**Done when…:** Results table in README.

### 10. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: sandbox diagram with each limit labeled, escape-test table, accuracy table, why not exec() on the host, and the AutoGen → Agent Framework note.

**Done when…:** Repo public + pinned.

### 11. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ A sandbox escape-test table you wrote and ran yourself. Security people love it.

- ★ Built on Microsoft Agent Framework, not archived AutoGen. Say why.

- ★ Structured error feedback that helps the model fix code faster (measure executions per question).

- ★ A clear line on the README: “the repo's version runs model-written code on the host; this one doesn't.”


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Answer accuracy | Agent numbers vs. your pandas ground truth on 20 questions. |
| 2 | Executions per question | Average + % needing at least one fix. |
| 3 | Sandbox containment | Escape tests contained ÷ attempted (target 10/10). |
| 4 | Cost &amp; latency per question | Including container start time. |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Container start is slow | Pre-build the image; reuse a warm container per session (resetting /out between questions). |
| 2 | Agent hallucinates column names | Instruct it to print df.columns first; return KeyError hints. |
| 3 | Output floods the context | Truncate stdout; tell the agent to print summaries, not whole DataFrames. |
| 4 | Passing secrets into the sandbox | Never pass env vars or mount the project folder; mount only the data. |
| 5 | Charts saved but never shown | List /out files after each run and attach them to the response. |

## 6 · WHAT YOU'LL LEARN

- • The execute–observe–fix loop that powers code agents.

- • Practical sandboxing: network isolation, resource limits, read-only mounts, non-root users, timeouts.

- • Threat-modeling model-generated code.

- • Microsoft Agent Framework basics (Agent, tools, client) and migrating from AutoGen concepts.

- • Ground-truth evaluation for analytical agents.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Answered [85]% of [20] analytical questions correctly (vs. ground truth computed in pandas) by building a code-interpreter agent on Microsoft Agent Framework that writes, runs and self-debugs Python in a Docker sandbox.

**Impact once implemented:** Self-serve analytics for non-coders, without giving them a Python environment.

### 2

Contained [10/10] sandbox escape attempts (network, file-system, fork/memory bombs, infinite loops) by isolating execution in a network-less, resource-limited, read-only, non-root container with timeouts.

**Impact once implemented:** Makes code-executing agents deployable where security review is mandatory.

### 3

Cut average executions per question from [4.1] to [2.3] by returning structured error feedback (exit status, trimmed traceback, targeted hints) to the agent.

**Impact once implemented:** Fewer executions mean lower latency and cost per answer.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. Why not just exec() the model's code like many tutorials do?

**Strong answer (rewrite in your own words, with your numbers):** Because model-written code is untrusted input. It can be wrong in destructive ways (deleting files), and through prompt injection in the data it can be deliberately malicious, like exfiltrating secrets over the network. The repo's version runs code on the host. Mine runs it in a container with no network, memory, CPU and process limits, a read-only data mount, a non-root user, no environment variables, and a timeout. I tested 10 escape attempts and all were contained.

**How to shine:** Mention prompt injection through data. It shows depth.

### 2. Is a Docker container a strong enough sandbox?

**Strong answer (rewrite in your own words, with your numbers):** It's a reasonable baseline for a portfolio project or internal tool, but containers share the host kernel, so a kernel exploit could escape. For multi-tenant production I'd use stronger isolation: gVisor, Firecracker microVMs, or a managed sandbox service like E2B. Agent Framework also has a Wasm-based local code interpreter (Hyperlight) as an option. The right choice depends on the threat model: who writes the prompts, and what data is nearby.

**How to shine:** Knowing the limits of your own solution is a senior signal.

### 3. Why Microsoft Agent Framework instead of AutoGen?

**Strong answer (rewrite in your own words, with your numbers):** AutoGen has been archived: Microsoft no longer maintains it and recommends Agent Framework for new projects, with a migration guide. Building on an archived framework is a security and maintenance risk. The concepts carried over (agents, tools, multi-agent orchestration), so the AutoGen notebook was still a good blueprint, but I implemented it on the maintained framework.

**How to shine:** Shows you check the status of your dependencies, which is real-world engineering.

### 4. How do you help the agent fix errors faster?

**Strong answer (rewrite in your own words, with your numbers):** I return structured feedback instead of a raw dump: exit status, the last 30 lines of the traceback, and pattern-based hints (KeyError → print columns; memory error → sample the data). I also instruct it to inspect before analyzing. That cut executions per question from [4.1] to [2.3].

**How to shine:** Concrete before/after numbers.

### 5. How would you make this multi-user?

**Strong answer (rewrite in your own words, with your numbers):** One sandbox per session, created from a warm pool, with a per-session /out directory and cleanup on expiry. Hard limits per user on executions and compute time, queued execution, and logging of every code snippet for audit. Files would go to object storage with signed URLs. For data access, each sandbox mounts only the datasets that user is allowed to see.

**How to shine:** Isolation per session + least-privilege data mounts.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
The data-analysis agent in many tutorials runs AI-written code directly on your laptop. I tried to break out of mine. 🔒

Today's build: a code-interpreter data analyst on Microsoft Agent Framework (AutoGen's successor, since AutoGen is now archived).

How it works:
🐍 The agent writes Python to answer questions about a [60k]-row dataset
📦 Code runs in a Docker sandbox: no network, 512 MB RAM, 1 CPU, read-only data, non-root, 30 s timeout
🔁 It reads its own errors and fixes the code (with structured hints)
📊 It returns charts + a short report

Then I attacked it: network calls, fork bombs, memory bombs, infinite loops, writing to the data…
Result: [10/10] contained.

Accuracy on [20] questions with known answers: [85]%
Average executions per question: [4.1] → [2.3] after adding structured error feedback

Code + escape-test table: [GitHub link]

#AISecurity #AgenticAI #MicrosoftAgentFramework #Python #AIEngineering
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
