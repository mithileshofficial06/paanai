// Hero pot renders for film v2: transparent PNGs from the game's own glaze shader.
// Needs the harness on :5173 (npm run harness, repo root). Usage: node film2/tools/pots.mjs [name...] [--turn=N]
// --turn=N renders N frames of a full turn into public/film2/pots/<name>/NNN.png; otherwise one still.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('public/film2/pots');
export const POTS = {
  'moonjar-celadon': 'target=moon-jar&glaze=ash&fx=celadon,crackle',
  'meiping-copper': 'target=meiping&glaze=copper&fx=copper-red,glass-pool',
  'paanai-oilspot': 'target=tamil-paanai&glaze=tenmoku&fx=temmoku-black,oil-spot',
  'tenmoku-haresfur': 'target=tenmoku-bowl&glaze=tenmoku&fx=temmoku-black,hares-fur',
  'ginger-cobalt': 'target=ginger-jar&glaze=cobalt&fx=cobalt-blue',
  'gu-gold': 'target=gu&glaze=iron&fx=gold-luster',
  'chawan-shino': 'target=chawan&glaze=tin&fx=shino-blush,crawl',
  'yuhuchun-moon': 'target=yuhuchun&glaze=tin&fx=moon-white,craze-net',
  'surahi-rutile': 'target=surahi&glaze=rutile&fx=amber,rutile-float',
  'onggi-ash': 'target=onggi&glaze=ash&fx=amber,ash-runs',
  'moonjar-clay': 'target=moon-jar&clay=1',
  'paanai-clear': 'target=tamil-paanai&glaze=clear&atm=oxidation',
  'paanai-iron': 'target=tamil-paanai&glaze=iron&atm=oxidation&fx=amber',
};

const args = process.argv.slice(2);
const turn = Number((args.find((a) => a.startsWith('--turn=')) ?? '--turn=0').slice(7));
const names = args.filter((a) => !a.startsWith('--'));
const list = names.length ? names : Object.keys(POTS);
const size = turn ? 1000 : 1600;

const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 900, height: 900 } });
fs.mkdirSync(OUT, { recursive: true });
for (const name of list) {
  await p.goto(`http://127.0.0.1:5173/dev/pot-render.html?${POTS[name]}&size=${size}`);
  await p.waitForSelector('body[data-ready="1"]', { timeout: 20000 });
  await p.waitForTimeout(400);
  const frames = turn || 1;
  if (turn) fs.mkdirSync(path.join(OUT, name), { recursive: true });
  for (let i = 0; i < frames; i++) {
    const url = await p.evaluate((deg) => window.renderAt(deg), turn ? (360 * i) / turn : 25);
    const file = turn ? path.join(OUT, name, String(i).padStart(3, '0') + '.png') : path.join(OUT, `${name}.png`);
    fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
  }
  console.log(name, frames);
}
await b.close();
