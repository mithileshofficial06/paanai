# Paanai demo film v2: "Fired Together"

Status: concept, waiting for Mithilesh's OK. Narration: Mithilesh records it (script below).

## The idea in one line

Every pot in history began the same way. Paanai lets a whole subreddit make one together, every day, and fire it in the same kiln overnight.

The film is a night-time story: the studio after dark, one kiln glowing, glaze colours lighting up the dark. It moves like a product launch film: one continuous camera move through the game, match cuts from real pottery into the game, and type that is part of the scene, not stuck on top.

## Look (completely new, nothing shared with v1)

**Theme: Kiln at Midnight.** Deep ink-blue night, with ember orange as the only warm colour. The glaze colours (cobalt, celadon, gold luster) are the accents, so every reveal feels like colour arriving.

| Token | Colour | Use |
|---|---|---|
| Ink | `#0A0E1A` | background |
| Night | `#141B2E` | panels, depth layers |
| Cobalt | `#3A63FF` | primary accent, UI highlights |
| Celadon | `#9ED9C0` | secondary accent, success, score |
| Ember | `#FF6B1A` | kiln, fire, call to action |
| Gold luster | `#E9C46A` | rare moments only (rare glaze, winner) |
| Bone | `#F3EEE6` | text |

**Type (four roles, each with one job):**
- **Instrument Serif** (italic): the poetic lines ("Every pot in history...").
- **Syne ExtraBold**: big headline words and chapter titles.
- **Inter Tight**: captions and labels.
- **JetBrains Mono**: the "how it works" data moments (stroke log, score maths, 00:00 UTC clock).

**Finish:** soft film grain, light bloom on fire and glaze, depth of field on 3D shots, gentle camera shake only in the kiln. 1920x1080 at 60 fps, plus a 1080x1920 vertical cut for Reddit and Shorts.

## New assets

1. **Real pottery footage for the cold open**: macro shots of hands on wet clay and a kiln door opening, from free-licence stock (Pexels / Pixabay, credited). Used only in the opening, and clearly real-world. Every game shot is the real game.
2. **4K hero renders of pots** from the game's own three.js glaze shader, on a turntable with studio lighting: a Korean moon jar, a meiping, a Tamil paanai, plus pots with rare glazes.
3. **A 3D phone**: a modelled device frame that tilts and moves through space, with the real game recorded inside it.
4. **A world map of the 35 vessels**: a dark map with glowing pins, where each vessel's silhouette rises out of its place of origin.
5. **A real Reddit frame**: the feed card in a Reddit feed, the Share comment in a thread, flair, the Kiln Report comment. Recorded from r/paanai_game_dev.
6. **Fire and ember simulation** for the kiln (particles, heat haze, glow).
7. **New music and sound**: a cinematic build with a drop at the kiln reveal, plus clay, wheel, fire and kiln-door foley.

## Story and shots (about 2 min 10 s)

| Time | Chapter | What you see |
|---|---|---|
| 0:00-0:10 | Cold open | Black. Real macro: a wet lump spins, hands press in. Match cut: the same lump in the game, same angle, same speed. Line: "Every pot in history began the same way." |
| 0:10-0:18 | Title | The clay spins up into the PAANAI logo, then the logo is glazed in cobalt as light sweeps across it. "A daily pottery game inside a Reddit post." |
| 0:18-0:34 | One pot a day | Camera pulls back to the world map. 35 vessels rise from their homelands, then the camera dives to today's vessel. A commission card unfolds with origin, target and score to beat. A crowd of usernames streams in: "Everyone throws the same pot." |
| 0:34-1:02 | How to throw | The 3D phone. On-screen gesture guides: drag up to pull, sideways to push. A cutaway shows the clay's cross-section as the wall rises and thins. Then the physics: it dries (water drop), wobbles and collapses in slow motion, and Undo saves it. The Done button lights up. |
| 1:02-1:18 | Fair score | The scene turns into a blueprint. The stroke log streams in mono text into the server. A ghost pot is rebuilt from a fresh lump, and the score assembles: shape 60, walls 20, rules 10, efficiency 10. "The server replays every stroke. Scores can't be faked." |
| 1:18-1:26 | Paint | Fast, rhythmic painting: bands, rim, body, cut to the beat. |
| 1:26-1:48 | The shared kiln | The emotional peak. Every pot in the subreddit flies into one kiln. The mono clock ticks to 00:00 UTC, the door glows, then the music drops and the doors open. Hero renders of glazed pots spin out (celadon, copper red, oil spot, gold luster). Codex tiles flip: "First to fire it: u/..." |
| 1:48-2:00 | Made for Reddit | A fast montage in the real Reddit frame: Showcase stars and likes, Share as a comment, flair ranks, a Beat the Commissioner post, the Kiln Report comment. |
| 2:00-2:05 | And more | Levels 1-100 as a sweeping map, and the 10-second first firing so new players see it all on day one. |
| 2:05-2:10 | End card | Camera pulls back across a shelf of every pot from the film. Logo, "Throw today's pot", r/paanai, "Built on Devvit". |

## Narration script (for Mithilesh to record, about 290 words, calm pace)

Record each numbered line as its own take, with a short pause before and after. Say "Paanai" as "Pah-nye".

1. Every pot in history began the same way.
2. A lump of wet clay. A spinning wheel. And a pair of hands.
3. Paanai is a daily pottery game that lives inside a Reddit post.
4. Every day, the subreddit gets one commission: a real vessel from a real tradition.
5. A Korean moon jar. A Song dynasty meiping. A Tamil paanai.
6. And everyone throws the same pot.
7. Tap to open the clay. Then it is one natural gesture.
8. Drag up to pull the wall taller and thinner. Drag sideways to swell the belly or bring in the neck.
9. The glowing outline is your target. When your pot passes, Done lights up.
10. And the clay behaves like clay. It dries as you work. It thins as it rises. Push too far, and it wobbles, and falls.
11. When you tap Done, the server takes over.
12. It replays every stroke from a fresh lump of clay, and scores the shape, the walls and the rules. Your score can't be faked.
13. Then paint it. Bands, patterns, a coloured rim.
14. And send it to the kiln.
15. Every pot in the subreddit fires together, at midnight UTC.
16. The kiln master glazes each one, and the fire decides the rest.
17. The next day, the whole community opens the kiln together.
18. Celadon. Copper red. Oil spot. Twenty-four glazes to discover, and the first potter to fire each one gets their name on it.
19. Put your pot on show. Rate other pots. Share yours on the day's post. Challenge others to beat you.
20. There are a hundred levels to master, and your very first pot fires in ten seconds, so you see it all on day one.
21. Paanai. Throw today's pot.

## Build plan

1. Lock the look: a style frame of 3 key shots (title, blueprint score, kiln reveal) for approval.
2. Collect assets: stock clips, music and foley (all free licences, credited), 4K pot renders, 3D phone, map.
3. Capture new game footage at 60 fps with the existing frame-by-frame recorder.
4. Build the scenes in Remotion (new project in `video/film2/`, v1 stays untouched), with a placeholder voice for timing.
5. Drop in Mithilesh's narration, re-sync, add music and sound, render on the RTX GPU, master to -14 LUFS.
6. Review rounds, then upload and swap the Devpost link.
