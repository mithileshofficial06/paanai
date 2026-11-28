# Release and submission checklist

Reddit Game of the Day Hackathon. Deadline: **8 Dec 2026, 6 pm PST**.

## Rules that must hold

- Do not run `devvit publish` or `npm run launch:AFTER-DEC-9-ONLY` before 9 Dec 2026.
- `devvit upload` and `devvit playtest` are fine at any time.
- Stop any running playtest before editing code.

## Before every upload

- [ ] `npm run test:types`
- [ ] `npm run lint`
- [ ] `npm test`
- [ ] Harness running, then `node tools/e2e.mjs` passes
- [ ] `npm run build` and check that `dist/client/boot.js` and the 12 voice clips are present
- [ ] `npm run deploy` (runs the checks again, then `devvit upload`)

## Checks on Reddit

- [ ] The feed card loads in the feed and opens the studio on tap
- [ ] First visit: starter pot, tutorial with voice, today's pot, 10-second test firing, reveal
- [ ] Daily throw is scored and shows on the leaderboard
- [ ] Paint, kiln, My pots, Showcase, rate and like (from a second account), Share on Reddit
- [ ] Mod menu: post today, run the kiln, stats
- [ ] A real phone in the Reddit app (touch drags, layout at 360 px, speed)
- [ ] After 00:00 UTC: exactly one new daily post, the kiln fires, the Kiln Report comment appears

## Devpost submission

- [ ] Tagline, thumbnail (`submission/thumbnail.jpg`), About text (`submission/devpost-writeup.md`)
- [ ] Built-with tags, subreddit link, GitHub link, app page link, test post link
- [ ] Gallery images
- [ ] Demo video link
- [ ] Reddit username
- [ ] Developer survey (draft in `submission/developer-survey.md`) for the Feedback Award
- [ ] Terms ticked and Submit pressed before the deadline

## On or after 9 Dec

- [ ] `npm run launch:AFTER-DEC-9-ONLY`
- [ ] Install on the public subreddit and pin the How to play post
