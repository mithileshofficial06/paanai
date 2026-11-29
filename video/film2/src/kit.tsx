// Building blocks shared by every scene: backdrop, print-style type, frames, phone, stickers, captions.
import React, { createContext, useContext, useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Easing, Freeze, interpolate, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import clipsInfo from '../../public/film/clips/clips.json';
import { clamp, ease, H, rnd, s2f, W } from './lib';
import { RISO, type Theme } from './theme';

/* ---------------- theme + fonts ---------------- */

export const ThemeCtx = createContext<Theme>(RISO);
export const useT = () => useContext(ThemeCtx);

const FONTS: [string, string, string][] = [
  ['Archivo', 'archivo-latin-500-normal', '500'],
  ['Archivo', 'archivo-latin-700-normal', '700'],
  ['ArchivoBlack', 'archivo-black-latin-400-normal', '400'],
  ['SpaceMono', 'space-mono-latin-400-normal', '400'],
  ['SpaceMono', 'space-mono-latin-700-normal', '700'],
  ['YoungSerif', 'young-serif-latin-400-normal', '400'],
  ['Manrope', 'manrope-latin-500-normal', '500'],
  ['Manrope', 'manrope-latin-700-normal', '700'],
  ['NotoTamil', 'noto-sans-tamil-tamil-600-normal', '600'],
];
export function useAllFonts() {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(
      FONTS.map(([n, f, w]) => {
        const face = new FontFace(n, `url(${staticFile(`film2/fonts/${f}.woff2`)})`, { weight: w });
        document.fonts.add(face);
        return face.load();
      })
    ).then(() => continueRender(h));
  }, [h]);
}

/** Local time in seconds inside the current Sequence. */
export const useSec = () => useCurrentFrame() / 60;

/** 0..1 eased ramp over [a, b] seconds of local time. */
export function ramp(t: number, a: number, b: number, e = ease) {
  return interpolate(t, [a, Math.max(a + 0.001, b)], [0, 1], { ...clamp, easing: e });
}

/* ---------------- backdrop ---------------- */

const Noise: React.FC<{ id: string; amount: number; blend: React.CSSProperties['mixBlendMode']; tint?: string }> = ({ id, amount, blend, tint = '0.45 0.38 0.3' }) => (
  <svg width={W} height={H} style={{ position: 'absolute', inset: 0, mixBlendMode: blend, opacity: amount, pointerEvents: 'none' }}>
    <filter id={`n-${id}`}>
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="4" />
      <feColorMatrix type="matrix" values={`0 0 0 0 ${tint.split(' ')[0]}  0 0 0 0 ${tint.split(' ')[1]}  0 0 0 0 ${tint.split(' ')[2]}  0 0 0 0.6 0`} />
    </filter>
    <rect width={W} height={H} filter={`url(#n-${id})`} />
  </svg>
);

export const Halftone: React.FC<{ color: string; o?: number; cx?: number; cy?: number; r?: number; dot?: number; angle?: number }> = ({ color, o = 0.5, cx = 0.8, cy = 0.5, r = 0.55, dot = 3.2, angle = 22 }) => {
  const id = `ht${Math.round(cx * 100)}${Math.round(cy * 100)}${color.slice(1)}`;
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: o, mixBlendMode: 'multiply', pointerEvents: 'none' }}>
      <defs>
        <pattern id={`${id}p`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
          <circle cx="7" cy="7" r={dot} fill={color} />
        </pattern>
        <radialGradient id={`${id}g`} cx={cx} cy={cy} r={r}>
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id={`${id}m`}>
          <rect width={W} height={H} fill={`url(#${id}g)`} />
        </mask>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}p)`} mask={`url(#${id}m)`} />
    </svg>
  );
};

export const Kolam: React.FC<{ o?: number; color?: string }> = ({ o = 0.12, color = '#F4EDE0' }) => {
  const step = 64;
  const dots: React.ReactNode[] = [];
  for (let r = 0; r < 20; r++)
    for (let c = 0; c < 32; c++) dots.push(<circle key={`${r}-${c}`} cx={c * step + (r % 2 ? step / 2 : 0)} cy={r * step * 0.87} r={2.2} />);
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none' }} fill={color} stroke={color}>
      {dots}
      {Array.from({ length: 14 }, (_, i) => {
        const cx = (i % 7) * 300 + 120;
        const cy = i < 7 ? 110 : 970;
        return <path key={i} d={`M${cx - 60},${cy} C${cx - 60},${cy - 70} ${cx + 60},${cy - 70} ${cx + 60},${cy} C${cx + 60},${cy + 70} ${cx - 60},${cy + 70} ${cx - 60},${cy} Z`} fill="none" strokeWidth={2} />;
      })}
    </svg>
  );
};

