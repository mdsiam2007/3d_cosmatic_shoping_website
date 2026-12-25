#!/usr/bin/env python3
"""V3: Md's uploaded 1080p black-bg videos -> transparent WebP sequences.
Flood-fill from edges on pure black (max-channel < 10, border-connected only)
so black product parts (bag stripes/handles, dark case) enclosed by product
never hole. Alpha ramp in bg-connected zone only. No erosion: sharp borders.
Act4: barrier across bag top stops flood leaking down black stripes;
enclosed pure-black handle-loop interiors removed separately.
"""
import glob, os, shutil, subprocess
import numpy as np
from PIL import Image
from scipy import ndimage

B = os.path.expanduser("~/workspace/user/media_library/video")
SRC = {
 "act1": f"{B}/29/2987b281b22339beab206375eea439c2dcd2f41778583b0c9a570f6632b2cc50.mp4",
 "act2": f"{B}/4a/4a029ba20f6fa363d739698b7eb01a803846922bd94e08e85000067e3dc6a64d.mp4",
 "act3": f"{B}/a8/a8f9fea793e8aa30fe865837d2e2c304e18d492298a73d449a8cbc6039a0b91e.mp4",
 "act4": f"{B}/82/8236a2e7f487762e6004fa67bd7f0443d6b0760ac4d3d5555a92fc998c26a6e2.mp4",
}
OUT = os.path.expanduser("~/workspace/3d_cosmatic_shoping_website/public/sequences")

def key_frame(rgb, act=""):
    im = rgb.astype(np.float32)
    mx = im.max(axis=2)
    near = mx < 10
    H, W = mx.shape
    if act == "act4":
        # bag top = first row with many bright (white stripe) pixels
        bright_rows = (mx > 180).sum(axis=1)
        rows = np.where(bright_rows > 0.55 * bright_rows.max())[0]
        if len(rows):
            top = int(rows.min())
            xs = np.where(mx[top:top+8].max(axis=0) > 180)[0]
            # barrier just above bag top across bag width: blocks flood into
            # black stripes; handle pixels crossing it stay opaque
            near[max(0, top-4):top-1, xs.min():xs.max()] = False
    lab, _ = ndimage.label(near)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:,0], lab[:,-1]]))) - {0}
    bg = np.isin(lab, list(border)) if border else np.zeros_like(near)
    edge_zone = ndimage.binary_dilation(bg, iterations=2) & (mx < 42)
    bg_zone = bg | edge_zone
    alpha = np.full(mx.shape, 255.0, np.float32)
    ramp = np.clip((mx - 6.0) / 30.0, 0, 1) * 255.0  # mx<=6 ->0, >=36 ->255
    alpha[bg_zone] = ramp[bg_zone]
    alpha[bg & (mx < 4)] = 0
    if act == "act4":
        # enclosed pure-black handle-loop interiors (upper frame, large)
        lab2, _ = ndimage.label(mx < 4)
        border2 = set(np.unique(np.concatenate([lab2[0], lab2[-1], lab2[:,0], lab2[:,-1]]))) - {0}
        for i, sl in enumerate(ndimage.find_objects(lab2), 1):
            if i in border2 or sl[0].stop >= int(H*0.42):
                continue
            if (lab2[sl] == i).sum() > 0.002 * H * W:
                removed = lab2 == i
                alpha[removed] = 0
                fringe = ndimage.binary_dilation(removed, iterations=2) & (mx < 42)
                alpha[fringe] = np.minimum(alpha[fringe], ramp[fringe])
    # despill 1px band: un-multiply black fringe (brighten toward fg estimate)
    trans = alpha < 250
    band = ndimage.binary_dilation(trans, iterations=1) & ~trans & (mx < 90)
    if band.any():
        a_est = np.clip(mx[band] / 90.0, 0.35, 1.0)
        im[band] = np.clip(im[band] / a_est[:, None], 0, 255)
    out = np.dstack([np.clip(im,0,255), alpha]).astype(np.uint8)
    out[alpha == 0, :3] = 0
    return out

def extract(src, fps, tmp):
    shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    subprocess.run(["ffmpeg","-v","error","-y","-i",src,"-vf",f"fps={fps}",f"{tmp}/f-%03d.png"],check=True)
    return sorted(glob.glob(f"{tmp}/f-*.png"))

def main():
    for act, src in SRC.items():
        for suffix, fps, size, q in [("",9,(1600,900),86),("-m",6,(768,432),84)]:
            frames = extract(src, fps, "/tmp/v3key")
            dest = f"{OUT}/{act}{suffix}"
            shutil.rmtree(dest, ignore_errors=True); os.makedirs(dest)
            total=0
            for i,f in enumerate(frames,1):
                rgba = key_frame(np.asarray(Image.open(f).convert("RGB")), act)
                img = Image.fromarray(rgba,"RGBA").resize(size, Image.LANCZOS)
                p=f"{dest}/frame_{i:04d}.webp"; img.save(p,"WEBP",quality=q,method=4)
                total+=os.path.getsize(p)
            print(f"{act}{suffix}: {len(frames)} frames {size} {total/1e6:.2f} MB", flush=True)
    qc = os.path.expanduser("~/workspace/3d_cosmatic_shoping_website/screenshots-v3")
    os.makedirs(qc, exist_ok=True)
    for bgname,color in [("dark",(43,6,20)),("blush",(253,234,240))]:
        sheet=Image.new("RGB",(1280,1440),color)
        for r,act in enumerate(SRC):
            for c,idx in enumerate([1,36,72]):
                fr=Image.open(f"{OUT}/{act}/frame_{idx:04d}.webp").convert("RGBA")
                fr.thumbnail((426,360))
                sheet.paste(fr,(c*426+(426-fr.width)//2, r*360+(360-fr.height)//2),fr)
        sheet.save(f"{qc}/alpha-samples-{bgname}.jpg",quality=90)
        print("qc",bgname)

if __name__=="__main__":
    main()
