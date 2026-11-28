// Theme exploration: the same title frame in three hand-made directions.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Img, staticFile, useCurrentFrame } from 'remotion';
import { Embers, Finish, H, Pot, prog, rnd, W } from './lib';

const EXTRA: [string, string, string][] = [
  ['Gloock', 'gloock-latin-400-normal', '400'],
  ['Archivo', 'archivo-latin-500-normal', '500'],
  ['Archivo', 'archivo-latin-700-normal', '700'],
  ['YoungSerif', 'young-serif-latin-400-normal', '400'],
  ['Manrope', 'manrope-latin-500-normal', '500'],
  ['Manrope', 'manrope-latin-700-normal', '700'],
  ['ArchivoBlack', 'archivo-black-latin-400-normal', '400'],
  ['SpaceMono', 'space-mono-latin-400-normal', '400'],
  ['SpaceMono', 'space-mono-latin-700-normal', '700'],
  ['NotoTamil', 'noto-sans-tamil-tamil-600-normal', '600'],
];
function useExtraFonts() {
  const [h] = useState(() => delayRender('fonts2'));
  useEffect(() => {
    Promise.all(
      EXTRA.map(([n, f, w]) => {
        const face = new FontFace(n, `url(${staticFile(`film2/fonts/${f}.woff2`)})`, { weight: w });
        document.fonts.add(face);
        return face.load();
      })
    ).then(() => continueRender(h));
  }, [h]);
}

/** Paper fibre and print grain, drawn with an SVG noise filter. */
const Paper: React.FC<{ tone: string; amount?: number; blend?: React.CSSProperties['mixBlendMode'] }> = ({ tone, amount = 0.35, blend = 'multiply' }) => (
  <svg width={W} height={H} style={{ position: 'absolute', inset: 0, mixBlendMode: blend, opacity: amount }}>
    <filter id={`paper-${tone}`}>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" />
      <feColorMatrix type="matrix" values={`0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.55 0`} />
    </filter>
    <rect width={W} height={H} filter={`url(#paper-${tone})`} />
  </svg>
);

/** A soft contact shadow under a pot on a light surface. */
const Shadow: React.FC<{ cx: number; y: number; w: number; o?: number }> = ({ cx, y, w, o = 0.35 }) => (
  <div style={{ position: 'absolute', left: cx - w / 2, top: y - w * 0.06, width: w, height: w * 0.12, borderRadius: '50%', background: `rgba(40,25,15,${o})`, filter: 'blur(14px)' }} />
);

/* ---------- A. Museum catalogue: paper, ink and raw clay ---------- */
const Catalogue: React.FC = () => {
  const f = useCurrentFrame();
  const ink = '#1F1A16';
  const clay = '#B4532C';
  const t = prog(f, 0.3, 1.6);
  return (
    <AbsoluteFill style={{ background: '#ECE3D2' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(70% 60% at 50% 45%, rgba(255,250,240,0.7), transparent 70%)' }} />
      {/* catalogue rules */}
      <div style={{ position: 'absolute', left: 120, right: 120, top: 110, height: 1.5, background: ink, opacity: 0.8 }} />
      <div style={{ position: 'absolute', left: 120, right: 120, top: 118, height: 0.8, background: ink, opacity: 0.5 }} />
      <div style={{ position: 'absolute', left: 120, right: 120, top: 70, display: 'flex', justifyContent: 'space-between', fontFamily: 'Archivo', fontWeight: 500, fontSize: 20, letterSpacing: 3, color: ink }}>
        <span>PLATE NO. 047</span>
        <span>A DAILY POTTERY GAME FOR REDDIT</span>
        <span>KILN AT 00:00 UTC</span>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 190, fontFamily: 'Gloock', fontSize: 250, lineHeight: 0.9, color: ink, letterSpacing: -6, opacity: t, transform: `translateY(${(1 - t) * 30}px)` }}>
        Paanai
      </div>
      <div style={{ position: 'absolute', left: 128, top: 450, width: 640, fontFamily: 'Archivo', fontWeight: 500, fontSize: 30, lineHeight: 1.4, color: ink, opacity: prog(f, 1, 2) }}>
        Every day, one real vessel from history. Everyone throws the same pot, and the whole subreddit fires it in one kiln.
      </div>
      <div style={{ position: 'absolute', left: 128, top: 700, fontFamily: 'Gloock', fontSize: 64, color: clay, opacity: prog(f, 1.6, 2.6) }}>Throw it. Paint it. Fire it together.</div>
      <Shadow cx={1440} y={900} w={560} />
      <Pot name="paanai-clear" cx={1440} base={900} h={900} reflect={0} style={{ opacity: prog(f, 0, 1.2) }} />
      {/* caption like a museum label */}
      <div style={{ position: 'absolute', left: 1180, top: 950, width: 520, borderTop: `1px solid ${ink}`, paddingTop: 12, fontFamily: 'Archivo', fontSize: 19, color: ink, letterSpacing: 0.5 }}>
        <b style={{ fontWeight: 700 }}>Paanai</b> (clay cooking pot). Tamil Nadu, India. One of 35 real vessels in the game.
      </div>
      <Paper tone="a" amount={0.45} />
    </AbsoluteFill>
  );
};

