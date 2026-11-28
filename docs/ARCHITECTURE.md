# Architecture

Paanai is a Devvit Web app. One Reddit post holds two web views (a light feed card and the full studio), and one Node server handles the game logic and Redis storage. The two sides share one deterministic game core.

```
            Reddit post
  +----------------------------------+
  |  splash.html  (feed card, inline) |  no three.js, ~6 KB gz JS
  |  studio.html  (expanded app)      |  Preact + three.js
  +----------------+-----------------+
                   |  fetch /api/*  (JSON)
                   v
  +----------------------------------+
  |  Hono server  (dist/server)       |  routes -> services -> platform
  |  scheduler jobs, menu, triggers   |
  +----------------+-----------------+
                   |
                   v
             Devvit Redis (keys in store/keys.ts)

  src/shared/core is imported by BOTH sides (shaping, scoring, firing)
```

## Source layout

| Folder | What lives there |
|---|---|
| `src/shared/core` | Deterministic game core: fixed-point helpers (`fixed.ts`), clay simulation (`shape.ts`, `profile.ts`), stroke log codec (`strokes.ts`), wall and kiln survival (`survival.ts`), scoring (`score.ts`), glazes and effects (`glazes.ts`), firing (`fire.ts`), seeded random (`rng.ts`), painting (`decor.ts`). |
| `src/shared/content` | Game content: 35 official commissions, levels 1-100, the gesture recipes the Master uses to throw each target, labels and copy. |
| `src/shared/api` | Request and response types shared by client and server. |
| `src/server/routes` | `api.ts` (player API), `internal.ts` (scheduler, mod menu, install triggers), `telemetry.ts` (Journeys events). |
| `src/server/services` | Game logic: daily, throws, levels, pots, kiln, community (showcase, ratings, likes, reports), commissions, player commissions, users and ranks, time. |
| `src/server/platform` | The only code that touches Devvit. `devvit.ts` is the real platform, `memory.ts` is an in-memory version for the local harness and server tests. |
| `src/server/store/keys.ts` | Every Redis key and its TTL. |
| `src/client/splash.*` | The inline feed card. |
| `src/client/studio` | The expanded app: `App.tsx`, screens, signal store, controller, guided tour, coach. |
| `src/client/three` | 3D: throw stage, wet clay and glaze shaders, wheel, camera rig, studio props, offscreen pot renderer. |
| `src/client/input` | Pointer mapping and One Euro smoothing for the shaping gesture. |
| `src/client/ui` | Glass UI kit (buttons, sheets, tabs, toasts, score ring, stars). |
| `src/client/harness` | Devvit client mock for local play. |

## The deterministic core

Fair scoring depends on the client and the server building exactly the same pot from the same input. So `src/shared/core` follows strict rules:

- Integers only. Lengths are in units of 0.1 mm. A pot profile is 48 rings from base to rim.
- No `Math.sin/cos/exp/pow/log/atan`, no `Date`, no `Math.random`. Division goes through `rdiv` / `fdiv`.
- The simulation steps at a fixed 30 Hz on both sides.
- A stroke log is capped at 5,400 ticks (3 minutes) and 4,000 entries. A log over the caps is rejected, never repaired.

The client records the player's gestures as a compact stroke log (varint bytes, base64url). On submit, the server decodes the log, replays it from a fresh lump of clay, and scores the result itself. The client never sends a score.

## Request flow: a daily throw

1. The studio loads `GET /api/today` (commission, target profile, score to beat, the player's state).
2. The player shapes the clay. The client runs the same core live for display and records strokes.
3. `POST /api/throw` sends `{commissionId, strokeLog, idemKey}`.
4. `services/throws.ts` decodes and replays the log, checks the clay was opened, scores it, and stores a pot. The first throw per commission is ranked and goes on the leaderboard; later throws are practice. An idempotency key makes retries safe.
5. The player paints the pot (`/api/decorate`) and sends it to the kiln (`/api/glaze`). The kiln master picks the glaze from the pot id.
6. At 00:00 UTC the kiln fires. `kiln-batch` fires queued pots, and any pot read after its kiln night is fired on read. `fire()` is deterministic, so both paths give the same result.

## Scheduler jobs

| Job | Cron (UTC) | What it does |
|---|---|---|
| `daily-rollover` | `0 0 * * *` | Picks today's commission and creates the daily post. |
| `kiln-batch` | every 2 min, 00:00-03:59 | Fires yesterday's queued pots in batches. |
| `kiln-report` | every 15 min, 00:00-03:59 | Comments the Kiln Report on the daily post once firing is done. |
| `weekly-tally` | `5 0 * * 1` | Picks the Pot of the Week: the most-liked pot put on show in the last 7 days. |

A Redis `SET NX` post lock makes sure only one daily post is created when several midnight jobs start at the same moment.

## Client bundles

| Entry | Contents | Budget (gzip) |
|---|---|---|
| `splash.html` | Feed card: animated SVG loop, live counters, CTA. No three.js, no touch blocking, no inner scroll. | 40 KB |
| `studio.html` | The full studio app, opened with `requestExpandedMode` from a tap. | 350 KB (about 193 KB today) |

`public/boot.js` is the studio's loading script. It is a separate file because Reddit's content security policy blocks inline scripts. `vite.config.ts` copies `public/` after every client build so watch rebuilds keep it.

## Platform layer

All Devvit access goes through `platform()`, which returns `{kv, ctx, now, reddit, ...}`. The real version wraps `@devvit/web/server`. The memory version backs the harness (`npm run harness`) and the server tests, so every route runs the same way locally and on Reddit. Devvit Redis has no plain sets or lists, so the code uses hashes and sorted sets only.

## Key decisions

- **Server replay instead of trusting scores.** The cost is a strict integer-only core. The gain is that scores can't be faked from the browser.
- **The kiln picks glazes.** Players used to choose. Removing the choice made each firing a shared surprise and filled the Codex by chance.
- **One shaping gesture.** Mode buttons (Hands, Push, Thin) were removed after playtest feedback. Drag up pulls and thins; drag sideways pushes. A tool (`tools/check-single-gesture.ts`) proves all 136 targets can still be finished.
- **10-second first firing.** A first-time player's first pot fires in 10 seconds instead of overnight, so they see the whole loop in one visit.
- **First run shows only the daily loop.** The rest of the studio opens after the first pot comes out of the kiln.
