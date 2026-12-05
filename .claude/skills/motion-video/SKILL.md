---
name: motion-video
description: Analyse a reference motion video frame by frame (timeline, motion, typography, colour, transitions, audio/VO timing) and/or produce a polished, studio-grade product motion video for a project in that design language (kinetic typography locked to voiceover, real product UI in 2.5D, varied worlds, logo resolve) using Remotion. Use when the user shares a reference video to study, asks for a promo/launch/explainer/showcase video of their app or product, or asks to recreate a video's motion style. Not for slideshow or template videos.
---

# Motion video: reference analysis → product film

Two modes. Do the one the user asks for; if they ask for both, finish and get approval for the
analysis before building anything.

- **Analyse** a reference video → a production-level breakdown and transferable principles.
- **Produce** a motion video for a project → brief, script, storyboard, Remotion build, QC'd render.

Read these as needed (paths relative to this skill's directory):

| File | When |
|---|---|
| `references/analysis-workflow.md` | Analysing any reference video |
| `references/case-study-motionstash.md` | Worked example of a full breakdown, and the source of the default style |
| `references/motion-principles.md` | Before writing a script or storyboard |
| `references/techniques.md` | While building scenes (Remotion recipes) |
| `references/production-pipeline.md` | Planning and running a production |
| `references/qc-checklist.md` | Before showing any render |
| `references/voiceover.md` | Any voiceover/speech: ai33.pro TTS (default voice Bella), `scripts/tts.sh` |
| `scripts/analyze_video.sh` | probe + every frame + numbered contact sheets + cut detection |
| `scripts/keyframe.sh` | full-res frames by number |
| `scripts/sample_colors.py` | measured colours |
| `scripts/analyze_audio.py` | loudness, onsets, brightness, Whisper word-timed transcript |

## Mode 1 — Analyse a reference

1. Work in a scratch directory, never in the user's project.
   `bash scripts/analyze_video.sh <video> <work>` then read **every** contact sheet in order.
2. Pull full-res key frames for typography, texture and small details.
3. `python3 scripts/analyze_audio.py <video> --transcribe` (venv instructions in the script header)
   for VO words and timing, loudness, SFX onsets.
4. Sample colours from representative frames.
5. Write the breakdown in the section order used by `case-study-motionstash.md`, including
   "what could not be determined". Separate observed facts from inferences. Never claim
   frame-by-frame inspection unless every sheet was read; never describe sounds you only measured.
6. Finish with the transferable principles. If the user wants the analysis kept, save it as a new
   `references/case-study-<name>.md` in this skill so future productions can use that style.

## Mode 2 — Produce a video for a project

Follow `references/production-pipeline.md`. Non-negotiables:

1. **Understand the product first**: README, routes, components, brand tokens; run it and capture
   real screens with Playwright (2×). Write `brief.md` (one-line pitch, audience, feeling, 3–5
   provable features, brand system, cultural/locale context).
2. **Script before pixels**: short clauses, narrative arc hook → tension → promise → proof →
   feeling → brand; mark breaths and the stressed word of each clause.
3. **Storyboard and stop**: beat sheet table + one style frame per beat as a contact sheet.
   Get the user's approval before the full build.
4. **Build in Remotion** in a separate folder (e.g. `video/`), never inside the app's source.
   Build the system (type, accent, grain, word reveal, easing) first, then scenes.
5. **Style source**: use the case study the user names (default: `case-study-motionstash.md`) for
   the motion language — constant typographic system, one accent, type that materialises on the VO,
   varied worlds, real UI lifted into 2.5D, a character/emotional beat, logo grown from the film.
   Adapt it to the product's own brand; do not copy the reference's content, wordmark or assets.
6. **QC your own render like a reference**: run `analyze_video.sh` on it, read the sheets, and
   pass `references/qc-checklist.md` before showing it.
7. **Assets**: use the product's real screens and the user's brand assets. Only use music, VO,
   footage and fonts the user provides or that are licensed; list every placeholder.
   Ask before generating a synthetic voice.

## Quality bar

Reject your own output if it looks like a slideshow: static screenshots with fades, uniform shot
lengths, text flying in from the side, more than one accent colour, captions not locked to timing,
or a logo pasted on an end card. Every beat must have a reason, camera life, and a transition chosen
for it.
