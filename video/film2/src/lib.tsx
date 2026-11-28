import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const s2f = (s: number) => Math.round(s * FPS);

/** Kiln at Midnight. */
export const C = {
  ink: '#0A0E1A',
  night: '#141B2E',
  deep: '#060912',
  cobalt: '#3A63FF',
  cobaltSoft: '#7F9BFF',
  celadon: '#9ED9C0',
  ember: '#FF6B1A',
  emberHot: '#FFB067',
  gold: '#E9C46A',
  bone: '#F3EEE6',
  muted: 'rgba(243, 238, 230, 0.62)',
  faint: 'rgba(243, 238, 230, 0.16)',
  line: 'rgba(127, 155, 255, 0.22)',
};

export const F = {
  serif: 'InstrumentSerif, serif',
  serifItalic: 'InstrumentSerifItalic, serif',
  display: 'Syne, sans-serif',
  body: 'InterTight, sans-serif',
  mono: 'JetBrains, monospace',
};

const FONTS: [string, string, string][] = [
  ['InstrumentSerif', 'film2/fonts/instrument-serif-latin-400-normal.woff2', '400'],
  ['InstrumentSerifItalic', 'film2/fonts/instrument-serif-latin-400-italic.woff2', '400'],
  ['Syne', 'film2/fonts/syne-latin-700-normal.woff2', '700'],
  ['Syne', 'film2/fonts/syne-latin-800-normal.woff2', '800'],
  ['InterTight', 'film2/fonts/inter-tight-latin-400-normal.woff2', '400'],
  ['InterTight', 'film2/fonts/inter-tight-latin-600-normal.woff2', '600'],
  ['JetBrains', 'film2/fonts/jetbrains-mono-latin-500-normal.woff2', '500'],
];

export function useFonts() {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(
      FONTS.map(([name, file, weight]) => {
        const face = new FontFace(name, `url(${staticFile(file)})`, { weight });
        document.fonts.add(face);
        return face.load();
      })
    ).then(() => continueRender(handle));
  }, [handle]);
}

export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** 0..1 over [a, b] seconds, eased. */
export function prog(frame: number, a: number, b: number, e = ease) {
  return interpolate(frame, [s2f(a), Math.max(s2f(a) + 1, s2f(b))], [0, 1], { ...clamp, easing: e });
}

/** Deterministic pseudo random in [0,1). */
export function rnd(i: number, salt = 0) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Film grain and vignette over everything. */
export const Finish: React.FC<{ vignette?: number }> = ({ vignette = 0.7 }) => {
  const f = useCurrentFrame();
  const ox = Math.floor(rnd(f, 1) * 256);
  const oy = Math.floor(rnd(f, 2) * 256);
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(120% 95% at 50% 50%, transparent 55%, rgba(2,3,8,${vignette}) 100%)` }} />
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile('film/grain0.png')})`,
          backgroundPosition: `${ox}px ${oy}px`,
          opacity: 0.07,
          mixBlendMode: 'overlay',
        }}
      />
    </>
  );
};

/** Rising embers. */
export const Embers: React.FC<{ n?: number; area?: { x: number; y: number; w: number; h: number }; speed?: number; color?: string; seed?: number }> = ({
  n = 60,
  area = { x: 0, y: 0, w: W, h: H },
  speed = 1,
  color = C.ember,
  seed = 0,
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: n }, (_, i) => {
        const life = 160 + rnd(i, seed + 3) * 220;
        const t = ((f * speed + rnd(i, seed + 4) * life) % life) / life;
        const x = area.x + rnd(i, seed + 1) * area.w + Math.sin(t * 6 + i) * 24;
        const y = area.y + area.h - t * area.h * (0.6 + rnd(i, seed + 5) * 0.6);
        const s = 1.5 + rnd(i, seed + 2) * 3.5;
        const o = Math.sin(t * Math.PI) * (0.4 + rnd(i, seed + 6) * 0.6);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: s,
              height: s,
              borderRadius: s,
              background: i % 5 === 0 ? C.emberHot : color,
              boxShadow: `0 0 ${s * 4}px ${s}px ${color}`,
              opacity: o,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * A hero pot render (transparent PNG from the game's glaze shader), with a floor reflection.
 * cx, base = where the pot's centre and foot land; h = drawn image size (the pot fills about half).
 */
export const Pot: React.FC<{ name: string; cx: number; base: number; h: number; reflect?: number; style?: React.CSSProperties; glow?: string }> = ({
  name,
  cx,
  base,
  h,
  reflect = 0.28,
  style,
  glow,
}) => {
  const src = staticFile(`film2/pots/${name}.png`);
  // In the renders the foot sits at 84.5% of the image height (measured).
  const FOOT = 0.845;
  const top = base - h * FOOT;
  return (
    <div style={{ position: 'absolute', left: cx - h / 2, top, width: h, height: h, ...style }}>
      {glow && (
        <div
          style={{
            position: 'absolute',
            left: '20%',
            top: '22%',
            width: '60%',
            height: '50%',
            borderRadius: '50%',
            background: glow,
            filter: 'blur(60px)',
            opacity: 0.55,
          }}
        />
      )}
      <Img src={src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      {reflect > 0 && (
        <Img
          src={src}
          style={{
            position: 'absolute',
            left: 0,
            top: h * (2 * FOOT - 1),
            width: '100%',
            height: '100%',
            transform: 'scaleY(-1)',
            transformOrigin: '50% 50%',
            opacity: reflect,
            filter: 'blur(3px)',
            WebkitMaskImage: `linear-gradient(to top, rgba(0,0,0,0.9) ${(1 - FOOT) * 100}%, transparent ${(1 - FOOT) * 100 + 26}%)`,
            maskImage: `linear-gradient(to top, rgba(0,0,0,0.9) ${(1 - FOOT) * 100}%, transparent ${(1 - FOOT) * 100 + 26}%)`,
          }}
        />
      )}
    </div>
  );
};

/** Small mono label with a hairline. */
export const Tag: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color = C.cobaltSoft, style }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.mono, fontSize: 20, letterSpacing: 4, color, textTransform: 'uppercase', ...style }}>
    <div style={{ width: 36, height: 1.5, background: color }} />
    {children}
  </div>
);
