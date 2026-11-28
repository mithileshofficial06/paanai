import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Film, FILM_FRAMES } from './Film';
import { StyleKiln, StyleScore, StyleTitle } from './frames';
import { FPS, H, W } from './lib';
import { ThemeTitle } from './themes';

const comp = (id: string, component: React.FC<never>, frames: number, props?: Record<string, unknown>) =>
  React.createElement(Composition, { id, component: component as React.FC, durationInFrames: frames, fps: FPS, width: W, height: H, defaultProps: props });

const Root: React.FC = () =>
  React.createElement(
    React.Fragment,
    null,
    comp('FilmRiso', Film as React.FC<never>, FILM_FRAMES, { theme: 'riso' }),
    comp('FilmTerra', Film as React.FC<never>, FILM_FRAMES, { theme: 'terra' }),
    comp('StyleTitle', StyleTitle as React.FC<never>, FPS * 6),
    comp('StyleScore', StyleScore as React.FC<never>, FPS * 6),
    comp('StyleKiln', StyleKiln as React.FC<never>, FPS * 6),
    comp('ThemeTitle', ThemeTitle as React.FC<never>, FPS * 6, { theme: 'catalogue' })
  );

registerRoot(Root);
