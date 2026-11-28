// Style frames: the title, the blueprint score and the kiln reveal. Each is a short animated shot.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import shapes from '../data/shapes.json';
import { C, clamp, Embers, F, Finish, H, Pot, prog, rnd, s2f, Tag, useFonts, W } from './lib';

type Shape = { height: number; outer: number[]; wall: number[] };
type Rec = Shape & { title: string; origin: string; log: string; strokes: number; bar: number; player: Shape; playerScore: { match: number; evenness: number; constraints: number; efficiency: number; total: number } };
const S = shapes as unknown as Record<string, Rec>;

/** SVG path of a pot's outer silhouette (both sides), units 0.1 mm scaled by k, foot at (cx, base). */
function silhouette(p: Shape, cx: number, base: number, k: number, inner = false): string {
  const n = p.outer.length;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const r = inner ? Math.max(0, p.outer[i]! - p.wall[i]!) : p.outer[i]!;
    pts.push([r * k, base - ((i + 0.5) / n) * p.height * k]);
  }
  const right = pts.map(([x, y]) => `${(cx + x).toFixed(1)},${y.toFixed(1)}`);
  const left = pts.reverse().map(([x, y]) => `${(cx - x).toFixed(1)},${y.toFixed(1)}`);
  return `M${cx - (inner ? 0 : p.outer[0]! * k)},${base} L${right.join(' L')} L${left.join(' L')} Z`;
}

/* ------------------------------------------------------------------ Title */

