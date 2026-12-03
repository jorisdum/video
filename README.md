# Le Temps — prototype vidéo

A Vite + React + TypeScript implementation of the "Le Temps — prototype vidéo" design canvas.

```bash
npm install
npm run dev
```

The app opens on the iPhone prototype; other screens are at `?screen=<id>` (also reachable from the prototype's menu):

| id | Screen |
| --- | --- |
| `iphone`, `ipad`, `desktop` | Home and video experience (one component, `device` prop) |
| `article-augmente` | Article augmenté — studio de publication |
| `place-video` | Place de la vidéo |
| `desk-short` | Miniature vidéo · outil du desk |

## Iterations

The whole prototype is kept once per iteration in `src/iterations/itN/`, frozen as it was shown, so
earlier iterations stay viewable. The menu at the top right switches between them and lists what
changed in each (`src/iterations.ts`). `?it=N&screen=…` opens a given iteration; without `it`, the
latest opens. To start a new iteration, generate a new `src/iterations/itN/` from the design and add
it, with its list of changes, at the end of `ITERATIONS`.

## Layout

- `src/iterations/itN/<Screen>/<Screen>.jsx`: state and behaviour (a class component; `renderVals()` returns what the view needs).
- `src/iterations/itN/<Screen>/<Screen>.view.jsx`: the markup, a function of those values.
- `src/iterations/itN/<Screen>/<Screen>.css`: page-level styles and animations.
- `src/lib/dc.js`: the small base class and style helpers the screens share.
- `src/design-system/ds.ts`: loads the Le Temps design system bundle and exposes its components as `DS.Button`, `DS.Glyph`, …
- `public/ds/letempsdesignsystem_96fa2c/`: the design system (tokens, fonts, component bundle, sample images).
- `public/media/`: images and videos used by the prototype.

Links between screens in the design (`href="PlaceVideo.dc.html"`) are mapped to `?screen=` routes in `src/App.tsx`.
Fixed-size screens shrink to fit the window.

## Deploying to GitHub Pages

`.github/workflows/pages.yml` builds and deploys on every push. In the repository's
**Settings → Pages**, set **Source** to **GitHub Actions** (once). The site is then at
`https://<owner>.github.io/<repo>/`. The build uses a relative base, so any path works.

## Offline archive

```bash
npm run build:offline
```

Writes `dist-offline/`: a folder that opens by double-clicking `index.html` (no server, no internet).
Everything is bundled into one classic script because browsers refuse JavaScript modules on `file://` pages.
Zip the folder to archive it.
