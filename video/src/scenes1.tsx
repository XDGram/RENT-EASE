import React from 'react';
import {AbsoluteFill, Img, random} from 'remotion';
import {C, Center, Dot, EBACK, EIN, EIO, EO, FONT, Flicker, Paper, Vignette, Wd, jit, k, kf, photo, shake} from './system';

// ============ S1 0.00–1.95  "You've searched for weeks." ============
const COLLAGE = [
  {x: 270, y: 235, w: 340, h: 235, r: -6, d: 1.0},
  {x: 1660, y: 210, w: 310, h: 220, r: 5, d: 0.7},
  {x: 190, y: 835, w: 310, h: 215, r: 4, d: 0.8},
  {x: 1690, y: 870, w: 350, h: 240, r: -5, d: 1.1},
  {x: 975, y: 150, w: 270, h: 175, r: 2, d: 0.5},
  {x: 940, y: 950, w: 290, h: 185, r: -3, d: 0.6},
  {x: 600, y: 900, w: 230, h: 160, r: 7, d: 0.9},
  {x: 1330, y: 120, w: 230, h: 160, r: -7, d: 0.8},
];
const SETS = [
  ['lagosBlock', 'cozy', 'lagosEstate', 'dining', 'estateStreet', 'kitchen1', 'bed1', 'lagosHouse'],
  ['whiteColumns', 'living1', 'lagosTower', 'ngRoom1', 'lagosDuplex', 'plants', 'estateStreet', 'cozy'],
  ['curvedVilla', 'ngRoom2', 'lagosEstate', 'bed1', 'lagosBlock', 'living1', 'kitchen1', 'whiteColumns'],
];

export const S1: React.FC<{t: number}> = ({t}) => {
  const set = t < 0.52 ? 0 : t < 1.2 ? 1 : 2;
  const swapAt = set === 0 ? 0 : set === 1 ? 0.52 : 1.2;
  const bump = k(t, swapAt, swapAt + 0.12, 1.05, 1);
  const out = k(t, 1.82, 1.96, 0, 1, EIN);
  const cam = kf(t, [[0, 1.0], [1.96, 1.07]], EIO);
  return (
    <AbsoluteFill>
      <Paper />
      <AbsoluteFill style={{transform: `scale(${cam})`}}>
        {COLLAGE.map((c, i) => {
          const start = 0.05 + i * 0.035;
          const on = t > start + 0.25 || (t > start && random(`c${i}${Math.floor(t * 30)}`) > 0.5);
          const dx = (t * 26 * c.d * (i % 2 ? 1 : -1)) + out * (c.x - 960) * 0.6;
          const dy = t * 10 * c.d + out * (c.y - 540) * 0.6;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: c.x - c.w / 2 + dx,
                top: c.y - c.h / 2 + dy,
                width: c.w,
                height: c.h,
                borderRadius: 18,
                overflow: 'hidden',
                opacity: on ? 0.42 * (1 - out) : 0,
                transform: `rotate(${c.r}deg) scale(${bump})`,
                filter: 'grayscale(.4) blur(1.2px)',
                boxShadow: '0 20px 50px rgba(60,40,10,.18)',
              }}
            >
              <Img src={photo(SETS[set][i])} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          );
        })}
      </AbsoluteFill>
      <Center>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 150,
            letterSpacing: '-0.04em',
            color: C.ink,
            opacity: 1 - out,
            filter: out > 0 ? `blur(${out * 20}px)` : undefined,
            transform: `translateY(${-out * 60}px) scale(${kf(t, [[0, 0.96], [1.9, 1.02]])})`,
          }}
        >
          <Flicker t={t} at={0.05} text="You've " />
          <Wd t={t} at={0.78}>searched </Wd>
          <Wd t={t} at={1.0}>for </Wd>
          <Wd t={t} at={1.2}>weeks</Wd>
          <Dot t={t} at={1.45} />
        </div>
      </Center>
      <Vignette />
    </AbsoluteFill>
  );
};

