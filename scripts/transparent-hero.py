#!/usr/bin/env python3
"""Remove baked silk background from hero frames -> transparent WebP (u2net + alpha matting).
isnet dropped the floating cap; u2net keeps cap+bullet+collar+case."""
import os, sys, glob
import numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
session = new_session("u2net")

def clean_alpha(rgba: Image.Image) -> Image.Image:
    a = np.asarray(rgba.split()[3]).astype(np.float32)
    # kill faint silk haze, steepen edge (defringe)
    a = np.clip((a - 28) * 255.0 / (235 - 28), 0, 255)
    alpha = Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.MinFilter(3))  # erode 1px
    out = rgba.copy(); out.putalpha(alpha)
    return out

for sub in ["hero", "hero-m"]:
    files = sorted(glob.glob(os.path.join(ROOT, "public/sequences", sub, "frame_*.webp")))
    for i, f in enumerate(files):
        im = Image.open(f).convert("RGB")
        out = remove(im, session=session, alpha_matting=False,
                     alpha_matting_foreground_threshold=240,
                     alpha_matting_background_threshold=10,
                     alpha_matting_erode_size=10)
        out = clean_alpha(out.convert("RGBA"))
        out.save(f, "WEBP", quality=82, method=6)
        if i % 12 == 0: print(sub, i + 1, "/", len(files), flush=True)
    print(sub, "done", flush=True)

# Trio cutouts: strip semi-transparent fringe so hover glow = silhouette only
for name in ["serum", "perfume", "compact"]:
    f = os.path.join(ROOT, "public/assets/cutouts", name + ".png")
    im = Image.open(f).convert("RGBA")
    a = np.asarray(im.split()[3]).astype(np.float32)
    a = np.clip((a - 60) * 255.0 / (240 - 60), 0, 255)
    alpha = Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.MinFilter(3))
    im.putalpha(alpha); im.save(f)
    print("cutout", name, "cleaned", flush=True)
print("ALL DONE")
