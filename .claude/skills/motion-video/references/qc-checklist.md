# Quality-control checklist

Run against your own render by extracting contact sheets (`scripts/analyze_video.sh`) and reading them.

## Story
- [ ] Each clause ≤ 6 words, one idea, one world.
- [ ] Arc present: hook → tension → promise → proof → feeling → brand.
- [ ] The real product appears and does something (not just a static screenshot).
- [ ] There is at least one breath (≥ 1.5 s, no VO/captions) where picture carries the story.
- [ ] The logo resolve grows out of something in the film.

## Timing
- [ ] Every caption lands 0–2 frames before its spoken word (or on its planned beat).
- [ ] Cuts land on stressed syllables / music accents.
- [ ] No shot is static: every frame has camera life or element motion.
- [ ] Shot rhythm varies (fast cluster mid-film, longer holds at the end). No uniform slideshow timing.
- [ ] Logo holds 2.5–4 s; total length within target.

## Motion
- [ ] Entrances ease out; nothing important moves linearly.
- [ ] Type materialises (fade/blur/type), no generic fly-ins or bouncing words.
- [ ] Springs settle without jitter; no element pops for a single stray frame unintentionally.
- [ ] Motion blur or blur-by-velocity on fast moves (whips, pans).
- [ ] Transitions vary; none used more than twice.

## Design
- [ ] One narrative typeface + logo face; consistent sizes per role.
- [ ] One accent colour, used sparingly and consistently (signature detail repeats).
- [ ] Text never collides with media; safe margins ≥ 5 % (captions ≥ 8 % from bottom).
- [ ] Legibility: contrast ≥ 4.5:1 for captions (add shadow/scrim over footage).
- [ ] Oversized type is cropped intentionally, not accidentally clipped.
- [ ] Textures (grain, bloom) are subtle and don't band or flicker unintentionally.
- [ ] Cultural/brand consistency (names, currency, imagery, locale) matches the product brief.

## Technical
- [ ] 1920×1080 (or requested), constant frame rate (30 fps default), H.264 yuv420p, AAC.
- [ ] No black/blank frames at start/end unless intended; audio fades out, no clicks.
- [ ] Audio peaks ≤ −1 dBFS; VO clearly above music (≈ 8–12 dB).
- [ ] All assets licensed or owned; placeholders listed in the delivery notes.
- [ ] Source project builds from scratch (`npm i && npx remotion render`).
