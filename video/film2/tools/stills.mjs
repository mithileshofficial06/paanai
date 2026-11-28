// Renders one still per scene (at a share of each scene) into out/film2/stills/<comp>/ and a contact sheet.
// Usage: node film2/tools/stills.mjs FilmRiso [share=0.6]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const comp = process.argv[2] ?? 'FilmRiso';
const shares = (process.argv[3] ?? '0.6').split(',').map(Number);
const only = process.argv[4] ? process.argv[4].split(',') : null;
const serve = await bundle({ entryPoint: path.resolve('film2/src/index.ts'), publicDir: path.resolve('public') });
const c = await selectComposition({ serveUrl: serve, id: comp });
const out = path.resolve('out/film2/stills', comp);
fs.mkdirSync(out, { recursive: true });
const timeline = JSON.parse(fs.readFileSync('out/film2/timeline.json', 'utf8'));
for (const s of timeline) {
  if (only && !only.includes(s.id)) continue;
  for (const sh of shares) {
    const frame = Math.min(c.durationInFrames - 1, Math.round((s.start + s.dur * sh) * 60));
    const file = path.join(out, `${s.id}_${Math.round(sh * 100)}.png`);
    await renderStill({ composition: c, serveUrl: serve, output: file, frame, chromiumOptions: { gl: 'angle' } });
    console.log(s.id, sh, frame);
  }
}
