# Case study: "Motionstash Studio" reference reel — production breakdown

This is the worked example the skill was built from. Every timestamp below was
read from extracted frames (all 411 frames were inspected on numbered contact
sheets) or measured from the audio track. Use it as a model of how deep a
reference analysis should go — not as a template to copy.

## 0. Source facts (measured with ffprobe)

| Property | Value | Note |
|---|---|---|
| Duration | 21.63 s video / 21.69 s audio | |
| Resolution | 1916 × 1078 | Non-standard: almost certainly a 1920×1080 master cropped/rescaled on re-upload |
| Frame rate | 19 fps (411 frames) | Twitter/X re-encode ("Twitter-vork muxer"). Original fps is unknown (likely 24/25/30) — motion cadence in this file is degraded |
| Video | H.264, yuv420p, ~3.2 Mb/s | |
| Audio | AAC, 44.1 kHz, stereo, 128 kb/s | Voiceover + music + SFX, mixed |

Frame n ↔ time: t = n / 19 (frame 38 = 2.00 s).

## 1. Script (voiceover, transcribed with Whisper small.en, word timings ±~0.1 s)

```
0.00  You built something brilliant,
1.70  but brilliant doesn't sell itself,
3.70  so we make it move.
      — 2.6 s with no voice (visual breath) —
8.44  We make it mean something,
10.54 because people don't remember features.
13.14 They remember how it felt.
      — 3 s with no voice (character beat) —
17.32 Motionstash Studio.
18.88 Motion that gives your product a voice.   (spoken only, never on screen)
```

Narrative shape: **flattery → problem → promise → proof → emotional thesis → brand**.
Every sentence is ≤ 6 words per clause and every clause gets its own visual world.

## 2. Timeline (scene by scene)

Times in seconds. "F" = frame number at 19 fps.

