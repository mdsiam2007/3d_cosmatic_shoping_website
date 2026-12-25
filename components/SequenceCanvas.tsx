"use client";
// Scroll-scrubbed frame-sequence canvas (Flow video frames in public/sequences/).
// Falls back to a poster image until frames exist, so sections never break.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SequenceCanvas({
  desktopDir, mobileDir, frames, poster, className, label, enabled = true,
}: {
  desktopDir: string; mobileDir: string; frames: number;
  poster: string; className?: string; label: string; enabled?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    if (!wrap || !canvas || !enabled) return;
    const ctx = canvas.getContext("2d")!;
    const mob = window.innerWidth <= 820;
    const dir = mob ? mobileDir : desktopDir;
    const imgs: HTMLImageElement[] = new Array(frames);
    const loaded: boolean[] = new Array(frames).fill(false);
    let cur = -1, dead = false, anyLoaded = false;
    const draw = (i: number) => {
      i = Math.max(0, Math.min(frames - 1, Math.round(i)));
      let img = imgs[i];
      if (!img || !loaded[i]) {
        for (let d = 1; d < frames; d++) {
          if (imgs[i - d] && loaded[i - d]) { img = imgs[i - d]; break; }
          if (imgs[i + d] && loaded[i + d]) { img = imgs[i + d]; break; }
        }
      }
      if (!img || dead) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      cur = i;
    };
    const loadOne = (i: number) => {
      if (imgs[i]) return;
      const im = new Image(); imgs[i] = im;
      im.onload = () => {
        loaded[i] = true;
        if (!anyLoaded) { anyLoaded = true; wrap.classList.add("seq-live"); }
        draw(cur < 0 ? 0 : cur);
      };
      im.src = dir + String(i + 1).padStart(4, "0") + ".webp";
    };
    for (let i = 0; i < Math.min(14, frames); i++) loadOne(i);
    let next = 14;
    const batch = () => {
      if (dead) return;
      const end = Math.min(frames, next + 12);
      for (; next < end; next++) loadOne(next);
      if (next < frames) (window.requestIdleCallback ? requestIdleCallback(batch, { timeout: 900 }) : setTimeout(batch, 140));
    };
    batch();

    gsap.registerPlugin(ScrollTrigger);
    const play = { f: 0 };
    const tween = gsap.to(play, {
      f: frames - 1, ease: "none",
      onUpdate: () => draw(play.f),
      scrollTrigger: {
        trigger: wrap.closest("[data-seq-section]") || wrap,
        start: "top bottom", end: "bottom top", scrub: 0.55,
      },
    });
    return () => { dead = true; tween.scrollTrigger?.kill(); tween.kill(); };
  }, [desktopDir, mobileDir, frames, enabled]);

  return (
    <div ref={wrapRef} className={`seq-canvas ${className || ""}`} role="img" aria-label={label}>
      <img className="seq-poster" src={poster} alt="" loading="lazy" decoding="async" />
      <canvas ref={canvasRef} width={1280} height={720} aria-hidden="true" />
    </div>
  );
}
