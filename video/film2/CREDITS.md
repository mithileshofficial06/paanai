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

## Real-world footage (Wikimedia Commons, shown as a two-ink duotone in the opening)
- "Modelado de ceramica en torno" by Gabby K, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Modelado_de_cer%C3%A1mica_en_torno.webm
- "Making of Terracotta in Asharikandi Village, Dhubri, Assam" by Nayan j Nath, CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Making_of_Terracotta_in_Asharikandi_Village,_Dhubri,_Assam.webm

## Music and sound effects
Same Pixabay tracks as film v1 (Pixabay Content License), see `../film/CREDITS.md`.

## Extra fonts (SIL Open Font License, Fontsource)
Archivo, Archivo Black, Space Mono (riso cut); Young Serif, Manrope, Noto Sans Tamil (terracotta cut); Gloock (theme test only).

## The full film
- Riso cut: `npx remotion render film2/src/index.ts FilmRiso out/film2/riso_raw.mp4 --codec=h264 --crf=14 --gl=angle --concurrency=6 --audio-bitrate=320k`
- Terracotta cut: same with `FilmTerra`.
- Final pass on the GPU: `python film2/tools/master.py out/film2/riso_raw.mp4 out/Paanai_Film_Riso.mp4`
- Test stills of every scene: `npx tsx film2/tools/timeline.ts` then `node film2/tools/stills.mjs FilmRiso 0.3,0.8`
