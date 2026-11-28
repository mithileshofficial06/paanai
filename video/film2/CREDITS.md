# Paanai film v2 ("Fired Together"): credits and how it is made

Concept, look and script: `CONCEPT.md`.

## Fonts (SIL Open Font License, files in `public/film2/fonts/`, from Fontsource)
- Instrument Serif (regular and italic)
- Syne (700, 800)
- Inter Tight (400, 600)
- JetBrains Mono (500)

## Narration
Placeholder voice (edge-tts, "Andrew") until Mithilesh records his own. Script: `narration.json`.
`python film2/tools/tts.py` makes only the missing lines (`--all` remakes every line) into `public/film2/vo/` and the word timings into `film2/vo.json`.

## Pots
Rendered from the game's own glaze shader by the dev page `src/client/dev/pot-render.html`.
With the harness running (`npm run harness` in the repo root): `node film2/tools/pots.mjs` for stills, `--turn=N` for an N-frame turntable.

## Shapes and score data
`npx tsx video/film2/tools/shapes.ts` (repo root) writes real silhouettes, stroke logs, bars and a sample score for all 35 commissions to `film2/data/shapes.json`.

## Style frames (run from `video/`)
- Stills: `npx remotion still film2/src/index.ts StyleTitle out/film2/StyleTitle.png --frame=330 --gl=angle` (also `StyleScore`, `StyleKiln`)
- Clips: `npx remotion render film2/src/index.ts StyleKiln out/film2/StyleKiln.mp4 --codec=h264 --crf=16 --gl=angle`

Music, sound effects and stock footage: to be added (free licences only, each credited here).
