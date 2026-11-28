# Paanai: hackathon fit and winning odds (15 Nov 2026)

Reddit's Game of the Day Hackathon. Deadline 8 Dec 2026, 6pm PST. 1,020 registered participants, which usually means 400–600 real submissions.

## Prizes ($35,000)

| Prize | Amount | Winners | Paanai eligible? |
| --- | --- | --- | --- |
| Best Daily Game | $15,000 | 1 | Yes |
| Best Ported Daily Game | $6,000 | 1 | No. Paanai is new, not a port of an existing app |
| Honorable Mentions | $1,000 | 10 | Yes |
| Devvit Helper Award | $500 | 6 | Only by helping other developers on r/Devvit or Discord, not through the game |
| Feedback Award | $200 | 5 | Yes, by filling in Reddit's developer survey |

Judging: a Reddit panel scores four equal criteria: Delightful UX, Polish, Reddit-y, and Daily Content. Judges score **only from the demo post**, so anything they can't see in one visit doesn't count.

## Overall rating: 7.5 / 10

| Criterion | Score | Why |
| --- | --- | --- |
| Delightful UX | 7 | Strong look and feel, but a lot of parts (levels, daily, paint, kiln, showcase, codex). You felt it was over-stuffed; judges may too. Ties are broken on UX first. |
| Polish | 8 (could drop to 5) | Tested, budgeted, accessible, consistent. **But it has never run inside Reddit.** A blank 3D canvas or slow phone performance in the Reddit app would wreck this score. |
| Reddit-y | 8 | The Showcase with ratings, pots posted as comments, flair ranks, player challenges as Reddit posts, and the morning Kiln Report comment are all community features, not bolted on. |
| Daily Content | 8 | A real historical vessel every day plus a shared overnight kiln is a strong reason to come back. The 100 levels are good content, but they can make it read as a "level game" rather than a daily one. |

## Probability of winning (my estimate, not a measurement)

Base rates from 1,225 earlier Reddit hackathon entries: 2.3% of entries won anything. Entries with 5 or more of the "winner traits" won about 15%. Paanai now has 7 of the 8: tutorial, share, flair, 3D, beat-the-score, Journeys analytics, hand-made art. Player-made content is a near-eighth.

| Outcome | If submitted as it is today | If the top 4 fixes below are done |
| --- | --- | --- |
| $15,000 Best Daily Game | 3–5% | 6–10% |
| A $1,000 Honorable Mention (and not the grand prize) | 12–18% | 20–30% |
| Any game prize | 15–22% | 26–38% |
| $200 Feedback Award | 2–5% (needs a thoughtful survey answer) | same |
| $500 Helper Award | 0% unless you actively answer people on r/Devvit or Discord | could reach 10–25% with a few weeks of real help |

**Expected cash** (probability times amount), with the fixes: about $900–$1,300.
**Most likely result:** no prize. Even a strong entry loses more often than not in a field this large judged on taste.
**Realistic win, if one comes:** $1,000 (Honorable Mention).
**Best case:** $15,000 + $200 Feedback + $500 Helper = **$15,700**. Ported isn't available, and one game can't take both the grand prize and an honorable mention.

## Strengths

1. **Novel on Reddit.** 0 pottery games in about 2,400 past Reddit hackathon entries. Judges reward "I haven't seen this before".
2. **Daily ritual with a delayed payoff.** Throw today, open the kiln tomorrow. It's a real reason to come back, and the kiln is shared by everyone.
3. **Community built in.** Showcase ratings, shared comments, flair, player challenges, a Codex where the first discoverer gets their name on it.
4. **Server-checked scores.** Every throw is replayed on the server, so leaderboards can't be faked. Judges who poke at it will notice.
5. **Looks premium.** 3D wheel, studio props, a kiln scene, a new loading animation. Most entries are 2D Phaser or simple boards.

## Weaknesses, ranked by severity

1. **Critical: never run inside Reddit.** Every test so far is in a browser harness. Inside Reddit's app webview, three.js, sound, fonts, pointer handling and media upload can all behave differently. Fix: run `npm run dev` on a test subreddit this week, then test on an Android phone and an iPhone in the Reddit app.
2. **High: judges may never see the kiln reveal.** It fires at 00:00 UTC, and judges score in one visit. Fix: the demo subreddit must already have fired pots waiting to open, a full Showcase, and a "first visit" kiln reveal (the starter pot exists; make sure it's the first thing a judge sees).
3. **High: too many systems for a judge's 3 minutes.** Levels, daily, paint, kiln, showcase, codex, challenges, leaderboard. Fix: a judge should hit throw → score → paint → kiln within 90 seconds. Consider hiding Codex and Challenges until a player's second day.
4. **Medium: phone performance.** A 231 KB (gzip) bundle with WebGL on a mid-range Android inside the Reddit app is the riskiest path. Fix: measure frame rate on a real phone and add a lower-quality mode if needed.
5. **Medium: the 3-minute throw.** Long for a judge. Most will press Done early with a bad score. The coach helps; consider a shorter first throw.
6. **Medium: "level game" versus "daily game".** 100 levels are generous, but the prize is for a *daily* game. Fix: in the Devpost write-up and the demo post, lead with the daily commission and the overnight kiln, with levels as practice.
7. **Low: prior art outside Reddit.** Pottery Master (CrazyGames) and similar match-the-outline games exist. Fix: never describe it as "a pottery wheel game"; lead with "one real historical vessel a day, fired overnight in a kiln shared by the whole subreddit".
8. **Low: subjective panel.** Taste decides between good entries. Nothing to fix; a strong video and a clean demo post reduce the variance.

## Top fixes that move the odds most

1. Run it inside Reddit and on real phones, and fix whatever breaks. This is the single biggest lever.
2. Seed the demo subreddit: fired pots ready to open, 15–30 pots on show with ratings, a Kiln Report comment, a couple of player challenge posts. Public, under 200 members.
3. Shorten the first-visit path for judges: a 90-second route from opening the post to seeing a fired pot.
4. A 60–90 second video and a Devpost write-up that leads with the daily ritual and the shared kiln. No mention of AI tools (entries that mentioned them won less often).
5. Fill in the developer survey (Feedback Award), and answer a few questions on r/Devvit or Discord over the next 3 weeks (Helper Award).

## Verdict

Paanai fits the hackathon well: it's novel on Reddit, it's built around a daily ritual, and the community features are real. It's above the typical entry, and probably in the top 10% on looks. But there are about 500 entries and only 11 game prizes, so the honest expectation is a 1-in-4 to 1-in-3 chance of some prize **if** the Reddit-run, demo-seeding and simplification fixes are done, and a small chance of the $15,000. Submit it. The work left is mostly testing and presentation, not new features.
