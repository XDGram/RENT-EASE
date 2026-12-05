import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {C, FPS, Grain} from './system';
import {S1, S2, S3, S4} from './scenes1';
import {S5, S6, S7, S8} from './scenes2';

export const Film: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const t = useCurrentFrame() / FPS;
  const on = (a: number, b: number) => t >= a && t < b;
  return (
    <AbsoluteFill style={{background: C.paper}}>
      {audio && <Audio src={staticFile('audio/mix.wav')} />}
      {on(0, 1.97) && <S1 t={t} />}
      {on(1.95, 5.5) && <S2 t={t} />}
      {on(6.2, 7.72) && <S4 t={t} />}
      {on(5.5, 6.5) && <S3 t={t} />}
      {on(9.0, 12.58) && <S6 t={t} />}
      {on(7.68, 9.22) && <S5 t={t} />}
      {on(15.95, 21.01) && <S8 t={t} />}
      {on(12.36, 15.99) && <S7 t={t} />}
      <Grain />
    </AbsoluteFill>
  );
};
