import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  continueRender,
  delayRender,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from 'remotion';

export const FPS = 30;
export const W = 1920;
export const H = 1080;

export const C = {
  paper: '#F3EDE3',
  paperHi: '#F8F4EC',
  sand: '#E7DECF',
  ink: '#111111',
  mute: '#8C8376',
  accent: '#F5A623',
  white: '#FFFFFF',
};

// ---------- font ----------
const fontHandle = delayRender('Outfit font');
const outfit = new FontFace('Outfit', `url(${staticFile('fonts/Outfit.woff2')}) format('woff2')`, {
  weight: '100 900',
});
outfit
  .load()
  .then((f) => {
    (document.fonts as unknown as {add: (f: FontFace) => void}).add(f);
    continueRender(fontHandle);
  })
  .catch((e) => {
    console.error(e);
    continueRender(fontHandle);
  });
export const FONT = 'Outfit, sans-serif';

// ---------- easing / timing ----------
export const EO = Easing.bezier(0.16, 1, 0.3, 1); // expo out
export const EIO = Easing.bezier(0.65, 0, 0.35, 1);
export const EIN = Easing.bezier(0.55, 0, 1, 0.45);
export const EBACK = Easing.bezier(0.34, 1.56, 0.64, 1);

export const k = (t: number, t0: number, t1: number, a: number, b: number, e = EO) =>
  interpolate(t, [t0, t1], [a, b], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: e,
  });

/** piecewise keyframes [[time, value], ...] */
export const kf = (t: number, pts: [number, number][], e = EIO) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [t0, a] = pts[i];
    const [t1, b] = pts[i + 1];
    if (t <= t1) return k(t, t0, t1, a, b, e);
  }
  return pts[pts.length - 1][1];
};

/** nervous jitter, changes every `step` frames */
export const jit = (seed: string, t: number, amp: number, step = 2) => {
  const f = Math.floor((t * FPS) / step);
  return (random(`${seed}-${f}`) - 0.5) * 2 * amp;
};

export const shake = (t: number, at: number, dur: number, amp: number) => {
  if (t < at || t > at + dur) return {x: 0, y: 0};
  const d = 1 - (t - at) / dur;
  return {x: jit('sx' + at, t, amp * d, 1), y: jit('sy' + at, t, amp * d, 1)};
};

// ---------- texture ----------
export const Paper: React.FC<{color?: string}> = ({color = C.paper}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 42%, ${C.paperHi} 0%, ${color} 55%, #E9E1D3 100%)`,
    }}
  />
);

export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2) % 40;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.22}}>
      <svg width={W} height={H}>
        <filter id={`grain${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.18}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(40,28,10,${strength}) 100%)`,
    }}
  />
);

