// The twelve scenes of "Fired Together". Colours and fonts come from the theme, so both looks share this file.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import effects from '../data/effects.json';
import shapes from '../data/shapes.json';
import { Arrow, Backdrop, Clip, Disc, Display, Frame, Mono, Phone, PotImg, ramp, Rise, Stamp, Sticker, Stock, useSec, useT } from './kit';
import { clamp, ease, H, rnd, W } from './lib';
import { at, lineEnd, type Scene, wordAt } from './timeline';

type Shape = { height: number; outer: number[]; wall: number[] };
type Rec = Shape & { title: string; origin: string; log: string; strokes: number; bar: number; player: Shape; playerScore: { match: number; evenness: number; constraints: number; efficiency: number; total: number } };
const S = shapes as unknown as Record<string, Rec>;
type Fx = { id: string; name: string; rare: boolean; flaw: boolean; kind: string; colour: string | null };
const FX = effects as Fx[];
// Surface effects have no single colour in the game; give their tiles a representative one.
const SURFACE: Record<string, string> = {
  'oil-spot': '#2a2622',
  'hares-fur': '#5a3018',
  'rutile-float': '#7d93a8',
  crawl: '#d9d0c0',
  crackle: '#c9c2b0',
  'rutile-break': '#9a6a3a',
  'ash-runs': '#6f7a3a',
  'glass-pool': '#4f8a7a',
  'iron-speckle': '#b99c7a',
  'craze-net': '#d8d4c8',
  pinholes: '#a89f90',
  'drip-curtain': '#3f5a4a',
};
const fxColour = (f: Fx) => f.colour ?? SURFACE[f.id] ?? '#888';

/** Outer silhouette path; k = px per 0.1 mm, foot centred at (cx, base). */
function silhouette(p: Shape, cx: number, base: number, k: number, inner = false): string {
  const n = p.outer.length;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) pts.push([(inner ? Math.max(0, p.outer[i]! - p.wall[i]!) : p.outer[i]!) * k, base - ((i + 0.5) / n) * p.height * k]);
  const right = pts.map(([x, y]) => `${(cx + x).toFixed(1)},${y.toFixed(1)}`);
  const left = [...pts].reverse().map(([x, y]) => `${(cx - x).toFixed(1)},${y.toFixed(1)}`);
  return `M${cx - (inner ? 0 : p.outer[0]! * k)},${base} L${right.join(' L')} L${left.join(' L')} Z`;
}

