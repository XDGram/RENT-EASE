# Motion-design principles

Distilled from frame-level analysis of premium studio reels. Apply them to any product.

## 1. The script is the timeline
- Write the voiceover/caption script first. Short clauses (≤ 6 words). One idea per clause.
- Every visual change is cued by a word. Cut on the **first syllable of the stressed word**.
- Captions appear **0–2 frames before** the spoken word, never after.
- Build in **breaths**: 1.5–3 s with no voice where picture and music carry the story
  (product demo moment, character beat). A reel with no breaths feels like a slideshow with narration.

## 2. Narrative arc for a product film (15–45 s)
1. **Recognition / hook** — speak to the viewer's world or problem.
2. **Tension** — the problem in one line.
3. **Promise** — what the product does, in a verb.
4. **Proof** — the real product in motion (UI lifting off the screen, real flows).
5. **Feeling** — the emotional benefit, shown not told.
6. **Brand resolve** — the logo is the punchline: something from the film turns *into* it.

## 3. A constant system, changing worlds
- Each clause may get a new world (background, palette, medium: paper, 3D, footage, flat colour).
- Hold **one typographic system** constant: one narrative typeface, one accent colour, one signature
  detail (e.g. accent-coloured full stop). This is what makes variety read as one film.
- Contrast textures deliberately: handmade/grainy vs. glossy/clean vs. playful/cartoon.

## 4. Type materialises — it doesn't slide
Preferred entrances, in order of use:
- word-by-word opacity + blur (6–10 px → 0) on the VO
- per-character flicker in random order (for openers)
- typewriter with a bar cursor (for "statements", ~40–60 ms per character)
- 1-frame scale pop (snap zoom) for emphasis
Exits: blur-out (2–4 frames), letters deleted from one end, or a hard cut. Avoid fly-ins, bounces on
every word, and spinning text.

## 5. Timing numbers (at 30 fps; scale for other rates)
| Thing | Frames | Seconds |
|---|---|---|
| Word fade/blur-in | 3–6 | 0.10–0.20 |
| Per-character typing | 1–2 per char | 0.03–0.06 |
| Scale pop | 1–3 | ≤ 0.1 |
| UI card / tile pop-in, staggered | 4–6 each, 3–5 apart | stagger 0.1–0.15 |
| Camera push/dolly | the whole shot | 1.5–4 |
| Whip pan blur | 2–4 | ~0.1 |
| Average shot length | — | 1.2–2.0 (accelerate mid-film, hold at the end) |
| Logo hold | — | 2.5–4 |

## 6. Easing
- Entrances: fast start, long settle — `expo.out` / `cubic-bezier(0.16, 1, 0.3, 1)`.
- Camera moves: gentle in-out — `cubic-bezier(0.65, 0, 0.35, 1)`; slow dollies can be near-linear.
- Character animation: anticipation → overshoot → settle (springs: damping 10–14, stiffness 120–200).
- Nothing important moves linearly except continuous drifts (clouds, parallax, grain).

## 7. Camera grammar (even in 2D)
- Every shot has *some* camera life: slow push (scale 1.00 → 1.06), drift, or parallax between layers.
- Roll/rotate pushes for energy (10–20° over ~0.8 s, ease-out).
- Push *through* a bright surface (screen, light, window) to transition between worlds.
- Whip pans with directional blur to jump worlds while a foreground element stays locked.

## 8. Composition
- Centre the statement; captions over busy footage go to the lower third.
- Supporting media orbits the text and never covers it.
- Crop oversized type on purpose; big type should feel too big for the frame.
- Depth with blur: blurred foreground/background layers around a sharp focal line.
- Lots of empty space. One focal point per beat.

## 9. Transitions (pick per cut, don't repeat one everywhere)
type-bridge (a word survives the cut) · zoom-rotate into a new world · through-the-light match cut ·
hard cut on a word · scale-down reveal · whip pan with locked foreground · object → logo morph.

## 10. Restraint
- One accent colour, used sparingly (punctuation, one word per scene).
- No more than one "trick" per beat.
- Real product footage/screens beat generic stock. If it's the user's product, show the real thing.
