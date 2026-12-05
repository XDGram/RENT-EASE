import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {
  Browser,
  C,
  CHROME,
  Center,
  Cursor,
  Dot,
  EBACK,
  EIN,
  EIO,
  EO,
  FONT,
  HouseIcon,
  Paper,
  Ripple,
  Vignette,
  Wd,
  k,
  kf,
  photo,
  shake,
  shot,
} from './system';

const kfE = (t: number, pts: [number, number][]) => kf(t, pts, EO);

// ============ S5 7.68–9.20  the app: browser lifts in, cursor searches, UI pops into 2.5D ============
const CARDS = [
  {src: 'card1', at: 8.48, x: 585, y: 650, r: -7},
  {src: 'card2', at: 8.66, x: 960, y: 635, r: 0},
  {src: 'card3', at: 8.84, x: 1335, y: 650, r: 7},
];
const CARD_W = 320;
const CARD_H = (CARD_W * 704) / 566;

export const S5: React.FC<{t: number}> = ({t}) => {
  const reveal = k(t, 7.68, 7.98, 0, 1300, EO);
  const rx = kfE(t, [[7.68, 26], [8.4, 9], [9.2, 6]]);
  const ry = kfE(t, [[7.68, -32], [8.4, -12], [9.2, -7]]);
  const rz = kfE(t, [[7.68, 6], [8.4, 1.5], [9.2, 0.5]]);
  const sc = kfE(t, [[7.68, 0.6], [8.4, 0.78], [9.2, 0.8]]);
  const ty = kfE(t, [[7.68, 180], [8.4, 10], [9.2, 0]]);
  const back = k(t, 8.3, 8.7, 0, 1);
  const leave = k(t, 8.98, 9.14, 0, 1, EIN);

  const cx = kf(t, [[7.82, 1720], [8.14, 690], [8.42, 700], [8.86, 978]]);
  const cy = kf(t, [[7.82, 1000], [8.14, 612], [8.42, 618], [8.86, 700]]);
  const press = Math.max(k(t, 8.14, 8.19, 0, 1) - k(t, 8.22, 8.3, 0, 1), k(t, 8.9, 8.95, 0, 1) - k(t, 8.98, 9.04, 0, 1));

  const sb = k(t, 8.3, 8.62, 0, 1, EO);
  const sbs = k(t, 8.3, 8.55, 0.45, 1, EBACK);
  return (
    <AbsoluteFill style={{clipPath: `circle(${reveal}px at 50% 50%)`}}>
      <AbsoluteFill style={{opacity: 1 - leave}}>
        <Paper />
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 12,
          width: 1600,
          height: 1056,
          transform: `perspective(2600px) translateY(${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`,
          filter: back > 0 ? `blur(${back * 5}px) brightness(${1 - back * 0.1})` : undefined,
          opacity: 1 - leave,
        }}
      >
        <Browser src={shot('home')} />
      </div>
      {/* search bar lifts out of the page */}
      <div
        style={{
          position: 'absolute',
          left: 690 + (960 - 690) * sb,
          top: 612 + (230 - 612) * sb + Math.sin(t * 5) * 4,
          transform: `translate(-50%,-50%) scale(${sbs}) translateX(${leave * -600}px)`,
          opacity: Math.min(1, sb * 3) * (1 - leave),
          width: 920,
          borderRadius: 999,
          boxShadow: '0 30px 70px rgba(60,40,10,.25)',
          overflow: 'hidden',
        }}
      >
        <Img src={shot('searchbar')} style={{width: '100%', display: 'block'}} />
      </div>
      {CARDS.map((c, i) => {
        if (t < c.at) return null;
        const p = k(t, c.at, c.at + 0.32, 0, 1, EBACK);
        const isHero = i === 1;
        const through = isHero ? k(t, 8.96, 9.2, 0, 1, EIN) : 0;
        const away = isHero ? 0 : leave;
        const bob = Math.sin(t * 4 + i * 1.7) * 6;
        return (
          <div
            key={c.src}
            style={{
              position: 'absolute',
              left: c.x + away * (c.x - 960) * 1.6,
              top: c.y + (1 - p) * 160 + bob,
              width: CARD_W,
              height: CARD_H,
              transform: `translate(-50%,-50%) perspective(1600px) rotateY(${c.r * -1.2}deg) rotateZ(${c.r * p}deg) scale(${(0.5 + 0.5 * p) * (1 + through * 5)})`,
              opacity: Math.min(1, p * 2) * (1 - away) * (1 - k(t, 9.08, 9.2, 0, 1)),
              borderRadius: 22,
              overflow: 'hidden',
              boxShadow: '0 40px 90px rgba(60,40,10,.30)',
              background: '#fff',
            }}
          >
            <Img src={shot(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
          </div>
        );
      })}
      {t > 7.8 && t < 9.02 && <Cursor x={cx} y={cy} press={press} />}
      <Ripple t={t} at={8.17} x={700} y={622} />
      <Ripple t={t} at={8.93} x={988} y={710} />
    </AbsoluteFill>
  );
};

