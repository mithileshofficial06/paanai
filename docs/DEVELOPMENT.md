# Development

## Requirements

- Node 24 or later
- A Reddit developer account and the Devvit CLI (installed with the project) for playtests on Reddit
- Python 3 only for the voice and film tools

## Setup

```bash
npm install
npm run login          # devvit login, once
```

## Scripts

| Command | What it does |
|---|---|
| `npm run harness` | Local studio with an in-memory server: http://127.0.0.1:5173/studio.html?user=alice. Change `user=` to play as someone else. |
| `npm test` | All vitest suites (unit, property, server). |
| `npm run test:types` | TypeScript build check. |
| `npm run lint` | ESLint on `src/`. |
| `npm run build` | Builds `dist/client` and `dist/server`. |
| `npm run dev` | `devvit playtest` on r/paanai_game_dev. |
| `npm run deploy` | Types, lint, tests, then `devvit upload`. |
| `npm run share:build` then `npm run share` | A production harness build behind a small gzip server, to share a preview link. Each visitor gets their own potter. |
| `npm run launch:AFTER-DEC-9-ONLY` | Deploy and `devvit publish`. Do not run before 9 Dec 2026 (hackathon rule). |

## Tests

| Suite | Path | Covers |
|---|---|---|
| Unit | `tests/unit` | Shaping, firing, levels, commissions, tutorial narration matches the tour text. |
| Property | `tests/property` | Random stroke logs with fast-check: the core never breaks its own limits. |
| Server | `tests/server` | API routes, kiln batch and fire-on-read, levels, Showcase, decorating, player commissions, the daily post lock, on the memory platform. |
| End to end | `node tools/e2e.mjs` | Plays the whole game as a new player in a browser (22 steps). Needs the harness running. |

Any change to shaping, scoring or firing must keep `npx vitest run` green. If a test changes, say why in the commit.

## Dev tools

| Tool | Use |
|---|---|
| `/dev/throw-lab.html?target=moon-jar&skip=1&debug=1` | The wheel on its own, for tuning the clay. |
| `node tools/shoot.mjs <url> <out.png> [w] [h] [waitMs]` | Screenshot a page. |
| `node tools/playthrough.mjs` | Click through every screen with screenshots. |
| `node tools/shoot-levels.mjs`, `shoot-tour.mjs`, `shoot-decorate.mjs`, `shoot-loader.mjs`, `shoot-landing.mjs` | Screenshots of single areas. |
| `npx tsx tools/check-commissions.ts` | Validates all 35 commissions: each is finishable and its bar is beatable. |
| `npx tsx tools/check-single-gesture.ts` | Checks that the tutorial, 100 levels and 35 vessels can all be finished with the one shaping gesture. |
| `npx tsx tools/try-recipes.ts`, `try-forms.ts`, `try-pulls.ts` | Experiments for writing new target recipes. |
| `python tools/voice/process.py` | Turns raw tutorial recordings in `voice/raw/` into the clips in `public/voice/`. Script: `voice/RECORDING-SCRIPT.md`. |

## Code rules

- `src/shared/core` stays deterministic: integers only, no trig/exp/log/pow, no `Date`, no `Math.random`. Use `rdiv` / `fdiv`.
- The server never trusts client scores. It replays stroke logs.
- Every Redis key comes from `src/server/store/keys.ts` with a TTL. No plain sets or lists.
- All Devvit calls go through `src/server/platform`. Routes must work on both the real and memory platforms.
- The feed card loads no three.js, sets no `touch-action:none`, never calls `preventDefault` on wheel or touch, and has no inner scroll. Expanded mode opens only from a click.
- The client makes no external requests. Fonts, audio and textures are bundled in `public/`.
- No emojis in UI copy.

## Budgets (gzip)

| Asset | Limit |
|---|---|
| Feed card JS | 40 KB |
| Studio JS | 350 KB |
| Textures | 1.5 MB |
| Audio | 500 KB |
| Fonts | 120 KB |

## Playtest on Reddit

1. `npm run dev` and wait for "Playtest ready".
2. Stop the playtest before editing code again. A playtest watcher left running has rebuilt `dist/client` without `public/boot.js` before, and the studio then stuck at 0%.
3. Open r/paanai_game_dev and test in the post.

## Demo media

- `video/film/` makes the demo film (Remotion). Steps and credits: `video/film/CREDITS.md`.
- `video/capture/` makes stills and the README GIF.
- `brand/` holds the subreddit icon, banners and the How to play slides.
