import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { StyleKiln, StyleScore, StyleTitle } from './frames';
import { FPS, H, W } from './lib';

const Root: React.FC = () =>
  React.createElement(
    React.Fragment,
    null,
    React.createElement(Composition, { id: 'StyleTitle', component: StyleTitle, durationInFrames: FPS * 6, fps: FPS, width: W, height: H }),
    React.createElement(Composition, { id: 'StyleScore', component: StyleScore, durationInFrames: FPS * 6, fps: FPS, width: W, height: H }),
    React.createElement(Composition, { id: 'StyleKiln', component: StyleKiln, durationInFrames: FPS * 6, fps: FPS, width: W, height: H })
  );

registerRoot(Root);
