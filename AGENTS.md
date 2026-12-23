# Mini Projects — contribution rules

## Required starting point for every AI contributor

1. Read [PROJECT_CREATION_GUIDE.md](PROJECT_CREATION_GUIDE.md) before creating a new lesson. It contains the reference files, replay landmarks, data contracts and release checklist.
2. Inspect these three approved reference implementations (the lesson format is mandatory, not just inspiration): [Hello REST API](hello-rest-api/) for beginner setup and GET; [Calculator REST API](calculator-api/) for operations and error handling; [Task Manager REST API](task-manager-api/) for multi-file CRUD, final output and review. Use the Task Manager page shell and current shared assets as the baseline.
3. Add only the requested new project in its own directory; do not replace, copy old lesson content, or redesign the existing projects. Complete the guide’s verification and publishing checklist before reporting completion.

## Teaching and UI rules
Build projects for absolute beginners and recently graduated learners. Assume no prior knowledge of Spring Boot or HTTP; teach the necessary concepts before using them.
- Keep one mini-project per directory with a runnable source tree, ordered replay data, static browser entry point, and test instructions.
- Reuse the existing GradStudio Version 3 developer-demo workbench, with only the actual indented file hierarchy on the left; keep the stages list below Mentor Explanation on the right, circular coordinate canvas on the right, original highlighted lines and floating mentor. Use one-pixel visible draggable dividers with a usable pointer hit area. Do not redesign or replace it without explicit permission. Use pure black and orange only for accents; slim neutral scrollbars.
- Preserve existing projects and data. Add one new project at a time; update the catalog only after source and replay verification.
- Teach one concept per step; normally show 1–8 meaningful changed lines. Start with the smallest possible code. Replay actual source snapshots, including modifications, never fabricated source or time.
- Provide a dedicated mentor explanation for every step, including setup, commands and testing. Start every coding and command mentor lesson with one brief 18–36-word overview paragraph: connect to the previous change, explain what we are doing now and why it matters. Then use a code chip for each newly highlighted non-blank source line, followed immediately by one short plain-English sentence describing what it does. Commands receive a command chip and just one short explanation too. Do not add lengthy paragraphs, keyword-by-keyword breakdowns, or distracting questions between code chips. Preserve the introduction mentor explanation. Explain terms before using them; split explanations and code into further steps instead of increasing density. Never front-load an entire configuration or class. Avoid unexplained jargon, repetition, and filler.
- Terminal output in the static simulator is expected or explicitly captured; do not represent demonstrations as live JVM execution. Commit runnable tests and verify actual backend behavior separately.
- Prefer local, free technologies; no AWS credentials, paid APIs or mandatory production infrastructure.
- Use Java 17 and Maven for the initial Java sequence; introduce new libraries gradually, pin dependencies and record requirements.

- Every project must open with a proper introduction before the first source edit: real-world problem, final behavior, request/response or system flow, prerequisite concepts, and a short roadmap. Explain why each technology is used, clearly distinguish simulator from local execution, and include a dedicated intro mentor lesson. Do not count introduction as a coding step.
- Plain Left and Right arrows must move replay steps even when the code editor, buttons, explorer, terminal, coordinate map or mentor has focus. Shift+arrows on the focused mentor handles move/resize the window instead.

- Every introduction must include a compact project metadata table: difficulty, programming language/version, framework/version, build tool, API/protocol, testing, tools and infrastructure (only entries applicable to that project). Give a short plain-language purpose for every technology, then clarify prerequisites and local execution.

- Finish every mentor explanation, including the introduction and terminal steps, with one beginner-level interview question and a direct, concise answer tied to the just-taught concept. Keep the question and answer at the bottom, after the overview and all code chips. Avoid repetition and advanced topics not yet taught.

- Add a dedicated last replay step after implementation and testing: an interactive learning and confidence checklist of concrete, project-specific skills phrased as “I can…”. Keep checks learner-controlled, persist them locally if possible, link back to the relevant teaching steps, and label the count as self-assessment rather than measured mastery. The step must be separate from the ordinary code/test replay.

- Immediately before the final confidence checklist, include a separate visual final output step: show what the learner has actually built from the client/user viewpoint, including representative request/response or application behavior and test results. For backend-only projects, use honest static output previews; do not invent a frontend or portray Java as executing inside the browser.

- Replay Play must visibly advance immediately on click, continue automatically at a readable interval, pause on demand or manual navigation, and restart from the beginning if pressed on the final step. Do not disable Play permanently at the end.

- Teach terminal fundamentals as actual replay steps: inspect working directory, create and enter the project directory, confirm Java and Maven, optionally open the editor, use mkdir -p for each new source directory, and touch every file before its first code edit. Show real empty file creation in the hierarchy with zero code blocks, then reveal code only on its own step. Include practical ls, cat and find demonstrations. Explain each command in its own mentor lesson with a command chip, expected output and an interview Q&A. Use Bash/Git Bash, clearly mark optional tools and expected outputs.

- The terminal must stay available across replay steps, maintain command history only up to the selected step, use a thin draggable vertical resize boundary, provide minimize, maximize/restore, close and reopen controls, and persist chosen height/maximization settings. On each new replay step, automatically open the terminal for a command or minimize it for a non-command step, even after a manual close. Manual open/minimize/close applies only to the current step and must remain respected during same-step redraws. The terminal is an expected-output replay, never a live shell.

- When Coordinates is open, hide the right-side Stages list entirely so the coordinate canvas gets the freed vertical space. Restore Stages automatically when Coordinates closes; do not redraw or move the existing workbench.

- Open Mentor Explanation by default on the first visit, without stealing keyboard focus. An explicit close or reopen is remembered for that project and survives step navigation/reload. Default to approximately 30% viewport width and 61% height on desktop with minimum sizes and viewport clamps; preserve the learner’s relative position, size and font setting after drag/resize.
