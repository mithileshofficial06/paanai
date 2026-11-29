# Paanai: build progress

> Read this file first on every run. Resume from **Next action**. Update it after every step.

## Status

- **Current milestone (2026-11-29):** game FEATURE-COMPLETE and live on r/paanai_game_dev as v0.0.1.84 (one-gesture shaping). Last checks: unit 61/61, e2e 22/22, tsc, lint, build. Demo film on YouTube (Unlisted): https://youtu.be/UjBmOuQnTnU. Devpost draft 1305518 filled except the video link, NOT submitted. Watchdog task disabled. No code changes since 2026-11-18.
- **Deadline:** 8 Dec 2026, 6 pm PST. Never `devvit publish` / `launch:AFTER-DEC-9-ONLY` before 9 Dec.
- **Next action (all Mithilesh's unless noted):**
  1. Add the YouTube link to the Devpost draft.
  2. Real phone test in the Reddit app.
  3. Overnight check after 00:00 UTC (one daily post, kiln fires, reveal works).
  4. Developer survey (draft: `submission/developer-survey.md`, form https://forms.gle/dW45UgK6SctevE756).
  5. Seed players in the subreddit for judging.
  6. Change the alt account password.
  7. Tick the terms and submit Devpost before 8 Dec.
  8. Optional: record own narration (`video/film/narration.json`); Claude re-renders the film and swaps the YouTube link.
  9. Publish only on or after 9 Dec.
- **2026-11-15 status:** Cuts done (commissions list, ghost replay, glaze step: the kiln glazes pots itself). New: Showcase (put on show, 1-5 star ratings, likes, Top rated), My pots, Share on Reddit on every pot, level pots kept. Nav: Levels, Daily, Showcase, Studio (Kiln/My pots/Codex). UI A1-C13 done: focused wheel HUD, lighter sealed boxes, 3 fonts, header fix, loader rebuilt (canvas throw animation, no overlap), studio bench/bowl/sponge/shelves behind the wheel + camera sway, kiln scene, codex hints, showcase empty state, staggered transitions, haptics, pot spinner, undo-to-safe after collapse. 57 tests, e2e 21/21. Waiting on Mithilesh's review.
- **2026-11-14 Reddit playtest (r/paanai_game_dev):** runs inside Reddit. Fixed: loader stuck at 0% (Reddit CSP blocks inline scripts → public/boot.js), Share on Reddit 500 (needs permissions.reddit.asUser; app-account fallback added; caption no longer doubled), 13px overflow on 360px phones (pot action buttons), top bar see-through, levels map 13→~45 fps at 4x CPU (dropped 500 ember particles + looping lock/frame animations), stale copy (glaze/shelf). Verified in Reddit: first-visit kiln, tutorial, level throw, daily throw+score, paint, fire, My pots, Put on show, Showcase, Share comment (as user, with image + flair), Codex, leaderboard, features, mod menu (run kiln, stats), touch drags. Checks: 57 tests, e2e 21/21, lint/tsc clean. Second account (alt u/Own_Performer_5212, approved member of the private test sub): first-visit kiln OK, rated 4 stars + liked Mithilesh's pot, owner view shows 4.0 / 1 rating / 1 like and no stars on own pot. Still to verify: real kiln reveal after 00:00 UTC, a real phone in the Reddit app.
- **2026-11-29 film v2 "Fired Together" (`video/film2/`):** two cuts of a new 2:15 demo film from shared scenes, timed by the narration: riso print (`video/out/Paanai_Film_Riso.mp4`, chosen) and terracotta and kolam (`video/out/Paanai_Film_Terra.mp4`). Placeholder narration (edge-tts Andrew) until Mithilesh records `video/film2/narration.json` lines; then put mp3s in `video/public/film2/vo/`, update `video/film2/vo.json` timings, re-render (see `video/film2/CREDITS.md`). Opening uses two CC BY-SA 4.0 Wikimedia clips (Mithilesh OK with share-alike); credits in `video/film2/YOUTUBE.md`. GPU: render browser set to the RTX GPU; final encode NVENC via Remotion's bundled ffmpeg (driver 591.97 is too old for newer ffmpeg NVENC). Not uploaded.
- **2026-11-29 docs:** `docs/` (GAME_DESIGN, ARCHITECTURE, API, DATA, MODERATION, DEVELOPMENT, RELEASE checklist, index) + CHANGELOG.md, linked from the README; README badge now 22 e2e, audio line mentions the recorded tutorial voice.
- **2026-11-21 film on YouTube (Unlisted):** https://youtu.be/UjBmOuQnTnU ("Paanai: a daily 3D pottery game on Reddit", channel Mithilesh K S, placeholder AI narration). Still to do: add the link to the Devpost draft (Mithilesh). If he records his own narration, re-render and upload a new version, then swap the link.
- **2026-11-18 new demo film:** `video/film/` (Remotion, separate from the old `video/src`). 2 min 56 s, 1920x1080 at 60 fps, 10 scenes with pot-shaped iris, clay smear, sweep, flash and blinds transitions; 3D wheel shots captured frame by frame on a virtual clock (`film/tools/vrec.mjs`), phone shots of the current game (one gesture, 10 s firing), kinetic type synced to the narration word timings, captions, chapter tags, ducked music. Narration is a placeholder AI voice (edge-tts, Andrew) until Mithilesh records his own (script `video/film/narration.json`). Final file `video/out/Paanai_Demo_Film.mp4` (185 MB, -14 LUFS, TV colour range; not in git). Not yet uploaded to YouTube or linked on Devpost. Steps and credits: `video/film/CREDITS.md`.
- **2026-11-15 one gesture, no mode buttons (v0.0.1.84, verified on Reddit):** removed the Hands / Push / Thin bar (Gemini + a friend's feedback). Hands is the only mode: drag up pulls (thins as it rises), sideways pushes. tools/check-single-gesture.ts: 136/136 (tutorial + 100 levels + 35 vessels) finishable; no Master throw thins in place; 46 have one slanted push that is done as short sideways strokes and still match 98-100% (pass marks 73-82%, every vessel's bar beaten). Tutorial step 2 is now 'Shaping' with Mithilesh's re-recorded lines 04-06 (voice/raw/04-06.mp3 override; process.py supports that). e2e 22/22 (new step: no mode buttons; collapse now by over-pulling), unit 61/61, tsc, lint, build. New stills, README screenshots + throw.gif (video/capture/throw_gif.mjs), How to play slides. tools/shoot-levels.mjs updated. Pinned How to play post replaced with the new slides (new t3_1xwsgsk pinned, old 1xwq3h4 deleted); Devpost draft gallery slides 1-5 replaced (still DRAFT). Demo video still shows the old button bar and 1m 27s firing (not re-recorded, by request).
- **2026-11-15 full test pass (all green):** e2e 21/21 with no page, console or API errors (updated for the 4-step tour: checks 12/12 voice clips load, the last step's 'Start playing' goes straight to today's pot; and for the real 10 s firing: temperature climbs, pot ready ~9.6 s after firing, no day skip). Unit 61/61, tsc, lint, build (boot.js + 12 voice clips in dist), 35 commissions valid. Live version v0.0.1.82 matches this code. Left: overnight check at 00:00 UTC (one Day 5 post, kiln fires), Mithilesh's phone check, survey, video link, Devpost submit.
- **2026-11-15 loader outage + tutorial voice:** v0.0.1.65-77 were stuck at 'Wedging the clay 0%': the playtest watcher's rebuilds dropped public/boot.js from dist/client (Reddit then served a text 404). Fixed in v0.0.1.79 (fresh playtest), and vite.config.ts now copies public/ after every client build (tested: deleted boot.js, watch rebuild restored it). Never leave `devvit playtest` running while editing; stop it after 'Playtest ready'. Tutorial voice: desktop Chrome voice was cut off mid-sentence (fallback timer too short); Android webviews often have no speech voices. Now Tour plays recorded clips (public/voice/tour-NN.mp3 via Web Audio, sfx.playClip) and falls back to speechSynthesis with a longer timer. Mithilesh records the 18 lines himself: script voice/RECORDING-SCRIPT.md, raw files go in voice/raw/ (gitignored), then `python tools/voice/process.py`. Also fixed: two tour steps highlighted the wrong bottom tab since Home was added. Test tests/unit/narration.test.ts keeps NARRATION in sync with Tour.tsx text. Recordings in (Windows 'Standard recording 11-28'), processed to 12 clips (874 KB, hiss down ~6 dB, -16 LUFS); Windows speech recognition matched every clip it recognised to the right line. Practice step 5 ('Your turn') removed at Mithilesh's request: the tour is 4 steps, then 'Now it is your turn' goes straight to play. Live as v0.0.1.82, verified on Reddit: all 12 clips 200, played in order, no TTS fallback, ends on the next level. 61 tests, tsc, lint clean.
- **2026-11-15 Devpost draft (NOT submitted):** project 'Paanai' (id 1305518) on Mithilesh's Devpost account, now username mithileshofficial06 (old second account renamed mithileshofficial06-old). Steps 1-4 filled: tagline, thumbnail (submission/thumbnail.jpg), About text (submission/devpost-writeup.md), built-with tags, links (sub + GitHub), 7 gallery images, Reddit username, app page developers.reddit.com/apps/paanai-game, test post 1xwh4gv, not a port, opted into Feedback Awards. Missing: video link. Mithilesh ticks the terms and presses Submit himself. Survey answers drafted in submission/developer-survey.md (form https://forms.gle/dW45UgK6SctevE756); ratings, "how did you hear", feedback-session answers are his. Fixed (v0.0.1.77): two 'Day 4 · Paanai' posts were made 0.25 s apart at 00:00 UTC because daily-rollover and kiln-report both called ensureDaily(date, true) at once. Now a SET NX post lock lets one caller post while others wait, and kiln-report only comments (waits for the post). New test fires all four callers at once (old code made 4 posts). Extra post 1xwh4gv removed; Devpost test link now 1xwh4h6. 60 tests, tsc, lint clean.
- **2026-11-15 10-second test firing (live as v0.0.1.64 on r/paanai_game_dev, commit d6614a4):** QUICK_FIRE_MS moved to `shared/core/fire.ts` and cut 90 s -> 10 s. Kiln screen firing show while it runs: 'Test firing your first pot', seconds countdown, temperature 20 -> 1,240 C (ease-out), heat bar, brighter glow, 26 fast embers; ticks every 100 ms; reloads the moment it is due. Toast 'Test firing your first pot... ready in 10 seconds.' Updated: welcome + How to play text, README (text + all 9 screenshots, now with the Home tab), How to play slides (sources in `brand/howto/src/`: slide-*.html, render.mjs, post.md), pinned post replaced (old t3_1xwbv12 deleted, new t3_1xwq3h4 pinned). Screens come from `video/capture/stills.mjs` + `readme_media.py`. Only tsc + kiln tests run so far; full test pass still to do. NOT updated (Mithilesh said no video for now): the demo video still shows the old '1m 27s' kiln countdown; shoot.mjs is ready to re-record c06 (full 10 s firing) if wanted. Not verified on Reddit with a brand-new account (both of Mithilesh's accounts already used their first-pot firing).
- **2026-11-15 demo video:** `video/` (Remotion). 57.7 s, 1920x1080, real gameplay at native pixels (430x932 phone; CDP screencast cannot exceed CSS px). Throw shot uses dev-only `stage.autoplay(masterLog)` (window.__paanaiVideo in harness, stripped from builds). Music 'Travel Vibes' by Universfield + Pixabay foley (see video/CREDITS.md). Output video/out/paanai-demo.mp4 (not in git). Rebuild steps in video/CREDITS.md.
- **2026-11-14 feed card v2 (from review feedback):** finger touch point with ripple and 'Drag up' / 'Paint' labels; bright gold dashed target with 'Target shape' label; new Paint step (blue and gold bands) so the loop is 1 Shape, 2 Paint, 3 Fire (with the sub); numbered steps, not tab-like pills. Copy: 'Daily 3D pottery game · Day N', 'Throw today's vessel', 'Score to beat 87' (kept as score, not 'match %', because the bar is a total score), 'Top today: N', CTA 'Shape today's pot' with play icon, sub 'About a minute at the wheel. Every pot in the sub fires together at midnight UTC.' Tapping the wheel area also opens the game.
- **2026-11-14 feed card redesign (splash):** 10 s SVG loop tells the game: lump on a spinning wheel, glowing fingertip pulls it up to today's dashed target outline with a rising Match %, kiln flare and embers, pot comes out glazed (glaze rotates per loop) with a 'new in the Codex' chip; Throw/Fire/Reveal step chips. Panel: live 'potters today' pill with pulsing dot, kiln countdown pill, shimmering title, Beat count-up, leader line, CTA with shine sweep and pulse (gold when pots are ready). Reduced motion shows a still glazed pot. Splash JS about 6 KB gz.
- **2026-11-14 home screen:** new `home` route (screens/Home.tsx): today's commission card with Throw button and your score, kiln card (countdown or 'N pots ready to open'), six tiles (Levels, Showcase, Codex, Leaderboard, Challenge, How to play). Returning players boot to home; Home is the first bottom tab; tapping the Paanai name goes home (disabled during the first run). e2e checks home after reload.
- **2026-11-14 first run (simple first visit):** until a player opens their first fired pot (user field `graduated`, or 3+ throws for older accounts), the studio shows only the daily loop: no bottom tabs, no rank chip, result screen shows only 'Paint it and fire it', kiln has no room tabs, leaving the wheel goes to the kiln. Opening the first pot shows 'The whole studio is open' (Showcase, Levels, Codex) and the tabs appear with 'New' badges. More menu has 'Show the whole studio' as an escape. README redone with banner, badges, GIF, screenshots, no emojis. Checks: 59 tests, e2e 21/21 (reordered: daily first, then levels), lint/tsc/build clean.
- **2026-11-14 pre-public fixes (v0.0.1.44 on r/paanai_game_dev):** first kiln pot per player gets a 90 s test firing (verified in Reddit: alt's pot fired and revealed Cobalt Blue); after tutorial/Skip, first-timers go to today's commission; commissions open to anyone by default (setting adds 'Anyone'); Done glows and reads 'Done, it passes' at the bar; share fallback comment names the player + friendly error; feed label 'Paint and fire it'; Devvit 0.15.3; README rewritten. Checks: 58 tests, e2e 21/21, lint/tsc clean. Playtest now runs from Claude's background shell (restarted after the Devvit update). Still to do: public demo subreddit (needs Mithilesh's OK), phone test, overnight kiln check after 00:00 UTC, video, survey, Devpost.
- **2026-11-14 status:** game features done (levels 1-100, tutorial, daily, glaze/kiln, decorating; 61b02d8, 53 tests, e2e 21/21). Waiting on Mithilesh's list of features to cut/simplify. Then: real Reddit playtest, phone test, polish leftovers, seed subreddit, Devpost write-up + video (deadline 8 Dec 6pm PST). Publish only after 9 Dec.
- **Last updated:** 2026-11-29

## USAGE RULES (Mithilesh, 2026-11-12, after the 5-hour window hit 79% in about an hour)

- Two max-effort subagents running in parallel with screenshot loops burned the session window. From now on:
  - at most ONE subagent at a time;
  - visual/3D work at effort **high** (not max), simple work at **medium**; never max;
  - at most 3 screenshot review rounds per task; screenshots at 1x device scale;
  - prefer doing small things in the main session instead of spawning agents.

## REALISM SPEC (Mithilesh, 2026-11-12 07:40: "make the 3D and shaping look more realistic; people should feel like they are actually doing it")

This is the top priority of step 1. The throw must look and feel like real wheel throwing, not a 3D toy. Build the core feel first, check it in 3 screenshot rounds max, then add the rest.

Feel (input), highest priority:
- **Pulling up = an upward drag along the wall** (like a real potter's pull). Default "hands" mode infers the gesture by angle: mostly upward along the wall after opening = THIN (pull), mostly sideways = PUSH. Push/Thin tool buttons stay as overrides. dr comes from finger speed.
- **Resistance and momentum:** the clay lags the finger slightly (spring-damper on the displayed contact point, One-Euro on input); a resting finger does nothing; fast jerks are clamped. Wheel speed ramps up while touching and coasts down after.
- **Water / dryness (client-side, deterministic-safe):** clay slowly dries during a throw; dry clay scales the recorded dr down (more resistance) and loses its sheen. An "Add water" button (or a two-finger tap) re-wets it with a splash, sheen and sound. Scaling happens BEFORE recording, so replay stays exact.
- **Centering intro (cosmetic, about 2 s, skippable):** the lump starts slightly off-centre and wobbling; pressing and holding centres it (wobble decays, a "centred" chime). It doesn't touch the profile.
- **Haptics:** `navigator.vibrate` pulses scaled to pressure and speed while shaping (guarded); a stronger pulse at the unsafe threshold.
- **Sound:** use `app/audio.ts`: `wheel(speed)` continuously, `squelch(intensity)` on movement, `thump()` on open, `flop()` on slump, plus a water splash.

Look:
- **Wet clay:** a darker wet-stoneware colour with a glossy slip film; moving specular highlights as it spins; grog speckles and slurry streaks that visibly ROTATE so the spin is readable; subtle subsurface warmth; wet patches darker where touched.
- **Throwing rings you made:** a cosmetic per-display-ring "ridge" buffer deepened where the finger passed and slowly relaxed; rendered as spiral ridges in the normal map. Your marks should stay on the pot.
- **Contact:** a visible fingertip (or rib/sponge tool) at the contact point pressing into the clay, a small slurry lip building above it, slip droplets/spray particles flung outward at speed, water drips running down the wall.
- **Wheel and studio:** a wet cast-metal wheel head with a slurry ring, a splash pan with slip, a water bowl and sponge as props, a soft contact shadow, window key light plus warm fill plus a red brand rim light, a gentle camera sway, background depth of field (cheap), and an ember glow.
- **Physics read:** wobble is a real off-axis precession with a growing amplitude; slump is an animated sag where the rim folds and the walls bulge, then settle.
- **Performance stays:** 60 fps target on a mid-range Android, adaptive DPR, everything cosmetic on the client only. The core (`src/shared/core`) never changes for looks.

## 3D stage spec (for step 1)

`src/client/three/throwStage.ts` must export `createThrowStage(opts): ThrowStage` with:
`setTool('push'|'thin')`, `open()`, `undo(): boolean`, `reset()`, `finish(): StrokeLog`, `getProfile(): Profile`, `setInputEnabled(on)`, `setPaused(p)`, `setTarget(profile|null)`, `renderThumbnail(profile, size): Promise<string>` (PNG data URL), `dispose()`; options `{ canvas, target?, reducedMotion?, onChange?(ThrowState) (<=10 Hz), onEvent?('opened'|'wobble-start'|'slumped'|'stroke-start'|'stroke-end'|'limit') }`; `ThrowState = { heightMm, capacityMl, minWallMm, maxDiameterMm, opened, unsafe, wobble, slumped, strokes, ticks, secondsLeft, matchPreview }`.
Determinism contract: fixed 30 Hz sim via accumulator; every tick `recorder.record(inputOrNull)` then `step()` or `idle()` exactly like `replay()`; `recorder.endStroke()` on pointer up; stop at `recorder.full`. Input: vertical finger position -> ring (0..47 over the pot's on-screen height); Push tool = horizontal drag (toward axis narrows, away widens), dr clamped -64..63, One-Euro filtered, dead zone; Thin tool = drag along the wall thins it; tap on the lump top (or `open()`) opens. `touch-action: none` only on this canvas. Visual bar: realistic wet clay with throwing rings and sheen, metal wheel head + splash pan, dark studio with red rim light and ember glow, target outline glow, wobble shake, cosmetic slump droop.

## Content task (for step 5)

Expand `OFFICIAL` in `src/shared/content/commissions.ts` from 6 to 35 (keep the first 6 unchanged). Each: unique id, real symmetric historical vessel (no handles/spouts), origin, factual note <= 110 chars, 0-2 constraints; the Master's own pot must not slump, must have no kiln defects and must pass its own constraints (check with `npx tsx tools/try-recipes.ts`). Add `tests/unit/commissions.test.ts` asserting those plus variety (no two silhouettes with silhouetteMatch >= 92). Tuning notes: 4-5 pulls of dr 8 give 150-195 mm pots with 6-8 mm walls; a 6th pass slumps; big outward pushes (dr > ~14 mid-height on thin walls) cause kiln-slump.

## Done

- Template cloned from github.com/reddit/devvit-template-threejs (Devvit Web 0.15.2, three 0.187, Hono 4.13, Vite 8, TS 6). Fresh git repo.
- Deterministic core (`src/shared/core`): profile, shape (push/thin/open, clay conservation, wobble -> slump), stroke codec + recorder with undo, survival (kiln defects), score (IoU match, evenness, constraints, efficiency, stars). Property + unit tests.
- Content: 6 official commissions as scripted Master throws (`src/shared/content`), tuned with `npx tsx tools/try-recipes.ts`; each passes its own constraints and survives the kiln.
- Server (`src/server`): Platform interface (`platform/devvit.ts` real, `platform/memory.ts` harness/tests), keys, daily (calendar, atmosphere, idempotent rollover + post), commissions, throws (server replay scoring, ranked/practice, idempotency, rate limit, logged-out), leaderboard, users (ranks, streak, flair), routes `/api/today|throw|leaderboard|commission/:id|me/hints`, `/internal/cron/daily-rollover`, menu, install trigger.
- Local harness: `npm run harness` -> http://127.0.0.1:5173 (Vite dev server running the REAL server routes on the in-memory platform; `?user=alice`, `?user=anon`; `/__harness/advance-day`, `/__harness/state`, `/__harness/reset`).
- `devvit.json`: entries `default` (splash.html, tall) + `studio` (studio.html); permissions redis/media/journeys/reddit(scope user); daily-rollover cron; settings minRankToCommission, journeymanPoints (default 3), reportsToHide.
- Tests: 24 passing (`npx vitest run`). Server typecheck clean.

- Kiln + glazes: `glazes.ts` (8 glazes, 3 applications, 24 effects, shape facts; all 24 proven reachable), `fire.ts`; server kiln (glaze -> queue -> 00:00 UTC; batch + fire-on-read identical; Codex first-discoverer transaction; Kiln Report comment), Shelf (Pot of the Week), likes, reports auto-hide, delete, share-as-user, starter pot.
- Player commissions (Beat the Commissioner): rank-gated, 1/day, word-list titles, constraints derived from the maker's own pot (always solvable), posted as user; ghost log served; patron points; mod remove.
- Fair bar: `barFor()` = commissioner's real evenness/constraints/efficiency with shape match fixed at 85% (a pot matches itself 100%, so the raw self-score ~96 was unbeatable). Official bars ~85-88.
- Journeys telemetry (Hono port of the analytics router, Devvit build only) + client wrapper.
- Client infra: `app/api.ts`, `app/audio.ts` (procedural Web Audio SFX, no files), `app/glazeLook.ts`, `app/silhouette.ts`, `app/journeys.ts`; inline splash (`splash.html/ts/css`, no three.js) screenshot-verified; studio `store.ts` + `controller.ts`, `studio.html`, `studio/main.tsx`.
- Tests: 36 passing.

## In flight (subagents)

- None. All three helpers were stopped at 07:15 IST to save usage; their partial work is committed as WIP (commit dcfdb1f).

## Needs Mithilesh

- **Watchdog: INSTALLED 2026-11-12 07:22 IST.** Windows task "Paanai Build Watchdog" runs `tools/watchdog/watchdog.ps1` hourly from 10:55 IST. If nothing has been committed for 75+ minutes and PROGRESS.md has no line starting with the finished marker (see watchdog.ps1), it starts a headless Claude run (opus, effort high, `--permission-mode auto`) that resumes from this file. Logs: `.paanai/watchdog-<date>.log`. Remove with `Unregister-ScheduledTask 'Paanai Build Watchdog' -Confirm:$false`.
- Devvit login: done (u/mithileshofficial06).
- **Finish the Reddit developer account setup** at https://developers.reddit.com/create-account?cli=true (playtest stops at this prompt). Then run `npm run dev` in the project folder.

## Known issues

- (none yet)

## Decisions log

- 2026-11-12: UI = Preact + @preact/signals (build guide §6.6), single `studio` expanded entry + `default` inline splash.
- 2026-11-12: Gestures = horizontal drag pushes clay in/out at that height with smooth falloff; fixed clay volume auto-adjusts height; separate "Thin walls" tool; tap centre to open; wobble then slump; undo.
- 2026-11-12: Kiln atmosphere is shown before glazing.
- 2026-11-12: Practice throws can be glazed and fired but are not ranked; one ranked throw per commission.
- 2026-11-12: Copy says "the next kiln", not "tonight".
- 2026-11-12: Journeyman gate for commissioning is a subreddit setting with low default thresholds.
- 2026-11-12: Dark (black-red) theme is forced everywhere (`data-theme="dark"`); the light tokens exist but are unused. Mithilesh asked for black-red glass.
- 2026-11-12: Bar to beat = `barFor()` (85% assumed shape match), not the raw self-score.
- 2026-11-12: Audio is synthesised (Web Audio), so no licensing or download weight.
- 2026-11-12: Kiln atmosphere for a date = hash of the date (shown before glazing); the kiln for date D fires at 00:00 UTC on D+1.
- 2026-11-12: Rank points = ranked throws + stars + fired pots + 5 x Codex discoveries. Journeyman at 3 (setting), Artisan 30, Master Potter 100.
- 2026-11-12: Devvit `reddit.scope: "user"` is how apps post as the user (`asUser` is unused per the schema).

---

## The brief (verbatim from Mithilesh, 2026-11-12)

Build the Paanai Reddit daily game autonomously. Do not wait for Mithilesh or ask questions; make sensible decisions and record them.

**Sources** (read first, every time you resume):
- `D:\Projects\3-Ideas-and-Research\reddit-daily-games\Paanai_Project_Report_v1.md` (what/why)
- `D:\Projects\3-Ideas-and-Research\reddit-daily-games\Paanai_Build_Guide_v1.md` (how; it wins over the report on conflicts)
- this file

**Rules:** commit after every meaningful step. NEVER push. NEVER run `devvit publish` or any launch/publish script (the launch script is renamed `launch:AFTER-DEC-9-ONLY`). `devvit upload` and `devvit playtest` are OK. If a real-Reddit step can't be done, test locally with mocks and list it under "Needs Mithilesh".

**Visual direction** (overrides the report's terracotta UI):
- Very polished, modern UI: deep black to red gradient background, glassmorphism panels (frosted blur, subtle borders, soft red glow), refined typography (bundled woff2: Fraunces display + Atkinson Hyperlegible or Inter for UI), no emojis, no generic component-library look, light/dark consideration, 44px touch targets, 16px+ text, reduced-motion support.
- Clay and glazes stay realistic ceramic colours. High-quality realistic 3D in three.js: wheel, pot, kiln, studio; PBR materials, environment lighting, CC0 textures/HDRIs (e.g. Poly Haven) downloaded and bundled locally (client cannot make external requests). Smooth animations, satisfying kiln reveal.
- Clear explanation: animated "How to play" onboarding, 3 contextual first-throw hints, a "What's in Paanai" features screen (Commissions, Kiln, Glaze Codex, Shelf, Beat the Commissioner), clear labels everywhere.

**Build order** (finish and commit each before the next):
1. Setup + safety rails + repo CLAUDE.md (guide §17) + shared core shaping with tests + wheel/pot rendering with input + local dev harness page with mocked API.
2. Scoring, server replay, /api/today, daily rollover job, inline splash, result card, onboarding/hints.
3. Glaze picker, fire() + 24-effect table, kiln queue/batch + fire-on-read, kiln reveal scene, Shelf, share-to-comments, report/hide.
4. Commissions + validation + ghost replay, patron points/badges, Codex + Kiln Report, flair ranks, logged-out play, Journeys events.
5. 35 commissions content, glaze balance simulation, art/audio polish (placeholder or CC0 audio with CREDITS.md), performance budgets, accessibility, mod tools, judge-facing README.md.

**Model / effort delegation** (explicitly requested by Mithilesh):
- Complex work stays in the main session: deterministic core, architecture, server logic, integration, debugging.
- Simpler tasks (setup chores, content data, README, simple screens, routine tests/fixes) go to Agent subagents with model "opus" and effort "medium".
- 3D assets, materials, shaders, glass UI styling, kiln reveal and visual polish go to Agent subagents with model "opus" and effort "max".
- Give subagents precise file paths and specs; review and verify their output before committing.

**Quality:** run typecheck, lint, tests and build after each milestone; fix failures before moving on. Render screens in a local browser (Playwright; the laptop has a dedicated RTX GPU, use it) and look at screenshots; iterate until it looks premium.

**Pacing:** after each step, continue. If a usage limit or error stops the run, the next run reads this file and continues from **Next action**. Stop only when all 5 milestones are done, then write a final summary at the top of this file.

- To mark the build finished for the watchdog, add a line containing exactly BUILD-COMPLETE-MARKER at the very end of this file.

## 2026-11-13: Levels 1-100 and the tutorial
- `src/shared/content/levels.ts`: 100 deterministic levels (cylinders -> one to four shape features -> rules; every 10th is a Master vessel). Clearing = shape match >= the level's pass mark (30% -> 60% of the gap between the untouched lump and 100) and every rule met. Stars by how much of the remaining gap is closed.
- Server: `GET /api/levels`, `POST /api/level/throw` (replayed and scored on the server, locked levels refused), `POST /api/tutorial/done`; progress in `p:levels:<user>`. Logged-out progress lives in localStorage.
- Client: Levels tab (sealed boxes: blurred pot, iron straps, padlock, embers), level result with "Box N unsealed", tutorial = 4 narrated steps + hands-on step 5 checklist -> "Enter level 1". Commissions moved into More; Wheel tab renamed Daily.
- Typecheck is `npx tsc -b` (plain `tsc -p .` checks nothing: the root tsconfig only has references).