### Scene 1 — "You built something brilliant" · 0.00–1.74 (F0–F32)
- **World:** warm off-white paper (≈ #E1DDD3 → #E8E6E2) with paper grain, charcoal smudges,
  faint pencil construction lines (circles, arrows, a ruler line). Reads like a designer's sketchbook.
- **Collage:** 5–7 small desaturated photo cards (a man at a monitor, hands sketching on a tablet,
  people walking in a park, a hand writing) float at different depths. Low opacity (~40–60 %),
  washed toward the paper colour. They drift slowly and are **swapped/re-arranged on every word**
  (F10, F14, F17 each show a new arrangement) — a "memory board" that re-shuffles.
- **Type:** "You built…" set large (≈ 50 px cap-height at 1080p), near-black, neo-grotesk,
  with the ellipsis in the accent orange. Letters resolve with a **per-character opacity flicker**
  (F1–F4: "u ui" → "Y u  it" → "Yo bul" → "You bu lt") — characters fade in out of order,
  not left-to-right. Done by F5 (0.26 s).
- **F10 (0.53 s):** hard re-set — text shrinks to ~⅓ size and rebuilds as a sentence:
  "You built" → "something" (fades in grey, then darkens) → "brilliant." (F15–F19). New words enter at
  ~40 % grey and settle to black over ~3 frames. The full stop is orange.
- **Camera:** effectively locked; only collage cards drift (~2–4 px/frame).
- **Exit (F31–F33):** words deleted from the front ("built something brilliant." → "But…brilliant."),
  the paper bleaches to peach and a **3D tunnel is cross-faded/zoomed in** behind the text. The word
  "But" survives the transition — the type is the bridge between worlds.

### Scene 2 — "But brilliant doesn't sell itself" · 1.74–3.74 (F33–F71)
- **World:** CG render looking **straight down a square shaft/tunnel** (top-down), walls in
  saturated orange (#E9643A-ish), pink/magenta and cobalt blue (#2D5BD8-ish), lit by a blown-out white
  floor light at the end. Fine vertical ribbing on walls → strong motion texture.
- **Props:** product renders (laptop, phone, tablet, stylus, keyboard) stuck to/floating against
  the shaft walls, tumbling slowly.
- **Camera:** rotating dolly-in — the frame **rolls ≈ 15–20° clockwise and pushes in** from F33 to
  ~F48, then settles; continuous slow push until F70. Strong ease-out on the roll.
- **Transition in (F33–F37):** zoom-blur + rotation; the tunnel scales from ~60 % to 100 % with
  the rotation, overexposed/washed, plus 2–3 white bokeh dots (particles) crossing.
- **Type:** "But" sits centre-left; "brilliant" fades in **from blur** (F36 blurry → F38 sharp).
  At F44–F47 "But" blurs out, "brilliant" blurs out, then a **typewriter with a blinking bar cursor**
  types "doesn't sell itself" character-by-character (F48 "d|" → F69 "doesn't sell itself|"),
  ~1 char per frame, matching the spoken cadence. The cursor remains after typing.
- **Exit (F70–F80):** camera pushes *into the white light at the end of the shaft*; the white
  floor becomes a window — through a pink, overexposed bloom/glow the next scene (3D room) is
  revealed **inside** the light (match-cut through a bright surface). Text dissolves out with the bloom.

### Scene 3 — "So we make it move" · 3.74–6.74 (F71–F127)
- **World:** photoreal 3D interior: sunlit home studio, warm cream walls, wooden slat wall,
  monstera plant, orange shell chairs, orange rug, desk with an iMac-style monitor, floor lamp,
  glowing sphere lamp, sticky-note squares on the wall. Golden-hour sun with hard leaf shadows.
- **Transition in (F74–F84):** pink overexposed version of the room de-saturates to the real
  render — a colour/exposure "develop" (≈ 0.5 s).
- **Camera:** slow continuous **dolly-in toward the monitor with slight upward tilt**, ending framed
  on desk + monitor (F84→F127). Linear-ish speed, gentle ease-in at the end.
- **Screen content:** monitor shows a website hero ("MOTION THAT MAKES PEOPLE LOOK TWICE" over an
  aerial coast photo) — the studio's own product placed inside the world.
- **Type:** small white caption, low-centre over the desk (subtitle position), revealed
  **word-by-word exactly on the voice**: So (F86) · we (F91) · make (F95) · it (F100) · move (F105).
  Each word fades/blur-ins over ~2 frames.
- **Particles:** a few floating white dots drift through (dust motes in light) F92–F104.
- **Exit (F127→F128):** hard cut.

### Scene 4 — visual breath (no voice) · 6.74–8.32 (F128–F157)
- **Macro shot** at desk level: shallow depth of field, then the camera **arcs/rotates around**
  a cluster of floating **frosted-glass UI cards** (mint/teal glass panels, a blue panel, pink/
  yellow/green bars = abstract UI) emerging from the monitor/desk.
- Strong blur in F128–F131 (motion blur + rack focus), resolves by F133.
- This is the "move" pay-off: the product's interface literally becomes physical objects.
- Music carries this section alone (louder RMS ≈ −8 to −11 dB at 7.0–7.3 s).
- **Exit:** hard cut to flat grey.

### Scene 5 — "We make it." · 8.32–9.58 (F158–F181)
- **World:** flat light-grey (#E8E6E2-ish) paper, almost no texture.
- F158: "We make it." small; F159: **scale pop** to large (~2.5×) in one frame — a snap zoom.
- **Collage stack:** above and below the line, video-tile cards (rounded-corner, ~12 px radius) of
  people working, chairs, a desk, a landscape **slide vertically and stack/shuffle** like a
  card deck being flipped (new card every ~2–3 frames), with motion blur on the moving edge.
  Upper stack moves down, lower stack moves up, converging on the type.
- **Exit:** hard cut on "mean" (F182, 9.58 s).

### Scene 6 — "Mean something." · 9.58–10.84 (F182–F205)
- **Echo-stack typography:** the same phrase repeated in 5 rows at different scales and blur levels —
  huge rows cropped by the frame edges, a sharp medium row in the centre ("Mean something." with
  orange period), and heavily blurred huge rows top and bottom (depth of field in pure type).
  Rows drift horizontally in alternating directions (parallax).
- F192 (10.11 s): a **horizontal band of landscape video** (misty forest) slides in behind the centre
  line; text turns white on it.
- F200–F205: more bands stack (autumn forest, hills) until the frame is fully a **striped landscape
  collage** — rows of different footage = "meaning" built from many moments.
- **Exit:** hard cut.

### Scene 7 — "Because" · 10.84–11.21 (F206–F212)
- **Giant type** "Because" — cap height > frame height, black on paper, one letter ("a") in accent
  orange. **Fast horizontal pan** right-to-left across the word in ~7 frames (~0.37 s). Pure kinetic
  emphasis on the hinge word of the argument.

### Scene 8 — "people don't remember features" · 11.21–13.10 (F213–F248)
- Back to plain paper with grain specks.
- "people" (F213, flashes orange for one frame then black), "don't" (F214) appear offset diagonally
  — words placed at different positions, not on a line.
- **Image pop-ins:** square photo tiles (desert road, plain, hills, a circuit-board macro, a solid
  orange square) **pop in one by one** around the words (F217–F224) — each with a sound tick
  (onsets every ~0.14 s at 11.02–12.40 s).
- F222 "Remember" replaces "people don't"; letters delete from the end (Rememb… Reme… Re).
- F226–F230: tiles **converge and collapse into a line** that is absorbed into the next word —
  "Feature." types/reveals as the tiles get swallowed (F229–F232).
- "Feature." holds ~0.85 s with a very slow drift left (F232–F248). Grain/dust animates.
- **Exit:** hard cut to fog.

### Scene 9 — "They remember how it felt." · 13.11–14.68 (F249–F278)
- **World:** live-action or CG foggy valley at dawn — misty blue-grey (#A0ABB3), soft.
- F250–F259: "They remem…" huge white light-weight type, typed letter-by-letter, overflowing the
  frame on the right (cropped intentionally).
- F260 (13.68 s): **cut/scale-down** — the text becomes small, centred, two lines
  ("They remember / how it felt"), and the camera **tilts down** to reveal the landscape: green hills,
  trees, and a tiny desk with a monitor in the field (the studio desk placed in nature).
- Words "how / it / felt" fade in on voice (F260–F265). Orange period.
- **Exit:** the camera keeps tilting up into the fog; text fades.

### Scene 10 — Character beat (no voice) · 14.68–17.32 (F279–F328)
- **Cartoon googly eyes** (flat white ellipses with black pupils + white catch-light squares) appear
  in the fog (F279, small) and **scale up with overshoot** (F279→F285).
- Eyes look around: pupils shift, **squash-and-stretch blink** (F293–F303 the eyes squint into
  rounded rectangles = "sleepy/curious").
- F304 (16.00 s): **whip pan** (heavy horizontal motion blur) — the fog clears to a **bright blue
  sky with fluffy clouds over a green grassy hill** (Windows-XP-wallpaper-like CG). The eyes stay
  locked in screen space while the world changes behind them.
- F315–F327: eyes widen, one eye stretches into a mouth shape, a **surprised "O" mouth** appears,
  then **action lines (4–5 white strokes) burst** above the eyes (F328–F334) = cartoon "excited".
- This is the emotional pay-off of "how it felt": the product gets a personality.

### Scene 11 — Logo resolve · 17.32–21.63 (F329–F410)
- F335–F341: the two eyes **become the two "o"s of "Motionstash"** — letters type in around the
  eyes ("M" → "M o ti on" → "Motionst" → "Motionstash"), the pupils shrink to solid white dots,
  and the "o"s become normal type. A secondary line "Studio" types in letter-by-letter, tracked.
- Logo type: **bold rounded geometric sans** (different family from the narrative neo-grotesk),
  white, with a soft drop shadow for legibility on the sky.
- F342→F410: hold ~3.6 s. Clouds drift very slowly; no other motion. Voice says the tagline over
  the hold. Audio fades to silence by 20.8 s; picture holds to the end.

## 3. Motion design language

| Device | Where | Timing |
|---|---|---|
| Per-character flicker reveal (random order) | S1 | 4–5 frames per word |
| Word-by-word fade/blur-in locked to VO | S1, S3, S9 | each word lands within ±1 frame of the spoken word onset |
| Typewriter with bar cursor | S2, S9 | ~1 character per frame (19 fps) ≈ 50 ms/char |
| Blur-out / blur-in word swap | S2 | 2–3 frames |
| Snap scale pop (1 frame) | S5 | instant |
| Card-deck shuffle / vertical stack | S5 | new card every 2–3 frames |
| Echo-stack type with depth blur | S6 | static rows, slow horizontal drift |
| Giant-type fast pan | S7 | ~0.37 s across the word |
| Tile pop-ins with SFX ticks | S8 | ~0.14 s apart |
| Rotating dolly / roll | S2 | roll ~15–20° in ~0.8 s, ease-out |
| Push-in through bright surface (match cut) | S2→S3 | ~0.5 s bloom |
| Slow dolly-in with tilt | S3 | continuous over 3 s |
| Orbit + rack focus macro | S4 | ~1.6 s |
| Whip pan with directional blur | S10 | 1–2 frames of blur |
| Character squash & stretch, overshoot | S10 | classic cartoon timing (anticipation → action → settle) |
| Object → letter morph (eyes → "o"s) | S11 | ~0.35 s |

**Easing character:** almost nothing moves linearly except slow dollies. Entrances are fast with a
long ease-out (expo/quint-out feel); exits are abrupt (hard cuts or blur-outs). Type never slides in
from off-screen — it *materialises* (opacity, blur, typing).

**Pacing:** average shot length ≈ 1.6 s; cuts accelerate in the middle (10.5–11.2 s: four cuts in
0.7 s around "because") and decelerate into two long holds (character beat, logo).

## 4. Visual design

- **Palette:**
  - Paper backgrounds #E1DDD3 / #E8E6E2 / #E9E7E3 (warm off-white, never pure white)
  - Ink: near-black #0A0A0A
  - Single accent: burnt orange **#D07422** (measured) — used only for punctuation (… . ) and one
    letter/word per scene
  - 3D worlds carry their own saturated palettes: orange + cobalt + pink (tunnel),
    warm cream + terracotta (room), teal glass + pink/green UI (macro), fog blue-grey #A0ABB3,
    sky blue #075087 + grass green (finale)
- **Typography:**
  - Narrative type: neo-grotesk sans (Helvetica Now / Neue Haas Grotesk class), tight tracking,
    sentence case, regular/medium weight. Display sizes up to frame-height.
  - Logo: bold rounded geometric sans (different family) + small tracked secondary line.
  - Hierarchy is done with **scale and blur**, not weight or colour.
  - Punctuation is a brand device: every statement ends with an orange full stop.
- **Texture:** paper grain, dust specks that move per frame (film-grain style), charcoal smudges,
  pencil construction lines. 3D renders are clean and glossy → contrast between "handmade 2D" and
  "premium 3D".
- **Light:** overexposure/bloom used as a transition device (tunnel light, pink develop).
  Golden-hour hard shadows in the room. Soft diffuse fog. Shadows on logo for legibility.

## 5. Composition

- Text is almost always **centred** horizontally, near vertical centre; captions over 3D scenes
  drop to the lower third (subtitle zone) so the world stays readable.
- Collage elements are arranged on loose **orbit around the text**, never overlapping it.
- Intentional cropping: oversized type is cropped by frame edges (S6, S7, S9) to feel big.
- Depth is layered: blurred foreground type / sharp mid type / blurred background type (S6);
  near/far photo cards with different opacity (S1).
- The eyes and logo occupy dead centre — the final frames are the most symmetrical in the piece.

## 6. Transitions catalogue

1. **Type-bridge**: a word persists across a world change (S1→S2 "But").
2. **Zoom-rotate into 3D** with overexposure (S1→S2).
3. **Through-the-light match cut** (S2→S3): push into a bright surface, next scene develops from it.
4. **Hard cut on a spoken word** (S3→S4, S4→S5, S5→S6, S6→S7, S7→S8, S8→S9).
5. **Scale-down reveal** (S9 large type → small caption with tilt-down).
6. **Whip pan with screen-locked foreground** (S10 eyes stay, world changes).
7. **Object morph into logo** (S10→S11).

## 7. Audio

- **Voiceover:** one narrator, short clauses with clear gaps between them (0.2–0.5 s within a line,
  2.6 s and 3.0 s breaths between sections). Voice character (gender, tone, human or synthetic) was
  not assessed — the analysis had no listening, only measurement and transcription. The VO drives all timing.
- **Music:** bed under the VO throughout; louder in the no-VO breaths (6.9–7.3 s peaks at ≈ −8 dB RMS).
  Low-frequency energy peaks at 3–4.5 s (likely a riser/whoosh into the room transition).
  Tempo could not be measured reliably (autocorrelation suggested ~99/199 BPM but SFX contaminate it).
- **SFX:** dense transient clusters line up with visual events: 2.07–3.20 s (typewriter ticks during
  "doesn't sell itself"), 11.02–12.40 s (≈ 0.14 s spaced pops = photo tiles popping in),
  17.32–17.96 s (eyes/logo morph), 18.9–20.0 s (tagline). Spectral centroid rises to 3.7–4.6 kHz at
  17–20 s → brighter, airier ending.
- **Ending:** level falls from ≈ −20 dB to −48 dB at 20.8 s; final ~0.8 s near silence while the logo holds.
- **Sync rule observed:** cuts land on the first syllable of a stressed word ("But", "mean",
  "because", "They"); captions appear 0–2 frames before the spoken word.

## 8. Likely tools / techniques (inferred, not verified)

- **2D/typography/compositing:** After Effects (or similar) — text animators (per-char opacity with
  randomise order, typewriter), echo/blur, grain overlays, motion blur.
- **3D:** Blender / Cinema 4D (Redshift/Octane/Cycles) — tunnel, interior, glass UI cards, grassland
  sky. The grassland and fog may be CG or stock footage.
- **Character:** flat vector eyes animated in AE (shape layers), composited over 3D plates.
- **Collage media:** stock video/photo, colour-graded toward the paper tone.
- **Code-based equivalent:** every 2D device above can be reproduced in Remotion (React) or
  Motion Canvas; 3D sections need either pre-rendered plates, Three.js/React-Three-Fiber inside
  Remotion, or real product screenshots placed in 2.5D (CSS 3D transforms).

## 9. Why it works (creative direction)

1. **The voice is the timeline.** Every visual change is cued by a word; nothing moves without a reason.
2. **One idea per world.** Each clause gets its own visual universe, but a constant typographic
   system (same grotesk, orange full stop, paper) keeps it one film.
3. **Contrast of textures:** handmade paper and pencil vs. glossy 3D renders vs. a silly cartoon
   — surprise every 2 seconds without feeling random.
4. **Show, don't tell:** "make it move" → the UI literally lifts off the screen; "how it felt" →
   a face appears and reacts.
5. **Restraint:** one accent colour, one narrative font, centred type, lots of empty space.
6. **Earned ending:** the emotional character resolves *into* the logo (eyes → "o"s), so the brand
   mark is the punchline, not an appended end card.

## 10. What could not be determined reliably

- Original frame rate and resolution (file is a 19 fps platform re-encode at 1916×1078). Exact
  easing curves and motion blur amounts are approximate because of this.
- Exact typefaces (only the class can be identified; no metadata).
- Whether the fog/grassland plates are CG or live footage; which 3D package was used.
- Music tempo, key, and whether specific sounds are music or SFX (only a mixed stereo track exists).
- Narrator identity/gender and whether the voice is human or synthetic.
- Exact colour values of 3D scenes (H.264 compression + grading); paper and accent colours were
  sampled directly and are reliable to within a few RGB units.
- Word timestamps are from automatic transcription (±~0.1 s).


## 11. Sound-effect map (measured after separating the voice with Demucs htdemucs)

Method: split the mix into vocals / drums / bass / other; detect onsets on the non-vocal stems;
read the non-vocal spectrogram. Music and SFX are still mixed together in those stems, so the
split between "music" and "SFX" below is a judgement from shape and sync with picture.

Music-bed events (part of the track, not separate SFX): tonal stabs ~700 Hz every ~0.5 s from
0.5–3.2 s; bass pulses accelerating 1.2–2.8 s (riser); everything above ~100 Hz cuts out at 3.75 s
leaving a descending sub boom until ~5.8 s; full-band "drop" at 6.73 s on the cut to the macro shot;
steady bassline 10.7–17 s; long fade 18–21 s.

Cue sheet (time · original recreated sound from `scripts/sfx_kit.py` · suggested gain · picture event):

| t (s) | sound | gain | event |
|---|---|---|---|
| 0.07 | `tick` | -6 dB | opening letter flicker |
| 0.57 | `tick` | -8 dB | photo cards reshuffle |
| 0.68 | `tick` | -10 dB | card swap |
| 0.85 | `tick` | -8 dB | 'brilliant.' lands |
| 1.20 | `pulse_riser` | -6 dB | rising bass pulses under 'But brilliant doesn't sell itself' (tunnel) |
| 3.75 | `sub_drop` | -3 dB | push through the light into the room; everything else cuts out |
| 4.20 | `whoosh` | -10 dB | room 'develops' from pink bloom |
| 6.73 | `drop_hit` | -2 dB | hard cut to macro glass-UI shot: the beat drop |
| 8.41 | `pop` | -6 dB | 'We make it.' scale pop |
| 8.57 | `tick` | -10 dB | card deck shuffle |
| 8.68 | `tick` | -10 dB | card deck shuffle |
| 9.56 | `hit` | -6 dB | hard cut to 'Mean something' echo type |
| 10.52 | `tick` | -10 dB | footage band slides in |
| 10.68 | `hit` | -8 dB | cut |
| 10.80 | `whoosh` | -8 dB | giant 'Because' fast pan |
| 10.90 | `hit` | -6 dB | 'Because' |
| 11.02 | `pop` | -8 dB | tile pop |
| 11.12 | `pop` | -8 dB | tile pop |
| 11.26 | `pop` | -8 dB | 'people' / tile |
| 11.52 | `pop` | -8 dB | tile pop |
| 11.64 | `pop` | -8 dB | tile pop |
| 11.74 | `pop` | -8 dB | tile pop |
| 12.02 | `pop` | -6 dB | 'Feature' tiles collapse |
| 12.16 | `hit` | -12 dB | tiles absorbed into 'Feature.' |
| 13.70 | `shimmer` | -8 dB | scale-down reveal 'They remember how it felt' |
| 14.72 | `pop` | -8 dB | eyes appear in fog |
| 15.55 | `blink` | -6 dB | eyes squint/blink |
| 15.85 | `whoosh` | -4 dB | whip pan fog -> blue sky |
| 17.02 | `zip_up` | -8 dB | surprised mouth |
| 17.16 | `zip_up` | -8 dB | action lines burst |
| 17.34 | `shimmer` | -8 dB | eyes become the 'o's: logo morph |
| 17.96 | `type` | -8 dB | 'Studio' types |
| 18.12 | `type` | -8 dB | 'Studio' types |