/* ============================ 1. Cold open ============================ */
export const Open: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const a2 = at(s, 'open2');
  const end = s.dur;
  // Last 1.6 s: the game's wheel grows from a pasted print to the full frame (match cut into the game).
  const grow = ramp(t, end - 1.7, end - 0.1);
  const words = ['clay', 'wheel', 'hands'];
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.15, cy: 0.2, r: 0.4 }} />
      <Frame x={150} y={90} w={520} h={820} rot={-2}>
        <Stock name="wheel_closeup" len={4} from={0} rate={0.55} />
      </Frame>
      <Rise at={0.3} style={{ left: 760, top: 150, width: 1050 }}>
        <Display text={'Every pot\nin history began\nthe same way.'} size={112} />
      </Rise>
      {a2 > 0 && (
        <Rise at={a2 - 0.2} style={{ left: 1400, top: 520 }} dist={60}>
          <Frame x={0} y={0} w={340} h={400} rot={3}>
            <Stock name="terracotta_village" len={78} from={8} rate={1} fps={25} />
          </Frame>
        </Rise>
      )}
      {words.map((w, i) => (
        <Stamp key={w} at={wordAt(s, 'open2', w, 0.2 + i * 0.3)} rot={[-4, 2, -2][i]} style={{ left: 790 + i * 190, top: 650 + (i % 2) * 70 }}>
          <Sticker color={i === 1 ? T.b : T.a} size={40}>
            {w}
          </Sticker>
        </Stamp>
      ))}
      {grow > 0 && (
        <div
          style={{
            position: 'absolute',
            left: interpolate(grow, [0, 1], [1400, 0]),
            top: interpolate(grow, [0, 1], [520, 0]),
            width: interpolate(grow, [0, 1], [340, W]),
            height: interpolate(grow, [0, 1], [400, H]),
            overflow: 'hidden',
            border: `${6 * (1 - grow)}px solid ${T.ink}`,
          }}
        >
          <Clip name="h01_throw" from={2.5} />
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================ 2. Title ============================ */
export const Title: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const wipe = 1 - ramp(t, 0, 0.6);
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.75, cy: 0.5, r: 0.5 }} />
      <Disc cx={1400} cy={470} r={330} at={0.2} />
      <Rise at={0.4} dist={60} style={{ left: 0, top: 0, width: W, height: H }}>
        <PotImg name={T.id === 'terra' ? 'paanai-iron' : 'meiping-copper'} cx={1400} base={940} h={900} />
      </Rise>
      <Stamp at={0.6} style={{ left: 110, top: 200 }}>
        <Display text="Paanai" size={230} />
      </Stamp>
      {T.id === 'terra' && (
        <Rise at={0.9} style={{ left: 120, top: 150 }}>
          <span style={{ fontFamily: 'NotoTamil', fontWeight: 600, fontSize: 44, color: T.a }}>பானை</span>
        </Rise>
      )}
      <Rise at={wordAt(s, 'hook1', 'daily', 0.2)} style={{ left: 120, top: 480, width: 800 }}>
        <Mono size={34} style={{ lineHeight: 1.4 }}>
          A daily pottery game
        </Mono>
      </Rise>
      <Rise at={wordAt(s, 'hook1', 'reddit', 0.7) - 0.3} style={{ left: 120, top: 540 }}>
        <Sticker size={34}>that lives inside a Reddit post</Sticker>
      </Rise>
      <Rise at={wordAt(s, 'hook1', 'reddit', 0.7)} style={{ left: 620, top: 600 }} dist={80}>
        <Phone x={190} y={150} h={300} clip="p00_splash" aspect={520 / 640} rot={-3} />
      </Rise>
      <Rise at={1.2} style={{ left: 120, top: 640, width: 460 }}>
        <Mono size={22} color={T.b}>
          Built on Devvit for the Reddit Game of the Day hackathon
        </Mono>
      </Rise>
      {/* the full-frame wheel from the cold open, peeling away */}
      {wipe > 0 && (
        <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${(1 - wipe) * 100}%)` }}>
          <Clip name="h01_throw" from={4.1} />
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================ 3. One commission a day ============================ */
const ORDER = Object.keys(S);
export const Commission: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const h3 = at(s, 'hook3');
  const h4 = at(s, 'hook4');
  const gridOut = ramp(t, h3 - 0.3, h3 + 0.3);
  const heroOut = ramp(t, h4 - 0.3, h4 + 0.2);
  const heroes: [string, string, string][] = [
    ['moonjar-celadon', 'moon-jar', 'moon'],
    ['meiping-copper', 'meiping', 'mayping'],
    ['paanai-iron', 'tamil-paanai', 'pahnye'],
  ];
  const users = ['u/kofi_makes', 'u/clayfox', 'u/mira_throws', 'u/old_kiln', 'u/potsy', 'u/slipcast', 'u/wheelhouse', 'u/terra_nova'];
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.5, cy: 1, r: 0.5 }} />
      {/* 35 real vessels as printed silhouettes */}
      {gridOut < 1 && (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - gridOut }}>
          <Rise at={0.2} style={{ left: 110, top: 70 }}>
            <Display text="One commission a day" size={92} />
          </Rise>
          <Rise at={0.8} style={{ left: 116, top: 180 }}>
            <Mono size={26} color={T.soft}>
              35 real vessels from 15+ traditions
            </Mono>
          </Rise>
          <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
            {ORDER.map((id, i) => {
              const c = i % 9;
              const r = Math.floor(i / 9);
              const cx = 190 + c * 192;
              const base = 420 + r * 175;
              const k = ramp(t, 0.6 + i * 0.045, 0.9 + i * 0.045);
              const rec = S[id]!;
              const sc = 0.07 * Math.min(1, 1500 / Math.max(rec.height, 1));
              const hl = id === 'moon-jar' || id === 'meiping' || id === 'tamil-paanai';
              return (
                <g key={id} opacity={k} transform={`translate(0 ${(1 - k) * 20})`}>
                  <path d={silhouette(rec, cx, base, sc)} fill={hl ? T.a : T.id === 'terra' ? '#F4EDE0' : T.b} opacity={hl ? 1 : 0.85} />
                </g>
              );
            })}
          </svg>
        </div>
      )}
      {/* three real traditions */}
      {gridOut > 0 && heroOut < 1 && (
        <div style={{ position: 'absolute', inset: 0, opacity: gridOut * (1 - heroOut) }}>
          {heroes.map(([img, id, word], i) => {
            const w = wordAt(s, 'hook3', word, 0.15 + i * 0.33);
            const k = ramp(t, w - 0.25, w + 0.25);
            const cx = 360 + i * 600;
            return (
              <React.Fragment key={id}>
                <Disc cx={cx} cy={430} r={210} color={i === 1 ? T.b : T.a} at={w - 0.3} />
                <div style={{ position: 'absolute', inset: 0, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
                  <PotImg name={img} cx={cx} base={720} h={620} />
                </div>
                <Rise at={w} style={{ left: cx - 260, top: 760, width: 520, textAlign: 'center' }}>
                  <Display text={S[id]!.title} size={56} align="center" />
                  <Mono size={22} color={T.soft} style={{ marginTop: 10 }}>
                    {S[id]!.origin}
                  </Mono>
                </Rise>
              </React.Fragment>
            );
          })}
        </div>
      )}
      {/* everyone throws the same pot */}
      {heroOut > 0 && (
        <div style={{ position: 'absolute', inset: 0, opacity: heroOut }}>
          <Phone x={960} y={480} h={820} clip="p02_today" rot={0} />
          <Stamp at={h4 + 0.2} rot={-3} style={{ left: 120, top: 360, width: 600 }}>
            <Display text={'Everyone\nthrows the\nsame pot.'} size={88} />
          </Stamp>
          {users.map((u, i) => (
            <Stamp key={u} at={h4 + 0.3 + i * 0.16} rot={(rnd(i, 9) - 0.5) * 10} style={{ left: 1260 + (i % 2) * 230, top: 170 + i * 86 }}>
              <Sticker size={24} color={i % 3 === 0 ? T.b : T.a}>
                {u}
              </Sticker>
            </Stamp>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================ 4. How to throw ============================ */
export const Throw: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t1 = at(s, 'throw1');
  const up = wordAt(s, 'throw2', 'up', 0.15);
  const side = wordAt(s, 'throw2', 'sideways', 0.55);
  const outline = wordAt(s, 'throw3', 'outline', 0.2);
  const done = wordAt(s, 'throw3', 'done', 0.8);
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.2, cy: 0.9, r: 0.45 }} />
      <Frame x={110} y={110} w={1060} h={596} rot={-1.2}>
        <Clip name="h07_meiping" from={0.2} rate={0.9} />
      </Frame>
      <Phone x={1560} y={470} h={800} clip="p04_throw" rot={2} />
      <Stamp at={t1 + 0.1} rot={-2} style={{ left: 130, top: 760 }}>
        <Display text="How to throw" size={80} />
      </Stamp>
      <Stamp at={wordAt(s, 'throw1', 'open', 0.3)} rot={-4} style={{ left: 900, top: 70 }}>
        <Sticker size={30}>tap: open the clay</Sticker>
      </Stamp>
      <Arrow at={up - 0.1} d="M 1200 790 C 1240 740, 1262 640, 1262 540" color={T.a} head={[1262, 540, -90]} />
      <Stamp at={up} rot={2} style={{ left: 820, top: 755 }}>
        <Sticker size={30} color={T.b}>
          drag up: pull taller
        </Sticker>
      </Stamp>
      <Stamp at={side} rot={-2} style={{ left: 800, top: 845 }}>
        <Sticker size={30}>drag sideways: push in or out</Sticker>
      </Stamp>
      <Stamp at={outline} rot={2} style={{ left: 640, top: 150 }}>
        <Sticker size={28} color={T.b}>
          glowing outline = the target
        </Sticker>
      </Stamp>
      <Stamp at={done} rot={-3} style={{ left: 1340, top: 40 }}>
        <Sticker size={30}>done lights up when it passes</Sticker>
      </Stamp>
    </AbsoluteFill>
  );
};

/* ============================ 5. Clay behaves like clay ============================ */
export const Clay: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const c0 = at(s, 'clay1');
  // h06_collapse: the pot falls at 11.8 s in the clip. Land that on the word "falls".
  const fall = wordAt(s, 'clay1', 'falls', 0.92);
  const from = 11.8 - fall * 0.9;
  const words: [string, string, number][] = [
    ['dries', 'It dries.', 0.35],
    ['thins', 'It thins.', 0.55],
    ['wobbles', 'It wobbles.', 0.8],
    ['falls', 'And falls.', 0.92],
  ];
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.9, cy: 0.1, r: 0.4 }} />
      <Frame x={90} y={80} w={1240} h={698} rot={0.8}>
        <Clip name="h06_collapse" from={Math.max(0, from)} rate={0.9} />
      </Frame>
      <Rise at={c0} style={{ left: 120, top: 830 }}>
        <Mono size={30}>The clay behaves like clay</Mono>
      </Rise>
      {words.map(([w, label, share], i) => (
        <Stamp key={w} at={wordAt(s, 'clay1', w, share)} rot={[-3, 2, -2, 4][i]} style={{ left: 1390, top: 140 + i * 175 }}>
          <Display text={label} size={74} color={i === 3 ? T.a : undefined} second={i === 3 ? T.b : undefined} style={{ whiteSpace: 'nowrap' }} />
        </Stamp>
      ))}
      {t > fall + 0.4 && (
        <Stamp at={fall + 0.6} rot={-4} style={{ left: 900, top: 840 }}>
          <Sticker size={28} color={T.b}>
            undo saves it
          </Sticker>
        </Stamp>
      )}
    </AbsoluteFill>
  );
};

/* ============================ 6. Fair score ============================ */
export const Score: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const rec = S['moon-jar']!;
  const sc = rec.playerScore;
  const s2 = at(s, 'score2');
  const draw = ramp(t, s2, s2 + 3.4);
  const k = 0.3;
  const cx = 930;
  const base = 900;
  const logShown = Math.floor(interpolate(t, [0.2, s2 + 3], [0, rec.log.length], clamp));
  const lines = (rec.log.slice(0, logShown).match(/.{1,24}/g) ?? []).slice(-16);
  const barsAt = wordAt(s, 'score2', 'shape', 0.55);
  const fake = wordAt(s, 'score2', 'faked', 0.92);
  const gridC = T.dark ? 'rgba(244,237,224,0.08)' : 'rgba(18,124,120,0.12)';
  const bars: [string, string, number, number][] = [
    ['Shape match', 'x60%', sc.match, 0],
    ['Wall evenness', 'x20%', sc.evenness, 0.25],
    ['Rules', 'x10%', sc.constraints, 0.5],
    ['Efficiency', 'x10%', sc.efficiency, 0.75],
  ];
  return (
    <AbsoluteFill>
      <Backdrop kolam={false}>
        <AbsoluteFill style={{ backgroundImage: `linear-gradient(${gridC} 1px, transparent 1px), linear-gradient(90deg, ${gridC} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      </Backdrop>
      <Rise at={0.1} style={{ left: 110, top: 70, width: 1700 }}>
        <Display text={t < s2 ? 'Tap Done. The server takes over.' : 'The server replays every stroke.'} size={76} />
      </Rise>
      <div style={{ position: 'absolute', left: 110, top: 260, width: 400 }}>
        <Mono size={20} color={T.a} style={{ marginBottom: 14 }}>
          stroke log / {rec.log.length} bytes
        </Mono>
        <div style={{ fontFamily: T.mono, fontSize: 22, lineHeight: 1.5, color: T.ink, wordBreak: 'break-all' }}>
          {lines.map((l, i) => (
            <div key={i} style={{ opacity: 0.3 + (0.7 * (i + 1)) / lines.length }}>
              {l}
            </div>
          ))}
        </div>
      </div>
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <clipPath id="rise2">
            <rect x={0} y={base - rec.height * k * draw - 2} width={W} height={rec.height * k * draw + 4} />
          </clipPath>
          <pattern id="dots2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="5" cy="5" r="2.6" fill={T.id === 'terra' ? '#E3A532' : T.b} />
          </pattern>
        </defs>
        <path d={silhouette(rec, cx, base, k)} fill="none" stroke={T.a} strokeWidth={4} strokeDasharray="12 10" />
        <g clipPath="url(#rise2)">
          <path d={silhouette(rec.player, cx, base, k)} fill="url(#dots2)" stroke={T.id === 'terra' ? '#F4EDE0' : T.b} strokeWidth={4} />
        </g>
        <line x1={600} x2={1260} y1={base} y2={base} stroke={T.ink} strokeWidth={3} />
      </svg>
      <Rise at={s2} style={{ left: cx - 240, top: base + 20, width: 480, textAlign: 'center' }}>
        <Mono size={20} color={T.soft}>
          replayed from a fresh lump of clay
        </Mono>
      </Rise>
      {/* score card */}
      <Rise at={barsAt - 0.4} style={{ left: 1330, top: 250, width: 480 }}>
        <div style={{ background: T.panel, border: `5px solid ${T.ink}`, padding: '30px 34px', boxShadow: `14px 14px 0 ${T.shadow}`, borderRadius: T.dark ? 18 : 0 }}>
          {bars.map(([label, wgt, v, d]) => {
            const kk = ramp(t, barsAt + d, barsAt + d + 0.7);
            return (
              <div key={label} style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: T.body, fontWeight: 700, fontSize: 26, color: T.ink }}>
                  <span>
                    {label} <span style={{ fontFamily: T.mono, fontSize: 18, color: T.soft }}>{wgt}</span>
                  </span>
                  <span style={{ fontFamily: T.mono }}>{Math.round(v * kk)}</span>
                </div>
                <div style={{ height: 14, marginTop: 8, background: T.dark ? 'rgba(244,237,224,0.12)' : 'rgba(22,20,18,0.08)' }}>
                  <div style={{ width: `${v * kk}%`, height: '100%', background: label === 'Shape match' ? T.a : T.id === 'terra' ? '#F4EDE0' : T.b }} />
                </div>
              </div>
            );
          })}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 10 }}>
            <Display text={String(Math.round(sc.total * ramp(t, barsAt + 1, barsAt + 1.8)))} size={130} />
            <Mono size={22} color={T.soft} style={{ paddingBottom: 18 }}>
              to beat {rec.bar}
            </Mono>
          </div>
        </div>
      </Rise>
      <Stamp at={fake} rot={-5} style={{ left: 1290, top: 820 }}>
        <Sticker size={40}>scores can't be faked</Sticker>
      </Stamp>
    </AbsoluteFill>
  );
};

