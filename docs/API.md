# Server API

The server is a Hono app (`src/server/app.ts`). Player routes live under `/api`. Devvit calls the routes under `/internal`. Types for every request and response are in `src/shared/api/types.ts`.

Errors come back as JSON with a code and a player-friendly message (`services/errors.ts`), for example `bad-log`, `not-opened`, `forbidden`, `already-glazed`.

## Player routes (`/api`)

Limits are requests per player per minute.

| Method and path | Limit | What it does |
|---|---|---|
| `GET /today` | | Today's commission, target, score to beat and the player's state. |
| `POST /throw` | 6 | Submit a daily or challenge throw as a stroke log. The server replays and scores it. First throw per commission is ranked. Takes an idempotency key. |
| `GET /levels` | | Level map: unlocked level, best scores, tutorial state. |
| `POST /level/throw` | 12 | Submit a level or tutorial throw. |
| `POST /tutorial/done` | | Mark the tutorial finished. |
| `GET /leaderboard` | | Ranked throws for a commission. |
| `GET /commission/:id` | | One commission (official, level or player challenge). |
| `POST /me/hints` | | Save which hints the player has seen. |
| `POST /decorate` | 20 | Save the paint on a pot. |
| `POST /glaze` | 10 | Send a pot to the kiln. The kiln master picks the glaze. The player's first pot gets a 10-second firing. |
| `GET /kiln` | | The player's pots in the kiln and the countdown. Pots past their kiln night fire on read. |
| `POST /kiln/open` | | Open a fired pot and see the result. |
| `GET /starter` | | The starter pot new players get. |
| `GET /codex` | | The 24 glaze effects and who discovered each one. |
| `GET /showcase` | | Pots on show, new or top rated, paged. Pot of the Week first. |
| `POST /showcase` | 20 | Put a pot on show or take it off. |
| `POST /rate` | 40 | Rate someone else's pot, 1 to 5 stars. |
| `POST /like` | 30 | Like or unlike a pot. |
| `POST /report` | 10 | Report a pot or challenge. |
| `POST /pot/delete` | | Delete one of your pots. |
| `POST /share` | 3 | Post your pot as a comment on today's post, as the player, with its picture. Falls back to the app account. |
| `POST /commission` | 3 | Create a Beat the Commissioner challenge post from a fired pot. |
| `POST /commission/delete` | | Remove your own challenge. |
| `GET /mypots` | | The player's pots. |

## Telemetry (`/api/journey/*`)

`start`, `app-ready`, `progress`, `interaction` and `end` forward funnel events to Devvit Journeys.

## Internal routes (`/internal`)

| Path | Called by |
|---|---|
| `/cron/daily-rollover` | Scheduler, 00:00 UTC |
| `/cron/kiln-batch` | Scheduler, every 2 min from 00:00 to 03:59 UTC |
| `/cron/kiln-report` | Scheduler, every 15 min from 00:00 to 03:59 UTC |
| `/cron/weekly-tally` | Scheduler, Monday 00:05 UTC |
| `/menu/post-today` | Mod menu: post today's commission now |
| `/menu/kiln-now` | Mod menu: run the kiln now |
| `/menu/stats` | Mod menu: today's activity |
| `/menu/remove-commission` | Mod menu on a post: remove a player challenge and its post |
| `/triggers/install` | App installed on a subreddit |
| `/triggers/upgrade` | App upgraded |

## Stroke log format

A throw is sent as a base64url string of varint bytes (`src/shared/core/strokes.ts`), version 1. Each entry is a tick and a shaping input. The server rejects any log over 5,400 ticks or 4,000 entries, or one that fails to decode.