// ============ S6 9.00–12.55  listing page: verified / real prices / no surprises ============
const HL: React.FC<{t: number; at: number; until: number; b: [number, number, number, number]}> = ({t, at, until, b}) => {
  const p = k(t, at, at + 0.3, 0, 1, EO);
  const o = p * (1 - k(t, until, until + 0.2, 0, 1));
  if (o <= 0) return null;
  const [x, y, w, h] = b;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 10,
        top: y - 10,
        width: w + 20,
        height: h + 20,
        borderRadius: 30,
        border: `5px solid ${C.accent}`,
        opacity: o,
        transform: `scale(${1.08 - 0.08 * p})`,
        boxShadow: `0 0 0 10px rgba(245,166,35,${0.14 * p})`,
      }}
    />
  );
};

const Caption: React.FC<{
  t: number;
  side: 'L' | 'R';
  out: number;
  words: [string, number][];
  dotAt: number;
}> = ({t, side, out, words, dotAt}) => {
  const q = k(t, out, out + 0.18, 0, 1, EIN);
  if (t < words[0][1] - 0.05 || q >= 1) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        [side === 'L' ? 'left' : 'right']: 130,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: side === 'L' ? 'flex-start' : 'flex-end',
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 150,
        letterSpacing: '-0.05em',
        lineHeight: 0.98,
        color: C.ink,
        opacity: 1 - q,
        filter: q > 0 ? `blur(${q * 18}px)` : undefined,
        transform: `translateY(${-q * 50}px)`,
      }}
    >
      {words.map(([w, at], i) => (
        <div key={w}>
          <Wd t={t} at={at}>
            {w}
          </Wd>
          {i === words.length - 1 && <Dot t={t} at={dotAt} />}
        </div>
      ))}
    </div>
  );
};

