# DAY 16 · Meeting Intelligence Agent: Audio/Video → Transcript → Decisions, Action Items &amp; Follow-ups

> Source: [Day 16 · Meeting Intelligence](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) — `20_Agentic_AI_Projects_in_20_Days.xlsx`.
> Imported reference instructions only; project work, example metrics and checklist items are not marked complete.

Phase 4 · Production &amp; capstone   ·   Difficulty: Intermediate–Advanced   ·   ~8 focused hours (blocks A–G)

Original calendar date formula: `=Calendar!B21` (dynamic in the workbook).

[← Overview](README.md) · [Calendar](https://docs.google.com/spreadsheets/u/0/d/1c_cSw83P9VxskJicTn9qtjJ5INYW3bKd/htmlview) · [← Day 15](day-15-browser-agent.md) · [Next →](day-17-eval-harness.md)

[Shared setup guide](setup-guide.md) · [All 20 projects](README.md)


## PROJECT CARD

### Topics covered
Multimodal agents (speech + vision) · speech-to-text with timestamps · long-transcript map-reduce · structured extraction with evidence timestamps · optional diarization · translation · drafting actions (email, calendar) behind approval · WER evaluation

### Tech stack
faster-whisper (local) or an API transcription model, ffmpeg, LangGraph (map-reduce), Pydantic, a vision-capable model for slide keyframes, ics (calendar files), jiwer (WER), Streamlit

### Why this gets interviews
Agents aren't only text. Meeting assistants are one of the most widely adopted AI products, and building one end to end (audio processing, long-context handling, structured outputs with evidence, and safe follow-up actions) covers a lot of interview ground. The repo's version needs a ready-made transcript; yours starts from the raw recording.

### What you'll build
Upload a meeting recording (audio or video, 15–60 min). Get: a timestamped transcript, an executive summary, decisions, action items {owner, task, due date, evidence timestamp}, open questions and risks, an optional translated summary, slide text extracted from shared-screen keyframes (video), a follow-up email draft and .ics calendar entries for agreed meetings. Nothing is sent automatically; you approve drafts in the UI. Every action item links to the exact moment in the recording where it was said.

### Architecture (flow)
Recording → ffmpeg (extract 16 kHz mono audio; for video, keyframes every 30 s) → faster-whisper (segments with timestamps) → [optional diarization → speaker labels] → chunk transcript (~10 min windows, overlap) → MAP: per-chunk extraction {decisions, actions, questions} with timestamps → REDUCE: merge + dedupe + resolve owners/dates → keyframes → vision model → slide text (attached to time ranges) → Summary + structured notes → Drafts: email + .ics → Approval UI → export markdown/JSON

### Base project (from the repo)
[AutoGen notebook: video transcript + translation with Whisper (archived framework)  ↗](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_video_transcript_translate_with_whisper.ipynb)

[Repo agent: 10-meeting-notes-agent  ↗](https://github.com/ashishpatel26/500-AI-Agents-Projects/tree/main/agents/10-meeting-notes-agent)

### Current references
[faster-whisper  ↗](https://github.com/SYSTRAN/faster-whisper)

[OpenAI Whisper  ↗](https://github.com/openai/whisper)

[Agent Framework multimodal-input samples (vision)  ↗](https://github.com/microsoft/agent-framework/tree/main/python/samples/02-agents/multimodal_input)

[jiwer (word error rate)  ↗](https://github.com/jitsi/jiwer)

[pyannote.audio (speaker diarization, stretch)  ↗](https://github.com/pyannote/pyannote-audio)


## 1 · SETUP (block B · 08:30–09:30)

**#** | **Step** | **Details** | **✓**

### 1. Install ffmpeg + packages

faster-whisper runs locally on CPU (slower) or GPU (fast). Model sizes trade speed for accuracy; start with a small model, then compare.

**Command / config**

```text
# macOS: brew install ffmpeg   |   Ubuntu: sudo apt install ffmpeg
uv add faster-whisper langgraph langchain "langchain[openai]" pydantic ics jiwer streamlit python-dotenv
```

### 2. Get recordings responsibly

Record 3–5 mock meetings with friends (with their consent), or use public meeting recordings published by a government body (check reuse terms). Never use recordings of people who didn't agree to it.

**Command / config**

```text
data/meetings/*.mp4|.m4a
```

### 3. Make a mini ground truth

For 1 meeting, hand-correct a 5-minute transcript slice (for WER) and write the true list of decisions and action items for all meetings.

**Command / config**

```text
evals/meeting_truth.json
```

### 4. Run the repo baseline

Run 10-meeting-notes-agent on your transcript text to compare notes quality.

**Command / config**

```text
cd 500-AI-Agents-Projects/agents/10-meeting-notes-agent && pip install -r requirements.txt && python agent.py
```


## 2 · BUILD STEPS (your day plan, by time block)

A 08:00–08:30 Understand   B 08:30–09:30 Set up + run the repo baseline   C 09:30–12:30 Build the core   D 13:15–15:15 Production upgrades   E 15:15–16:15 Evaluate &amp; measure   F 16:15–17:15 Ship: README, demo, deploy   G 17:15–18:00 LinkedIn post + interview prep

**Block** | **Step** | **Exactly what to do** | **Done when…** | **✓**

### 1. Skim the Whisper notebook + plan your schema

**Block:** A · 08:00–08:30

**Exactly what to do:** The notebook shows transcription + translation as agent tools. Design your output schema now: ActionItem{owner, task, due: date | None, evidence_ts: str, confidence}, Decision{text, evidence_ts}, Question{text, evidence_ts}.

**Done when…:** schemas.py.

### 2. Audio pipeline

**Block:** C · 09:30–12:30

**Exactly what to do:** ffmpeg -i input -ac 1 -ar 16000 audio.wav. Transcribe with WhisperModel(size, compute_type=...) and keep segment start/end times. Save the transcript as JSON and as readable [mm:ss] lines.

**Done when…:** Transcript JSON for 1 meeting.

### 3. Chunking for long meetings

**Block:** C · 09:30–12:30

**Exactly what to do:** Split into ~10-minute windows with 1-minute overlap, keeping timestamps. That avoids the “lost in the middle” problem and lets you process chunks in parallel.

**Done when…:** Chunks with time ranges.

### 4. Map-reduce extraction (LangGraph)

**Block:** C · 09:30–12:30

**Exactly what to do:** Use Send to fan out one extraction per chunk (structured output with evidence timestamps), then a reduce node that merges duplicates (same task mentioned twice), resolves relative dates (“next Friday” → actual date, using the meeting date), and normalizes owner names.

**Done when…:** Merged action items with timestamps.

### 5. Summary + quality rules

**Block:** C · 09:30–12:30

**Exactly what to do:** Executive summary (≤150 words), decisions, actions, open questions, risks. Rules: an action item needs an owner OR is flagged “owner unclear”; nothing without an evidence timestamp; no invented due dates.

**Done when…:** Notes for 3 meetings.

### 6. Vision: slides from screen shares (video)

**Block:** D · 13:15–15:15

**Exactly what to do:** Extract keyframes every 30 s (ffmpeg -vf fps=1/30), skip near-duplicates (image hash), and send unique frames to a vision-capable model to pull slide titles/bullets. Attach slide text to the matching transcript window as context.

**Done when…:** Slide text appears in notes for a video meeting.

### 7. Optional: speakers + translation

**Block:** D · 13:15–15:15

**Exactly what to do:** Diarization with pyannote.audio (needs a Hugging Face token and accepting the model terms) to label speakers. Translation: a summary in a second language for global teams.

**Done when…:** Speaker-labeled transcript (stretch).

### 8. Follow-ups behind approval

**Block:** D · 13:15–15:15

**Exactly what to do:** Generate a follow-up email draft (to the attendees, listing decisions and owners) and .ics files for meetings agreed in the call (ics library). The UI shows them with Approve / Edit; nothing is sent automatically.

**Done when…:** Drafts + .ics downloadable after approval.

### 9. Streamlit app

**Block:** D · 13:15–15:15

**Exactly what to do:** Upload → progress → tabs: Summary, Action items (each with a ▶ timestamp link that seeks the audio player), Transcript (searchable), Drafts.

**Done when…:** Demo recorded.

### 10. Evaluation

**Block:** E · 15:15–16:15

**Exactly what to do:** WER on your hand-corrected 5-minute slice (jiwer), for 2 Whisper model sizes. Action-item precision/recall against your truth list across all meetings. Processing speed (real-time factor = processing time ÷ audio duration) and cost per hour of audio.

**Done when…:** Evaluation table in README.

### 11. Ship it

**Block:** F · 16:15–17:15

**Exactly what to do:** README: pipeline diagram, model-size trade-off table (WER vs. speed), action-item metrics, privacy notes (local transcription option, consent).

**Done when…:** Repo public + pinned.

### 12. Post + interview prep

**Block:** G · 17:15–18:00

**Done when…:** Post scheduled.


## 3 · MAKE IT STAND OUT (what recruiters and interviewers notice)

- ★ Every action item links to the exact second it was said: verifiable notes.

- ★ A model-size trade-off table (WER vs. speed vs. cost), measured rather than assumed.

- ★ Truly multimodal: audio + video keyframes → slide text.

- ★ Follow-ups drafted but never sent without approval; local transcription for privacy.


## 4 · METRICS TO MEASURE (these feed your resume bullets and post)

| # | Metric | How to measure it |
| --- | --- | --- |
| 1 | Word error rate (WER) | jiwer on a hand-corrected 5-minute slice, per model size. |
| 2 | Action-item precision / recall | Against your manual list across meetings. |
| 3 | Real-time factor | Processing time ÷ recording length. |
| 4 | Cost per hour of audio | Transcription + LLM tokens (local transcription = $0 API). |

## 5 · COMMON PITFALLS AND FIXES

| # | Pitfall | Fix |
| --- | --- | --- |
| 1 | Hallucinated action items | Require evidence timestamps; drop items without them. |
| 2 | Duplicate items across chunks | Overlap-aware reduce step that merges by similarity. |
| 3 | Relative dates resolved wrong | Pass the meeting date; resolve in code where possible. |
| 4 | Slow CPU transcription | Smaller model, int8 compute, or GPU; report the trade-off. |
| 5 | Consent and privacy | Only record with consent; offer local processing; never auto-send. |

## 6 · WHAT YOU'LL LEARN

- • Speech-to-text pipelines and the accuracy/speed trade-offs of model sizes.

- • Map-reduce over long inputs with LangGraph's Send.

- • Evidence-grounded structured extraction (timestamps as citations).

- • Using vision models on video keyframes.

- • Measuring speech systems (WER) and designing approval for outbound actions.


## 7 · RESUME BULLETS: Google XYZ formula (“Accomplished [X] as measured by [Y], by doing [Z]”)

Numbers in [brackets] are targets/examples. Replace each with your measured value from block E before using it. The impact column is the business reason the number matters; use it when you talk about the bullet.

**#** | **Resume bullet** | **Impact once implemented**

### 1

Turned [60]-minute meeting recordings into structured notes in ~[4] min with [0.9x] action-item recall by building a multimodal pipeline (faster-whisper + LangGraph map-reduce + vision on slide keyframes) with timestamped evidence for every item.

**Impact once implemented:** Saves ~[20] minutes of note-taking per meeting and reduces dropped follow-ups.

### 2

Benchmarked [2] Whisper model sizes on WER ([X]% vs [Y]%) and real-time factor, choosing a configuration that cut processing time [Z]× with &lt; [1] pt WER loss.

**Impact once implemented:** Evidence-based model selection for cost and latency.

### 3

Kept all outbound actions (emails, calendar invites) behind human approval and offered fully local transcription for privacy-sensitive meetings.

**Impact once implemented:** Removes the two biggest blockers to adopting meeting AI: privacy and unwanted automated messages.


## 8 · INTERVIEW QUESTIONS YOU'LL LIKELY GET, AND HOW TO SHINE

**#** | **Question** | **Strong answer (rewrite in your own words, with your numbers)** | **How to shine**

### 1. How do you handle a 2-hour meeting that doesn't fit in context?

**Strong answer (rewrite in your own words, with your numbers):** Map-reduce. I split the transcript into roughly 10-minute windows with overlap, extract structured items from each in parallel (each keeping its timestamps), then a reduce step merges duplicates, resolves dates and normalizes owners. Even when a long context would fit, chunking tends to extract more reliably than one giant prompt, and it parallelizes. The overlap keeps items that straddle a boundary from being lost.

**How to shine:** Mention parallelism + lost-in-the-middle.

### 2. How do you prevent hallucinated action items?

**Strong answer (rewrite in your own words, with your numbers):** Every item must carry an evidence timestamp from the transcript, and items without one are dropped. The UI links each item to that moment in the recording so a human can verify it in seconds. I also measured precision and recall against a manual list: precision [X], recall [Y]. Most misses were implicit commitments (“I'll take a look”), which I handle as low-confidence items.

**How to shine:** Timestamps as citations is the key idea.

### 3. How did you choose the transcription model?

**Strong answer (rewrite in your own words, with your numbers):** I measured. Two model sizes on a hand-corrected 5-minute slice: WER [X]% vs [Y]%, and real-time factors of [a] and [b] on my machine. The smaller model was [Z]× faster with less than a point of WER loss, which barely affected action-item recall, so it became the default, with the larger one as an option for noisy recordings.

**How to shine:** Tie the low-level metric (WER) to the business metric (action-item recall).

### 4. What's multimodal about this, and why does it matter?

**Strong answer (rewrite in your own words, with your numbers):** Audio is turned into text with timestamps, and for video I sample keyframes, drop duplicates, and use a vision model to read shared slides, attaching that text to the matching part of the conversation. A lot of meeting content lives on the screen (numbers, names, decisions on a slide), so audio-only notes miss it.

**How to shine:** Give an example of info that only existed on a slide.

### 5. What privacy concerns come with meeting AI?

**Strong answer (rewrite in your own words, with your numbers):** Consent to record; data residency, which is why I support local transcription so audio never leaves the machine; retention (delete raw audio after processing if desired); access control on transcripts; and no automatic outbound messages, so emails and invites are drafted and approved by a human. I'd also mask sensitive data in stored transcripts for regulated teams.

**How to shine:** Covering consent first shows the right priorities.


## 9 · LINKEDIN POST (copy, then replace every [bracket] with your real numbers and links)

```text
Every action item in my AI meeting notes comes with a timestamp. Click it → hear the exact moment it was said. ⏱️

Today's build: a multimodal meeting intelligence agent.

🎙️ Recording → local transcription (faster-whisper)
🧩 Long meetings split into chunks and processed in parallel (LangGraph map-reduce)
✅ Extracts decisions, action items (owner + due date), open questions, risks
🖼️ For video: reads shared slides from screenshots with a vision model
📧 Drafts the follow-up email + calendar invites, which only go out after I approve them

Measured on [5] meetings:
• Action-item recall: [0.9x]
• Transcript WER: [X]% (smaller model) vs [Y]% (larger), with the smaller one [Z]× faster
• 60-minute meeting → notes in ~[4] minutes

My favorite rule: no timestamp, no action item. It kills hallucinations instantly.

Code: [GitHub link]

#MultimodalAI #AgenticAI #Whisper #LangGraph #Productivity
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
