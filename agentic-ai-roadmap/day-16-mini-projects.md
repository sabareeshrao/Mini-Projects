# Day 16 — Meeting Intelligence Agent: mini-project build briefs

Source: [original Day 16 workbook instructions](day-16-meeting-intelligence.md). Prerequisites: Reuse [Day 01](day-01-mini-projects.md) evidence records and map-style parallelism, [Day 02](day-02-mini-projects.md) chunking, [Day 10](day-10-mini-projects.md) approval. Only user-authorized recordings; no voice identification or messages sent automatically.

**Scope:** 10 mini-projects; all are pending. Descriptions only. Build in the listed dependency order. There is no minimum or maximum count: a separate project must teach a distinct, demonstrable learning objective. Consolidate supporting tasks, reuse earlier components rather than reteaching them, and split further only when a genuine new learning prerequisite warrants it.

For future implementation, follow [AGENTS.md](../AGENTS.md) and [PROJECT_CREATION_GUIDE.md](../PROJECT_CREATION_GUIDE.md). Each brief defines a runnable Python learning project or the final integration. Use the existing GradStudio replay format, progressive snapshots, real tests and explicit input/output examples. Prefer deterministic offline fixtures, opt-in live service calls, least-privilege permissions and no secrets or private data in source/logs. Label mock and real results separately, benchmark honestly, and preserve the original workbook's final feature requirements.

## Multimodal input and timestamped records

| Mini-project | Build brief |
|---|---|
| **01 — Meeting Dataset and Evidence Schemas** | Prepare authorized or synthetic meeting recordings and human-annotated decisions, tasks, owners, due dates and evidence times. Define validated ActionItem, Decision and Question models; set explicit unknown owner/date behavior and keep truth labels separate from model inputs. |
| **02 — Media Extraction and Timestamped Transcription** | Use ffmpeg to extract 16 kHz mono audio from user-provided audio/video, transcribe with faster-whisper and retain segment start/end timestamps. Export JSON and readable mm:ss transcript; test silence, unsupported input and errors, prefer local transcription and never fill missing audio. |
| **03 — Long Transcript Windowing** | Split timestamped transcripts into roughly ten-minute windows with one-minute overlap, retaining absolute times and segment identity. Verify coverage, no dropped sentences, deduplicated overlap and handling of short transcripts. |
| **04 — Parallel Structured Meeting Extraction** | Fan out per-window extraction through LangGraph Send, return validated decisions/actions/questions with timestamp evidence and merge by stable IDs. Keep each extraction grounded in actual transcript, handle missing owners or deadlines and test parallel branches and repeated topics. |
| **05 — Evidence-Aware Merge and Meeting Summary** | Deduplicate mentions across overlapping windows, resolve explicit relative dates using meeting date/time zone, normalize stated owner labels without inventing identity, and generate ≤150-word executive summary plus decisions, action items, open questions and risks. Check timestamp spans and flag unclear owner or date. |
| **06 — Video Keyframe and Slide Context Extractor** | Extract video keyframes about every 30 seconds, remove near-duplicates via image hash and use an optional vision model on authorized screen-share images to extract visible titles/bullets. Attach text to matching time windows, flag uncertain OCR, and avoid uploading recordings without permission. |
| **07 — Optional Speaker Labels and Translated Summary** | Add optional local diarization for anonymous speaker labels and optional translation of the evidence-grounded summary, with opt-in model credentials/terms where necessary. Preserve timestamps and original text, flag uncertainty and do not identify people from voices. |

## Follow-up, evaluation and delivery

| Mini-project | Build brief |
|---|---|
| **08 — Follow-Up Draft and Calendar Export Gate** | Prepare a follow-up email draft and .ics entries only for explicit agreed meetings, with recipients/time zones/owners derived from available authorized data. Require user review/edit before export; never send email or create live calendar events automatically. |
| **09 — Transcript and Action-Item Evaluation** | Compare two local Whisper model sizes on a hand-corrected five-minute slice using word error rate. Measure action precision/recall across annotated meetings, timestamp validity, real-time factor and cost per audio hour; record hardware, actual errors and privacy implications. |
| **10 — Meeting Intelligence Agent (Day 16 Integration)** | Combine consent-aware upload, extraction, timestamped transcription, chunked notes, optional slide/speaker/translation processing and reviewable follow-up drafts. Build a Streamlit UI with progress, summary, action timestamp seeking, searchable transcript and drafts; export Markdown/JSON/.ics after review. Document trade-offs and limitations in README. |