/* ---------- B. Terracotta and kolam: red oxide, turmeric, lime white ---------- */
const Kolam: React.FC<{ o: number }> = ({ o }) => {
  // A kolam lattice: dot grid with looping lines around the dots.
  const step = 64;
  const cols = Math.ceil(W / step) + 1;
  const rows = Math.ceil(H / step) + 1;
  const dots: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = c * step + (r % 2 ? step / 2 : 0);
      const y = r * step * 0.87;
      dots.push(<circle key={`${r}-${c}`} cx={x} cy={y} r={2.2} />);
    }
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: o }} fill="#F4EDE0" stroke="#F4EDE0">
      {dots}
      {Array.from({ length: 14 }, (_, i) => {
        const cx = (i % 7) * 300 + 120;
        const cy = i < 7 ? 120 : 960;
        return <path key={i} d={`M${cx - 60},${cy} C${cx - 60},${cy - 70} ${cx + 60},${cy - 70} ${cx + 60},${cy} C${cx + 60},${cy + 70} ${cx - 60},${cy + 70} ${cx - 60},${cy} Z`} fill="none" strokeWidth={2} />;
      })}
    </svg>
  );
};

const Terracotta: React.FC = () => {
  const f = useCurrentFrame();
  const lime = '#F4EDE0';
  const turmeric = '#E3A532';
  const t = prog(f, 0.3, 1.6);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(80% 80% at 50% 40%, #8A2A1A 0%, #5E1B11 50%, #2E0D08 100%)' }}>
      <Kolam o={0.12} />
      {/* turmeric sun behind the pot */}
      <div style={{ position: 'absolute', left: W / 2 - 300, top: 160, width: 600, height: 600, borderRadius: '50%', background: turmeric, opacity: 0.92 * prog(f, 0, 1.2) }} />
      <Pot name="paanai-iron" cx={W / 2} base={800} h={880} reflect={0} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 800, height: 2, background: lime, opacity: 0.35 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: 'YoungSerif', fontSize: 150, lineHeight: 1, color: lime, opacity: t, transform: `translateY(${(1 - t) * 30}px)` }}>
        Paanai
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', gap: 22, alignItems: 'baseline', color: lime }}>
        <span style={{ fontFamily: 'NotoTamil', fontWeight: 600, fontSize: 40, color: turmeric }}>பானை</span>
        <span style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 22, letterSpacing: 5 }}>A DAILY POTTERY GAME FOR REDDIT</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 990, textAlign: 'center', fontFamily: 'Manrope', fontWeight: 500, fontSize: 34, color: lime, opacity: prog(f, 1.6, 2.6) }}>
        Throw it. Paint it. <span style={{ color: turmeric, fontWeight: 700 }}>Fire it together.</span>
      </div>
      <Embers n={30} area={{ x: 500, y: 200, w: 920, h: 600 }} speed={0.7} seed={3} color="#FFB24A" />
      <Paper tone="b" amount={0.5} blend="overlay" />
    </AbsoluteFill>
  );
};

