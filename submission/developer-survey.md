# Reddit Game of the Day: developer survey (draft answers)

Form: https://forms.gle/dW45UgK6SctevE756
Rule: you must have started a project on Devpost first. Answers must be specific and actionable to count for the Most Valuable Feedback award.
The star ratings are yours to choose. The numbers below are only suggestions based on how the build went.

---

**How likely are you to recommend Reddit's Developer Platform to another dev? (1-10)**
Suggested: 8

**Why or why not?**
Devvit Web let me ship a full 3D game (three.js) inside a Reddit post, with a server, Redis and scheduled jobs, without running any infrastructure myself. Reddit identity, flair and comments are right there, which made the community features easy. It is not a 10 because the local loop is rough: there is no official local runtime for the server, Redis and the scheduler, so I had to write my own in-memory copy of the platform to test my game, and several errors only showed up after uploading.

**If we ran another hackathon, what would you like the category to be?**
Asynchronous multiplayer: games where the whole subreddit plays one shared thing across a day or a week (a shared kiln, a shared map, a shared story), not just a shared leaderboard.

**How did you hear about the hackathon?**
(Your answer)

---

## Developer experience

**Satisfaction (1-5)**
Suggested: 4

**Why did you choose this rating?**
Good: Devvit Web with a normal Vite build, Hono on the server, and playtest auto-uploading on save. Pain points, each with a fix:
1. Reddit's Content Security Policy blocks inline scripts in the webview. My loading screen sat at 0% with no visible error on Reddit, and I only found it in the browser console. Fix: show CSP violations in the playtest logs, and put a clear warning in the Web template and docs.
2. `devvit upload` said "You must be logged in" while `devvit whoami` still showed me as logged in. Running `devvit login` again fixed it. Fix: refresh the token automatically, or have whoami check that the token is still valid.
3. Stopping `devvit playtest` with Ctrl+C or a closed terminal left node processes running on port 5678, so the next playtest failed until I killed them by hand. Fix: clean up child processes on exit, or reuse the port.
4. Daily games depend on midnight. There is no way to move the clock or trigger a scheduler job from the CLI during playtest, so testing the rollover meant waiting a day. Fix: `devvit playtest --clock +1d`, or a CLI command to run a scheduled job now.
5. There is no official local emulator for Redis, the scheduler and Reddit context. Fix: ship one with the CLI (even a simple in-memory one), so games can be tested end to end without uploading.

## Documentation

**Satisfaction (1-5)**
Suggested: 3

**Why did you choose this rating?**
The basics are clear, but things I needed were missing or hard to find:
1. Posting a comment as the player (my "Share on Reddit" button) failed with a 500 until I found that it needs `permissions.reddit.asUser` and user approval. The error said nothing about it. Fix: a page on acting as the user, with the exact error you get without it.
2. A list of what the webview allows and blocks (CSP, inline scripts, external fonts and images), in one place.
3. Size and performance guidance for the inline feed view (splash), for example how heavy it can be before it slows the feed.
4. A full example of a daily game: a scheduler job for the rollover, posting the day's post, and a Redis key layout.

## Community and tech support

**Satisfaction (1-5)**
(Your rating)

**Why did you choose this rating?**
(Your words. If you did not use Discord or r/Devvit much, say so plainly: "I mostly worked from the docs and the templates, so I can't rate support much.")

---

## Improving Devvit

**Do you plan on continuing to develop your project?**
Yes

**Why or why not?**
Paanai is built for a community that comes back every day, and real players have started throwing pots. I want to add seasonal commissions chosen by the community, two-player collaborations on one pot, and more glaze effects.

**What database features would you like to see on Devvit? Was Redis sufficient?**
Redis was enough for the game state: hashes for players and pots, sorted sets for leaderboards, the kiln queue and the Showcase. What I missed:
1. A data browser in the developer portal to look at keys and values in a live install. To see basic numbers I had to build a "stats" mod menu item.
2. Export or backup of an app's Redis data, so a bug cannot wipe a community's pots.
3. A simple way to count unique players over time (for example HyperLogLog or a documented analytics hook), without scanning keys.
4. Clear limits in the docs: maximum value size, number of keys, and command rate per install.

**Would you be open to joining us for a feedback session?**
(Yes or No)

**What is your username?**
u/mithileshofficial06 (only if you answered Yes above, and only if this is the right account)

**What would get you most excited to start working on a new app?**
A local emulator with time travel for scheduler jobs, and a starter template for a daily game (rollover job, daily post, leaderboard) that works out of the box.

**Please share anything else you would like the team to know**
Being able to run a real 3D game inside a post is great. The Reddit-native pieces (flair, posting comments as the player, mod menu items) are what make a game feel like it belongs on Reddit, so documenting them better would help every team.
