// Exports real pot silhouettes and stroke logs from the game core for film v2 graphics.
// Run from the repo root: npx tsx video/film2/tools/shapes.ts
import fs from 'node:fs';
import { OFFICIAL } from '../../../src/shared/content/commissions';
import { recipeToLog } from '../../../src/shared/content/recipes';
import { replay, strokeCount } from '../../../src/shared/core/shape';
import { encodeLog } from '../../../src/shared/core/strokes';
import { scoreThrow, barFor } from '../../../src/shared/core/score';
import { EFFECTS } from '../../../src/shared/core/glazes';
import { effectColour } from '../../../src/client/app/glazeLook';

const out: Record<string, unknown> = {};
for (const c of OFFICIAL) {
  const log = recipeToLog(c.recipe);
  const p = replay(log);
  // A "player" throw: the same recipe stopped a little early, so it is close but not exact.
  const cut = { ...log, entries: log.entries.slice(0, Math.floor(log.entries.length * 0.9)) } as typeof log;
  const q = replay(cut);
  const s = scoreThrow(q, p, c.constraints, strokeCount(cut), strokeCount(log));
  out[c.id] = {
    title: c.title,
    origin: (c as unknown as { origin?: string }).origin ?? null,
    height: p.height,
    outer: Array.from(p.outer),
    wall: Array.from(p.wall),
    player: { height: q.height, outer: Array.from(q.outer), wall: Array.from(q.wall) },
    log: encodeLog(log),
    strokes: strokeCount(log),
    bar: barFor(p, c.constraints, strokeCount(log)),
    playerScore: s,
  };
}
fs.writeFileSync('video/film2/data/shapes.json', JSON.stringify(out));
fs.writeFileSync('video/film2/data/effects.json', JSON.stringify(EFFECTS.map((e) => ({ id: e.id, name: e.name, rare: e.rare, flaw: e.flaw, kind: e.kind, colour: effectColour(e.id) }))));
console.log(Object.keys(out).length, 'shapes');
