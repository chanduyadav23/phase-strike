# Phase & Strike

A self-contained Three.js endless runner built with Vite, Tailwind CSS, and Jolt Physics.

## Local development

The Jolt WASM asset is stored as `src/jolt-physics.wasm.wasm.br` to keep the Git transfer compact. The `predev`, `prebuild`, and `prebuild:playables` hooks restore `src/jolt-physics.wasm.wasm` automatically using Node built-in Brotli support before Vite runs.

- `npm install`
- `npm run dev`
- `npm run build` creates the relative-path web build in `dist/`.
- `npm run preview` serves that build locally.

## YouTube Playables package

`npm run build:playables` builds to `dist-playables/` and creates `phase-strike-playables.zip` with `index.html` at the ZIP root. The YouTube Playables SDK is injected before the game bundle only for this build. The project contains no localStorage persistence; the Playables build uses YouTube cloud save and the normal web build starts with a clean best-score state.

`npm run package:source` creates `phase-strike-github-source.zip` from source files only. Both ZIPs are written at the project root and excluded from source packages.
