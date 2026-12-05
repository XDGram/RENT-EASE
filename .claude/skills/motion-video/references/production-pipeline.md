# Production pipeline: project → motion video

## Phase A — Understand the project (no motion yet)
1. Read the README, routes/pages, key components, data, and brand tokens (colours, fonts, logo).
2. Run the product and capture it (Playwright) — every screen you might show, at 2×.
3. Write a **project brief** (`video/brief.md`):
   - product in one sentence; audience; the one feeling the viewer should leave with
   - 3–5 features worth showing, each with the exact screen/flow that proves it
   - brand system: typeface(s), palette (+ one accent), logo, tone of voice
   - market/cultural context (e.g. locale, currency, imagery) that must stay consistent

## Phase B — Concept and script
4. Pick the narrative arc (see `motion-principles.md` §2) and write the script as short clauses.
   Target 20–40 s. Mark the breaths. Mark the stressed word in each clause (the cut point).
5. For each clause define its **world** (background/medium) and **device** (type treatment,
   transition in, transition out). Keep the typographic system constant.
6. Decide the signature moment (the reel's equivalent of "UI lifts off the screen" or
   "eyes become the logo") and the logo resolve.

## Phase C — Storyboard (get approval here)
7. Produce a beat sheet table: time · clause · world · on-screen text · motion · transition · SFX.
8. Render 1 still per beat (style frames) and show them as a contact sheet. **Stop for approval.**

## Phase D — Timing
9. Voiceover: use a provided VO, or plan timings for captions only (no VO). If generating a
   synthetic VO, get the user's OK first. Transcribe the VO with `scripts/analyze_audio.py
   --transcribe` to get word times; drive all word reveals from those times.
10. Music/SFX: only use tracks the user supplies or that are licensed for use. Without audio,
    still plan SFX cue points so they can be added later.

## Phase E — Build (Remotion)
11. Project layout:
```
video/
  package.json            remotion, @remotion/cli, react
  src/Root.tsx            <Composition id="Main" … fps={30} width={1920} height={1080}>
  src/Main.tsx            <Series> of scenes
  src/scenes/*.tsx        one file per beat
  src/system/             type styles, easing, colours, Grain, Words, Typewriter, …
  public/                 screenshots, logo, audio, noise.png
```
12. Build the system components first (type, accent, grain, word reveal), then scenes in order.
13. Keep the video outside the app's source tree (separate folder/package) so the product is untouched.

## Phase F — Review loop
14. Render stills at every cut and mid-animation; read them. Fix collisions, overflow, legibility.
15. Render a low-res draft (`--scale=0.5`), run `analyze_video.sh` on your own render and read the
    contact sheets exactly as you did for the reference. Compare against the QC checklist.
16. Final render 1920×1080 (and 1080×1920 / 1080×1350 cut-downs if needed), H.264 CRF 18, AAC 320k.

## Phase G — Deliver
17. Deliver the MP4, the beat sheet, and the source. List anything placeholder (music, VO, stock).
