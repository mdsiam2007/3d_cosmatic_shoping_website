#!/usr/bin/env python3
"""V2 frame pipeline: white-background Flow videos -> transparent WebP sequences.

Keying = flood-fill from edges: only near-white (min-channel > 246) components
connected to the frame border become transparent, so white product parts
(bag stripes ~237-241, mirror, glass) enclosed by the product never hole.
Alpha ramps 246->232 inside the background-connected region only; a 1px
despill band just inside the foreground un-multiplies white fringe.
No erosion / no rembg: product edges stay sharp, nothing eaten.
"""
import glob, os, shutil, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage

SRC = os.path.expanduser("~/workspace/your_files/animation-learning/source-videos-v2")
OUT = os.path.expanduser("~/workspace/3d_cosmatic_shoping_website/public/sequences")
ACTS = ["act1-lipstick", "act2-exploded", "act3-serum", "act4-bag"]
NAMES = {"act1-lipstick": "act1", "act2-exploded": "act2",
         "act3-serum": "act3", "act4-bag": "act4"}


def key_frame(rgb: np.ndarray, act: str = "") -> np.ndarray:
    """rgb HxWx3 uint8 -> RGBA uint8 with white bg keyed out."""
    im = rgb.astype(np.float32)
    mn = im.min(axis=2)
    near = mn > 246
    if act == "act4-bag":
        # barrier across the bag top so flood-fill cannot leak down the
        # white stripes (their tops touch the background)
        dark_rows = (mn < 110).sum(axis=1)
        rows = np.where(dark_rows > 0.82 * dark_rows.max())[0]
        if len(rows):
            top = int(rows.min())
            xs = np.where(mn[top] < 110)[0]
            near[max(0, top - 3):top - 1, xs.min():xs.max()] = False
    lab, _ = ndimage.label(near)  # 4-connected
    border = set(np.unique(np.concatenate(
        [lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border)) if border else np.zeros_like(near)
    # grow bg into the anti-aliased edge: pixels adjacent to bg with mn>232
    edge_zone = ndimage.binary_dilation(bg, iterations=2) & (mn > 232)
    bg_zone = bg | edge_zone
    alpha = np.full(mn.shape, 255.0, np.float32)
    # ramp inside bg zone: mn>=246 -> 0, mn<=232 -> 255
    ramp = np.clip((246.0 - mn) / 14.0, 0, 1) * 255.0
    alpha[bg_zone] = ramp[bg_zone]
    alpha[bg & (mn > 248)] = 0
    if act == "act4-bag":
        # white background trapped inside the bag-handle loops is enclosed,
        # so flood-fill cannot reach it; remove large pure-white enclosed
        # components in the upper frame only (stripes sit lower, mirror n/a)
        lab2, n2 = ndimage.label(mn > 250)
        border2 = set(np.unique(np.concatenate(
            [lab2[0], lab2[-1], lab2[:, 0], lab2[:, -1]]))) - {0}
        for i, sl in enumerate(ndimage.find_objects(lab2), 1):
            if i in border2 or sl[0].stop >= 230:
                continue
            if (lab2[sl] == i).sum() > 2500:
                removed = lab2 == i
                alpha[removed] = 0
                fringe = ndimage.binary_dilation(removed, iterations=3) & (mn > 222)
                alpha[fringe] = 0
    # despill: 1px foreground band next to transparency, un-multiply white
    trans = alpha < 250
    band = ndimage.binary_dilation(trans, iterations=1) & ~trans & (mn > 165)
    if band.any():
        a_est = np.clip((255.0 - mn[band]) / 150.0, 0.35, 1.0)
        fg = (im[band] - 255.0 * (1 - a_est[:, None])) / a_est[:, None]
        im[band] = np.clip(fg, 0, 255)
    out = np.dstack([np.clip(im, 0, 255), alpha]).astype(np.uint8)
    out[alpha == 0, :3] = 0
    return out


def extract(act, fps, tmp):
    os.makedirs(tmp, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{SRC}/{act}.mp4",
                    "-vf", f"fps={fps}", f"{tmp}/{act}-%03d.png"], check=True)
    return sorted(glob.glob(f"{tmp}/{act}-*.png"))


def main():
    tmp = "/tmp/v2key"
    shutil.rmtree(tmp, ignore_errors=True)
    for act in ACTS:
        name = NAMES[act]
        for suffix, fps, size in [("", 9, None), ("-m", 6, (768, 432))]:
            shutil.rmtree(tmp, ignore_errors=True); frames = extract(act, fps, tmp)
            dest = f"{OUT}/{name}{suffix}"
            shutil.rmtree(dest, ignore_errors=True)
            os.makedirs(dest)
            total = 0
            for i, f in enumerate(frames, 1):
                rgba = key_frame(np.asarray(Image.open(f).convert("RGB")), act)
                img = Image.fromarray(rgba, "RGBA")
                if size:
                    img = img.resize(size, Image.LANCZOS)
                p = f"{dest}/frame_{i:04d}.webp"
                img.save(p, "WEBP", quality=80, method=4)
                total += os.path.getsize(p)
            print(f"{name}{suffix}: {len(frames)} frames, {total/1e6:.2f} MB")
    # QC composites on dark burgundy + blush (start/mid/end of each act)
    qc = os.path.expanduser("~/workspace/3d_cosmatic_shoping_website/screenshots-v2")
    os.makedirs(qc, exist_ok=True)
    for bgname, color in [("dark", (43, 6, 20)), ("blush", (253, 234, 240))]:
        sheet = Image.new("RGB", (1280, 720 * 2), color)
        for r, act in enumerate(ACTS):
            for c, idx in enumerate([1, 36, 72]):
                fr = Image.open(f"{OUT}/{NAMES[act]}/frame_{idx:04d}.webp").convert("RGBA")
                fr.thumbnail((426, 360))
                sheet.paste(fr, (c * 426 + (426 - fr.width) // 2,
                                 r * 360 + (360 - fr.height) // 2), fr)
        sheet.save(f"{qc}/alpha-samples-{bgname}.jpg", quality=88)
        print("qc", bgname)


if __name__ == "__main__":
    main()
