# 3D Cosmetic Shopping Website — Sephora redesign concept

Next.js (App Router) + React + TypeScript + GSAP ScrollTrigger.
The previous static HTML version is preserved on the `old` branch.

## Run
npm install
npm run dev     # local dev
npm run build   # production build
npm run start   # serve production build

## Structure
- app/          layout, page, globals.css
- components/   Chrome (header/search), Hero, Showcase, Sections, Footer, Overlays
- lib/data.ts   product catalogue data
- lib/effects.ts interaction layer (capped scroll, search, modal, bag packing…)
- lib/assets.ts drop-in asset paths (hero trio cutouts, showcase sequence)
- public/sequences/hero[-m]/  hero frame sequence (96 WebP each, URL-loaded)
- public/assets/extracted/    product cutouts extracted from the HTML version

## Status
Storyboard approved by Md (2026-12-25); same-to-same build: burgundy entry,
hero frame-sequence choreography with part callouts, clean Canva/remove.bg
trio cutouts, exploded showcase, categories/bestsellers, serum film section,
shade finder, bag finale. Scroll speed capped (1350/1150 px/s), no skew.

## Binary assets
public/ is generated at build time: `prebuild` runs
scripts/unpack-assets.mjs, restoring binary files from base64 text chunks
in assets-b64/ (the GitHub connector push is UTF-8 text only).
After changing anything under public/, run `npm run pack-assets`.