/* ============================ 7. Paint ============================ */
export const Paint: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const p0 = at(s, 'paint1');
  const tags: [string, string, number][] = [
    ['bands', 'Bands', 0.45],
    ['patterns', 'Patterns', 0.62],
    ['rim', 'A coloured rim', 0.85],
  ];
  const swatches = ['#1b2d76', '#7b161c', '#E3A532', '#2e6a4f', '#efeee8'];
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.85, cy: 0.85, r: 0.45 }} />
      <Phone x={960} y={480} h={840} clip="p06_paint" from={1} rot={-1.5} />
      <Stamp at={p0} rot={-3} style={{ left: 130, top: 140 }}>
        <Display text={'Then\npaint it.'} size={120} />
      </Stamp>
      {tags.map(([w, label, share], i) => (
        <Stamp key={w} at={wordAt(s, 'paint1', w, share)} rot={[3, -2, 2][i]} style={{ left: 1310, top: 230 + i * 150 }}>
          <Sticker size={40} color={i === 1 ? T.b : T.a}>
            {label}
          </Sticker>
        </Stamp>
      ))}
      {swatches.map((c, i) => (
        <Stamp key={c} at={p0 + 0.6 + i * 0.12} style={{ left: 150 + i * 92, top: 560 }}>
          <div style={{ width: 70, height: 70, borderRadius: '50%', background: c, border: `5px solid ${T.ink}` }} />
        </Stamp>
      ))}
    </AbsoluteFill>
  );
};

