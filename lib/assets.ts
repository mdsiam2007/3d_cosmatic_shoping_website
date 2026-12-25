// Drop-in asset paths. When Md's approved assets land, place files at these
// exact paths and flip the flags — no layout code changes needed.
//
// Hero trio cutouts (remove.bg/Canva transparent PNGs from raw-products):
//   public/assets/cutouts/serum.png    (Lumiere dropper)
//   public/assets/cutouts/perfume.png  (Rose Paris, pink bow)
//   public/assets/cutouts/compact.png  (rose-gold open powder compact)
// Until then Hero falls back to the catalogue cutouts in lib/data.ts.
export const HERO_TRIO_CUTOUTS = {
  serum: "/assets/cutouts/serum.png",
  perfume: "/assets/cutouts/perfume.png",
  compact: "/assets/cutouts/compact.png",
} as const;
export const USE_HERO_TRIO_CUTOUTS = true; // Canva/remove.bg cutouts landed 2026-12-25

// Showcase exploded-lipstick sequence (Flow video frames, same spec as hero):
//   public/sequences/showcase/frame_0001.webp … (desktop 1280x720)
//   public/sequences/showcase-m/frame_0001.webp … (mobile 768x432)
export const SHOWCASE_SEQUENCE = {
  desktopDir: "/sequences/showcase/frame_",
  mobileDir: "/sequences/showcase-m/frame_",
  frames: 96,
} as const;
export const USE_SHOWCASE_SEQUENCE = true; // Flow showcase-exploded.mp4 frames landed

// Hero v2 sequence (live assets, already in place)
export const HERO_SEQUENCE = {
  desktopDir: "/sequences/hero/frame_",
  mobileDir: "/sequences/hero-m/frame_",
  frames: 96,
} as const;

// Serum dropper + bag finale sequences (Flow video frames):
//   public/sequences/serum[-m]/frame_XXXX.webp
//   public/sequences/bag[-m]/frame_XXXX.webp
export const SERUM_SEQUENCE = {
  desktopDir: "/sequences/serum/frame_",
  mobileDir: "/sequences/serum-m/frame_",
  frames: 96,
} as const;
export const USE_SERUM_SEQUENCE = true; // serum-dropper-v2 clean 0-4s stretched
export const BAG_SEQUENCE = {
  desktopDir: "/sequences/bag/frame_",
  mobileDir: "/sequences/bag-m/frame_",
  frames: 96,
} as const;
export const USE_BAG_SEQUENCE = true; // bag-finale-v2 two handles verified
