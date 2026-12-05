# Voiceover (text-to-speech) — ai33.pro

Use whenever the user asks for a voiceover or speech.

- **Script:** `scripts/tts.sh "Text" out.mp3` (env `VOICE`, `SPEED`).
- **Key:** the user's own secret. Read from env `AI33_KEY` or `~/.config/ai33/key` (chmod 600).
  Never print it, write it into project files, or commit it. If missing, ask the user for it
  (prefer saving it as an environment secret for host `api.ai33.pro`, header `xi-api-key`).
- **Default voice:** Bella, `elevenlabs_hpp4J3VqNfWAUOO0d1Us` — friendly natural female; English,
  French, Spanish and more. The text's language decides the spoken language.

## API (v3; v1 TTS is retired)
1. `POST https://api.ai33.pro/v3/text-to-speech`, header `xi-api-key`, multipart fields
   `text`, `voice_id`, `speed` (1 = normal) → `{"success":true,"task_id":"…"}`
2. Poll `GET https://api.ai33.pro/v1/task/<task_id>` (same header) every 2 s until `status` is
   `done` or `failed`.
3. Download `metadata.audio_url` (MP3).

## Rules
- Use curl (Python urllib gets 403). Send text with `--form-string`, not `-F`.
- One request at a time (rate limits); retry up to 3×.
- Cost ≈ 1 credit per character: don't regenerate needlessly. Generate one line per file so a
  single line can be redone; keep the generated files and reuse them.
- To play audio in chat, wrap MP3 in an MP4 with a black frame:
  `ffmpeg -f lavfi -i color=c=black:s=640x360 -i in.mp3 -shortest -c:v libx264 -c:a aac out.mp4`

## In a production
Generate each clause as its own file, measure durations with ffprobe (or transcribe with
`analyze_audio.py --transcribe` for word times), then drive the Remotion timeline from those
times. Leave 0.2–0.5 s gaps between clauses and 1.5–3 s breaths between sections.

## Project voice choices
- RentEase promo film: **Sarah** `elevenlabs_EXAVITQu4vr4xnSDxMaL` (American, warm, reassuring) —
  chosen over Lily (British, velvety) and Bella for emotional narration. Run with
  `VOICE=elevenlabs_EXAVITQu4vr4xnSDxMaL bash scripts/tts.sh …`.
- Other female options in the account: Lily `elevenlabs_pFZP5JQG7iQjIQuC4Bku`,
  Matilda `elevenlabs_XrExE9yKIg1WjnnlVkGX`, Alice (British) `elevenlabs_Xb7hH8MSUJpSbSDYk0k2`,
  Jessica `elevenlabs_cgSgspJ2msm6clMCkdW9`, Laura `elevenlabs_FGY2WhTYpPnrIDTdsKH5`.
- Voice list endpoint: `GET https://api.ai33.pro/v3/voices?provider=elevenlabs` (same header).