/** Paper, plus the theme's texture. `ht` places a halftone patch (riso) for this scene. */
export const Backdrop: React.FC<{ ht?: { cx: number; cy: number; r?: number }; kolam?: boolean; children?: React.ReactNode }> = ({ ht, kolam = true, children }) => {
  const T = useT();
  if (T.id === 'terra') {
    return (
      <AbsoluteFill style={{ background: 'radial-gradient(85% 85% at 50% 40%, #8A2A1A 0%, #6A1F14 45%, #3A110B 100%)' }}>
        {kolam && <Kolam o={0.1} />}
        {children}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: T.paper }}>
      {ht && <Halftone color={T.a} o={0.5} cx={ht.cx} cy={ht.cy} r={ht.r ?? 0.5} />}
      {children}
    </AbsoluteFill>
  );
};

/** The final print surface over everything: paper fibre (riso) or soft grain (terra). */
export const PaperGrain: React.FC = () => {
  const T = useT();
  const f = useCurrentFrame();
  // Riso prints jitter a hair from frame to frame; keep the fibre still but nudge the grain.
  return T.id === 'riso' ? (
    <>
      <Noise id="riso" amount={0.4} blend="multiply" />
      <AbsoluteFill style={{ background: `radial-gradient(120% 100% at 50% 50%, transparent 60%, rgba(80,60,40,0.18) 100%)`, transform: `translate(${(rnd(f >> 2, 1) - 0.5) * 2}px,0)` }} />
    </>
  ) : (
    <>
      <Noise id="terra" amount={0.45} blend="overlay" tint="0.9 0.8 0.7" />
      <AbsoluteFill style={{ background: 'radial-gradient(120% 100% at 50% 50%, transparent 55%, rgba(20,5,3,0.55) 100%)' }} />
    </>
  );
};

/* ---------------- type ---------------- */

/** Big headline. Riso: two inks, slightly out of register. Terra: lime white with a soft shadow. */
export const Display: React.FC<{ text: string; size: number; color?: string; second?: string; style?: React.CSSProperties; align?: 'left' | 'center' | 'right'; lh?: number }> = ({
  text,
  size,
  color,
  second,
  style,
  align = 'left',
  lh = 0.92,
}) => {
  const T = useT();
  const f = useCurrentFrame();
  const t = T.displayCase === 'upper' ? text.toUpperCase() : text;
  const base: React.CSSProperties = { fontFamily: T.display, fontSize: size, lineHeight: lh, letterSpacing: T.id === 'riso' ? -size * 0.02 : -size * 0.01, textAlign: align, whiteSpace: 'pre-line' };
  if (!T.misregister) return <div style={{ ...base, color: color ?? T.ink, textShadow: '0 4px 30px rgba(20,5,3,0.4)', ...style }}>{t}</div>;
  const jx = (rnd(f >> 3, 3) - 0.5) * 2;
  const jy = (rnd(f >> 3, 4) - 0.5) * 2;
  return (
    <div style={{ position: 'relative', ...style }}>
      <div style={{ ...base, position: 'absolute', left: size * 0.035 + jx, top: size * 0.025 + jy, color: second ?? T.a, mixBlendMode: 'multiply', width: '100%' }}>{t}</div>
      <div style={{ ...base, position: 'relative', color: color ?? T.b, mixBlendMode: 'multiply' }}>{t}</div>
    </div>
  );
};

export const Mono: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 24, color, style }) => {
  const T = useT();
  return <div style={{ fontFamily: T.mono, fontWeight: T.id === 'riso' ? 400 : 700, fontSize: size, letterSpacing: T.id === 'riso' ? 1 : 3, color: color ?? T.ink, textTransform: 'uppercase', ...style }}>{children}</div>;
};

/** Pops in like a rubber stamp at `at` seconds (local). */
export const Stamp: React.FC<{ at: number; children: React.ReactNode; rot?: number; style?: React.CSSProperties; out?: number }> = ({ at, children, rot = 0, style, out }) => {
  const t = useSec();
  if (t < at - 0.01) return null;
  const k = ramp(t, at, at + 0.22);
  const o = out != null ? 1 - ramp(t, out, out + 0.25) : 1;
  const s = 1 + (1 - k) * 0.35;
  return <div style={{ position: 'absolute', opacity: Math.min(1, k * 2) * o, transform: `scale(${s}) rotate(${rot + (1 - k) * 4}deg)`, transformOrigin: '50% 50%', ...style }}>{children}</div>;
};

