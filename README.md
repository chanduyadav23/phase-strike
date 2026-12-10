# Phase & Strike

A Three.js 3D endless runner built with Vite, Tailwind CSS, and Jolt Physics.

## Source restore

To keep the repository transfer compact, the complete entry source and npm lockfile are stored as Brotli files:

- `src/main.js.br` restores to `src/main.js`.
- `package-lock.json.br` restores to `package-lock.json`.

Run `node scripts/restore-source.mjs` before installing dependencies. The `predev` and `prebuild` npm hooks restore the source automatically as well.

## Local development

```bash
node scripts/restore-source.mjs
npm ci
npm run dev
```

Create the production build with `npm run build`; Vite writes the site to `dist/`. Run `npm run preview` to serve the production build locally.

## Vercel

The project uses `node scripts/restore-source.mjs && npm ci` as the install command, `npm run build` as the build command, and `dist` as the output directory.

## Jolt Physics

The game loads Jolt's separate WASM build from the `jolt-physics` npm package using Vite's documented `?url` asset import. This keeps the same Jolt entry point while avoiding a duplicate standalone WASM file under `src/`.

## YouTube Playables

`npm run build:playables` builds to `dist-playables/` and creates `phase-strike-playables.zip` with `index.html` at the ZIP root. The Playables SDK is injected only for that build. The Playables code uses YouTube cloud save when hosted by YouTube; regular web builds start with a clean best-score state.
