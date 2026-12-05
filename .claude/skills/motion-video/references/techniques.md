# Technique recipes (Remotion / React)

Remotion is the default because it renders headless from code (works in a cloud container),
is frame-accurate, and can use the product's own React components and screenshots.
All recipes assume `useCurrentFrame()`, `useVideoConfig()`, `interpolate`, `spring`, `Easing`
from `remotion`. Sizes assume a 1920×1080 composition.

```ts
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
```

## Word-by-word reveal locked to voiceover
Store words with their start time (from the VO transcript or a planned script).
```tsx
function Words({ words }: { words: { text: string; at: number }[] }) {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return <p style={{ display: "flex", gap: "0.25em", justifyContent: "center" }}>
    {words.map((w) => {
      const start = Math.round(w.at * fps) - 1;           // land 1 frame early
      const p = interpolate(f, [start, start + 5], [0, 1], { ...clamp, easing: easeOut });
      return <span key={w.text + w.at} style={{ opacity: p, filter: `blur(${(1 - p) * 8}px)`,
        transform: `translateY(${(1 - p) * 6}px)` }}>{w.text}</span>;
    })}
  </p>;
}
```

## Per-character flicker (random order)
Seed a shuffled order per character; each char fades over 3 frames starting at `order * 1 frame`.
Use a deterministic PRNG (`random(seed)` from remotion) so renders are stable.

## Typewriter with cursor
`const n = Math.floor(interpolate(f, [s, s + text.length * 1.5], [0, text.length], clamp));`
Render `text.slice(0, n)` + a 2px-wide bar whose opacity is `Math.floor(f / 8) % 2` once typing ends.

## Blur swap
Outgoing word: opacity 1→0, blur 0→10px over 3 frames. Incoming: reverse, starting the same frame.

## Echo-stack type (depth of field in type)
5 rows of the same phrase: scales [3.2, 2.2, 1, 2.2, 3.2], blurs [14, 0, 0, 0, 18] px,
opacities [0.9, 1, 1, 1, 0.9]; each row `translateX` drifts ±40px over the shot in alternating
directions. Centre row is the readable one; rows can be masked to reveal footage bands behind.

## Giant-type pan
Font-size ≈ 1.4× frame height, `translateX` from +20% to −60% of the word width over 0.35–0.5 s
with `easeInOut`; add `filter: blur()` proportional to velocity for motion blur (or use
`@remotion/motion-blur` `<CameraMotionBlur>`).

## Tile / card pop-ins with SFX
Each tile: `spring({ frame: f - start, fps, config: { damping: 12, stiffness: 180 } })` → scale
0.6→1 and opacity; stagger 3–4 frames. Place an `<Audio>` tick at each start frame.
Collapse: interpolate all tiles to one point + scale 0 as the next word appears.

## Card-deck stack
Two columns of rounded cards (radius 16) above/below the text; every 3 frames advance the stack
index; each card slides 120px with `easeOut` and the previous one scales 0.96 and dims.

## 2.5D "UI lifts off the screen" (proof beat)
Place real product screenshots as layers in a CSS 3D scene:
`perspective: 1600px` on the parent; children with `transform: translateZ(...) rotateY(...)`,
then animate the parent `rotateY` −18°→8° and `rotateX` 10°→2° over 1.5 s (`easeInOut`) — an orbit.
Frosted glass look: `background: rgba(255,255,255,.18); backdrop-filter: blur(18px);
border: 1px solid rgba(255,255,255,.4); box-shadow: 0 30px 60px rgba(0,0,0,.18)`.
Split one screenshot into its sections (navbar, cards, chart) by cropping, so they can separate in Z.

## Device / screen push-through transition
Scale the device frame from 1→6 around the screen's centre over 0.5 s (`easeIn`), while
the screen content cross-fades to the next scene and a white radial bloom
(`radial-gradient(white, transparent)`, opacity 0→1→0) peaks at the midpoint.

## Zoom-rotate world change
Incoming layer: scale 0.6→1, rotate −18°→0, opacity 0→1 over 8–12 frames (`easeOut`), with
`filter: brightness(1.6)→1` to fake overexposure. Keep one word on top as the bridge.

## Whip pan
Outgoing and incoming plates side by side in a strip; move the strip by one frame-width over
3–4 frames (`easeInOut`) with heavy horizontal blur (`<CameraMotionBlur samples={10}>` or
`filter: blur(24px)` scaled by velocity). Foreground character stays fixed.

## Character beat (googly eyes / mascot)
SVG ellipses; pupils follow a keyed path; blink = scaleY 1→0.1→1 over 4 frames; surprise =
spring overshoot to 1.25; action lines = 4 short strokes animating `stroke-dashoffset` outward.

## Object → logo morph
Place the logo type with the target letters (e.g. the two "o"s) at the exact screen position of
the character's eyes. Over ~8 frames: pupils scale to 0, eye shapes morph/cross-fade into the
letterforms, and the rest of the wordmark types in around them.

## Paper / grain texture
Base: warm off-white. Overlay a tiled noise PNG at 6–10 % opacity with `mix-blend-mode: multiply`,
offset by a random amount every 2 frames (animated grain). Optional dust specks: 20 small dots
with per-frame random positions at 30 % opacity.

## Light/bloom
Overexposure: `filter: brightness(1.4) saturate(0.8)`; bloom: duplicate layer, `blur(30px)`,
`mix-blend-mode: screen`, opacity 0.5.

## Product capture
For a web product, capture real screens with Playwright at 1920×1080 and `deviceScaleFactor: 2`
(full pages + element crops). For scroll moments, capture tall full-page images and animate
`translateY` inside a device frame. Seed the app's state (log in, fill data) before capturing.

## Rendering
`npx remotion render <Comp> out/video.mp4 --codec h264 --crf 18`; stills for QC:
`npx remotion still <Comp> out/f.png --frame=N`. In a container, Remotion uses its own
headless Chrome; if it can't download one, pass `--browser-executable=/opt/pw-browsers/chromium...`
(the pre-installed Playwright Chromium).
