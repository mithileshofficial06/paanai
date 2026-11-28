# Game design

## The core loop

1. **See the commission.** Each day the subreddit gets one vessel from a real pottery tradition, with its origin and a score to beat.
2. **Throw it.** Tap to open the clay, then drag up the wall to pull it taller and thinner, or drag sideways to push it in or out. A glowing outline shows the target shape. The clay dries as you work (add water), and it wobbles before it collapses.
3. **Get scored.** The server replays the throw and scores it. The first throw of the day is ranked; later throws are practice.
4. **Paint it.** Bands, patterns, body and rim colours, painted on the turning 3D pot.
5. **Fire it.** Every pot goes into one shared kiln that fires at 00:00 UTC. The kiln master glazes each pot, so the result is a surprise.
6. **Open the kiln together.** The next day everyone opens their pots, the Kiln Report goes up as a comment, and new glazes go into the Codex.

A player's very first pot gets a 10-second test firing (climbing from 20 to 1,240 C on screen), so a first visit sees the whole loop.

## Scoring

The throw score runs from 0 to 100 (`src/shared/core/score.ts`):

| Part | Weight | How it is measured |
|---|---|---|
| Shape match | 60% | Silhouette overlap (intersection over union) of your pot and the target, on a 64 x 96 grid. Halved if the pot slumped or was never opened. |
| Wall evenness | 20% | `100 - 2 x` the coefficient of variation of wall thickness. |
| Commission rules | 10% | Share of the commission's rules that pass (capacity in ml, rim narrower or wider than the base, height range, survives the kiln, stroke limit). |
| Efficiency | 10% | Full marks at or under the Master's stroke count, then falls off in proportion. |

Stars: 70+ is one star, 85+ two, 95+ three.

**Score to beat.** Each commission is thrown by "the Master" from a fixed gesture recipe. A pot always matches itself 100%, so the bar uses the Master's real evenness, rules and efficiency with the shape match fixed at 85%.

**Leaderboard order.** Higher score first, then fewer strokes.

## The kiln

Firing is deterministic (`src/shared/core/fire.ts`): the same pot, glaze, atmosphere and skill always give the same result.

- **Survival depends only on how the pot was thrown.** Defects are collapsed, thin-wall crack, uneven-wall crack, base split (floor far too thick) and kiln slump (too much overhang).
- **Glaze.** The kiln master picks one or two of 8 glazes (copper, iron, cobalt, tin, ash, tenmoku, rutile, clear) and a way of applying them (dip, pour, double dip), seeded from the pot id.
- **Atmosphere.** Each kiln night is oxidation or reduction, seeded from the date.
- **Effects.** The glaze, the atmosphere, the pot's shape and the player's skill decide which of 24 effects appear, such as celadon, copper red, oil spot, hare's fur or the rare gold luster and moon white.
- **Kiln score** = throw score + 10 for surviving + 4 per effect (+8 more if rare), minus 4 per flaw (pinholes).

## Glaze Codex

24 effects to discover. The first potter in the subreddit to fire each one gets their name on its tile.

## Levels

A ladder of 100 vessels, separate from the daily game:

| Levels | What they ask |
|---|---|
| 1-3 | Plain cylinders of growing height |
| 4-12 | One feature: a belly, flare, foot, waist, shoulder or lip |
| 13-30 | Two features |
| 31-60 | Three features; rules start to appear |
| 61-99 | Four features, up to two rules |
| Every 10th | A real Master vessel from the commission catalogue |

Clearing a level unseals the next and earns up to three stars. A hands-on tutorial comes before level 1.

## Weekly calendar

Each UTC weekday has a format label: Sunday free throw, Monday match, Tuesday capacity, Wednesday Commission Day, Thursday puzzle, Friday blind, Saturday community. On Commission Day and community days the daily post uses the top-voted player commission when one exists.

## Community

- **Showcase.** Put a fired pot on show. Others rate it from 1 to 5 stars and like it. You can't rate your own pot. Tabs for new and top rated.
- **Pot of the Week.** The most-liked pot put on show in the last 7 days, picked every Monday.
- **Share on Reddit.** One tap posts your pot as a comment on today's post, with its picture and score.
- **Beat the Commissioner.** Turn a fired pot into a challenge post for others to beat. The maker earns patron points. Moderators can set the rank needed to post one.
- **Reports.** Pots and challenges hide automatically after a number of reports set by moderators.

## Ranks

Rank points: 1 per ranked throw, 1 per star, 1 per fired pot, 5 per Codex discovery.

| Rank | Points |
|---|---|
| Apprentice | 0 |
| Journeyman | 3 (moderators can change this) |
| Artisan | 30 |
| Master Potter | 100 |

Ranks show as user flair in the subreddit.

## First visit

- New players get a starter pot fresh from the kiln and a 4-step guided tour narrated in the developer's own voice, then land straight on today's pot.
- Until their first fired pot is opened, the studio shows only the daily loop: no bottom tabs and no rank chip. Opening it shows "The whole studio is open" and the tabs appear with New badges.

## Design rules

- No emojis in the UI. Say "the next kiln", not "tonight", because players are in every time zone.
- Comments and posts are made only from an explicit, labelled tap.
- 44 px touch targets, 16 px or larger text, and reduced-motion support.
