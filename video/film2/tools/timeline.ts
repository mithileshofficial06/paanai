import fs from 'node:fs';
import { SCENES, TOTAL } from '../src/timeline';
fs.writeFileSync('out/film2/timeline.json', JSON.stringify(SCENES.map((s) => ({ id: s.id, start: s.start, dur: s.dur }))));
console.log(SCENES.map((s) => `${s.id} ${s.start.toFixed(1)} +${s.dur.toFixed(1)}`).join('\n'), '\nTOTAL', TOTAL.toFixed(1));