/* ============================ 8. The shared kiln ============================ */
const KILN_POTS = ['moonjar-celadon', 'meiping-copper', 'yuhuchun-moon', 'paanai-oilspot', 'tenmoku-haresfur'];
export const Kiln: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const k1 = at(s, 'kiln1');
  const k2 = at(s, 'kiln2');
  const k3 = at(s, 'kiln3');
  const k4 = at(s, 'kiln4');
  const midnight = wordAt(s, 'kiln2', 'midnight', 0.7);
  const open = ramp(t, k4 - 0.2, k4 + 1.2);
  const heat = ramp(t, k2, midnight);
  const part = t < k2 - 0.2 ? 0 : t < k4 - 0.2 ? 1 : 2;
  const fire = T.id === 'terra' ? '#E3A532' : T.a;
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.5, cy: 0.7, r: 0.5 }} />
      {part === 0 && (
        <>
          <Phone x={1300} y={480} h={840} clip="p07_fire" from={0} rot={2} />
          <Stamp at={k1} rot={-3} style={{ left: 140, top: 300 }}>
            <Display text={'Send it\nto the kiln.'} size={120} />
          </Stamp>
        </>
      )}
      {part === 1 && (
        <>
          {/* the kiln: a flat arched oven, its mouth heating up */}
          <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
            <path d="M 560 900 L 560 430 Q 560 170 960 170 Q 1360 170 1360 430 L 1360 900 Z" fill={T.id === 'terra' ? '#2A0B07' : T.ink} />
            <path d="M 700 900 L 700 520 Q 700 360 960 360 Q 1220 360 1220 520 L 1220 900 Z" fill={fire} opacity={0.25 + 0.75 * heat} />
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={560} x2={1360} y1={260 + i * 72} y2={260 + i * 72} stroke={T.paper} strokeOpacity={0.12} strokeWidth={3} />
            ))}
          </svg>
          {/* every pot in the subreddit flies in */}
          {Array.from({ length: 22 }, (_, i) => {
            const st = k2 + 0.1 + i * 0.07;
            const q = ramp(t, st, st + 0.9);
            if (q <= 0 || q >= 1) return null;
            const fromX = i % 2 ? -200 : W + 200;
            const fromY = 120 + rnd(i, 5) * 760;
            const x = interpolate(q, [0, 1], [fromX, 960 + (rnd(i, 6) - 0.5) * 300]);
            const y = interpolate(q, [0, 1], [fromY, 700]);
            const rec = S[ORDER[(i * 7) % ORDER.length]!]!;
            return (
              <svg key={i} width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: 1 - q * 0.6 }}>
                <path d={silhouette(rec, x, y, 0.05 * (1 - q * 0.5))} fill={i % 3 ? (T.id === 'terra' ? '#F4EDE0' : T.b) : fire} />
              </svg>
            );
          })}
          <Stamp at={k2 + 0.1} rot={-2} style={{ left: 90, top: 90, width: 440 }}>
            <Display text={'Every pot\nfires\ntogether.'} size={66} />
          </Stamp>
          <Stamp at={midnight} rot={3} style={{ left: 1420, top: 210 }}>
            <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 84, color: T.ink, lineHeight: 1 }}>00:00</div>
            <Mono size={30} color={fire}>
              UTC / every night
            </Mono>
          </Stamp>
          <Stamp at={k3 + 0.2} rot={-3} style={{ left: 1400, top: 560 }}>
            <Sticker size={30} color={T.b}>
              the kiln master glazes
            </Sticker>
          </Stamp>
          <Stamp at={wordAt(s, 'kiln3', 'fire', 0.8)} rot={2} style={{ left: 1420, top: 650 }}>
            <Sticker size={30}>the fire decides</Sticker>
          </Stamp>
        </>
      )}
      {part === 2 && (
        <>
          {/* doors open on a shelf of glazed pots */}
          <div style={{ position: 'absolute', left: 160, top: 760, width: 1600, height: 22, background: T.id === 'terra' ? '#2A0B07' : T.ink }} />
          <Disc cx={960} cy={520} r={380} color={fire} at={k4 - 0.1} />
          {KILN_POTS.map((p, i) => {
            const q = ramp(t, k4 + 0.3 + i * 0.12, k4 + 0.9 + i * 0.12);
            const sizes = [440, 520, 620, 520, 440];
            const xs = [380, 670, 960, 1250, 1540];
            return (
              <div key={p} style={{ position: 'absolute', inset: 0, opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
                <PotImg name={p} cx={xs[i]!} base={764} h={sizes[i]!} />
              </div>
            );
          })}
          {[0, 1].map((side) => (
            <div
              key={side}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: W / 2,
                left: side === 0 ? -open * (W / 2 + 40) : W / 2 + open * (W / 2 + 40),
                background: T.id === 'terra' ? '#2A0B07' : T.ink,
                borderRight: side === 0 ? `10px solid ${fire}` : undefined,
                borderLeft: side === 1 ? `10px solid ${fire}` : undefined,
              }}
            />
          ))}
          <Stamp at={k4 + 1} rot={-2} style={{ left: 110, top: 70, width: 1700 }}>
            <Display text="Next day, open the kiln together." size={78} />
          </Stamp>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ============================ 9. Codex ============================ */
export const Codex: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const c0 = at(s, 'codex1');
  const named: [string, string][] = [
    ['celadon', 'celadon'],
    ['copper-red', 'copper'],
    ['oil-spot', 'oil'],
  ];
  const lit = (id: string) => {
    const n = named.find(([fid]) => fid === id);
    return n ? wordAt(s, 'codex1', n[1], 0.1) : null;
  };
  const twenty = wordAt(s, 'codex1', 'twentyfour', 0.35);
  const first = wordAt(s, 'codex1', 'first', 0.7);
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.1, cy: 0.9, r: 0.4 }} />
      <Phone x={1580} y={470} h={800} clip="p10_codex" from={2.6} rate={0.35} rot={2} />
      <div style={{ position: 'absolute', left: 110, top: 120, display: 'grid', gridTemplateColumns: 'repeat(6, 170px)', gap: 18 }}>
        {FX.map((f, i) => {
          const l = lit(f.id);
          const show = ramp(t, (l ?? twenty) - 0.1 + (l ? 0 : i * 0.03), (l ?? twenty) + 0.25 + (l ? 0 : i * 0.03));
          const hot = l != null && t >= l;
          return (
            <div key={f.id} style={{ opacity: show, transform: `scale(${hot ? 1.06 : 1})` }}>
              <div style={{ height: 110, background: fxColour(f), border: `4px solid ${hot ? T.a : T.ink}` }} />
              <div style={{ fontFamily: T.mono, fontSize: 16, color: T.ink, marginTop: 6, textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden' }}>{f.name}</div>
            </div>
          );
        })}
      </div>
      <Stamp at={c0 + 0.2} rot={-3} style={{ left: 120, top: 40 }}>
        <Sticker size={30}>the glaze codex / 24 to discover</Sticker>
      </Stamp>
      <Stamp at={first} rot={2} style={{ left: 300, top: 820 }}>
        <Sticker size={34} color={T.b}>
          first to fire it: u/kofi_makes
        </Sticker>
      </Stamp>
    </AbsoluteFill>
  );
};

