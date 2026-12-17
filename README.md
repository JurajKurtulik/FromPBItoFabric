# Beyond Power BI: Unlocking the Microsoft Fabric Opportunity

A live, animated web edition of the TD SYNNEX partner enablement webinar. 31 scenes in seven chapters follow one fictional customer, Northstar Distribution, from its first Power BI report to its first AI-assisted Fabric solution.

**Live:** https://jurajkurtulik.github.io/FromPBItoFabric/

## Controls

| Key | Action |
|---|---|
| → · Space · Enter · PageDown | Next build step, then next scene |
| ← · Backspace · PageUp | Previous build step or scene |
| Home / End | First / last scene |
| O | Overview of all scenes, grouped by chapter |
| F | Full screen |
| N | Speaker notes (presenter mode only) |
| Esc | Close an overlay |

You can also click the stage to advance, or click its left fifth to go back. The navigation bar fades out when the mouse and keyboard are idle.

**Deep links:** `#/12` opens scene 12, and `#/23/2` opens scene 23 at build step 2.

### Build steps

Most scenes animate fully on entry. These scenes reveal in steps, shown by the dots in the top-right corner:

| Scene | Steps |
|---|---|
| 6 | 3 |
| 13 | 2 |
| 16 | 3 |
| 23 | 3 |
| 30 | 4 |
| 31 | 3 |

Going back into a scene shows it fully built.

### Presenter mode

Add `?presenter` to the URL to enable the speaker-notes overlay (**N**). It shows the notes, the current build step, an elapsed timer and the next scene's title:

```
https://jurajkurtulik.github.io/FromPBItoFabric/?presenter#/1
```

Audiences do not see notes without this flag. The repository is public, so the notes text is still readable in the source.

## Run and build

```bash
npm ci
npm run dev        # local dev server
npm run build      # type-check and build to dist/
npm test           # structural checks (scenes, notes, assets, base path)
npm run preview    # serve dist/ at http://127.0.0.1:4173/FromPBItoFabric/
npm run test:browser   # Playwright screenshots of every scene into .audit/qa (needs preview running and `npx playwright install chromium`)
```

### Publishing

`npm run deploy` builds, validates and force-pushes `dist/` to the `gh-pages` branch. GitHub Pages serves the site from that branch.

To deploy automatically on every push instead:
1. Move `deploy/pages-actions-workflow.yml` to `.github/workflows/deploy.yml`. Pushing it needs a token with the `workflow` scope, for example after `gh auth refresh -s workflow`.
2. Set Pages → Source to "GitHub Actions".

## How it is built

- **Framework:** Vite, React 19, TypeScript and framer-motion.
- **Stage:** a fixed 1920×1080 stage, scaled to fit the window. Scene coordinates are given in slide inches (1 in = 144 px) and type in points, so the layouts match the PowerPoint edition.
- **Layers:**
  - `src/motion`: a canvas ambient field, tinted per chapter, and light sparks streaming from an origin.
  - `src/visuals/kit.tsx`: shared primitives. Text, chips, icons, threads that draw themselves with travelling light pulses, revealed and drifting image plates, counters and light glows.
  - `src/scenes/S01–S31.tsx`: one component per scene. Each reads the current build step from context.
- **Reduced motion:** with `prefers-reduced-motion`, scenes appear fully built and the ambient motion stops.

## Content and assets

- **Fictional customer:** Northstar Distribution is fictional. All its figures (revenue, users, capacity examples) are illustrative.
- **Licensing statements:** these reflect the deck at the time of writing. Check current Microsoft documentation and pricing before you present.
- **Product icons:** from the official [`@fabric-msft/svg-icons`](https://www.npmjs.com/package/@fabric-msft/svg-icons) package (MIT, see `public/assets/fabric/LICENSE`).
- **Fabric IQ:** shown as a neutral concept glyph, because no public icon is used.
- **Hero light renders:** original Blender renders made for this presentation.
- **Font:** text is set in Segoe UI where it is installed. Elsewhere it falls back to the bundled [Selawik](https://github.com/microsoft/Selawik) (SIL Open Font License, see `public/fonts/OFL.txt`).

Presented by Juraj Kurtulik · Microsoft Cloud Solution Architect, TD SYNNEX.
