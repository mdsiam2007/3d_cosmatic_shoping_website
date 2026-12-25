"use client";
// V2 "Four films, one store" — 4 full-screen scroll-scrubbed cinematic acts.
// Frames are white-bg Flow videos keyed to transparency (scripts/key-v2.py),
// composited over a designed gradient per act. One progress value p in [0,1]
// drives frame, giant word, headline landing beat, labels and hotspot arming.
import { useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/lib/data";

type ActCfg = {
  id: string; dir: string; word: string; micro: string;
  headline: React.ReactNode; sub: string; cta: string; ctaHref: string;
  productId: string; benefit: string; centerHeadline?: boolean;
  labels?: { text: string; x: number; y: number; side: "l" | "r" }[];
  claims?: string[];
  hot: { x: number; y: number; w: number; h: number }; // % of stage
};

const ACTS: ActCfg[] = [
  {
    id: "act1", dir: "act1", word: "GORGEOUS", micro: "01 / Lipstick",
    headline: <>Your shade of<br /><em>beautiful.</em></>,
    sub: "Matte Revolution in Pillow Talk — scroll, and watch it uncap itself.",
    cta: "Shop lipstick", ctaHref: "#bestsellers", productId: "lipstick",
    benefit: "Velvet matte, zero feathering",
    hot: { x: 38, y: 8, w: 24, h: 84 },
  },
  {
    id: "act2", dir: "act2", word: "SILK", micro: "02 / Compact",
    headline: <>One compact,<br /><em>four acts.</em></>,
    sub: "Mirror, silk powder, puff and case — engineered to come apart beautifully.",
    cta: "Shop face", ctaHref: "#bestsellers", productId: "compact",
    benefit: "Blurs pores · 12-hour shine control",
    labels: [
      { text: "Vanity mirror", x: 65, y: 15, side: "r" },
      { text: "Silk powder", x: 35, y: 37, side: "l" },
      { text: "Velour puff", x: 65, y: 56, side: "r" },
      { text: "Rose-gold case", x: 65, y: 82, side: "r" },
    ],
    hot: { x: 36, y: 6, w: 28, h: 88 },
  },
  {
    id: "act3", dir: "act3", word: "LUMIERE", micro: "03 / Serum",
    headline: <>Skin first,<br /><em>lit from within.</em></>,
    sub: "One drop, drawn slowly. Brightening Renewal Serum by Lumiere.",
    cta: "Shop skincare", ctaHref: "#bestsellers", productId: "serum",
    benefit: "Vitamin C + Hyaluronic Acid",
    claims: ["Vitamin C", "Hyaluronic Acid", "Visible glow in 7 days"],
    hot: { x: 40, y: 6, w: 20, h: 88 },
  },
  {
    id: "act4", dir: "act4", word: "SEPHORA", micro: "04 / The Bag",
    headline: <>Your beauty,<br /><em>beautifully packed.</em></>,
    sub: "Lipstick, serum and compact — your icons pack themselves. Free shipping for Insiders.",
    cta: "Build your bag", ctaHref: "#bestsellers", productId: "lipstick",
    benefit: "Free shipping · 2 free samples",
    centerHeadline: true,
    hot: { x: 30, y: 6, w: 40, h: 88 },
  },
];

function Act({ cfg }: { cfg: ActCfg }) {
  const secRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hotRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pop, setPop] = useState<null | { side: string; style: React.CSSProperties }>(null);
  const p = PRODUCTS[cfg.productId];

  useEffect(() => {
    const sec = secRef.current!, canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { desynchronized: true })!;
    const mob = window.innerWidth <= 820;
    const frames = mob ? 48 : 72;
    const dir = `/sequences/${cfg.dir}${mob ? "-m" : ""}/frame_`;
    const imgs: HTMLImageElement[] = new Array(frames);
    const loaded = new Array(frames).fill(false);
    let dead = false, started = false, cur = -1, playhead = 0, target = 0;
    let secTop = 0, secH = 1, lastP = -1, lastLanding = false, lastBeat = "", lastT = performance.now();
    const measure = () => {
      const r = sec.getBoundingClientRect();
      secTop = r.top + window.scrollY; secH = r.height;
    };

    const draw = (fi: number) => {
      fi = Math.max(0, Math.min(frames - 1, Math.round(fi)));
      let img = imgs[fi];
      if (!img || !loaded[fi]) {
        for (let d = 1; d < frames; d++) {
          if (imgs[fi - d] && loaded[fi - d]) { img = imgs[fi - d]; break; }
          if (imgs[fi + d] && loaded[fi + d]) { img = imgs[fi + d]; break; }
        }
      }
      if (!img || dead) return;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      // fit-height on desktop; on portrait phones cap the width too, so the
      // product is not cropped to a giant slice and the gradient shows
      const portrait = W < H;
      const dh = H * (portrait ? 0.78 : 0.905);
      let scale = dh / img.naturalHeight;
      if (portrait) scale = Math.min(scale, (W * 1.45) / img.naturalWidth);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      ctx.drawImage(img, (W - w) / 2, portrait ? H * 0.06 : H * 0.082, w, h);
      cur = fi;
    };
    // Preload + decode every frame ahead of the scrub (6 at a time), so
    // scrolling never waits on network or WebP decode mid-gesture.
    const queue: number[] = [];
    let inflight = 0;
    const pump = () => {
      while (!dead && inflight < 6 && queue.length) {
        const i = queue.shift()!;
        inflight++;
        const im = new Image(); imgs[i] = im;
        im.decoding = "async";
        im.src = dir + String(i + 1).padStart(4, "0") + ".webp";
        const done = () => {
          inflight--; loaded[i] = true;
          if (cur < 0 || i === Math.round(playhead * (frames - 1))) draw(playhead * (frames - 1));
          pump();
        };
        if (im.decode) im.decode().then(done, done);
        else { im.onload = done; im.onerror = done; }
      }
    };
    const startLoading = () => {
      if (started) return; started = true;
      queue.push(0, frames - 1);
      for (let i = 1; i < frames - 1; i++) queue.push(i);
      pump();
    };
    const io = new IntersectionObserver(
      (es) => { if (es[0].isIntersecting) startLoading(); },
      { rootMargin: "300% 0px" }
    );
    io.observe(sec);
    if (cfg.id === "act1") startLoading();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      // source frames are 1600x900 — a bigger backing store only upscales
      const dpr = Math.min(1.25, window.devicePixelRatio || 1, 1152 / Math.max(1, r.height));
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      measure();
      cur = -1; draw(playhead * (frames - 1));
    };
    resize();
    let resizeT = 0;
    const onResize = () => { clearTimeout(resizeT); resizeT = window.setTimeout(resize, 120); };
    window.addEventListener("resize", onResize);
    window.addEventListener("load", measure);

    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      const vh = window.innerHeight;
      const top = secTop - window.scrollY;
      if (top + secH < -vh || top > vh * 2) return;
      const total = secH - vh;
      target = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 0;
      // snappy time-based playhead: follows the capped scroll ~1:1
      playhead += (target - playhead) * (1 - Math.exp(-dt * 22));
      if (Math.abs(target - playhead) < 0.0006) playhead = target;
      // quantize --p: a custom-property write invalidates the subtree,
      // so only write when it visibly changes (~200 steps per act)
      const qp = Math.round(playhead * 200) / 200;
      if (qp !== lastP) { lastP = qp; sec.style.setProperty("--p", qp.toFixed(3)); }
      const landing = playhead > 0.78;
      if (landing !== lastLanding) { lastLanding = landing; sec.classList.toggle("landing", landing); }
      const beat = playhead < 0.34 ? "0" : playhead < 0.67 ? "1" : "2";
      if (beat !== lastBeat) { lastBeat = beat; sec.dataset.beat = beat; }
      // glow filter is expensive on a full-screen canvas: hover only,
      // never while the scrub is moving
      if (Math.abs(target - playhead) > 0.004) sec.classList.remove("glow");
      const fi = playhead * (frames - 1);
      if (Math.round(fi) !== cur) draw(fi);
    };
    raf = requestAnimationFrame(tick);
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", onResize); window.removeEventListener("load", measure); };
  }, [cfg]);

  const placePopup = () => {
    const hot = hotRef.current!, popEl = popRef.current;
    const a = hot.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    const pw = Math.min(300, vw - 32), ph = popEl?.offsetHeight || 210;
    if (vw <= 820) { setPop({ side: "sheet", style: {} }); return; }
    // open toward available space
    let side: string, left: number, top: number;
    if (a.left + a.width / 2 < vw / 2) { side = "right"; left = a.right + 18; }
    else { side = "left"; left = a.left - pw - 18; }
    top = a.top + a.height / 2 - ph / 2;
    if (a.top < 280 && top < 90) { side = "below"; left = a.left + a.width / 2 - pw / 2; top = a.bottom + 14; }
    if (vh - a.bottom < 280 && top + ph > vh - 16) { side = "above"; left = a.left + a.width / 2 - pw / 2; top = a.top - ph - 14; }
    left = Math.max(16, Math.min(vw - pw - 16, left));
    top = Math.max(16, Math.min(vh - ph - 16, top));
    setPop({ side, style: { left, top, width: pw } });
  };

  const togglePop = () => { if (pop) setPop(null); else placePopup(); };
  const quickView = () => { setPop(null); (window as any).__openModal?.(cfg.productId, hotRef.current); };
  const addBag = (e: React.MouseEvent) => {
    e.stopPropagation();
    (window as any).__addToBag?.(cfg.productId, 1, e.currentTarget, null, null);
  };

  return (
    <section ref={secRef} className={`act ${cfg.id}`} id={cfg.id} aria-label={cfg.micro}>
      <div className="act-stage">
        <div className="act-bg" aria-hidden="true" />
        <div className="act-word" aria-hidden="true">{cfg.word}</div>
        <div className="act-vignette" aria-hidden="true" />
        <canvas ref={canvasRef} className="act-canvas" aria-hidden="true" />
        <div className="act-pearls" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        {cfg.id === "act4" && (
          <div className="act-sparkles" aria-hidden="true">
            <span /><span /><span /><span /><span /><span />
          </div>
        )}
        <p className="act-micro act-micro-l">{cfg.micro}</p>
        <p className="act-micro act-micro-r">Scroll to play ↓</p>

        {cfg.labels?.map((l) => (
          <div key={l.text} className={`act-label ${l.side}`} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
            <span className="act-label-line" />{l.text}
          </div>
        ))}
        {cfg.claims && (
          <div className="act-claims" aria-hidden="true">
            {cfg.claims.map((c, i) => <span key={c} data-claim={i}>{c}</span>)}
          </div>
        )}

        <div className={`act-copy ${cfg.centerHeadline ? "center" : ""}`}>
          <h2>{cfg.headline}</h2>
          <p>{cfg.sub}</p>
          <a className="btn act-cta" href={cfg.ctaHref}>{cfg.cta} <span className="arr">→</span></a>
        </div>

        <button
          ref={hotRef} type="button" className="act-hot"
          style={{ left: `${cfg.hot.x}%`, top: `${cfg.hot.y}%`, width: `${cfg.hot.w}%`, height: `${cfg.hot.h}%` }}
          aria-label={`${p.brand} ${p.name} — hover to glow, click for details, double-click for quick view`}
          onMouseEnter={() => secRef.current?.classList.add("glow")}
          onMouseLeave={() => secRef.current?.classList.remove("glow")}
          onFocus={() => secRef.current?.classList.add("glow")}
          onBlur={() => secRef.current?.classList.remove("glow")}
          onClick={togglePop}
          onDoubleClick={quickView}
        />
        <p className="act-hint">Hover the product · click for details · double-click to open</p>

        {pop && (
          <div ref={popRef} className="act-pop" data-side={pop.side} style={pop.style} role="dialog" aria-label={`${p.brand} ${p.name}`}>
            <button type="button" className="act-pop-x" aria-label="Close" onClick={() => setPop(null)}>✕</button>
            <p className="act-pop-brand">{p.brand}</p>
            <h3>{p.name}</h3>
            <p className="act-pop-shade">{p.shade} · ★ {p.rating} ({p.reviews})</p>
            <p className="act-pop-benefit">{cfg.benefit}</p>
            <p className="act-pop-price"><b>${p.price.toFixed(2)}</b>{p.was && <s>${p.was.toFixed(2)}</s>}</p>
            <div className="act-pop-actions">
              <button type="button" className="btn btn-solid act-pop-add" onClick={addBag}>Add to Bag</button>
              <button type="button" className="btn btn-ghost" onClick={quickView}>Quick view</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Acts({ part }: { part: 1 | 2 | 3 | 4 }) {
  return <Act cfg={ACTS[part - 1]} />;
}
