# Day 16 — Meeting Intelligence Agent: mini-project build briefs

Source: [original Day 16 workbook instructions](day-16-meeting-intelligence.md). Read the [shared implementation contract](IMPLEMENTATION_CONTRACT.md), [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md) before any future implementation.

**Scope:** 10 mini-project specifications; 0 completed, 9 required pending, 1 optional stretch pending. Documentation only. No minimum or maximum count. Build only a separately requested project. Follow the explicit dependencies; reuse earlier tested interfaces and do not rebuild unrelated components. Acceptance checks are future requirements, not claims that pending code or evaluations exist.

## Project index

| ID | Mini-project | Status |
|---|---|---|
| [D16-M01](#d16-m01) | Meeting Dataset and Evidence Schemas | Required pending |
| [D16-M02](#d16-m02) | Media Extraction and Timestamped Transcription | Required pending |
| [D16-M03](#d16-m03) | Long Transcript Windowing | Required pending |
| [D16-M04](#d16-m04) | Parallel Structured Meeting Extraction | Required pending |
| [D16-M05](#d16-m05) | Evidence-Aware Merge and Meeting Summary | Required pending |
| [D16-M06](#d16-m06) | Video Keyframe and Slide Context Extractor | Required pending |
| [D16-M07](#d16-m07) | Optional Speaker Labels and Translated Summary | Optional stretch pending |
| [D16-M08](#d16-m08) | Follow-Up Draft and Calendar Export Gate | Required pending |
| [D16-M09](#d16-m09) | Transcript and Action-Item Evaluation | Required pending |
| [D16-M10](#d16-m10) | Meeting Intelligence Agent (Day 16 Integration) | Required pending |

## Multimodal input and timestamped records

<a name="d16-m01"></a>
### D16-M01 — Meeting Dataset and Evidence Schemas

- **Status:** Required pending.
- **Learning objective:** Define timestamped meeting evidence and ground truth.
- **Prerequisites and reuse:** [D01-M18](day-01-mini-projects.md#d01-m18) — Research Baseline and Evaluation Harness.
- **Build brief:** Prepare authorized or synthetic meeting recordings and human-annotated decisions, tasks, owners, due dates and evidence times. Define validated ActionItem, Decision and Question models; set explicit unknown owner/date behavior and keep truth labels separate from model inputs.
- **Example input:** Authorized/synthetic recording; annotated decision and action with owner/due.
- **Expected output:** ActionItem/Decision/Question schema and human truth labels.
- **Acceptance criteria:** No invented owners/dates; timestamp validates within source; keep gold separate.

<a name="d16-m02"></a>
### D16-M02 — Media Extraction and Timestamped Transcription

- **Status:** Required pending.
- **Learning objective:** Convert permitted media and transcribe with absolute time.
- **Prerequisites and reuse:** [D16-M01](day-16-mini-projects.md#d16-m01) — Meeting Dataset and Evidence Schemas.
- **Build brief:** Use ffmpeg to extract 16 kHz mono audio from user-provided audio/video, transcribe with faster-whisper and retain segment start/end timestamps. Export JSON and readable mm:ss transcript; test silence, unsupported input and errors, prefer local transcription and never fill missing audio.
- **Example input:** Authorized 15-minute fixture, silence and invalid media.
- **Expected output:** 16kHz mono audio, JSON segments and mm:ss text or error.
- **Acceptance criteria:** Start/end ordered and bounded; silence retained; no reconstructed audio; local default.

<a name="d16-m03"></a>
### D16-M03 — Long Transcript Windowing

- **Status:** Required pending.
- **Learning objective:** Window long transcript with time-preserving overlap.
- **Prerequisites and reuse:** [D02-M03](day-02-mini-projects.md#d02-m03) — Token-Based Document Chunker; [D16-M02](day-16-mini-projects.md#d16-m02) — Media Extraction and Timestamped Transcription.
- **Build brief:** Split timestamped transcripts into roughly ten-minute windows with one-minute overlap, retaining absolute times and segment identity. Verify coverage, no dropped sentences, deduplicated overlap and handling of short transcripts.
- **Example input:** 25-minute transcript with a sentence at minute 9:45.
- **Expected output:** ~10-minute windows with 1-minute overlap, segment IDs.
- **Acceptance criteria:** No lost segments; overlap duplicates identifiable; absolute timestamps preserved.

<a name="d16-m04"></a>
### D16-M04 — Parallel Structured Meeting Extraction

- **Status:** Required pending.
- **Learning objective:** Extract decisions/actions/questions in parallel.
- **Prerequisites and reuse:** [D01-M10](day-01-mini-projects.md#d01-m10) — Parallel Researchers with LangGraph Send; [D16-M01](day-16-mini-projects.md#d16-m01) — Meeting Dataset and Evidence Schemas; [D16-M03](day-16-mini-projects.md#d16-m03) — Long Transcript Windowing.
- **Build brief:** Fan out per-window extraction through LangGraph Send, return validated decisions/actions/questions with timestamp evidence and merge by stable IDs. Keep each extraction grounded in actual transcript, handle missing owners or deadlines and test parallel branches and repeated topics.
- **Example input:** Two overlapping windows containing same task.
- **Expected output:** Structured chunk outputs with evidence timestamps and merge inputs.
- **Acceptance criteria:** Validate IDs/time; no branch lost; missing owner/due marked unknown.

<a name="d16-m05"></a>
### D16-M05 — Evidence-Aware Merge and Meeting Summary

- **Status:** Required pending.
- **Learning objective:** Resolve repeated meeting records and summarize evidence.
- **Prerequisites and reuse:** [D16-M04](day-16-mini-projects.md#d16-m04) — Parallel Structured Meeting Extraction.
- **Build brief:** Deduplicate mentions across overlapping windows, resolve explicit relative dates using meeting date/time zone, normalize stated owner labels without inventing identity, and generate ≤150-word executive summary plus decisions, action items, open questions and risks. Check timestamp spans and flag unclear owner or date.
- **Example input:** Repeated action, 'next Friday' with meeting date, unspecified owner.
- **Expected output:** Deduped actions with resolved date or unknown; ≤150-word executive summary.
- **Acceptance criteria:** Only explicit date resolved with known timezone; valid source times; no false attribution.

<a name="d16-m06"></a>
### D16-M06 — Video Keyframe and Slide Context Extractor

- **Status:** Required pending.
- **Learning objective:** Extract visible slide content aligned to meeting windows.
- **Prerequisites and reuse:** [D16-M02](day-16-mini-projects.md#d16-m02) — Media Extraction and Timestamped Transcription; [D16-M03](day-16-mini-projects.md#d16-m03) — Long Transcript Windowing.
- **Build brief:** Extract video keyframes about every 30 seconds, remove near-duplicates via image hash and use an optional vision model on authorized screen-share images to extract visible titles/bullets. Attach text to matching time windows, flag uncertain OCR, and avoid uploading recordings without permission.
- **Example input:** Authorized video with repeating title frame and new slide.
- **Expected output:** Deduped keyframes (~30s) and slide text attached by timestamp.
- **Acceptance criteria:** No invented OCR; near-duplicates dropped; authorized opt-in vision call only.

<a name="d16-m07"></a>
### D16-M07 — Optional Speaker Labels and Translated Summary

- **Status:** Optional stretch pending — not required for core integration.
- **Learning objective:** Optionally label anonymous speakers and translate supported summary.
- **Prerequisites and reuse:** [D16-M02](day-16-mini-projects.md#d16-m02) — Media Extraction and Timestamped Transcription; [D16-M05](day-16-mini-projects.md#d16-m05) — Evidence-Aware Merge and Meeting Summary.
- **Build brief:** Add optional local diarization for anonymous speaker labels and optional translation of the evidence-grounded summary, with opt-in model credentials/terms where necessary. Preserve timestamps and original text, flag uncertainty and do not identify people from voices.
- **Example input:** Two-speaker permitted fixture and requested translation.
- **Expected output:** Speaker A/B labels or unknown and translated summary with original evidence.
- **Acceptance criteria:** No identity inference from voices; timestamps retained; optional credentials/terms; core works without extension.

## Follow-up, evaluation and delivery

<a name="d16-m08"></a>
### D16-M08 — Follow-Up Draft and Calendar Export Gate

- **Status:** Required pending.
- **Learning objective:** Draft follow-up messages and calendar entries for review.
- **Prerequisites and reuse:** [D16-M05](day-16-mini-projects.md#d16-m05) — Evidence-Aware Merge and Meeting Summary; [D10-M07](day-10-mini-projects.md#d10-m07) — Approve, Edit and Reject Resumption.
- **Build brief:** Prepare a follow-up email draft and .ics entries only for explicit agreed meetings, with recipients/time zones/owners derived from available authorized data. Require user review/edit before export; never send email or create live calendar events automatically.
- **Example input:** Agreed meeting date/time and action list; ambiguous time fixture.
- **Expected output:** Email draft and reviewable .ics only when explicit date/time known.
- **Acceptance criteria:** No live email/calendar action; no guessed attendees or dates; user approval required for export.

<a name="d16-m09"></a>
### D16-M09 — Transcript and Action-Item Evaluation

- **Status:** Required pending.
- **Learning objective:** Measure transcription and action extraction quality.
- **Prerequisites and reuse:** [D16-M02](day-16-mini-projects.md#d16-m02) — Media Extraction and Timestamped Transcription; [D16-M05](day-16-mini-projects.md#d16-m05) — Evidence-Aware Merge and Meeting Summary.
- **Build brief:** Compare two local Whisper model sizes on a hand-corrected five-minute slice using word error rate. Measure action precision/recall across annotated meetings, timestamp validity, real-time factor and cost per audio hour; record hardware, actual errors and privacy implications.
- **Example input:** Human-corrected 5-minute slice for two models and annotated meetings.
- **Expected output:** WER, real-time factor, action precision/recall and cost/hour.
- **Acceptance criteria:** Same slice/ref labels; actual hardware/timing; report limitations, not fabricated scores.

<a name="d16-m10"></a>
### D16-M10 — Meeting Intelligence Agent (Day 16 Integration)

- **Status:** Required pending.
- **Learning objective:** Integrate timestamped meeting insights in a review client.
- **Prerequisites and reuse:** [D01-M19](day-01-mini-projects.md#d01-m19) — Streaming Research Dashboard; [D16-M05](day-16-mini-projects.md#d16-m05) — Evidence-Aware Merge and Meeting Summary; [D16-M06](day-16-mini-projects.md#d16-m06) — Video Keyframe and Slide Context Extractor; [D16-M08](day-16-mini-projects.md#d16-m08) — Follow-Up Draft and Calendar Export Gate; [D16-M09](day-16-mini-projects.md#d16-m09) — Transcript and Action-Item Evaluation.
- **Build brief:** Combine consent-aware upload, extraction, timestamped transcription, chunked notes, optional slide/speaker/translation processing and reviewable follow-up drafts. Build a Streamlit UI with progress, summary, action timestamp seeking, searchable transcript and drafts; export Markdown/JSON/.ics after review. Document trade-offs and limitations in README.
- **Example input:** Consented audio/video with decision, action and screen-share.
- **Expected output:** Summary/actions with seek links, searchable transcript and drafts/exports.
- **Acceptance criteria:** Timestamp seek accuracy; consent/privacy gates and actual eval; optional speaker/translation not required.