/* ---------- C. Riso print poster: two inks on cream, halftone, misregistration ---------- */
const Halftone: React.FC<{ color: string; o: number }> = ({ color, o }) => (
  <svg width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: o, mixBlendMode: 'multiply' }}>
    <defs>
      <pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
        <circle cx="7" cy="7" r="3.2" fill={color} />
      </pattern>
      <radialGradient id="htfade" cx="0.75" cy="0.55" r="0.5">
        <stop offset="0" stopColor="white" />
        <stop offset="1" stopColor="black" />
      </radialGradient>
      <mask id="htm">
        <rect width={W} height={H} fill="url(#htfade)" />
      </mask>
    </defs>
    <rect width={W} height={H} fill="url(#ht)" mask="url(#htm)" />
  </svg>
);

const Riso: React.FC = () => {
  const f = useCurrentFrame();
  const orange = '#FF5A2C';
  const teal = '#127C78';
  const ink = '#161412';
  const t = prog(f, 0.2, 1.2);
  const jitter = (i: number) => (rnd(Math.floor(f / 6), i) - 0.5) * 3;
  return (
    <AbsoluteFill style={{ background: '#F1E9DA' }}>
      <Halftone color={orange} o={0.55} />
      {/* flat sun */}
      <div style={{ position: 'absolute', left: 1080, top: 150, width: 640, height: 640, borderRadius: '50%', background: orange, mixBlendMode: 'multiply', opacity: prog(f, 0, 0.8) }} />
      <Pot name="meiping-copper" cx={1400} base={930} h={880} reflect={0} style={{ filter: 'contrast(1.1) saturate(1.1)' }} />
      {/* misregistered two-ink title */}
      <div style={{ position: 'absolute', left: 110, top: 220, opacity: t }}>
        {[
          { c: orange, dx: 7 + jitter(1), dy: 5 + jitter(2) },
          { c: teal, dx: 0, dy: 0 },
        ].map((l, i) => (
          <div key={i} style={{ position: i === 0 ? 'absolute' : 'relative', left: l.dx, top: l.dy, fontFamily: 'ArchivoBlack', fontSize: 168, lineHeight: 0.9, color: l.c, mixBlendMode: 'multiply', letterSpacing: -4, whiteSpace: 'nowrap' }}>
            PAANAI
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 120, top: 480, width: 780, fontFamily: 'SpaceMono', fontWeight: 700, fontSize: 30, lineHeight: 1.35, color: ink, opacity: prog(f, 1, 2) }}>
        THROW IT. PAINT IT.
        <br />
        <span style={{ background: orange, color: '#F1E9DA', padding: '0 10px' }}>FIRE IT TOGETHER.</span>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 640, fontFamily: 'SpaceMono', fontSize: 22, color: teal, letterSpacing: 1 }}>
        A DAILY POTTERY GAME / LIVES IN A REDDIT POST / ISSUE NO. 47
      </div>
      <div style={{ position: 'absolute', left: 120, top: 70, right: 120, height: 6, background: ink }} />
      <Paper tone="c" amount={0.4} />
    </AbsoluteFill>
  );
};

export const ThemeTitle: React.FC<{ theme: 'catalogue' | 'terracotta' | 'riso' }> = ({ theme }) => {
  useExtraFonts();
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {theme === 'catalogue' && <Catalogue />}
      {theme === 'terracotta' && <Terracotta />}
      {theme === 'riso' && <Riso />}
      <Finish vignette={theme === 'terracotta' ? 0.5 : 0.18} />
    </AbsoluteFill>
  );
};

export { Img };
