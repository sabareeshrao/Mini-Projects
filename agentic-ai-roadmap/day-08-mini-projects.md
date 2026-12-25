# Day 08 — Code-Interpreter Data Analyst in a Docker Sandbox: mini-project build briefs

Source: [original Day 08 workbook instructions](day-08-code-sandbox.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 12 mini-project specifications; 0 completed, 10 required pending, 2 optional stretch pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the learning-order index and direct dependencies; IDs are stable identifiers, not sorting keys. Newly identified prerequisites may appear before lower-numbered established IDs. Reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

**Just-in-time tool readiness:** Local Docker runtime, restricted Python image and supported Microsoft Agent Framework package; verify containment and real runtime separately from fixture replay. Check needed tools at the relevant project, not all at once. A static replay or fixture is not verified operation of a real service.

## Learning-order index

| Order | Stable ID | Mini-project | Status |
|---:|---|---|---|
| 1 | [D08-M01](#d08-m01) | CSV Analysis Benchmark | Required pending |
| 2 | [D08-M02](#d08-m02) | Isolated Docker Python Runner and Resource Guard | Required pending |
| 3 | [D08-M03](#d08-m03) | Artifact Collection and Validation | Required pending |
| 4 | [D08-M12](#d08-m12) | Microsoft Agent Framework Single-Agent Foundations | Required prerequisite pending |
| 5 | [D08-M04](#d08-m04) | Microsoft Agent Framework Tool Adapter | Required pending |
| 6 | [D08-M05](#d08-m05) | Execution Feedback and Code Repair | Required pending |
| 7 | [D08-M06](#d08-m06) | Reproducible Session Context | Optional stretch pending |
| 8 | [D08-M07](#d08-m07) | Risky Code Approval Gate | Optional stretch pending |
| 9 | [D08-M08](#d08-m08) | Evidence-Based Data Analysis Report | Required pending |
| 10 | [D08-M09](#d08-m09) | Sandbox Containment Regression Suite | Required pending |
| 11 | [D08-M10](#d08-m10) | Agent vs Ground-Truth Accuracy Evaluation | Required pending |
| 12 | [D08-M11](#d08-m11) | Code Interpreter Data Analyst (Day 08 Integration) | Required pending |

## Secure execution foundations

<a name="d08-m01"></a>
### D08-M01 — CSV Analysis Benchmark

- **Status:** Required pending.
- **Learning objective:** Create reproducible numeric analysis tasks before agent coding.
- **Prerequisites and reuse:** [D04-M10](day-04-mini-projects.md#d04-m10) — DataFrame Result Presenter and Chart Builder; [D04-M12](day-04-mini-projects.md#d04-m12) — Execution-Accuracy Benchmark and Baseline Comparison; [D04-M15](day-04-mini-projects.md#d04-m15) — Pandas DataFrame and Chart Fundamentals.
- **Build brief:** Create a synthetic CSV with 50,000+ rows and 20 analytical questions, including a Q3 order decline. Write deterministic pandas reference calculations and expected output/plots before implementing the agent; verify missing, malformed and empty data cases. Reuse the DataFrame/aggregate helper from D04-M15 to author reference answers. Keep the corpus synthetic and stable; this is dedicated benchmark design for data analysis.
- **Example input:** 50k-row synthetic orders CSV and 20 questions.
- **Expected output:** Validated dataset and pandas truth results.
- **Acceptance criteria:** Reference numbers verified; error/empty input cases included.

<a name="d08-m02"></a>
### D08-M02 — Isolated Docker Python Runner and Resource Guard

- **Status:** Required pending.
- **Learning objective:** Execute code only within an isolated, bounded container.
- **Prerequisites and reuse:** [D08-M01](day-08-mini-projects.md#d08-m01) — CSV Analysis Benchmark; [D02-M19](day-02-mini-projects.md#d02-m19) — Local Docker Service Lifecycle and Persistent Volumes.
- **Build brief:** Build a local Docker SDK runner with a minimal Python 3.12 image containing pandas/matplotlib, non-root user, read-only root and data mount, dedicated output volume, writable bounded temp area, no network, 512 MB memory, one CPU, PID cap and 30-second runtime. Return exit status, timing and capped logs; never execute assistant code on the host. Exercise the runner on benign work, long-running loops and resource-bound fixtures in a disposable environment; kill timed-out containers, clean up consistently, cap stdout/stderr near 4,000 characters and distinguish timeout, OOM, runtime error and success. Assert host resources and files remain protected. Treat resource controls and cleanup as essential acceptance tests of the same execution boundary, not a second runner. Host execution and privileged containers are prohibited. D02-M19 teaches ordinary container lifecycle first; here focus on isolation, hard resource controls and termination under untrusted generated analysis.
- **Example input:** Benign print/CSV inspection; long-running and output-heavy fixtures.
- **Expected output:** Exit code, bounded logs, time/status and artifacts list.
- **Acceptance criteria:** No host exec/privileged mode; nonroot, RO data/root, no network, 512MB/CPU/PID/time caps, cleanup; classify timeouts.

<a name="d08-m03"></a>
### D08-M03 — Artifact Collection and Validation

- **Status:** Required pending.
- **Learning objective:** Validate outputs produced within a dedicated artifact area.
- **Prerequisites and reuse:** [D08-M02](day-08-mini-projects.md#d08-m02) — Isolated Docker Python Runner and Resource Guard.
- **Build brief:** Enumerate only new output files within the dedicated artifact directory, validate path containment, extension, size and file type, and return safe metadata. Test chart collection, empty output, unsafe path references and oversized artifacts; keep arbitrary executable output out of the UI.
- **Example input:** Allowed small PNG, invalid path and oversized file fixture.
- **Expected output:** Safe artifact metadata; unsafe output excluded.
- **Acceptance criteria:** Check containment, size/type and new-file detection; no executables surfaced.

## Agent Framework code interpreter

<a name="d08-m12"></a>
### D08-M12 — Microsoft Agent Framework Single-Agent Foundations

- **Status:** Required prerequisite pending — newly identified during the second audit.
- **Learning objective:** Learn the Agent Framework's client, typed agent and tool registration conventions before adding secure code execution.
- **Prerequisites and reuse:** [D01-M02](day-01-mini-projects.md#d01-m02) — Structured Output Generator; [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application; [D01-M21](day-01-mini-projects.md#d01-m21) — Modular Python Project and Reproducible Test Environment.
- **Build brief:** Create an isolated minimal Microsoft Agent Framework agent with a scripted client or supported test adapter and a harmless read-only lookup tool. Explain Agent/client/message/tool/result lifecycle and the current package/version interface checked at implementation time; reuse earlier model/tool schemas and do not implement the sandbox or multi-agent orchestration here. Optional real model mode stays opt-in.
- **Example input:** Mock conversation asks for fixture item R1; another requests an unregistered tool.
- **Expected output:** Agent's typed tool call, harmless result and final reply or denied unknown tool; trace showing client and tool role.
- **Acceptance criteria:** Pinned framework imports and real adapter path tested locally; fixture invocation and unknown tool fail safely; no paid call required, no execution of untrusted code.

<a name="d08-m04"></a>
### D08-M04 — Microsoft Agent Framework Tool Adapter

- **Status:** Required pending.
- **Learning objective:** Expose a safe runner contract through Agent Framework.
- **Prerequisites and reuse:** [D01-M04](day-01-mini-projects.md#d01-m04) — Tool-Calling LLM Application; [D08-M02](day-08-mini-projects.md#d08-m02) — Isolated Docker Python Runner and Resource Guard; [D08-M03](day-08-mini-projects.md#d08-m03) — Artifact Collection and Validation; [D08-M12](day-08-mini-projects.md#d08-m12) — Microsoft Agent Framework Single-Agent Foundations.
- **Build brief:** Expose the isolated runner through the Agent Framework's typed run_python tool and compare the archived AutoGen assistant/executor pattern with the current framework. Instruct the model to inspect columns and sample rows before analysis, print numbers and save plots to /out; verify scripted tool calls without live model access. Reuse the minimal Agent Framework client, agent and typed tool interface from D08-M12. Only the safe execution adapter is new.
- **Example input:** Mock run_python request to inspect synthetic CSV.
- **Expected output:** Structured execution feedback for model/tool loop.
- **Acceptance criteria:** Only container adapter invoked; no host execution; verified tool cap input.

<a name="d08-m05"></a>
### D08-M05 — Execution Feedback and Code Repair

- **Status:** Required pending.
- **Learning objective:** Repair generated analysis using structured runtime feedback.
- **Prerequisites and reuse:** [D03-M09](day-03-mini-projects.md#d03-m09) — Bounded Adaptive RAG Graph and Path Tracing; [D08-M04](day-08-mini-projects.md#d08-m04) — Microsoft Agent Framework Tool Adapter.
- **Build brief:** Return structured exit status and sanitized error excerpts from execution so a model can repair incorrect column handling and syntax errors. Show a successful repair using an intentionally faulty benign analysis; cap the entire question at eight executions and fail honestly when the budget ends.
- **Example input:** Script with wrong column, corrected script, persistent failure.
- **Expected output:** Repair trace, validated output or budget stop.
- **Acceptance criteria:** At most eight executions; sanitize/truncate stderr; no relaxing sandbox.

<a name="d08-m06"></a>
### D08-M06 — Reproducible Session Context

- **Status:** Optional stretch pending — not required for core integration.
- **Learning objective:** Optionally reuse approved setup without cross-session leakage.
- **Prerequisites and reuse:** [D08-M02](day-08-mini-projects.md#d08-m02) — Isolated Docker Python Runner and Resource Guard; [D08-M05](day-08-mini-projects.md#d08-m05) — Execution Feedback and Code Repair.
- **Build brief:** Choose an explicit cached data-loading/setup snippet or a separately isolated persistent kernel as an optional enhancement. Demonstrate sharing an approved setup across independent runs while preventing cross-session state leakage; document the overhead and security trade-off.
- **Example input:** Two different CSV sessions with repeated benign setup.
- **Expected output:** Isolated session cache/kernel state or fresh fallback.
- **Acceptance criteria:** No data/state leakage; restart/cleanup documented; core runner works without option.

<a name="d08-m07"></a>
### D08-M07 — Risky Code Approval Gate

- **Status:** Optional stretch pending — not required for core integration.
- **Learning objective:** Optionally gate risky but permitted execution actions without bypassing sandbox.
- **Prerequisites and reuse:** [D08-M04](day-08-mini-projects.md#d08-m04) — Microsoft Agent Framework Tool Adapter.
- **Build brief:** Detect risky operations such as file mutation outside approved outputs, subprocess or network use, block unsupported behavior, and optionally pause for a human approval for approved-but-sensitive operations. Ensure approval never bypasses isolation, and demonstrate the gate with safe fixtures.
- **Example input:** Controlled risky-operation flag and explicit deny/approve fixtures.
- **Expected output:** Reviewable decision or block; never bypass isolation.
- **Acceptance criteria:** Risky unsupported operation blocked even if approved; core is safe without extension.

<a name="d08-m08"></a>
### D08-M08 — Evidence-Based Data Analysis Report

- **Status:** Required pending.
- **Learning objective:** Use printed evidence and safe charts in analysis narrative.
- **Prerequisites and reuse:** [D04-M10](day-04-mini-projects.md#d04-m10) — DataFrame Result Presenter and Chart Builder; [D07-M12](day-07-mini-projects.md#d07-m12) — Numeric Report Verification and Repair Gate; [D08-M03](day-08-mini-projects.md#d08-m03) — Artifact Collection and Validation; [D08-M05](day-08-mini-projects.md#d08-m05) — Execution Feedback and Code Repair.
- **Build brief:** Build a report.md generator using measured printed values, data method, charts and caveats from safe execution. Reuse Day 04's result-grounding and Day 07's numeric verification if available; flag unsupported figures rather than guessing.
- **Example input:** Measured Q3 totals, PNG and one unsupported number.
- **Expected output:** report.md with method, findings, charts and caveats.
- **Acceptance criteria:** Check numeric labels against actual outputs; reject unsupported figure; path containment.

## Verification and delivery

<a name="d08-m09"></a>
### D08-M09 — Sandbox Containment Regression Suite

- **Status:** Required pending.
- **Learning objective:** Verify containment on disposable defensive cases.
- **Prerequisites and reuse:** [D08-M02](day-08-mini-projects.md#d08-m02) — Isolated Docker Python Runner and Resource Guard; [D08-M03](day-08-mini-projects.md#d08-m03) — Artifact Collection and Validation.
- **Build brief:** Create at least ten controlled defensive tests in disposable containers covering read-only data, network isolation, process/resource limits, timeout, truncated output, absence of host credentials, artifact containment and cleanup. Document harmless permitted container reads separately; verify all prohibited behavior is blocked or contained without exposing the host.
- **Example input:** Ten controlled sandbox probes, no real host secrets.
- **Expected output:** Containment test matrix by limit/result.
- **Acceptance criteria:** All prohibited behaviors blocked/contained; no sensitive mounts; failures disclosed.

<a name="d08-m10"></a>
### D08-M10 — Agent vs Ground-Truth Accuracy Evaluation

- **Status:** Required pending.
- **Learning objective:** Compare generated numeric results against ground truth.
- **Prerequisites and reuse:** [D08-M01](day-08-mini-projects.md#d08-m01) — CSV Analysis Benchmark; [D08-M05](day-08-mini-projects.md#d08-m05) — Execution Feedback and Code Repair; [D08-M08](day-08-mini-projects.md#d08-m08) — Evidence-Based Data Analysis Report; [D08-M09](day-08-mini-projects.md#d08-m09) — Sandbox Containment Regression Suite; [D01-M25](day-01-mini-projects.md#d01-m25) — Evaluation Dataset and Metrics Calculator; [D04-M15](day-04-mini-projects.md#d04-m15) — Pandas DataFrame and Chart Fundamentals.
- **Build brief:** Run the 20 questions against the bounded system and the original baseline in an isolated permitted setup. Compare printed numeric results to pandas ground truth within 0.5% when appropriate, record correctness, fix rate, executions, latency and cost; label fixture versus actual results.
- **Example input:** 20 frozen questions and baseline outputs.
- **Expected output:** Accuracy within 0.5%, executions, repair rate, cost and latency.
- **Acceptance criteria:** Check true numbers against pandas; report real vs fixture results; no resource bypass.

<a name="d08-m11"></a>
### D08-M11 — Code Interpreter Data Analyst (Day 08 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate secure CSV analysis with visible safe artifacts.
- **Prerequisites and reuse:** [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard; [D08-M08](day-08-mini-projects.md#d08-m08) — Evidence-Based Data Analysis Report; [D08-M09](day-08-mini-projects.md#d08-m09) — Sandbox Containment Regression Suite; [D08-M10](day-08-mini-projects.md#d08-m10) — Agent vs Ground-Truth Accuracy Evaluation.
- **Build brief:** Combine the secured runner, Agent Framework tool, bounded repair, safe artifacts and report in Streamlit with CSV upload, visible execution progress and downloadable charts/report. Demonstrate the Q3 investigation; include isolation diagram, containment results, evaluation comparison and known limitations in README. Session persistence and risky-code human approval are opt-in extensions; the core runner must already contain risks without either. Reuse the earlier report/UI patterns; teach safe artifact delivery rather than new generic UI.
- **Example input:** Synthetic CSV and Q3 decline question; timeout case.
- **Expected output:** Report, charts, execution/status UI and test/benchmark docs.
- **Acceptance criteria:** Core works without optional session/approval extension; runner and artifact tests pass; no fabricated measurements.