/** Slides up and fades in. */
export const Rise: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number; dur?: number; out?: number }> = ({ at, children, style, dist = 40, dur = 0.6, out }) => {
  const t = useSec();
  const k = ramp(t, at, at + dur);
  const o = out != null ? 1 - ramp(t, out, out + 0.3) : 1;
  return <div style={{ position: 'absolute', opacity: k * o, transform: `translateY(${(1 - k) * dist}px)`, ...style }}>{children}</div>;
};

/** A label sticker: solid ink pill with paper-coloured text. */
export const Sticker: React.FC<{ children: React.ReactNode; color?: string; text?: string; size?: number; rot?: number }> = ({ children, color, text, size = 26, rot = 0 }) => {
  const T = useT();
  return (
    <div
      style={{
        display: 'inline-block',
        padding: `${size * 0.32}px ${size * 0.6}px`,
        background: color ?? T.a,
        color: text ?? (T.dark ? '#2A0B07' : T.paper),
        fontFamily: T.mono,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: 1,
        textTransform: 'uppercase',
        transform: `rotate(${rot}deg)`,
        whiteSpace: 'nowrap',
        borderRadius: T.id === 'terra' ? 999 : 0,
      }}
    >
      {children}
    </div>
  );
};

/* ---------------- media ---------------- */

type Touch = { kind: string; t: number; label?: string };
const CLIPS = clipsInfo as unknown as Record<string, { seconds: number; w: number; h: number; touches: Touch[] }>;
export const clipLen = (c: string) => CLIPS[c]?.seconds ?? 10;

/** A recorded game clip (60 fps). `from` = clip second at local frame 0. Holds the last frame. */
export const Clip: React.FC<{ name: string; from?: number; rate?: number; style?: React.CSSProperties }> = ({ name, from = 0, rate = 1, style }) => {
  const f = useCurrentFrame();
  const last = Math.max(0, Math.floor((clipLen(name) - 0.05) * 60));
  const src = Math.min(last, Math.max(0, Math.round(from * 60 + f * rate)));
  return (
    <Freeze frame={src}>
      <OffthreadVideo src={staticFile(`film/clips/${name}.mp4`)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', ...style }} />
    </Freeze>
  );
};

/** Real-world stock footage (30 or 25 fps), printed as a duotone. */
export const Stock: React.FC<{ name: string; from?: number; rate?: number; fps?: number; len: number; style?: React.CSSProperties }> = ({ name, from = 0, rate = 1, fps = 60, len, style }) => {
  const f = useCurrentFrame();
  const T = useT();
  const sf = Math.min(Math.floor((len - 0.1) * fps), Math.round((from + (f / 60) * rate) * fps));
  return (
    <Freeze frame={Math.round((sf / fps) * 60)}>
      <OffthreadVideo src={staticFile(`film2/stock/${name}.mp4`)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', filter: `url(#duo-${T.id})`, ...style }} />
    </Freeze>
  );
};

/** SVG duotone filter definitions; render once per film. */
export const DuoDefs: React.FC = () => {
  const T = useT();
  const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const [a, b] = [hex(T.duo[0]), hex(T.duo[1])];
  return (
    <svg width={0} height={0} style={{ position: 'absolute' }}>
      <filter id={`duo-${T.id}`} colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.3 0.6 0.1 0 0  0.3 0.6 0.1 0 0  0.3 0.6 0.1 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues={`${a[0]} ${b[0]}`} />
          <feFuncG type="table" tableValues={`${a[1]} ${b[1]}`} />
          <feFuncB type="table" tableValues={`${a[2]} ${b[2]}`} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
};

/** A pasted print: thick ink border and a hard offset shadow. */
export const Frame: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children: React.ReactNode; style?: React.CSSProperties; border?: number }> = ({ x, y, w, h, rot = 0, children, style, border = 6 }) => {
  const T = useT();
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, ...style }}>
      <div style={{ position: 'absolute', left: 16, top: 16, width: w, height: h, background: T.shadow, borderRadius: T.id === 'terra' ? 18 : 0 }} />
      <div style={{ position: 'absolute', inset: 0, border: `${border}px solid ${T.id === 'terra' ? '#F4EDE0' : T.ink}`, overflow: 'hidden', background: '#000', borderRadius: T.id === 'terra' ? 18 : 0 }}>{children}</div>
    </div>
  );
};