// ============ S2 1.95–5.50  chaos: calls, fees → "Finding a home shouldn't feel like a" ============
const PhoneIcon = ({c = C.ink}: {c?: string}) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
    <path
      d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
      stroke={c}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M15 3l6 6M21 3l-6 6" stroke={C.accent} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const CallCard: React.FC<{name: string; count: number; time: string}> = ({name, count, time}) => (
  <div
    style={{
      width: 440,
      padding: '26px 30px',
      borderRadius: 26,
      background: '#fff',
      boxShadow: '0 30px 70px rgba(60,40,10,.22), 0 0 0 1px rgba(0,0,0,.05)',
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      fontFamily: FONT,
    }}
  >
    <div style={{width: 64, height: 64, borderRadius: 32, background: '#F5EFE5', display: 'grid', placeItems: 'center'}}>
      <PhoneIcon />
    </div>
    <div style={{flex: 1}}>
      <div style={{fontSize: 28, fontWeight: 600, color: C.ink}}>Missed call</div>
      <div style={{fontSize: 21, color: C.mute, marginTop: 2}}>
        {name} · {time}
      </div>
    </div>
    <div
      style={{
        minWidth: 46,
        height: 46,
        borderRadius: 23,
        background: C.ink,
        color: '#fff',
        fontSize: 22,
        fontWeight: 600,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {count}
    </div>
  </div>
);

const FeeChip: React.FC<{amount: string; label: string}> = ({amount, label}) => (
  <div
    style={{
      padding: '20px 30px',
      borderRadius: 999,
      background: '#fff',
      boxShadow: '0 30px 70px rgba(60,40,10,.22), 0 0 0 1px rgba(0,0,0,.05)',
      fontFamily: FONT,
      display: 'flex',
      alignItems: 'baseline',
      gap: 14,
      whiteSpace: 'nowrap',
    }}
  >
    <span style={{fontSize: 34, fontWeight: 700, color: C.ink}}>+ {amount}</span>
    <span style={{fontSize: 24, color: C.mute}}>{label}</span>
  </div>
);

const Bubble: React.FC<{text: string}> = ({text}) => (
  <div
    style={{
      padding: '18px 26px',
      borderRadius: '26px 26px 26px 6px',
      background: C.ink,
      color: '#fff',
      fontFamily: FONT,
      fontSize: 26,
      whiteSpace: 'nowrap',
      boxShadow: '0 30px 70px rgba(60,40,10,.25)',
    }}
  >
    {text}
  </div>
);

const CHAOS: {at: number; x: number; y: number; r: number; el: React.ReactNode}[] = [
  {at: 2.0, x: -520, y: -300, r: -6, el: <CallCard name="Agent Tunde" count={4} time="9:41" />},
  {at: 2.22, x: 560, y: -330, r: 5, el: <CallCard name="Landlord?" count={2} time="10:15" />},
  {at: 2.55, x: 520, y: 290, r: 4, el: <FeeChip amount="₦600,000" label="agency fee" />},
  {at: 3.1, x: -540, y: 300, r: -5, el: <FeeChip amount="₦250,000" label="“inspection” fee" />},
  {at: 3.45, x: -40, y: -390, r: -2, el: <Bubble text="Sorry, it's taken o 🙏" />},
  {at: 3.7, x: 700, y: 20, r: 7, el: <FeeChip amount="₦150,000" label="“legal” fee" />},
];

export const S2: React.FC<{t: number}> = ({t}) => {
  const rot = kf(t, [[1.95, -1.5], [4.75, 1.8]], EIO);
  const push = k(t, 4.72, 5.5, 0, 1, EIN);
  const cam = kf(t, [[1.95, 1.0], [4.72, 1.1]], EIO) * (1 + push * 0.45);
  const tension = k(t, 2.4, 5.0, 0, 1, EIN); // pulse riser
  const dim = k(t, 4.0, 4.3, 0, 1);
  const inTicks = k(t, 1.95, 2.1, 0, 1);
  const textBlur = k(t, 5.38, 5.5, 0, 14, EIN);
  return (
    <AbsoluteFill>
      <Paper />
      <AbsoluteFill style={{transform: `rotate(${rot}deg) scale(${cam})`, opacity: inTicks}}>
        {CHAOS.map((c, i) => {
          if (t < c.at) return null;
          const p = k(t, c.at, c.at + 0.22, 0, 1, EBACK);
          const j = 1.5 + tension * 9;
          const fly = 1 + push * 1.4;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 960 + c.x * fly + jit('cx' + i, t, j),
                top: 540 + c.y * fly + jit('cy' + i, t, j),
                transform: `translate(-50%,-50%) rotate(${c.r + jit('cr' + i, t, tension * 2.2)}deg) scale(${p})`,
                opacity: Math.min(1, p * 2) * (1 - dim * 0.55),
                filter: dim > 0 ? `blur(${dim * 3 + push * 8}px)` : undefined,
              }}
            >
              {c.el}
            </div>
          );
        })}
      </AbsoluteFill>
      <Center style={{transform: `scale(${1 + push * 0.25})`, filter: textBlur ? `blur(${textBlur}px)` : undefined}}>
        {t < 4.25 ? (
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 132, letterSpacing: '-0.04em', color: C.ink, textAlign: 'center', lineHeight: 1.02}}>
            <div>
              <Wd t={t} at={2.0} out={4.02}>Endless </Wd>
              <Wd t={t} at={2.2} out={4.04}>calls,</Wd>
            </div>
            <div>
              <Wd t={t} at={3.0} out={4.06}>hidden </Wd>
              <Wd t={t} at={3.1} out={4.08}>fees</Wd>
              <Wd t={t} at={3.42} out={4.1} dur={0.12}>.</Wd>
              <Wd t={t} at={3.56} out={4.1} dur={0.12}>.</Wd>
              <Wd t={t} at={3.7} out={4.1} dur={0.12} style={{color: C.accent}}>.</Wd>
            </div>
          </div>
        ) : (
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 124, letterSpacing: '-0.04em', color: C.ink, textAlign: 'center', lineHeight: 1.04}}>
            <div>
              <Wd t={t} at={4.1}>Finding </Wd>
              <Wd t={t} at={4.22}>a </Wd>
              <Wd t={t} at={4.48}>home</Wd>
            </div>
            <div>
              <Wd t={t} at={4.7}>shouldn't </Wd>
              <Wd t={t} at={5.08}>feel </Wd>
              <Wd t={t} at={5.2}>like </Wd>
              <Wd t={t} at={5.36} dur={0.12}>a</Wd>
            </div>
          </div>
        )}
      </Center>
      <Vignette strength={0.12 + tension * 0.16} />
    </AbsoluteFill>
  );
};