export const StyleTitle: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const push = interpolate(f, [0, s2f(6)], [1.06, 1], clamp);
  const letters = 'PAANAI'.split('');
  const sweep = interpolate(f, [s2f(1.4), s2f(3.4)], [-40, 140], clamp);
  const potIn = prog(f, 0, 1.6);
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {/* Night sky of the studio: cobalt glow up top, ember warmth from the floor. */}
        <AbsoluteFill style={{ background: `radial-gradient(60% 55% at 50% 42%, rgba(58,99,255,0.30) 0%, rgba(20,27,46,0.6) 45%, ${C.deep} 100%)` }} />
        <AbsoluteFill style={{ background: `radial-gradient(45% 22% at 50% 100%, rgba(255,107,26,0.30), transparent 70%)` }} />
        {/* Floor line */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 820, height: 1, background: 'linear-gradient(90deg, transparent, rgba(127,155,255,0.35), transparent)' }} />
        <AbsoluteFill style={{ top: 820, background: 'linear-gradient(to bottom, rgba(10,14,26,0.0), rgba(6,9,18,0.9))' }} />

        {/* The giant word sits BEHIND the pot. */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 270, display: 'flex', justifyContent: 'center', gap: 2 }}>
          {letters.map((ch, i) => {
            const t = prog(f, 0.5 + i * 0.07, 1.6 + i * 0.07);
            return (
              <span
                key={i}
                style={{
                  fontFamily: F.display,
                  fontWeight: 800,
                  fontSize: 290,
                  lineHeight: 1,
                  letterSpacing: -2,
                  transform: `translateY(${(1 - t) * 120}px)`,
                  opacity: t,
                  backgroundImage: `linear-gradient(100deg, ${C.bone} ${sweep - 30}%, ${C.cobaltSoft} ${sweep - 8}%, #ffffff ${sweep}%, ${C.celadon} ${sweep + 8}%, ${C.bone} ${sweep + 30}%)`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        <Pot
          name="ginger-cobalt"
          cx={W / 2}
          base={820}
          h={860}
          glow={C.cobalt}
          style={{ opacity: potIn, transform: `translateY(${(1 - potIn) * 40}px)` }}
        />
        <Embers n={46} area={{ x: 300, y: 300, w: 1320, h: 560 }} speed={0.8} seed={2} />
      </AbsoluteFill>

      <div style={{ position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center', opacity: prog(f, 1.2, 2.2) }}>
        <Tag color={C.cobaltSoft}>A daily game for Reddit</Tag>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 880,
          textAlign: 'center',
          fontFamily: F.serifItalic,
          fontSize: 66,
          color: C.bone,
          opacity: prog(f, 2, 3),
          transform: `translateY(${(1 - prog(f, 2, 3)) * 20}px)`,
        }}
      >
        Throw it. Paint it. <span style={{ color: C.emberHot }}>Fire it together.</span>
      </div>
      <Finish />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ Blueprint score */

const Bar: React.FC<{ label: string; weight: string; value: number; t: number; color: string }> = ({ label, weight, value, t, color }) => (
  <div style={{ marginBottom: 30 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
      <span style={{ fontFamily: F.body, fontWeight: 600, fontSize: 26, color: C.bone }}>
        {label} <span style={{ fontFamily: F.mono, fontSize: 18, color: C.muted, marginLeft: 8 }}>{weight}</span>
      </span>
      <span style={{ fontFamily: F.mono, fontSize: 28, color }}>{Math.round(value * t)}</span>
    </div>
    <div style={{ height: 8, borderRadius: 4, background: 'rgba(127,155,255,0.12)' }}>
      <div style={{ width: `${value * t}%`, height: '100%', borderRadius: 4, background: color, boxShadow: `0 0 18px ${color}` }} />
    </div>
  </div>
);

export const StyleScore: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const rec = S['moon-jar']!;
  const sc = rec.playerScore;
  const k = 0.3;
  const cx = 930;
  const base = 930;
  const draw = prog(f, 0.6, 3.2);
  const ticks = Math.round(1380 * draw);
  const scan = interpolate(f, [0, s2f(6)], [base - rec.height * k - 40, base + 20], clamp);
  const logShown = Math.floor(interpolate(f, [s2f(0.2), s2f(3.6)], [0, rec.log.length], clamp));
  const lines = (rec.log.slice(0, logShown).match(/.{1,26}/g) ?? []).slice(-20);
  const total = prog(f, 3.6, 4.6);
  const target = silhouette(rec, cx, base, k);
  const player = silhouette(rec.player, cx, base, k);
  const inner = silhouette(rec.player, cx, base, k, true);
  const topY = base - rec.height * k;
  const rimR = rec.outer[rec.outer.length - 1]! * k;
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: 'hidden' }}>
      {/* Blueprint grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(127,155,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(127,155,255,0.07) 1px, transparent 1px), linear-gradient(rgba(127,155,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(127,155,255,0.14) 1px, transparent 1px)`,
          backgroundSize: '24px 24px, 24px 24px, 120px 120px, 120px 120px',
          backgroundPosition: '0 0, 0 0, 0 0, 0 0',
        }}
      />
      <AbsoluteFill style={{ background: `radial-gradient(50% 60% at 50% 55%, rgba(58,99,255,0.16), transparent 70%)` }} />

      {/* Headline */}
      <div style={{ position: 'absolute', left: 110, top: 86 }}>
        <Tag>Fair play / server replay</Tag>
        <div style={{ fontFamily: F.display, fontWeight: 800, fontSize: 84, color: C.bone, marginTop: 18, letterSpacing: -1.5, lineHeight: 1 }}>
          Scores can't be faked.
        </div>
        <div style={{ fontFamily: F.serifItalic, fontSize: 40, color: C.muted, marginTop: 14 }}>The server replays every stroke from a fresh lump of clay.</div>
      </div>

      {/* Stroke log stream */}
      <div style={{ position: 'absolute', left: 110, top: 380, width: 420 }}>
        <div style={{ fontFamily: F.mono, fontSize: 18, letterSpacing: 3, color: C.cobaltSoft, marginBottom: 18 }}>STROKE LOG / {rec.log.length} BYTES</div>
        <div style={{ fontFamily: F.mono, fontSize: 22, lineHeight: 1.45, color: C.muted, wordBreak: 'break-all' }}>
          {lines.map((l, i) => (
            <div key={i} style={{ opacity: 0.25 + (0.75 * (i + 1)) / lines.length, color: i === lines.length - 1 ? C.cobaltSoft : undefined }}>
              {l}
              {i === lines.length - 1 && <span style={{ background: C.cobaltSoft, color: C.ink, marginLeft: 2 }}>&nbsp;</span>}
            </div>
          ))}
        </div>
      </div>

      {/* The replayed pot */}
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="clay" x1="0" x2="1">
            <stop offset="0" stopColor={C.cobalt} stopOpacity="0.15" />
            <stop offset="0.5" stopColor={C.cobalt} stopOpacity="0.45" />
            <stop offset="1" stopColor={C.cobalt} stopOpacity="0.15" />
          </linearGradient>
          <clipPath id="rise">
            <rect x={0} y={base - rec.height * k * draw - 2} width={W} height={rec.height * k * draw + 4} />
          </clipPath>
        </defs>
        {/* target */}
        <path d={target} fill="none" stroke={C.celadon} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.9} />
        {/* replayed throw, rising as ticks play */}
        <g clipPath="url(#rise)">
          <path d={player} fill="url(#clay)" stroke={C.cobaltSoft} strokeWidth={3} />
          <path d={inner} fill={C.ink} opacity={0.75} />
        </g>
        {/* axis */}
        <line x1={cx} x2={cx} y1={topY - 60} y2={base + 30} stroke={C.line} strokeDasharray="4 6" />
        {/* dimension: height */}
        <g opacity={prog(f, 2.6, 3.2)} fontFamily="JetBrains" fontSize={18} fill={C.cobaltSoft}>
          <line x1={cx + 270} x2={cx + 270} y1={topY} y2={base} stroke={C.cobaltSoft} />
          <line x1={cx + 258} x2={cx + 282} y1={topY} y2={topY} stroke={C.cobaltSoft} />
          <line x1={cx + 258} x2={cx + 282} y1={base} y2={base} stroke={C.cobaltSoft} />
          <text x={cx + 230} y={(topY + base) / 2} textAnchor="end" transform={`rotate(-90 ${cx + 300} ${(topY + base) / 2})`} dx={70}>{(rec.height / 10).toFixed(0)} mm</text>
          <line x1={cx - rimR} x2={cx + rimR} y1={topY - 30} y2={topY - 30} stroke={C.cobaltSoft} />
          <text x={cx + rimR + 14} y={topY - 24}>rim {((rimR * 2) / k / 10).toFixed(0)} mm</text>
        </g>
        {/* scanline */}
        <line x1={cx - 330} x2={cx + 330} y1={scan} y2={scan} stroke={C.celadon} strokeOpacity={0.35} />
        <line x1={0} x2={W} y1={base} y2={base} stroke={C.line} />
      </svg>
      <div style={{ position: 'absolute', left: cx - 200, top: base + 40, width: 400, textAlign: 'center', fontFamily: F.mono, fontSize: 18, color: C.muted, letterSpacing: 2 }}>
        REPLAY TICK {ticks.toLocaleString('en-US')} / 1,380
      </div>
      <div style={{ position: 'absolute', left: cx - 330, top: base + 74, fontFamily: F.mono, fontSize: 16, letterSpacing: 2, color: C.celadon, opacity: 0.9 }}>
        - - TARGET: {rec.title.toUpperCase()}
      </div>

      {/* Score card */}
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: 380,
          width: 470,
          padding: '38px 40px',
          borderRadius: 24,
          background: 'rgba(20,27,46,0.72)',
          border: `1px solid ${C.line}`,
          boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
        }}
      >
        <Bar label="Shape match" weight="x60%" value={sc.match} t={prog(f, 1.6, 2.6)} color={C.celadon} />
        <Bar label="Wall evenness" weight="x20%" value={sc.evenness} t={prog(f, 1.9, 2.9)} color={C.cobaltSoft} />
        <Bar label="Rules" weight="x10%" value={sc.constraints} t={prog(f, 2.2, 3.2)} color={C.cobaltSoft} />
        <Bar label="Efficiency" weight="x10%" value={sc.efficiency} t={prog(f, 2.5, 3.5)} color={C.cobaltSoft} />
        <div style={{ height: 1, background: C.line, margin: '8px 0 24px' }} />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div style={{ fontFamily: F.mono, fontSize: 18, letterSpacing: 3, color: C.muted }}>SCORE</div>
            <div style={{ fontFamily: F.display, fontWeight: 800, fontSize: 120, lineHeight: 0.95, color: C.bone }}>{Math.round(sc.total * total)}</div>
          </div>
          <div style={{ textAlign: 'right', paddingBottom: 14 }}>
            <div style={{ fontFamily: F.body, fontSize: 22, color: C.muted }}>Score to beat {rec.bar}</div>
            <div
              style={{
                marginTop: 12,
                display: 'inline-block',
                padding: '8px 16px',
                borderRadius: 999,
                fontFamily: F.mono,
                fontSize: 17,
                letterSpacing: 2,
                whiteSpace: 'nowrap',
                color: C.ink,
                background: C.celadon,
                opacity: prog(f, 4.4, 4.9),
                transform: `scale(${0.8 + 0.2 * prog(f, 4.4, 4.9)})`,
              }}
            >
              BEATS THE BAR
            </div>
          </div>
        </div>
      </div>
      <Finish vignette={0.55} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ Kiln reveal */

const Label: React.FC<{ x: number; y: number; text: string; sub?: string; color: string; t: number; align?: 'left' | 'right' }> = ({ x, y, text, sub, color, t, align = 'left' }) => (
  <div
    style={{
      position: 'absolute',
      left: align === 'left' ? x : undefined,
      right: align === 'right' ? W - x : undefined,
      top: y,
      opacity: t,
      transform: `translateY(${(1 - t) * 14}px)`,
      textAlign: align,
    }}
  >
    <div style={{ fontFamily: F.serifItalic, fontSize: 44, color, lineHeight: 1 }}>{text}</div>
    {sub && <div style={{ fontFamily: F.mono, fontSize: 15, letterSpacing: 3, color: C.muted, marginTop: 8 }}>{sub}</div>}
  </div>
);

export const StyleKiln: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const open = prog(f, 0.4, 2.2);
  const doorW = 640;
  const flare = interpolate(f, [s2f(0.4), s2f(1.2), s2f(3)], [0, 1, 0.75], clamp);
  const shake = f < s2f(1.4) ? Math.sin(f * 1.7) * 3 * (1 - prog(f, 0.4, 1.4)) : 0;
  const pots: { name: string; cx: number; h: number; d: number }[] = [
    { name: 'moonjar-celadon', cx: 470, h: 470, d: 1.0 },
    { name: 'meiping-copper', cx: 720, h: 560, d: 0.8 },
    { name: 'yuhuchun-moon', cx: 960, h: 680, d: 0.6 },
    { name: 'paanai-oilspot', cx: 1200, h: 560, d: 0.85 },
    { name: 'tenmoku-haresfur', cx: 1450, h: 470, d: 1.05 },
  ];
  const shelf = 800;
  return (
    <AbsoluteFill style={{ background: C.deep, overflow: 'hidden', transform: `translate(${shake}px, ${shake * 0.5}px)` }}>
      {/* Kiln chamber heat */}
      <AbsoluteFill style={{ background: `radial-gradient(60% 70% at 50% 62%, rgba(255,176,103,${0.55 * flare}) 0%, rgba(255,107,26,${0.35 * flare}) 35%, rgba(60,14,4,0.6) 65%, ${C.deep} 100%)` }} />
      {/* Brick courses inside the chamber */}
      <AbsoluteFill
        style={{
          opacity: 0.07 * flare,
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.9) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,0.9) 2px, transparent 2px)',
          backgroundSize: '120px 46px, 120px 92px',
        }}
      />
      {/* Kiln shelf */}
      <div style={{ position: 'absolute', left: 250, width: 1420, top: shelf, height: 26, background: 'linear-gradient(#3a2318, #1a0e09)', boxShadow: `0 -2px 30px rgba(255,140,60,${0.5 * flare})` }} />
      <div style={{ position: 'absolute', left: 250, width: 1420, top: shelf, height: 2, background: `rgba(255,190,120,${0.7 * flare})` }} />

      {pots.map((p, i) => {
        const t = prog(f, 1.0 + p.d * 0.6, 2.2 + p.d * 0.6);
        return (
          <Pot
            key={p.name}
            name={p.name}
            cx={p.cx}
            base={shelf + 4}
            h={p.h}
            reflect={0}
            glow={i === 2 ? '#fff4dc' : C.emberHot}
            style={{ opacity: 0.25 + 0.75 * t, filter: `brightness(${0.5 + 0.5 * t}) saturate(${0.7 + 0.3 * t})` }}
          />
        );
      })}

      <Embers n={90} area={{ x: 200, y: 160, w: 1520, h: 720 }} speed={1.4} seed={7} />
      {/* Heat bloom */}
      <AbsoluteFill style={{ background: `radial-gradient(30% 30% at 50% 55%, rgba(255,210,150,${0.18 * flare}), transparent 70%)`, mixBlendMode: 'screen' }} />

      {/* Cast-iron doors sliding open */}
      {[0, 1].map((side) => {
        const x = side === 0 ? -open * doorW : W / 2 + open * doorW;
        return (
          <div
            key={side}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: side === 0 ? x : undefined,
              width: W / 2,
              ...(side === 1 ? { left: x } : {}),
              background: 'linear-gradient(90deg, #0d0f16, #1b1f2c 50%, #0d0f16)',
              borderLeft: side === 1 ? `3px solid rgba(255,150,80,${0.6 * flare})` : undefined,
              borderRight: side === 0 ? `3px solid rgba(255,150,80,${0.6 * flare})` : undefined,
              boxShadow: side === 0 ? `30px 0 80px rgba(255,107,26,${0.35 * flare})` : `-30px 0 80px rgba(255,107,26,${0.35 * flare})`,
            }}
          >
            {Array.from({ length: 6 }, (_, r) => (
              <div key={r} style={{ position: 'absolute', top: 120 + r * 160, left: side === 0 ? W / 2 - 60 : 40, width: 18, height: 18, borderRadius: 9, background: 'radial-gradient(circle at 35% 35%, #4a5068, #12141c)' }} />
            ))}
          </div>
        );
      })}

      {/* Clock + headline */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center' }}>
        <div style={{ fontFamily: F.mono, fontSize: 22, letterSpacing: 6, color: C.emberHot, padding: '10px 22px', border: `1px solid rgba(255,176,103,0.4)`, borderRadius: 999, background: 'rgba(6,9,18,0.5)' }}>
          00:00:00 UTC / KILN 47 OPEN
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 140,
          textAlign: 'center',
          fontFamily: F.serifItalic,
          fontSize: 92,
          color: C.bone,
          opacity: prog(f, 2.2, 3.2),
          textShadow: '0 6px 40px rgba(0,0,0,0.6)',
        }}
      >
        The fire decides the rest.
      </div>

      <Label x={300} y={430} text="Celadon" sub="ASH GLAZE / REDUCTION" color={C.celadon} t={prog(f, 2.8, 3.6)} />
      <Label x={620} y={360} text="Copper Red" sub="OXBLOOD" color="#FF7A6A" t={prog(f, 3.0, 3.8)} />
      <Label x={1250} y={300} text="Oil Spot" sub="TEMMOKU / SILVER SPOTS" color={C.bone} t={prog(f, 3.2, 4.0)} align="left" />
      <Label x={1640} y={430} text="Hare's Fur" sub="IRON STREAKS" color={C.emberHot} t={prog(f, 3.4, 4.2)} align="right" />

      {/* Codex discovery card */}
      <div
        style={{
          position: 'absolute',
          left: W / 2 - 330,
          top: 880,
          width: 660,
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          padding: '18px 24px',
          borderRadius: 20,
          background: 'rgba(10,14,26,0.78)',
          border: `1px solid rgba(233,196,106,0.45)`,
          boxShadow: `0 0 50px rgba(233,196,106,0.25)`,
          opacity: prog(f, 3.8, 4.6),
          transform: `translateY(${(1 - prog(f, 3.8, 4.6)) * 30}px)`,
        }}
      >
        <div style={{ width: 64, height: 64, borderRadius: 14, background: 'radial-gradient(circle at 35% 30%, #ffffff, #e9e6f2 45%, #a9a7b8)', boxShadow: `0 0 22px ${C.gold}` }} />
        <div>
          <div style={{ fontFamily: F.mono, fontSize: 15, letterSpacing: 3, color: C.gold }}>RARE / NEW IN THE CODEX</div>
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 34, color: C.bone, marginTop: 4 }}>Moon White</div>
          <div style={{ fontFamily: F.body, fontSize: 20, color: C.muted, marginTop: 2 }}>First fired by u/kofi_makes</div>
        </div>
      </div>
      <Finish vignette={0.8} />
    </AbsoluteFill>
  );
};

export { rnd };