/* ============================ 10. Made for Reddit ============================ */
export const Reddit: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const beats: [string, string, number][] = [
    ['show', 'Put it on show', 0.12],
    ['rate', 'Rate other pots', 0.35],
    ['share', 'Share on the post', 0.58],
    ['challenge', 'Challenge others', 0.82],
  ];
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.5, cy: 0.5, r: 0.6 }} />
      <Phone x={960} y={480} h={850} clip="p09_showcase" from={2} rate={1.4} />
      {beats.map(([w, label, share], i) => (
        <Stamp key={w} at={wordAt(s, 'reddit1', w, share)} rot={[-3, 2, -2, 3][i]} style={{ left: i % 2 ? 1290 : 140, top: 200 + Math.floor(i / 2) * 330 }}>
          <Display text={label.replace(' ', '\n')} size={84} />
        </Stamp>
      ))}
      <Rise at={0.2} style={{ left: 110, top: 60 }}>
        <Mono size={26} color={T.a}>
          made for reddit
        </Mono>
      </Rise>
    </AbsoluteFill>
  );
};

/* ============================ 11. Levels + first firing ============================ */
export const More: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const t = useSec();
  const ten = wordAt(s, 'more1', 'ten', 0.65);
  const count = Math.max(0, 10 - Math.floor(Math.max(0, t - ten) * 3.2));
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.85, cy: 0.2, r: 0.4 }} />
      <Phone x={560} y={480} h={830} clip="p11_levels" from={3} rot={-2} />
      <Stamp at={wordAt(s, 'more1', 'hundred', 0.15)} rot={-2} style={{ left: 940, top: 90 }}>
        <Display text={'100\nlevels'} size={170} />
      </Stamp>
      <Stamp at={ten - 0.2} rot={2} style={{ left: 960, top: 500 }}>
        <Sticker size={34} color={T.b}>
          your first pot fires in
        </Sticker>
      </Stamp>
      <Stamp at={ten} rot={-3} style={{ left: 960, top: 580 }}>
        <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 200, color: T.a, lineHeight: 1 }}>{String(count).padStart(2, '0')}</div>
      </Stamp>
      <Rise at={ten + 0.8} style={{ left: 1230, top: 690 }}>
        <Mono size={30}>seconds. See it all on day one.</Mono>
      </Rise>
    </AbsoluteFill>
  );
};

