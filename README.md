# MaruyaAi Web — Cinematic AI Video Prompt Studio

> Cinematic AI video creator: concept, script, storyboard, shot list, visual and audio prompts, editing and delivery guidance.

**Live demo:** <https://maruyaofficial-code.github.io/MaruyaAi-Web/>

A small static web app that turns a single video idea into a structured, shot-by-shot cinematic plan. Enter a scene, optionally pick a style preset, aspect ratio, target duration and shot count, and MaruyaAi drafts:

- scene number and beat (establishing, approach, detail, peak, reaction, resolution, ...)
- shot size and camera move
- a visual prompt ready for AI video models
- an audio prompt for music, SFX and mix notes
- a negative prompt
- **Copy shot** per scene and **Copy all** for the whole plan

Everything runs client-side with a template/heuristic engine. No API keys, no backend, no build step.

## Run locally

The app is plain HTML/CSS/JS with classic `<script>` tags, so it works three ways:

```bash
# Option 1: open the file directly
open index.html            # or double-click index.html

# Option 2: serve with any static file server
python3 -m http.server 8080
# then visit http://localhost:8080
```

Quick smoke check from a terminal:

```bash
python3 -m http.server 8080 &
curl -sI http://localhost:8080/ | head -1
curl -s  http://localhost:8080/ | grep -o "<title>.*</title>"
```

## Deploy notes

Deploy the repository root as-is to any static host — no build command, no output directory, no environment variables:

- **GitHub Pages**: Settings → Pages → deploy from branch `main`, root folder. (Make the repo public first, or use a private-repo hosting plan.)
- **Netlify / Cloudflare Pages / Vercel**: connect the repo, leave build command empty, publish directory `/`.
- **Any bucket / nginx / shared hosting**: upload `index.html`, `css/`, `js/`.

Because there are no network calls, the app also works offline and from `file://`.

## Project structure

```
.
├── index.html              # Page shell, form controls, footer, script tags
├── css/
│   └── styles.css          # Dark cinematic theme, responsive layout
├── js/
│   ├── engine.js           # Pure prompt-generation engine (no DOM, works in Node too)
│   └── app.js              # UI wiring: form, rendering shot cards, copy buttons
├── README.md
└── .gitignore
```

## How the generator works

`js/engine.js` is a deterministic, seed-based heuristic — the same idea + settings always produce the same plan:

1. **Input cleaning** — normalises the idea text and validates inputs.
2. **Beat arc** — picks a shot-beat sequence for the chosen shot count (e.g. 5 shots → establishing, approach, detail, peak, resolution).
3. **Duration split** — distributes the target duration across beats by weight, with every shot at least 1 second and the total exact.
4. **Style pools** — each style preset supplies lighting, palette, lens, camera-move, music, SFX and negative-prompt pools. Palette and look stay constant across the plan for continuity; lighting, lens, movement and audio vary per shot.
5. **Prompt assembly** — visual prompt formula: `subject → action → setting → lighting → camera & lens → movement → style → frame rate → aspect ratio → duration`.
6. **Formatting** — `formatShotAsText` and `formatPlanAsText` build the clipboard text used by the copy buttons.

Style presets: Cinematic (default), Neo-Noir, Sci-Fi, Epic Fantasy, Anime, Documentary.

## Customising

- **Add a style preset**: add an entry to `STYLES` in `js/engine.js` with `id`, `label`, `blurb`, `fps` and the pools (`lighting`, `palette`, `look`, `lenses`, `focus`, `movements`, `music`, `sfx`, `negatives`). It appears in the dropdown automatically.
- **Add or tune a beat**: edit `BEATS` and the shot-count arcs in `ARCS` in `js/engine.js`.
- **Restyle**: colours and radii live in the `:root` block of `css/styles.css`.

## Browser support

Any current browser (Chrome, Edge, Firefox, Safari). Clipboard copying prefers the async Clipboard API and falls back to a textarea copy so it also works on plain-HTTP static hosts.

## Persona brief

This studio accompanies the MaruyaAi persona starter kit: <https://github.com/maruyaofficial-code/MaruyaAi> (private repository).

MaruyaAi's persona brief: *"Cinematic AI video creator: concept, script, storyboard, shot list, visual and audio prompts, editing and delivery guidance."*

## License

No license has been chosen yet. All rights reserved by the repository owner until a license is added.
