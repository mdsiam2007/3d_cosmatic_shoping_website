# Go Go Gorgeous — Full Redesign (branch: gogogorgeous-redesign)

A complete Next.js (App Router) + React + TypeScript redesign concept for
[gogogorgeous.com.bd](https://gogogorgeous.com.bd/), built on the
`gogogorgeous-redesign` branch of this repository. The `main` branch
(Sephora concept) and the preserved `old` branch are untouched.

## What is inside
- Concept 1A Light Editorial Luxury (approved board 2026-12-26): ivory/blush/
  burgundy/gold, huge photorealistic lipstick on silk, giant outlined
  GORGEOUS, glass price tags, scroll parallax with capped scroll speed,
  mobile category circles + bottom navigation
- Brand marquee, category discovery tiles
- Full shop: category/brand filter, sort, live search, wishlist, quick view,
  add to bag with toast feedback
- Two more scroll-scrubbed product films (powder compact, serum ritual)
- Shade & routine finder (3 questions → matched edit from the catalogue)
- Offers (Big Deals, Combo & Gift Deals, Makeup Bouquet), trust section
- Founder story (Mim Mahmud, since 2014), 4 outlets with phone + directions
- Newsletter with validation, full-screen search, bag drawer with quantity,
  subtotal in ৳ and a checkout form with order confirmation

## Data honesty
Product names, prices (BDT) and photos come from gogogorgeous.com.bd
(Trending Now / New Arrival / Skincare listings, checked 2026-12-26).
Outlet addresses, phone numbers, email and the founder story are from the
live site. No invented ratings, reviews or discounts. Checkout is a
front-end flow for the redesign concept — it does not place real orders.

## Run
npm install
npm run dev     # local dev
npm run build   # production build (prebuild unpacks assets-b64 into public/)
npm run start   # serve production build

## Structure
- app/               layout, page (state + composition), globals.css
- components/gg/     Header, Hero, Shop, Finder, Sections, Overlays, Sequence
- lib/gg-data.ts     Go Go Gorgeous catalogue, brands, outlets
- public/sequences/  transparent frame sequences (act1 lipstick, act2 compact, act3 serum)
- public/assets/     photorealistic cutouts

## Binary assets
public/ is generated at build time: `prebuild` runs
scripts/unpack-assets.mjs, restoring binary files from base64 text chunks
in assets-b64/ (the GitHub connector push is UTF-8 text only).
After changing anything under public/, run `npm run pack-assets`.
Note: the Go Go Gorgeous product cutouts (public/assets/gg/) ship as one
append-only chunk, assets-b64/gg-products.txt (hero scene: assets-b64/gg-hero1a.txt), so the existing chunks stay
byte-identical; a full pack-assets run would re-chunk everything.