export const S6: React.FC<{t: number}> = ({t}) => {
  const px = kf(t, [[9.0, 800], [9.16, 800], [9.55, 1218], [10.3, 1218], [10.65, 1218], [11.3, 1218], [11.72, 590], [12.5, 600]]);
  const py = kf(t, [[9.0, 1060], [9.16, 1060], [9.55, 1273], [10.3, 1280], [10.65, 989], [11.3, 995], [11.72, 1749], [12.5, 1755]]);
  const z = kf(t, [[9.0, 1.06], [9.16, 0.88], [9.55, 1.85], [10.3, 1.9], [10.65, 1.9], [11.3, 1.95], [11.72, 1.32], [12.5, 1.4]]);
  const sx = kf(t, [[9.0, 960], [9.16, 960], [9.55, 1270], [11.3, 1270], [11.72, 640], [12.5, 630]]);
  const sy = kf(t, [[9.0, 540], [9.55, 560]]);
  const scroll = kf(t, [[9.0, 560], [9.55, 700], [11.3, 700], [11.72, 1100]]);
  const tilt = k(t, 9.0, 9.55, 8, 0, EO);
  const whip = k(t, 12.33, 12.56, 0, 1, EIN);
  const enter = k(t, 9.0, 9.16, 0, 1);

  // window coords of the camera target (page → window)
  const wx = px;
  const wy = py - scroll + CHROME;

  const cpx = kf(t, [[9.2, 1380], [9.5, 1150], [10.25, 1150], [10.55, 1160], [11.25, 1160], [11.7, 820], [12.4, 860]]);
  const cpy = kf(t, [[9.2, 1480], [9.5, 1222], [10.25, 1222], [10.55, 902], [11.25, 902], [11.7, 1772], [12.4, 1800]]);
  const curX = sx + (cpx - px) * z;
  const curY = sy + (cpy - py) * z;

  const leftShade = k(t, 9.2, 9.45, 0, 1) * (1 - k(t, 11.2, 11.45, 0, 1));
  const rightShade = k(t, 11.3, 11.55, 0, 1);
  const rowSweep = k(t, 11.5, 12.25, 0, 1, EIO);
  return (
    <AbsoluteFill style={{transform: `translateX(${-whip * 2300}px)`, filter: whip > 0 ? `blur(${whip * 30}px)` : undefined, opacity: enter}}>
      <Paper />
      <AbsoluteFill style={{perspective: 2400}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transformOrigin: '0 0',
            transform: `translate(${sx - wx * z}px, ${sy - wy * z}px) scale(${z})`,
          }}
        >
          <div style={{transform: `rotateX(${tilt}deg)`, transformOrigin: '800px 528px'}}>
            <Browser src={shot('listing_full')} scroll={scroll}>
              <HL t={t} at={9.3} until={10.3} b={[1028, 1155, 380, 236]} />
              <HL t={t} at={10.38} until={11.3} b={[1028, 839, 380, 300]} />
              <HL t={t} at={11.45} until={13} b={[192, 1561, 796, 377]} />
              {/* verified stamp */}
              <div
                style={{
                  position: 'absolute',
                  left: 1268,
                  top: 1128,
                  transform: `scale(${k(t, 9.2, 9.42, 0, 1, EBACK)}) rotate(-4deg)`,
                  opacity: 1 - k(t, 10.3, 10.5, 0, 1),
                  background: C.accent,
                  color: '#fff',
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 20,
                  padding: '8px 16px',
                  borderRadius: 999,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  boxShadow: '0 10px 24px rgba(245,166,35,.45)',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Verified landlord
              </div>
              {/* sweep down the move-in breakdown rows */}
              {t > 11.5 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 212,
                    width: 756,
                    top: 1561 + 92 + rowSweep * 230,
                    height: 46,
                    borderRadius: 12,
                    background: 'rgba(245,166,35,.16)',
                    opacity: 1 - k(t, 12.2, 12.35, 0, 1),
                  }}
                />
              )}
            </Browser>
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: leftShade,
          background: `linear-gradient(90deg, ${C.paper} 0%, ${C.paper} 30%, rgba(243,237,227,0.85) 40%, rgba(243,237,227,0) 52%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: rightShade,
          background: `linear-gradient(270deg, ${C.paper} 0%, ${C.paper} 27%, rgba(243,237,227,0.85) 37%, rgba(243,237,227,0) 50%)`,
        }}
      />
      <Caption t={t} side="L" out={10.2} words={[['Verified', 9.2], ['homes', 9.48]]} dotAt={9.7} />
      <Caption t={t} side="L" out={11.2} words={[['Real', 10.3], ['prices', 10.42]]} dotAt={10.66} />
      <Caption t={t} side="R" out={12.3} words={[['No', 11.3], ['surprises', 11.42]]} dotAt={11.78} />
      {t > 9.2 && t < 12.3 && <Cursor x={curX} y={curY} opacity={k(t, 9.2, 9.3, 0, 1)} />}
      <Vignette strength={0.12} />
    </AbsoluteFill>
  );
};

// ============ S7 12.38–15.98  "Because a home isn't just a listing… it's where life begins." ============
const Bands: React.FC<{t: number; at: number; src: string; n?: number; zoom?: number}> = ({t, at, src, n = 5, zoom = 1}) => {
  if (t < at) return null;
  const kb = 1.06 + (t - at) * 0.05 * zoom;
  return (
    <AbsoluteFill>
      {Array.from({length: n}).map((_, i) => {
        const p = k(t, at + i * 0.035, at + i * 0.035 + 0.3, 0, 1, EO);
        const w = 1920 / n;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: i * w - 0.5,
              top: 0,
              width: w + 1,
              height: 1080,
              overflow: 'hidden',
              clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
            }}
          >
            <Img
              src={photo(src)}
              style={{
                position: 'absolute',
                left: -i * w,
                top: 0,
                width: 1920,
                height: 1080,
                objectFit: 'cover',
                transform: `scale(${kb}) translateY(${(1 - p) * 60}px)`,
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const S7: React.FC<{t: number}> = ({t}) => {
  const enter = k(t, 12.36, 12.62, 1, 0, EO);
  // card2 photo rect → full bleed
  const cardIn = k(t, 14.34, 14.48, 0, 1, EBACK);
  const ex = k(t, 14.5, 14.8, 0, 1, EIO);
  const card = {x: 960, y: 560, w: 330, h: (330 * 704) / 568};
  const ph = {l: card.x - card.w / 2, t: card.y - card.h / 2, w: card.w, h: card.h * 0.6};
  const fx = {l: ph.l * (1 - ex), t: ph.t * (1 - ex), w: ph.w + (1920 - ph.w) * ex, h: ph.h + (1080 - ph.h) * ex};
  const R = k(t, 15.7, 15.97, 1250, 90, EIO);
  const orange = k(t, 15.8, 15.96, 0, 1);
  const listingOut = k(t, 14.26, 14.38, 0, 1, EIN);
  const echo = (i: number) => k(t, 13.92 + i * 0.03, 14.25 + i * 0.03, 0, 1, EO);
  const lineFade = k(t, 15.66, 15.8, 1, 0);
  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${enter * 2100}px)`,
        filter: enter > 0.01 ? `blur(${enter * 30}px)` : undefined,
        clipPath: `circle(${R}px at 50% 50%)`,
      }}
    >
      <Paper />
      {/* line A */}
      {t < 14.0 && (
        <Center>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 136, letterSpacing: '-0.045em', lineHeight: 1.04, color: C.ink, textAlign: 'center'}}>
            <div>
              <Wd t={t} at={12.58} out={13.74}>Because </Wd>
              <Wd t={t} at={12.88} out={13.75}>a </Wd>
              <Wd t={t} at={12.98} out={13.76}>home</Wd>
            </div>
            <div>
              <Wd t={t} at={13.28} out={13.77}>isn't </Wd>
              <Wd t={t} at={13.56} out={13.78}>just </Wd>
              <Wd t={t} at={13.68} out={13.79}>a</Wd>
            </div>
          </div>
        </Center>
      )}
      {/* listings fan in, flat and grey: "just a listing" */}
      {t > 13.88 && t < 14.6 &&
        [
          {s: 'card1', x: 360, r: -9, d: -1},
          {s: 'card3', x: 1560, r: 9, d: 1},
        ].map((c) => {
          const p = k(t, 13.9, 14.2, 0, 1, EO);
          return (
            <div
              key={c.s}
              style={{
                position: 'absolute',
                left: c.x + (1 - p) * c.d * 500 - 150,
                top: 360,
                width: 300,
                height: (300 * 704) / 566,
                transform: `rotate(${c.r}deg)`,
                borderRadius: 22,
                overflow: 'hidden',
                opacity: p * (1 - listingOut) * 0.9,
                filter: 'grayscale(.85)',
                boxShadow: '0 30px 70px rgba(60,40,10,.2)',
              }}
            >
              <Img src={shot(c.s)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          );
        })}
      {/* echo-stack "listing." */}
      {t > 13.88 && t < 14.55 && (
        <Center style={{opacity: 1 - listingOut, transform: `scale(${1 - listingOut * 0.3})`}}>
          {[3, 2, 1].map((i) =>
            [-1, 1].map((dir) => (
              <div
                key={`${i}${dir}`}
                style={{
                  position: 'absolute',
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 230,
                  letterSpacing: '-0.05em',
                  color: 'transparent',
                  WebkitTextStroke: `2px ${C.ink}`,
                  opacity: echo(i) * (0.42 - i * 0.1),
                  transform: `translateY(${dir * i * 175 * echo(i)}px)`,
                }}
              >
                listing
              </div>
            )),
          )}
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 230, letterSpacing: '-0.05em', color: C.ink, background: 'transparent'}}>
            <Wd t={t} at={13.9} pop dur={0.18}>
              listing
            </Wd>
            <Dot t={t} at={14.08} />
          </div>
        </Center>
      )}
      {/* card2 arrives and opens into the home itself */}
      {t > 14.34 && (
        <>
          {ex < 1 && (
            <div
              style={{
                position: 'absolute',
                left: card.x - card.w / 2,
                top: card.y - card.h / 2,
                width: card.w,
                height: card.h,
                transform: `scale(${cardIn})`,
                borderRadius: 22,
                overflow: 'hidden',
                opacity: 1 - ex,
                boxShadow: '0 40px 90px rgba(60,40,10,.3)',
              }}
            >
              <Img src={shot('card2')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          )}
          <div
            style={{
              position: 'absolute',
              left: fx.l,
              top: fx.t,
              width: fx.w,
              height: fx.h,
              overflow: 'hidden',
              borderRadius: 22 * (1 - ex),
              transform: `scale(${cardIn})`,
              opacity: k(t, 14.42, 14.5, 0, 1),
            }}
          >
            <Img
              src={photo('lagosDuplex')}
              style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + Math.max(0, t - 14.5) * 0.06})`}}
            />
          </div>
        </>
      )}
      <Bands t={t} at={14.82} src="living1" />
      <Bands t={t} at={15.28} src="f2" n={4} zoom={1.4} />
      {t > 14.5 && (
        <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(10,8,5,.62) 0%, rgba(10,8,5,.15) 45%, rgba(0,0,0,0) 70%)', opacity: k(t, 14.62, 14.8, 0, 1)}} />
      )}
      {t > 14.5 && (
        <div
          style={{
            position: 'absolute',
            left: 130,
            bottom: 120,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 132,
            letterSpacing: '-0.045em',
            color: '#fff',
            opacity: lineFade,
            textShadow: '0 6px 40px rgba(0,0,0,.25)',
          }}
        >
          <Wd t={t} at={14.58}>it's </Wd>
          <Wd t={t} at={14.76}>where </Wd>
          <Wd t={t} at={14.9}>life </Wd>
          <Wd t={t} at={15.08}>begins</Wd>
          <Dot t={t} at={15.36} />
        </div>
      )}
      <AbsoluteFill style={{background: C.accent, opacity: orange}} />
    </AbsoluteFill>
  );
};

// ============ S8 15.95–21.00  logo grows from the film ============
let WM_W = 0;
const measure = () => {
  if (WM_W) return WM_W;
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = '700 170px Outfit';
  // letterSpacing -0.035em applied per glyph
  WM_W = ctx.measureText('RENTEASE').width - 0.035 * 170 * 8;
  return WM_W;
};

const BEAT0 = 5.0;
const CALLBACK = [
  {src: 'lagosDuplex', x: 250, y: 220, w: 330, h: 230, r: -6},
  {src: 'living1', x: 1670, y: 860, w: 340, h: 235, r: -5},
  {src: 'f2', x: 1660, y: 210, w: 300, h: 215, r: 5},
  {src: 'lagosEstate', x: 230, y: 860, w: 310, h: 215, r: 4},
  {src: 'kitchen1', x: 960, y: 950, w: 260, h: 170, r: -3},
  {src: 'whiteColumns', x: 960, y: 120, w: 250, h: 165, r: 2},
]
const BEAT = 0.5696;

export const S8: React.FC<{t: number}> = ({t}) => {
  const D = 180;
  const gap = 36;
  const wm = measure();
  const G = D + gap + wm;
  const finalX = 960 - G / 2 + D / 2;
  const bx = k(t, 16.15, 16.6, 960, finalX, EO);
  const lift = k(t, 17.05, 17.4, 0, -55, EO);
  const by = 540 + lift;
  const anticip = k(t, 15.97, 16.13, 1, 0.9, EIO);
  const pop = t < 16.15 ? anticip : k(t, 16.15, 16.42, 1.25, 1, EBACK);
  const sh = shake(t, 16.15, 0.18, 10);
  const draw = k(t, 15.97, 16.17, 0, 1, EIO);
  const pR = k(t, 16.18, 16.5, 0, 1, EO);
  const pE = k(t, 16.28, 16.6, 0, 1, EO);
  const drift = kf(t, [[16.5, 1], [21, 1.045]], (v) => v);
  const beatPhase = ((t - BEAT0) % BEAT) / BEAT;
  const pulse = t > 18.55 ? Math.exp(-beatPhase * 6) : 0;
  const end = k(t, 20.7, 21, 0, 1, EIN);

  const tag = 'Renting, made easy';
  const typed = (() => {
    if (t < 17.2) return 0;
    if (t < 17.46) return Math.ceil(k(t, 17.2, 17.44, 0, 8, (v) => v));
    if (t < 17.8) return 8 + Math.ceil(k(t, 17.46, 17.68, 0, 5, (v) => v));
    return 13 + Math.ceil(k(t, 17.84, 18.0, 0, 5, (v) => v));
  })();
  const caretOn = t > 17.15 && t < 18.5 && (typed < 18 || Math.floor(t * 4) % 2 === 0);

  const sparkles = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    const p = k(t, 16.2 + i * 0.025, 16.75 + i * 0.025, 0, 1, EO);
    const r = 120 + p * 70;
    return {x: Math.cos(a) * r, y: Math.sin(a) * r, s: Math.sin(Math.min(1, p) * Math.PI) * (i % 2 ? 0.7 : 1)};
  });

  return (
    <AbsoluteFill>
      <Paper />
      {/* the homes from the opening return, one pair per beat (bookend) */}
      <AbsoluteFill style={{transform: `scale(${1.04 - (drift - 1)})`}}>
        {CALLBACK.map((c, i) => {
          const at = 18.62 + Math.floor(i / 2) * BEAT;
          if (t < at) return null;
          const p = k(t, at, at + 0.35, 0, 1, EBACK);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: c.x - c.w / 2 + (t - at) * 14 * (i % 2 ? 1 : -1),
                top: c.y - c.h / 2 + (1 - p) * 60,
                width: c.w,
                height: c.h,
                borderRadius: 18,
                overflow: 'hidden',
                opacity: Math.min(1, p) * 0.85,
                transform: `rotate(${c.r}deg) scale(${p})`,
                boxShadow: '0 24px 60px rgba(60,40,10,.22)',
              }}
            >
              <Img src={photo(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${drift})`}}>
        {/* beat glow */}
        <div
          style={{
            position: 'absolute',
            left: bx - 260,
            top: by - 260,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(245,166,35,.30) 0%, rgba(245,166,35,0) 65%)',
            opacity: k(t, 16.15, 16.6, 0, 0.6) + pulse * 0.4,
            transform: `scale(${1 + pulse * 0.08})`,
          }}
        />
        {/* wordmark, revealed from behind the badge */}
        <div
          style={{
            position: 'absolute',
            left: bx + D / 2 + gap,
            top: by,
            transform: 'translateY(-52%)',
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 170,
            letterSpacing: '-0.035em',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            display: 'flex',
          }}
        >
          <span style={{color: C.ink, clipPath: `inset(-20% ${(1 - pR) * 100}% -20% 0)`, transform: `translateX(${(1 - pR) * -50}px)`, display: 'inline-block'}}>
            RENT
          </span>
          <span style={{color: C.accent, clipPath: `inset(-20% ${(1 - pE) * 100}% -20% 0)`, transform: `translateX(${(1 - pE) * -50}px)`, display: 'inline-block'}}>
            EASE
          </span>
        </div>
        {/* badge */}
        <div
          style={{
            position: 'absolute',
            left: bx - D / 2 + sh.x,
            top: by - D / 2 + sh.y,
            width: D,
            height: D,
            borderRadius: '50%',
            background: C.accent,
            display: 'grid',
            placeItems: 'center',
            transform: `scale(${pop * (1 + pulse * 0.05)})`,
            boxShadow: `0 20px 50px rgba(245,166,35,${0.35 * k(t, 16.15, 16.5, 0, 1)})`,
          }}
        >
          <HouseIcon size={112} draw={draw} />
        </div>
        {sparkles.map((s, i) => (
          <svg
            key={i}
            width="34"
            height="34"
            viewBox="0 0 24 24"
            style={{position: 'absolute', left: bx + s.x - 17, top: by + s.y - 17, transform: `scale(${s.s}) rotate(${i * 15}deg)`}}
          >
            <path d="M12 1 L14 10 L23 12 L14 14 L12 23 L10 14 L1 12 L10 10 Z" fill={i % 2 ? C.ink : C.accent} />
          </svg>
        ))}
        {/* tagline types on the VO */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: by + 150,
            textAlign: 'center',
            fontFamily: FONT,
            fontWeight: 400,
            fontSize: 70,
            letterSpacing: '-0.02em',
            color: '#4A443B',
          }}
        >
          <span style={{position: 'relative', display: 'inline-block'}}>
            <span style={{visibility: 'hidden'}}>
              {tag}
              <Dot t={99} at={0} />
            </span>
            <span style={{position: 'absolute', left: 0, top: 0, whiteSpace: 'pre'}}>
              {tag.slice(0, typed)}
              {typed >= 18 && <Dot t={t} at={18.06} />}
              {caretOn && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 5,
                    height: '0.95em',
                    marginLeft: 4,
                    background: C.accent,
                    verticalAlign: '-0.12em',
                  }}
                />
              )}
            </span>
          </span>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.14} />
      <AbsoluteFill style={{background: C.paper, opacity: end}} />
    </AbsoluteFill>
  );
};
