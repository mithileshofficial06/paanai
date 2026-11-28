# Data and privacy

Paanai stores game data in the subreddit's Devvit Redis only. It makes no outside network requests (`permissions.http` is off) and has no analytics beyond Devvit Journeys funnel events.

## What is stored

| Data | Why |
|---|---|
| Reddit user id and username | To attach pots, scores, ratings and likes to a player and show names on the leaderboard, Codex and Showcase. |
| Pots | Shape profile, paint, glaze, kiln date, scores, firing result. |
| Ranked throws | One record per player per commission, for the leaderboard. |
| Ratings and likes | Who rated or liked which pot, so a player can change their rating and can't rate twice. |
| Reports | Who reported what, so reports count once per player. |
| Level progress | Unlocked level, best score per level, tutorial done. |
| User record | Rank points, hints seen, first-run flags, flair state. |
| Daily stats | Counts only (ranked throws, practice throws, glazes, shares) for the mod stats menu. |

No email, IP address, location or device data is stored. Logged-out players can throw and see a score, but nothing is saved for them.

## Retention

Keys have a TTL set in `src/server/store/keys.ts`. The Codex, Showcase index, Pot of the Week and id counter are kept for the life of the install.

| Key | Kept for |
|---|---|
| Daily record, post record | 120 days |
| Player challenge | 60 days |
| Daily stats | 60 days |
| Pots, ranked throws, leaderboards, ratings, likes, user record, reports | 30 days, refreshed when used |
| Kiln queue, job locks | 3 days |
| Idempotency keys | 1 day |
| Level progress | 365 days |

## Redis key map

All keys start with `p:`.

| Key | Type | Holds |
|---|---|---|
| `p:daily:<date>` | hash | commission id, post id, format |
| `p:post:<postId>` | hash | date, commission id, kind |
| `p:comm:<id>` | hash | a player challenge |
| `p:commby:<user>` | zset | a player's challenges by time |
| `p:commq` | zset | approved player challenges by votes |
| `p:throw:<commId>:<user>` | hash | ranked throw |
| `p:pot:<potId>` | hash | one pot |
| `p:mypots:<user>` | zset | a player's pots by time |
| `p:kilnq:<date>` | zset | pots waiting for that night's kiln |
| `p:lb:throw:<commId>` | zset | leaderboard |
| `p:lb:kiln:<date>` | zset | kiln scores for a night |
| `p:showcase`, `p:showcase:top` | zset | Showcase by time and by rating |
| `p:ratings:<potId>` | zset | user to stars |
| `p:likes:<potId>` | zset | users who liked |
| `p:codex` | hash | effect to first discoverer and date |
| `p:user:<userId>` | hash | user record |
| `p:levels:<user>` | hash | level progress |
| `p:rl:<route>:<user>:<minute>` | string | rate limit counter |
| `p:idem:<user>:<key>` | string | cached throw result for retries |
| `p:job:<name>:<date>` | string | scheduler job lock |
| `p:stats:<date>` | hash | daily counts |
| `p:reports:<targetId>`, `p:modq` | zset | reports and the mod queue |
| `p:seq` | string | id counter |
| `p:potw` | string | Pot of the Week |

## Deleting data

- A player can delete their own pots and challenges in the studio.
- Moderators can remove a challenge and its post from the post menu.
