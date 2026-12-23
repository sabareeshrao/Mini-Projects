# Mini Projects — contribution rules
Build projects for absolute beginners and recently graduated learners. Assume no prior knowledge of Spring Boot or HTTP; teach the necessary concepts before using them.
- Keep one mini-project per directory with a runnable source tree, ordered replay data, static browser entry point, and test instructions.
- Reuse the existing GradStudio Version 3 developer-demo workbench, including separate Stages / Files tabs, actual indented hierarchy, circular coordinate canvas on the right, original highlighted lines and floating mentor. Do not redesign or replace it without explicit permission. Use pure black and orange only for accents; slim neutral scrollbars.
- Preserve existing projects and data. Add one new project at a time; update the catalog only after source and replay verification.
- Teach one concept per step; normally show 1–8 meaningful changed lines. Start with the smallest possible code. Replay actual source snapshots, including modifications, never fabricated source or time.
- Provide a dedicated mentor explanation for every step, including setup, commands and testing. Use roughly 40–65 simple words across two short paragraphs per step, plus one quick comprehension check. Explain terms before using them; split explanations and code into further steps instead of increasing density. Never front-load an entire configuration or class. Avoid unexplained jargon, repetition, and filler.
- Terminal output in the static simulator is expected or explicitly captured; do not represent demonstrations as live JVM execution. Commit runnable tests and verify actual backend behavior separately.
- Prefer local, free technologies; no AWS credentials, paid APIs or mandatory production infrastructure.
- Use Java 17 and Maven for the initial Java sequence; introduce new libraries gradually, pin dependencies and record requirements.

- Every project must open with a proper introduction before the first source edit: real-world problem, final behavior, request/response or system flow, prerequisite concepts, and a short roadmap. Explain why each technology is used, clearly distinguish simulator from local execution, and include a dedicated intro mentor lesson. Do not count introduction as a coding step.
- Plain Left and Right arrows must move replay steps even when the code editor, buttons, explorer, terminal, coordinate map or mentor has focus. Shift+arrows on the focused mentor handles move/resize the window instead.

- Every introduction must include a compact project metadata table: difficulty, programming language/version, framework/version, build tool, API/protocol, testing, tools and infrastructure (only entries applicable to that project). Give a short plain-language purpose for every technology, then clarify prerequisites and local execution.
