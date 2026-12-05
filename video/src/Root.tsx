import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';

export const Root: React.FC = () => (
  <Composition id="RentEase" component={Film} durationInFrames={630} fps={30} width={1920} height={1080} defaultProps={{audio: true}} />
);
