# Baseline review (before graph design)

Reviewed the original upstream [agent.py at d201504d3ca57106084de43f75b286c6e1078524](https://github.com/ashishpatel26/500-AI-Agents-Projects/blob/d201504d3ca57106084de43f75b286c6e1078524/agents/01-web-research-agent/agent.py), Git blob `5fd549eb41a8d23524658e4f7427d7db51475379`. The source is referenced, not copied or modified.

1. **Single search:** `search_web` (lines 33–42) calls Tavily once for the entire query, then the graph connects search directly to synthesis (62–69).
2. **No deterministic citation verification:** synthesis (45–59) forwards truncated search snippets to a model and returns its text. There is no node comparing returned citations to the retrieved URLs or passages.
3. **No deeper research loop:** its only graph path (62–69) is search → synthesize → END. There is no follow-up search, gap reflection, or branching.

This lesson introduces explicit typed shared state and independent branches with a reducer. Its graph is a bounded local demonstration, not a replacement for the full Day 01 deep-research agent. Planning, dynamic Send fan-out, reflection, numbered writing, verification and comparative measurements are later lessons. The upstream baseline needs model/search credentials and was inspected but **not executed**; recorded baseline metrics remain pending.

## Benchmark freeze

Before implementing the new graph or tuning any prompts, freeze 15 questions across three domains in `evaluation/questions.json`. The SHA-256 digest is recorded in `evaluation/questions.sha256`. Keep the question set unchanged for the eventual baseline/enhanced comparison; run both against exactly the same questions and report actual measurements or pending. This lesson does not generate benchmark answers or claim measured quality, coverage, latency or cost.