// ============ S3 5.50–6.27  "fight." giant type on ink ============
export const S3: React.FC<{t: number}> = ({t}) => {
  const drop = k(t, 6.22, 6.5, 0, 1, EIO); // ink panel falls away into the relief
  const sh = shake(t, 5.5, 0.22, 26);
  const x = kf(t, [[5.5, 260], [6.27, -140]], (v) => v);
  const s = k(t, 5.5, 5.62, 1.35, 1, EO);
  return (
    <AbsoluteFill style={{transform: `translateY(${drop * 1100}px)`}}>
      <AbsoluteFill style={{background: C.ink}} />
      <Center>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 560,
            letterSpacing: '-0.055em',
            color: C.paper,
            transform: `translate(${x + sh.x}px, ${sh.y - 30}px) scale(${s})`,
            whiteSpace: 'nowrap',
          }}
        >
          fight
          <Dot t={t} at={5.55} />
        </div>
      </Center>
      {/* 1-frame flash on the hit */}
      <AbsoluteFill style={{background: '#fff', opacity: k(t, 5.5, 5.54, 0.5, 0, EIN)}} />
    </AbsoluteFill>
  );
};

// ============ S4 6.25–7.75  "So, we made it simple." → dot becomes the portal ============
export const S4: React.FC<{t: number}> = ({t}) => {
  const grow = k(t, 7.36, 7.7, 0, 1, EIN);
  const others = k(t, 7.3, 7.45, 1, 0, EIN);
  const cam = kf(t, [[6.25, 1.04], [7.3, 1.0]], EO) * (1 + grow * 0.35);
  return (
    <AbsoluteFill>
      <Paper />
      <Center style={{transform: `scale(${cam})`}}>
        <div style={{fontFamily: FONT, color: C.ink, textAlign: 'center', letterSpacing: '-0.04em'}}>
          <div style={{fontSize: 116, fontWeight: 600, color: '#5E574D', opacity: others, lineHeight: 1}}>
            <Wd t={t} at={6.3}>So, </Wd>
            <Wd t={t} at={6.58}>we </Wd>
            <Wd t={t} at={6.7}>made </Wd>
            <Wd t={t} at={6.88}>it</Wd>
          </div>
          <div style={{fontSize: 270, fontWeight: 700, lineHeight: 1.05, marginTop: 6, letterSpacing: '-0.05em'}}>
            <span style={{opacity: others, display: 'inline-block'}}>
              <Wd t={t} at={6.98} pop dur={0.2}>
                simple
              </Wd>
            </span>
            <Dot t={t} at={7.1} scale={1 + grow * grow * 95} />
          </div>
        </div>
      </Center>
      <Vignette />
    </AbsoluteFill>
  );
};
