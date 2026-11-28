// The narration drives the film: each scene lasts as long as its lines plus breathing room.
// Swap in a new recording (public/film2/vo + vo.json) and everything re-times itself.
import narration from '../narration.json';
import vo from '../vo.json';

export type Word = { w: string; t: number; d: number };
export type Line = { id: string; text: string; dur: number; words: Word[]; start: number; scene: string };
export type Scene = { id: string; start: number; dur: number; lines: Line[] };

const made = new Map((vo as { lines: { id: string; text: string; dur: number; words: Word[] }[] }).lines.map((l) => [l.id, l]));

function lineInfo(id: string) {
  const got = made.get(id);
  if (got) return got;
  // Not recorded yet: estimate from word count so the timeline still works.
  const text = (narration as { lines: { id: string; text: string }[] }).lines.find((l) => l.id === id)?.text ?? '';
  return { id, text, dur: Math.max(1.5, text.split(/\s+/).length / 2.5), words: [] as Word[] };
}

/** Scene id, its lines, lead-in before the first line and tail after the last (seconds). */
const PLAN: [string, string[], number, number][] = [
  ['open', ['open1', 'open2'], 1.6, 1.4],
  ['title', ['hook1'], 0.5, 1.6],
  ['commission', ['hook2', 'hook3', 'hook4'], 0.4, 1.0],
  ['throw', ['throw1', 'throw2', 'throw3'], 0.4, 0.9],
  ['clay', ['clay1'], 0.3, 1.0],
  ['score', ['score1', 'score2'], 0.3, 1.4],
  ['paint', ['paint1'], 0.3, 1.2],
  ['kiln', ['kiln1', 'kiln2', 'kiln3', 'kiln4'], 0.3, 2.6],
  ['codex', ['codex1'], 0.3, 1.0],
  ['reddit', ['reddit1'], 0.3, 1.2],
  ['more', ['more1'], 0.3, 1.0],
  ['end', ['end1'], 0.4, 4.0],
];
const GAP = 0.45; // between lines in a scene

export const SCENES: Scene[] = [];
export const LINES: Line[] = [];
let clock = 0;
for (const [id, ids, lead, tail] of PLAN) {
  const start = clock;
  let t = lead;
  const lines: Line[] = [];
  for (const lid of ids) {
    const info = lineInfo(lid);
    const line: Line = { ...info, start: t, scene: id };
    lines.push(line);
    LINES.push({ ...line, start: start + t });
    t += info.dur + GAP;
  }
  const dur = t - GAP + tail;
  SCENES.push({ id, start, dur, lines });
  clock += dur;
}
export const TOTAL = clock;

/** Line start (seconds, local to its scene). */
export function at(scene: Scene, id: string): number {
  return scene.lines.find((l) => l.id === id)?.start ?? 0;
}
export function lineEnd(scene: Scene, id: string): number {
  const l = scene.lines.find((x) => x.id === id);
  return l ? l.start + l.dur : 0;
}
/** When a word is spoken (seconds, local to its scene); falls back to a share of the line. */
export function wordAt(scene: Scene, id: string, word: string, fallbackShare = 0.5): number {
  const l = scene.lines.find((x) => x.id === id);
  if (!l) return 0;
  const w = l.words.find((x) => x.w.toLowerCase().replace(/[^a-z0-9]/g, '') === word.toLowerCase());
  return l.start + (w ? w.t : l.dur * fallbackShare);
}
