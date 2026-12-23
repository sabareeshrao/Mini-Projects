# Mini Projects — AI creation guide

**Read [AGENTS.md](AGENTS.md) first.** Its contribution rules are mandatory. This guide explains how to apply them using the three completed, runnable projects in this repository. The references are the canonical format, not optional inspiration: reuse the current shared workbench and match their teaching structure. Change the subject matter, not the simulator design.

## 1. Approved reference projects

| Reference | Open the replay | Study this project for | Verified scope |
| --- | --- | --- | --- |
| [01 — Hello REST API](hello-rest-api/) | [Introduction](https://sabareeshrao.github.io/Mini-Projects/hello-rest-api/#step=0) | Small first endpoint, Maven setup, query parameters, basic HTTP tests | 50 steps, 26 code changes, 22 terminal steps, 5 files, 2 Java tests |
| [02 — Calculator REST API](calculator-api/) | [Introduction](https://sabareeshrao.github.io/Mini-Projects/calculator-api/#step=0) | Four operations, validation, happy paths and HTTP 400 errors | 72 steps, 45 code changes, 25 terminal steps, 5 files, 10 Java tests |
| [03 — Task Manager REST API](task-manager-api/) | [Introduction](https://sabareeshrao.github.io/Mini-Projects/task-manager-api/#step=0) | Multiple classes, in-memory CRUD, JSON, HTTP methods/statuses, isolated MVC tests | 83 steps, 52 code changes, 29 terminal steps, 7 files, 11 Java tests |

Counts include the two dedicated final steps (output and review), but exclude the introduction. Terminal file-creation actions are counted within terminal steps. The numbers describe the reference projects, not target quotas for new projects.

### Where to look before creating anything

- **Page shell:** [Task Manager index.html](task-manager-api/index.html). Reuse the same markup, IDs, shared assets and script loading order. Do not reconstruct an alternate interface.
- **Simple content example:** [Hello data.js](hello-rest-api/data.js), [mentor-data.js](hello-rest-api/mentor-data.js), [project-data.js](hello-rest-api/project-data.js), [source-01.js](hello-rest-api/source-01.js).
- **Error case example:** [Calculator data.js](calculator-api/data.js), [mentor-data.js](calculator-api/mentor-data.js), [project-data.js](calculator-api/project-data.js), [runnable source](calculator-api/project/).
- **Multi-file and CRUD example:** [Task Manager data.js](task-manager-api/data.js), [mentor-data.js](task-manager-api/mentor-data.js), [project-data.js](task-manager-api/project-data.js), [source-01.js](task-manager-api/source-01.js), [runnable source](task-manager-api/project/).
- **Shared behaviors:** [replay engine](assets/project-code-ide.js), [adaptive terminal](assets/terminal.js), [persistent Mentor](assets/project-mentor.js), [right-side Stages](assets/project-stages.js), [intro/output/review renderer](assets/project-intro.js), and [coordinate/stage visibility CSS](assets/project-stages.css).
- **Verification:** [common replay verifier](tests/verify-project.cjs), [terminal regression test](tests/verify-terminal.cjs), [mentor regression test](tests/verify-mentor.cjs), [Java and real HTTP workflow](.github/workflows/verify.yml), and [GitHub Pages workflow](.github/workflows/pages.yml).

### Specific replay landmarks to compare

| Feature | Reference |
| --- | --- |
| Project introduction, metadata and roadmap | [Hello step 0](https://sabareeshrao.github.io/Mini-Projects/hello-rest-api/#step=0) |
| Terminal navigation, tool checks and editor setup | [Hello step 1](https://sabareeshrao.github.io/Mini-Projects/hello-rest-api/#step=1) through step 7 |
| Empty file creation | [Hello step 8](https://sabareeshrao.github.io/Mini-Projects/hello-rest-api/#step=8) |
| First code lines after the empty file | [Hello step 10](https://sabareeshrao.github.io/Mini-Projects/hello-rest-api/#step=10) |
| Real learner-facing GET demonstration | [Hello step 37](https://sabareeshrao.github.io/Mini-Projects/hello-rest-api/#step=37) |
| Calculator success and validation examples | [Calculator step 48](https://sabareeshrao.github.io/Mini-Projects/calculator-api/#step=48) through [step 52](https://sabareeshrao.github.io/Mini-Projects/calculator-api/#step=52) |
| Stateful HTTP lifecycle | [Task Manager step 55](https://sabareeshrao.github.io/Mini-Projects/task-manager-api/#step=55) through [step 61](https://sabareeshrao.github.io/Mini-Projects/task-manager-api/#step=61) |
| Test execution, separate final output and final confidence checklist | [Task Manager step 81](https://sabareeshrao.github.io/Mini-Projects/task-manager-api/#step=81), [step 82](https://sabareeshrao.github.io/Mini-Projects/task-manager-api/#step=82), [step 83](https://sabareeshrao.github.io/Mini-Projects/task-manager-api/#step=83) |

## 2. Required project structure

Create one new kebab-case project directory, for example:

```text
<new-project-id>/
  index.html            # Shared workbench entry point
  coverage.html         # Accurate replay and source coverage
  data.js               # Introduction, ordered teaching steps, result, review
  project-data.js       # Events, phases, manifest, real source relationships
  source-01.js          # Final actual source text keyed by relative file path
  mentor-data.js        # Intro and one lesson for every replay event
  project/
    README.md           # Prerequisites, commands, usage, expected output
    pom.xml             # For Java/Maven projects
    src/
      main/
      test/
tests/
  verify-<new-project>.cjs
```

All first three projects use Java 17, Maven, Spring Boot and JUnit. Keep these simple local technologies for the early Java sequence; do not introduce a database, cloud service, secret, paid API, infrastructure framework or a new frontend merely to make a mini-project look larger. When a later project's requirements genuinely demand a different stack, explain it in the introduction, use local/free tools where possible, and adapt checks to the actual stack without weakening the benchmark projects' checks.

## 3. Author the lesson in genuine build order

1. **Introduction (step 0):** describe the problem, expected behavior, user/client flow, basic concepts, prerequisites, project metadata table (language/version, framework/version, build, API, testing, tools/infrastructure as applicable), and a short learning roadmap. The introduction has its own mentor and interview question; it is not a coding step.
2. **Environment and folders:** actual `pwd`, `mkdir`, `cd`, version checks, optional editor opening, directory creation and file creation actions. Show empty files before code. Include useful `ls`, `cat` and `find` demonstrations.
3. **Implementation:** introduce one comprehensible code change at a time, usually 1–8 meaningful changed lines. Build from the smallest possible code; show actual snapshots of edits and additions.
4. **Configure and run:** explain local configuration, server start, requests and expected responses. Show relevant failures/validation as well as successful requests.
5. **Testing:** include runnable tests and the actual commands needed to execute them. Verify the backend using a real runtime separately from the browser.
6. **Final output:** a separate penultimate step demonstrating a representative completed behavior, response examples and verified test summary. Backend-only projects use honest static previews, not a fabricated running frontend.
7. **Learning review:** the final step contains an interactive, persistent, learner-controlled “I can…” checklist with specific abilities, links back to earlier steps and a clear self-assessment count.

Keep the content and intermediate snapshots coherent, even when incomplete code deliberately does not yet compile. Do not skip essential setup. The final source must compile and tests must pass.

### Data consistency contract

Use the references as actual schema examples, rather than inventing an incompatible schema.

- `data.js` defines `globalThis.MINI_PROJECT`, including `projectId`, files, `intro`, numbered `steps`, `result` and `review`. URLs, commands, output, filenames, metadata, test numbers and checklist links must agree with reality.
- `project-data.js` defines `window.MINI_REPLAY_DATA`; the latest existing schema is `replayVersion: 2`. Maintain real phases, file/block manifest and unique stable event/block IDs. One numbered implementation step maps to one ordered event; the final two events are result and review. Intro is step zero.
- Match each step's `eventId`, `path`, source snapshot, command and output to its actual event. A setup event may have no file path; a file event creates an empty file; a block event refers to a genuine highlighted source change; a command event records a runnable command and expected/verified transcript. Never assign a fake code block to a shell command.
- `source-01.js` defines `window.MINI_SOURCE_PARTS`; every final source entry must exactly match the corresponding real file under `project/`.
- `mentor-data.js` defines `window.MINI_MENTOR` with one intro entry and one matching entry for every event ID, including result and review. Keep titles and highlighted content aligned with the replay.
- Derive coordinate edges from real references, imports, calls and data relationships in source. Do not claim they are traced runtime behavior. Maintain stable IDs and histories for prior projects; never renumber a published replay casually.

### Mentor lesson format

Every coding/command mentor lesson follows the established format (see AGENTS.md):

1. Title that names the current action.
2. One brief 18–36-word overview: connect the previous change to this step, what it does and why it matters.
3. One code chip per newly highlighted nonblank line, in order; immediately followed by its short, plain-English description (up to 18 words). One command chip for terminal steps.
4. One beginner interview Q&A at the bottom. Questions must be specific, non-repetitive, answered directly and concisely (up to 30 words).

Explain unfamiliar terms before using them. Split larger lessons instead of squeezing more text into the panel. The intro, result and review lessons use their dedicated content format while retaining the interview Q&A.

## 4. Non-negotiable shared workbench behavior

| Component | Required behavior |
| --- | --- |
| Overall layout | Original pure black workbench, orange accents only, existing typography, original code highlighting, subtle dark scrollbars and thin draggable dividers. No redesign, extra navigation or unrelated controls. |
| File explorer | Left side holds the actual indented file hierarchy; folders and empty files appear on their real creation steps. Preserve stepwise build and file inspection. |
| Stages / Coordinates | Stages immediately below Mentor Explanation on the right. Opening Coordinates hides Stages and frees space for the right circular coordinate map; closing restores them. |
| Mentor | Open automatically on first visit with no focus stealing. Manual close/reopen persists per project across steps and reloads. Default desktop proportions approximately 30% viewport width × 61% height, bounded on small screens. Drag, resize, font controls and Reset work; custom relative geometry and font persist. |
| Terminal | History includes commands only up to the selected step. Auto-open on command events and minimize on non-command events, even after manual close. Manual controls apply for the current step; same-step redraws respect them. Resize, minimize, maximize/restore, close and reopen remain available. Persist chosen height/maximization. Expected-output replay, not live shell. |
| Navigation | Left/Right navigate regardless of focused area. Preserve Shift+arrow mentor handle manipulation. Play advances immediately, continues at readable interval, pauses on manual navigation or demand, restarts at end. |
| Reload and state | Preserve the current replay position and appropriate project-specific view settings, along with mentor and checklist preferences; don't reset existing user state without request. |
| Output and review | Penultimate visual output, then final learner confidence checklist. Checklist is self-assessment, not measured mastery. |

Reuse current shared assets from `assets/` instead of duplicating or changing them per project. When explicitly asked to fix a shared UI behavior, update shared code, maintain cache-busting asset versions for the affected pages, and ensure all three reference projects still pass. Never let a new project's presentation silently regress older projects.

## 5. Build, verify, publish — in this order

- [ ] Read AGENTS.md and inspect all three references, then select the reference with the closest teaching complexity.
- [ ] Implement genuine runnable source and project README; cover appropriate valid requests and invalid cases with real tests.
- [ ] Create complete replay data, source snapshots, mentor Q&A, final output and review; ensure counts are derived from actual contents.
- [ ] Add a new wrapper in `tests/` invoking the common verifier, modeled on [verify-tasks.cjs](tests/verify-tasks.cjs) (actual total, code, commands, files, Java test count and output-example count). Extend validation for the genuinely new project if necessary; never suppress existing checks to pass. For a different stack, use a suitable equivalent verifier.
- [ ] Run the new replay check and all existing checks from repository root:

  ```bash
  node tests/verify.cjs
  node tests/verify-calculator.cjs
  node tests/verify-tasks.cjs
  node tests/verify-<new-project>.cjs
  ```

- [ ] Run actual Java tests from the new project's `project/` directory with `mvn -B test`. Package and perform real JVM/HTTP smoke checks (correct response bodies and status codes), using a unique local port where appropriate.
- [ ] Extend [.github/workflows/verify.yml](.github/workflows/verify.yml) with the new project's equivalent runtime and replay checks. Extend [.github/workflows/pages.yml](.github/workflows/pages.yml) so the new project's HTML and JS are published.
- [ ] Update root [README.md](README.md) and [index.html](index.html) catalog with the new name, actual counts and correct relative links. Preserve existing project folders, styling and data.
- [ ] Review diff and verify the new and all existing projects still work. Publish to GitHub. Inspect Pages deployment and the published URL, rather than guessing the page is live.
- [ ] On the live page, check intro, file creation, a code event, a terminal event, mentor and terminal state, coordinates, output/checklist, Play and arrow navigation. State any checks still pending or unsuccessful. Share the exact published GitHub Pages link.

## 6. Handoff to the next AI

Use the following as the starting instruction for the next mini-project:

> Read AGENTS.md and PROJECT_CREATION_GUIDE.md in this repository. Open and inspect the three canonical references: hello-rest-api, calculator-api and task-manager-api. Create only the requested new mini-project in a separate directory, using the same shared workbench, lesson structure, mentor format, terminal behavior, final output, confidence checklist and verification workflow. Keep the existing projects intact. Run the required checks, update the catalog and deployment workflow, verify GitHub Pages, then provide the published project link. Do not claim simulated terminal output is running Java.