// ---------- type ----------
/** word that materialises: blur + rise + fade, locked to a VO time */
export const Wd: React.FC<{
  t: number;
  at: number;
  out?: number;
  dur?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
  pop?: boolean;
}> = ({t, at, out, dur = 0.28, style, children, pop}) => {
  const p = k(t, at, at + dur, 0, 1);
  let o = p;
  let blur = (1 - p) * 16;
  let y = (1 - p) * 0.28;
  let s = pop ? k(t, at, at + 0.22, 0.55, 1, EBACK) : 1;
  if (out !== undefined) {
    const q = k(t, out, out + 0.16, 0, 1, EIN);
    o *= 1 - q;
    blur += q * 18;
    y -= q * 0.3;
    s *= 1 + q * 0.06;
  }
  return (
    <span
      style={{
        display: 'inline-block',
        opacity: o,
        filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
        transform: `translateY(${y}em) scale(${s})`,
        whiteSpace: 'pre',
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/** letters flicker on (reference: type materialising letter by letter) */
export const Flicker: React.FC<{t: number; at: number; text: string; settle?: number; seed?: string}> = ({
  t,
  at,
  text,
  settle = 0.3,
  seed = 'fl',
}) => (
  <>
    {text.split('').map((ch, i) => {
      const start = at + i * 0.025;
      const end = start + settle;
      const on = t >= end || (t >= start && random(`${seed}${i}-${Math.floor(t * FPS)}`) > 0.45);
      return (
        <span key={i} style={{opacity: on ? 1 : 0, display: 'inline-block', whiteSpace: 'pre'}}>
          {ch}
        </span>
      );
    })}
  </>
);

/** the orange full stop: a real circle so it can scale and become a portal */
export const Dot: React.FC<{t: number; at: number; scale?: number; size?: number; color?: string}> = ({
  t,
  at,
  scale = 1,
  size = 0.17,
  color = C.accent,
}) => {
  const s = k(t, at, at + 0.22, 0, 1, EBACK) * scale;
  return (
    <span style={{display: 'inline-block', width: `${size + 0.04}em`, position: 'relative', height: '0.1em'}}>
      <span
        style={{
          position: 'absolute',
          left: '0.04em',
          bottom: '-0.005em',
          width: `${size}em`,
          height: `${size}em`,
          borderRadius: '50%',
          background: color,
          transform: `scale(${s})`,
        }}
      />
    </span>
  );
};

// ---------- cursor ----------
export const Cursor: React.FC<{x: number; y: number; press?: number; opacity?: number; size?: number}> = ({
  x,
  y,
  press = 0,
  opacity = 1,
  size = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      opacity,
      transform: `scale(${size * (1 - press * 0.2)})`,
      transformOrigin: '6px 4px',
      filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.25))',
      zIndex: 50,
    }}
  >
    <svg width="46" height="54" viewBox="0 0 22 26">
      <path
        d="M2 2 L2 20.5 L6.8 16 L10.2 23.4 L13.6 21.9 L10.3 14.7 L16.8 14.5 Z"
        fill="#111"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const Ripple: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  if (t < at || t > at + 0.5) return null;
  const p = k(t, at, at + 0.45, 0, 1);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 50,
        top: y - 50,
        width: 100,
        height: 100,
        borderRadius: '50%',
        border: `4px solid ${C.accent}`,
        transform: `scale(${0.2 + p * 1.1})`,
        opacity: 1 - p,
        zIndex: 49,
      }}
    />
  );
};

// ---------- browser ----------
export const CHROME = 56;
export const Browser: React.FC<{
  src: string;
  scroll?: number;
  url?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({src, scroll = 0, url = 'rent-ease-mu-nine.vercel.app', children, style}) => (
  <div
    style={{
      position: 'absolute',
      width: 1600,
      height: 1000 + CHROME,
      borderRadius: 22,
      overflow: 'hidden',
      background: '#fff',
      boxShadow: '0 50px 140px rgba(60,40,10,.30), 0 10px 30px rgba(60,40,10,.12), 0 0 0 1px rgba(0,0,0,.06)',
      ...style,
    }}
  >
    <div
      style={{
        height: CHROME,
        background: '#F6F2EB',
        borderBottom: '1px solid #E6DED2',
        display: 'flex',
        alignItems: 'center',
        padding: '0 22px',
        gap: 10,
        position: 'relative',
      }}
    >
      {['#E8DCCB', '#E8DCCB', '#E8DCCB'].map((c, i) => (
        <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: c}} />
      ))}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          height: 34,
          padding: '0 28px',
          borderRadius: 17,
          background: '#fff',
          border: '1px solid #EAE3D8',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontFamily: FONT,
          fontSize: 17,
          color: '#6f675c',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24">
          <rect x="5" y="10" width="14" height="10" rx="2" fill="#9a9184" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#9a9184" strokeWidth="2.4" fill="none" />
        </svg>
        {url}
      </div>
    </div>
    <div style={{position: 'absolute', top: CHROME, left: 0, width: 1600, height: 1000, overflow: 'hidden'}}>
      <div style={{position: 'absolute', top: -scroll, left: 0, width: 1600}}>
        <Img src={src} style={{width: 1600, display: 'block'}} />
        {children}
      </div>
    </div>
  </div>
);

// ---------- brand ----------
export const HouseIcon: React.FC<{size: number; draw?: number; color?: string}> = ({size, draw = 1, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 11.5 12 5l8 6.5"
      stroke={color}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - Math.min(1, draw * 1.6)}
    />
    <path
      d="M7 10v8.5h10V10"
      stroke={color}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - Math.max(0, Math.min(1, (draw - 0.3) / 0.7))}
    />
  </svg>
);

export const photo = (n: string) => staticFile(`photos/${n}.jpg`);
export const shot = (n: string) => staticFile(`shots/${n}.png`);

export const Center: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', ...style}}>{children}</AbsoluteFill>
);
