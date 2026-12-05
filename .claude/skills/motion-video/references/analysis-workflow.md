# Analysing a reference video

Goal: a breakdown precise enough that someone who never saw the video could rebuild its
motion language. Every claim must trace back to a frame you looked at or a number you measured.

## Step 1 — Measure the file
`scripts/analyze_video.sh <video> <work_dir>` → read `probe.txt`.
Record fps, resolution, duration, codec, audio presence, and the muxer tag. A platform re-encode
(Twitter/X, Instagram, YouTube) changes fps and size; say so — it limits timing precision.

## Step 2 — Look at every frame
- Read **every** contact sheet in order (`sheets/s01.png` …). Each tile carries its frame number
  and timestamp. Do not skip sheets; transitions hide in 2–3 frames.
- While reading, keep a running log: `frame → what changed` (new element, cut, text change,
  camera move, colour shift).
- For anything ambiguous (font class, texture, small text, effect type) pull full-res frames with
  `scripts/keyframe.sh <video> <work_dir> <n> <n> …` and read them.
- Only say "frame by frame" if you actually read all sheets. If you sampled, say "sampled every N frames".

## Step 3 — Find the structure
- Hard cuts: `cuts.txt` (ffmpeg scene score). Lower the threshold (0.1) to catch soft transitions;
  confirm each one on the sheets.
- Group frames into **scenes** (a new world/background) and **beats** (a text or element change
  inside a scene).
- Measure durations: shot length, how many frames each animation takes, holds.

## Step 4 — Measure the audio
`scripts/analyze_audio.py <video> --transcribe` (see the script header for the venv).
- Transcript with word times → align each word with the frame where its visual appears.
  Compute lead/lag (e.g. "captions land 0–2 frames before the word").
- Loudness curve → where music swells, where it drops (breaths, ending fade).
- Onset clusters → SFX accents (pops, typing, whooshes). Match them to visual events.
- Be honest: without listening you cannot name instruments, genre or voice character.

## Step 5 — Sample the look
`scripts/sample_colors.py <frame.png> x,y …` and `--top 8` on representative frames.
Record background, ink, accent, and each scene's palette. Note grain, blur, bloom, shadows.

## Step 6 — Write the breakdown
Use the section order of `case-study-motionstash.md`:
0 source facts · 1 script · 2 timeline (scene by scene with frame numbers) · 3 motion language
table · 4 visual design · 5 composition · 6 transitions · 7 audio · 8 likely tools · 9 why it
works · 10 what could not be determined.

Rules:
- Timestamps as seconds and frame numbers.
- Separate **observed** from **inferred** (tools, techniques, intent). Label inferences.
- Section 10 is mandatory. List every unknown instead of guessing.

## Step 7 — Extract the transferable language
End with 5–10 principles that would make *another* product's video feel like this one
(e.g. "every clause gets its own world, typography is the constant"). Those principles — not the
specific scenes — are what the production phase reuses.
