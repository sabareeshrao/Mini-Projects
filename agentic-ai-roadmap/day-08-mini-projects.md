# Day 08 — Code-Interpreter Data Analyst in a Docker Sandbox: mini-project build briefs

Source: [original Day 08 workbook instructions](day-08-code-sandbox.md). Prerequisites: Reuse [Day 01](day-01-mini-projects.md) tool calls and [Day 04](day-04-mini-projects.md) DataFrame result presentation; [Day 03](day-03-mini-projects.md) bounded correction.

**Scope:** 12 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Secure execution foundations

| Mini-project | Build brief |
|---|---|
| **01 — CSV Analysis Benchmark** | Create a synthetic CSV with 50,000+ rows and 20 analytical questions, including a Q3 order decline. Write deterministic pandas reference calculations and expected output/plots before implementing the agent; verify missing, malformed and empty data cases. |
| **02 — Isolated Docker Python Runner** | Build a local Docker SDK runner with a minimal Python 3.12 image containing pandas/matplotlib, non-root user, read-only root and data mount, dedicated output volume, writable bounded temp area, no network, 512 MB memory, one CPU, PID cap and 30-second runtime. Return exit status, timing and capped logs; never execute assistant code on the host. |
| **03 — Container Resource and Timeout Control** | Exercise the runner on benign work, long-running loops and resource-bound fixtures in a disposable environment; kill timed-out containers, clean up consistently, cap stdout/stderr near 4,000 characters and distinguish timeout, OOM, runtime error and success. Assert host resources and files remain protected. |
| **04 — Artifact Collection and Validation** | Enumerate only new output files within the dedicated artifact directory, validate path containment, extension, size and file type, and return safe metadata. Test chart collection, empty output, unsafe path references and oversized artifacts; keep arbitrary executable output out of the UI. |

## Agent Framework code interpreter

| Mini-project | Build brief |
|---|---|
| **05 — Microsoft Agent Framework Tool Adapter** | Expose the isolated runner through the Agent Framework's typed run_python tool and compare the archived AutoGen assistant/executor pattern with the current framework. Instruct the model to inspect columns and sample rows before analysis, print numbers and save plots to /out; verify scripted tool calls without live model access. |
| **06 — Execution Feedback and Code Repair** | Return structured exit status and sanitized error excerpts from execution so a model can repair incorrect column handling and syntax errors. Show a successful repair using an intentionally faulty benign analysis; cap the entire question at eight executions and fail honestly when the budget ends. |
| **07 — Reproducible Session Context** | Choose an explicit cached data-loading/setup snippet or a separately isolated persistent kernel as an optional enhancement. Demonstrate sharing an approved setup across independent runs while preventing cross-session state leakage; document the overhead and security trade-off. |
| **08 — Risky Code Approval Gate** | Detect risky operations such as file mutation outside approved outputs, subprocess or network use, block unsupported behavior, and optionally pause for a human approval for approved-but-sensitive operations. Ensure approval never bypasses isolation, and demonstrate the gate with safe fixtures. |
| **09 — Evidence-Based Data Analysis Report** | Build a report.md generator using measured printed values, data method, charts and caveats from safe execution. Reuse Day 04's result-grounding and Day 07's numeric verification if available; flag unsupported figures rather than guessing. |

## Verification and delivery

| Mini-project | Build brief |
|---|---|
| **10 — Sandbox Containment Regression Suite** | Create at least ten controlled defensive tests in disposable containers covering read-only data, network isolation, process/resource limits, timeout, truncated output, absence of host credentials, artifact containment and cleanup. Document harmless permitted container reads separately; verify all prohibited behavior is blocked or contained without exposing the host. |
| **11 — Agent vs Ground-Truth Accuracy Evaluation** | Run the 20 questions against the bounded system and the original baseline in an isolated permitted setup. Compare printed numeric results to pandas ground truth within 0.5% when appropriate, record correctness, fix rate, executions, latency and cost; label fixture versus actual results. |
| **12 — Code Interpreter Data Analyst (Day 08 Integration)** | Combine the secured runner, Agent Framework tool, bounded repair, safe artifacts and report in Streamlit with CSV upload, visible execution progress and downloadable charts/report. Demonstrate the Q3 investigation; include isolation diagram, containment results, evaluation comparison and known limitations in README. |