/** A flat, print-style phone with a recorded game clip on its screen. */
export const Phone: React.FC<{ x: number; y: number; h: number; clip: string; from?: number; rate?: number; rot?: number; style?: React.CSSProperties; aspect?: number }> = ({
  x,
  y,
  h,
  clip,
  from,
  rate,
  rot = 0,
  style,
  aspect = 430 / 932,
}) => {
  const T = useT();
  const pad = h * 0.022;
  const w = (h - 2 * pad) * aspect + 2 * pad;
  const r = h * 0.075;
  const body = T.id === 'terra' ? '#1A0806' : T.ink;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg)`, ...style }}>
      <div style={{ position: 'absolute', left: 18, top: 18, width: w, height: h, borderRadius: r, background: T.shadow }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: r, background: body, boxShadow: T.id === 'terra' ? '0 30px 60px rgba(0,0,0,0.45)' : undefined }} />
      <div style={{ position: 'absolute', left: pad, top: pad, right: pad, bottom: pad, borderRadius: r - pad, overflow: 'hidden', background: '#000' }}>
        <Clip name={clip} from={from} rate={rate} />
      </div>
      <div style={{ position: 'absolute', left: w / 2 - w * 0.13, top: pad + h * 0.012, width: w * 0.26, height: h * 0.028, borderRadius: 99, background: body }} />
    </div>
  );
};

/** A hand-drawn arrow that draws itself. */
export const Arrow: React.FC<{ d: string; at: number; color?: string; width?: number; head?: [number, number, number] }> = ({ d, at, color, width = 6, head }) => {
  const T = useT();
  const t = useSec();
  const k = ramp(t, at, at + 0.5);
  const c = color ?? T.ink;
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <path d={d} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      {head && k > 0.95 && (
        <g transform={`translate(${head[0]},${head[1]}) rotate(${head[2]})`}>
          <path d="M-22,-14 L0,0 L-22,14" fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

/** Flat sun / disc accent. */
export const Disc: React.FC<{ cx: number; cy: number; r: number; color?: string; at?: number }> = ({ cx, cy, r, color, at = 0 }) => {
  const T = useT();
  const t = useSec();
  const k = ramp(t, at, at + 0.7);
  return <div style={{ position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: color ?? T.a, transform: `scale(${0.6 + 0.4 * k})`, opacity: k, mixBlendMode: T.dark ? 'normal' : 'multiply' }} />;
};

/** Pot render (transparent PNG) with a soft contact shadow. */
export const PotImg: React.FC<{ name: string; cx: number; base: number; h: number; style?: React.CSSProperties; shadow?: boolean }> = ({ name, cx, base, h, style, shadow = true }) => {
  const FOOT = 0.845;
  return (
    <div style={{ position: 'absolute', left: cx - h / 2, top: base - h * FOOT, width: h, height: h, ...style }}>
      {shadow && <div style={{ position: 'absolute', left: h * 0.22, top: h * FOOT - h * 0.03, width: h * 0.56, height: h * 0.06, borderRadius: '50%', background: 'rgba(30,20,10,0.35)', filter: 'blur(10px)' }} />}
      <img src={staticFile(`film2/pots/${name}.png`)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
    </div>
  );
};

/** Print-pass transition: two ink bands sweep across; the screen is covered around p = 0.5. */
export const Sweep: React.FC<{ p: number }> = ({ p }) => {
  const T = useT();
  if (p <= 0 || p >= 1) return null;
  const band = (c: string, lag: number) => {
    const q = Math.min(1, Math.max(0, (p - lag) / (1 - 0.1)));
    const x = interpolate(q, [0, 1], [-2.6 * W, 1.1 * W], { easing: Easing.bezier(0.45, 0, 0.55, 1) });
    return <div style={{ position: 'absolute', top: -200, bottom: -200, left: x, width: 2.5 * W, background: c, transform: 'skewX(-12deg)' }} />;
  };
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {band(T.id === 'terra' ? '#E3A532' : T.a, 0)}
      {band(T.id === 'terra' ? '#2A0B07' : T.b, 0.1)}
    </AbsoluteFill>
  );
};

/** Subtitle strip for the line being spoken. */
export const Caption: React.FC<{ text: string | null; k: number }> = ({ text, k }) => {
  const T = useT();
  if (!text) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center', opacity: k }}>
      <div
        style={{
          maxWidth: 1500,
          padding: '10px 22px',
          background: T.dark ? 'rgba(30,8,5,0.72)' : 'rgba(241,233,218,0.92)',
          color: T.ink,
          fontFamily: T.body,
          fontWeight: 500,
          fontSize: 30,
          lineHeight: 1.3,
          textAlign: 'center',
          borderLeft: T.dark ? undefined : `6px solid ${T.a}`,
          borderRadius: T.dark ? 12 : 0,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export { s2f };
