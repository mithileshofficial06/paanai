// "Fired Together": the full film. One component, two looks (theme prop).
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Caption, DuoDefs, PaperGrain, Sweep, ThemeCtx, useAllFonts } from './kit';
import { clamp, s2f } from './lib';
import { SCENE_COMPONENTS } from './scenes';
import { RISO, TERRA } from './theme';
import { LINES, SCENES, TOTAL } from './timeline';

export const FILM_FRAMES = s2f(TOTAL);
const TRANS = 0.8; // seconds, centred on each scene cut
const NO_SWEEP = new Set(['title']); // the cold open hands over with its own match cut

/** Music level: lower under the voice, swells in the gaps. */
function musicVol(f: number): number {
  const t = f / 60;
  let duck = 0;
  for (const l of LINES) {
    const d = interpolate(t, [l.start - 0.3, l.start, l.start + l.dur, l.start + l.dur + 0.5], [0, 1, 1, 0], clamp);
    duck = Math.max(duck, d);
  }
  const fadeIn = interpolate(t, [0, 2], [0, 1], clamp);
  const fadeOut = interpolate(t, [TOTAL - 4, TOTAL], [1, 0], clamp);
  return (0.34 - 0.22 * duck) * fadeIn * fadeOut;
}

const CaptionTrack: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 60;
  const line = LINES.find((l) => t >= l.start - 0.05 && t <= l.start + l.dur + 0.25);
  if (!line) return null;
  const k = Math.min(interpolate(t, [line.start - 0.05, line.start + 0.15], [0, 1], clamp), interpolate(t, [line.start + line.dur + 0.05, line.start + line.dur + 0.25], [1, 0], clamp));
  return <Caption text={line.text} k={k} />;
};

const SweepTrack: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 60;
  for (const sc of SCENES) {
    if (sc.start === 0 || NO_SWEEP.has(sc.id)) continue;
    const p = (t - (sc.start - TRANS / 2)) / TRANS;
    if (p > 0 && p < 1) return <Sweep p={p} />;
  }
  return null;
};

export const Film: React.FC<{ theme: 'riso' | 'terra' }> = ({ theme }) => {
  useAllFonts();
  const T = theme === 'terra' ? TERRA : RISO;
  const sc = (id: string) => SCENES.find((s) => s.id === id)!;
  const kiln = sc('kiln');
  const kiln4 = kiln.start + (kiln.lines.find((l) => l.id === 'kiln4')?.start ?? 0);
  return (
    <ThemeCtx.Provider value={T}>
      <AbsoluteFill style={{ background: T.paper, overflow: 'hidden' }}>
        <DuoDefs />
        {SCENES.map((s) => {
          const C = SCENE_COMPONENTS[s.id]!;
          return (
            <Sequence key={s.id} from={s2f(s.start)} durationInFrames={s2f(s.dur) + 1} name={s.id}>
              <C s={s} />
            </Sequence>
          );
        })}
        <PaperGrain />
        <SweepTrack />
        <CaptionTrack />

        {/* narration */}
        {LINES.map((l) => (
          <Sequence key={l.id} from={s2f(l.start)} name={`vo ${l.id}`}>
            <Audio src={staticFile(`film2/vo/${l.id}.mp3`)} volume={1} />
          </Sequence>
        ))}
        {/* music */}
        <Audio src={staticFile('film/music.wav')} volume={musicVol} />
        {/* foley */}
        <Sequence from={0} durationInFrames={s2f(sc('title').start + 1)}>
          <Audio src={staticFile('film/sfx/wheel.mp3')} loop volume={(f) => interpolate(f / 60, [0, 1.2, sc('title').start - 0.5, sc('title').start + 1], [0, 0.3, 0.3, 0], clamp)} />
        </Sequence>
        <Sequence from={s2f(sc('throw').start)} durationInFrames={s2f(sc('throw').dur + sc('clay').dur)}>
          <Audio src={staticFile('film/sfx/wheel.mp3')} loop volume={(f) => interpolate(f / 60, [0, 1, sc('throw').dur + sc('clay').dur - 1.5, sc('throw').dur + sc('clay').dur], [0, 0.2, 0.2, 0], clamp)} />
        </Sequence>
        <Sequence from={s2f(kiln.start + (kiln.lines[1]?.start ?? 2))} durationInFrames={s2f(12)}>
          <Audio src={staticFile('film/sfx/furnace.mp3')} volume={(f) => interpolate(f / 60, [0, 1.5, 9, 12], [0, 0.22, 0.22, 0], clamp)} />
        </Sequence>
        <Sequence from={s2f(kiln4 - 0.2)}>
          <Audio src={staticFile('film/sfx/door.mp3')} volume={0.6} />
        </Sequence>
        <Sequence from={s2f(kiln4 + 0.3)}>
          <Audio src={staticFile('film/sfx/firewhoosh.mp3')} volume={0.4} />
        </Sequence>
        {SCENES.filter((s) => s.start > 0 && !NO_SWEEP.has(s.id)).map((s) => (
          <Sequence key={`w${s.id}`} from={s2f(s.start - TRANS / 2)}>
            <Audio src={staticFile('film/sfx/whoosh.mp3')} volume={0.35} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </ThemeCtx.Provider>
  );
};