/* ============================ 12. End card ============================ */
const SHELF = ['chawan-shino', 'moonjar-celadon', 'meiping-copper', 'ginger-cobalt', 'yuhuchun-moon', 'paanai-iron', 'paanai-oilspot', 'tenmoku-haresfur', 'surahi-rutile', 'onggi-ash'];
export const End: React.FC<{ s: Scene }> = ({ s }) => {
  const T = useT();
  const e0 = at(s, 'end1');
  const tdy = wordAt(s, 'end1', 'throw', 0.5);
  return (
    <AbsoluteFill>
      <Backdrop ht={{ cx: 0.5, cy: 0.4, r: 0.6 }} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 640, height: 16, background: T.id === 'terra' ? '#2A0B07' : T.ink }} />
      {SHELF.map((p, i) => (
        <Rise key={p} at={0.1 + i * 0.08} dist={30} style={{ left: 0, top: 0, width: W, height: H }}>
          <PotImg name={p} cx={150 + i * 180} base={644} h={300} />
        </Rise>
      ))}
      <Stamp at={e0} rot={-1} style={{ left: 0, top: 110, width: W, textAlign: 'center' }}>
        <Display text="Paanai" size={200} align="center" />
      </Stamp>
      <Stamp at={tdy} rot={2} style={{ left: 0, top: 720, width: W, display: 'flex', justifyContent: 'center' }}>
        <Sticker size={46}>throw today's pot</Sticker>
      </Stamp>
      <Rise at={tdy + 0.6} style={{ left: 0, top: 830, width: W, textAlign: 'center' }}>
        <Mono size={30}>Play it on Reddit: r/paanai_game_dev</Mono>
        <Mono size={22} color={T.soft} style={{ marginTop: 14 }}>
          Built on Devvit / source on GitHub: mithileshofficial06/paanai
        </Mono>
      </Rise>
    </AbsoluteFill>
  );
};

export const SCENE_COMPONENTS: Record<string, React.FC<{ s: Scene }>> = {
  open: Open,
  title: Title,
  commission: Commission,
  throw: Throw,
  clay: Clay,
  score: Score,
  paint: Paint,
  kiln: Kiln,
  codex: Codex,
  reddit: Reddit,
  more: More,
  end: End,
};

export { ease };
