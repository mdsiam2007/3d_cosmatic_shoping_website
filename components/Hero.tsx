"use client";
// Cinematic hero: v2 lipstick frame sequence (public/sequences/hero[-m]/*.webp)
// scrubbed by scroll with GSAP ScrollTrigger.
//  Stage A  lipstick BIG centre, headline in, SEPHORA bg text behind product
//  Stage B  frames scrub (uncap/tilt), headline fully out, part callouts in
//           once parts settle — dots anchored in source-frame % coords INSIDE
//           the transformed canvas container, so they inherit scale/tilt/travel
//           and stay on their named part
//  Stage C  canvas shrinks to bottom-right corner, headline back, and only
//           serum + perfume + compact form the row (no centre clutter)
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/lib/data";
import { HERO_TRIO_CUTOUTS, USE_HERO_TRIO_CUTOUTS } from "@/lib/assets";

const CALLOUTS = [
  { id: "coCap", dir: "dir-r", left: "59%", top: "19%", label: "Lacquered Cap" },
  { id: "coBullet", dir: "dir-l", left: "42.5%", top: "24%", label: "Burgundy Bullet · Creamy Matte" },
  { id: "coCollar", dir: "dir-r", left: "46%", top: "44%", label: "Gold Collar" },
  { id: "coCase", dir: "dir-l", left: "43.8%", top: "72%", label: "Weighted Case" },
];
const SIDE_PRODUCTS = ["serum", "perfume", "compact"] as const;

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current, canvas = canvasRef.current;
    if (!root || !canvas) return;
    (window as any).__heroChoreo = true;
    const ctx = canvas.getContext("2d")!;
    const mob0 = window.innerWidth <= 820;
    const N = 96;
    const dir = mob0 ? "/sequences/hero-m/frame_" : "/sequences/hero/frame_";
    const imgs: HTMLImageElement[] = new Array(N);
    const loaded: boolean[] = new Array(N).fill(false);
    let cur = -1, dead = false;
    const draw = (i: number) => {
      i = Math.max(0, Math.min(N - 1, Math.round(i)));
      let img = imgs[i];
      if (!img || !loaded[i]) {
        for (let d = 1; d < N; d++) {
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
      im.onload = () => { loaded[i] = true; draw(cur < 0 ? 0 : cur); };
      im.src = dir + String(i + 1).padStart(4, "0") + ".webp";
    };
    for (let i = 0; i < 16; i++) loadOne(i);
    let next = 16;
    const batch = () => {
      if (dead) return;
      const end = Math.min(N, next + 12);
      for (; next < end; next++) loadOne(next);
      if (next < N) (window.requestIdleCallback ? requestIdleCallback(batch, { timeout: 900 }) : setTimeout(batch, 120));
    };
    batch();

    const entry = root.querySelector<HTMLElement>("#entry");
    const entryTimer = setTimeout(() => entry?.classList.add("done"), 2350);
    const seqEl = root.querySelector<HTMLElement>("#heroSeq")!;
    seqEl.style.pointerEvents = "auto";
    const onDbl = () => (window as any).__openModal?.("lipstick", seqEl);
    seqEl.addEventListener("dblclick", onDbl);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      seqEl.style.transform = "translate(-50%,-50%) scale(1.05)";
      loadOne(N - 1);
      const li = setInterval(() => { if (loaded[N - 1]) { draw(N - 1); clearInterval(li); } }, 200);
      return () => { dead = true; clearInterval(li); seqEl.removeEventListener("dblclick", onDbl); };
    }

    gsap.registerPlugin(ScrollTrigger);
    const gctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width:821px)", mobile: "(max-width:820px)" }, (c) => {
        const mob = !!c.conditions?.mobile;
        const q = (s: string) => root.querySelector(s) as HTMLElement;
        const serum = q('.hot[data-hot="serum"]'), perfume = q('.hot[data-hot="perfume"]'),
              compact = q('.hot[data-hot="compact"]');
        const play = { f: 0 };
        gsap.set(".hero-bgtext", { xPercent: -50, yPercent: -50, x: 0, scale: 1, opacity: 0.95 });
        gsap.set(seqEl, { xPercent: -50, yPercent: -50, x: () => window.innerWidth * (mob ? 0.02 : 0.055), scale: mob ? 1.0 : 1.0, rotateZ: 0, rotateY: 0, transformPerspective: 1200 });
        gsap.set([serum, perfume, compact], { scale: 0.92, opacity: 0.96 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.55, invalidateOnRefresh: true },
        });
        tl.to(play, { f: 10, duration: 0.4, onUpdate: () => draw(play.f) }, 0)
          .to([serum, perfume, compact], { y: -14, duration: 0.55 }, 0)
          .to(".hero-bgtext", { x: () => -window.innerWidth * 0.035, scale: 1.05, opacity: 1, duration: 1.45, ease: "power1.inOut" }, 0.55)
          .to(".hero-bgtext", { x: () => -window.innerWidth * 0.04, y: -30, scale: 0.9, opacity: 0.42, duration: 1.1, ease: "power2.inOut" }, 2.7)
          // callouts only once parts settled; hold; out before corner travel
          .to(["#coCap", "#coBullet", "#coCollar", "#coCase"], { autoAlpha: 1, duration: 0.35, stagger: 0.06 }, 1.82)
          .to(["#coCap", "#coBullet", "#coCollar", "#coCase"], { autoAlpha: 0, duration: 0.35 }, 2.55)
          // Stage B: uncap scrub + scale + diagonal tilt; headline fully out
          .to(play, { f: N - 1, duration: 1.6, onUpdate: () => draw(play.f) }, 0.4)
          .to(seqEl, { scale: mob ? 1.04 : 1.08, x: () => window.innerWidth * (mob ? 0.02 : 0.045), y: 36, rotateZ: -3, rotateY: -5, duration: 1.45, ease: "power1.inOut" }, 0.55)
          .to(".hero-copy", { autoAlpha: 0, x: mob ? 0 : -56, duration: 0.45, ease: "power1.in" }, 0.55)
          .to(serum, { x: mob ? -14 : -40, y: mob ? -26 : -24, scale: 1.1, duration: 1.45 }, 0.55)
          .to(perfume, { x: mob ? 10 : 26, y: mob ? -34 : -66, scale: 1.12, duration: 1.45 }, 0.55)
          .to(compact, { x: mob ? 16 : 40, y: mob ? -20 : -44, scale: 1.08, duration: 1.45 }, 0.55)
          // Stage C: shrink to bottom-right corner, row + headline back
          .to(seqEl, { scale: mob ? 0.55 : 0.58, rotateZ: -8, rotateY: -4, x: () => window.innerWidth * (mob ? 0.22 : 0.29), y: () => window.innerHeight * (mob ? 0.22 : 0.2), duration: 1.1, ease: "power2.inOut" }, 2.7)
          .to(".hero-copy", { autoAlpha: 1, x: 0, y: mob ? -6 : 0, duration: 0.7, ease: "power2.out" }, 2.95)
          .to(serum, { x: mob ? 58 : -40, y: mob ? -14 : 178, scale: 1, duration: 1.1, ease: "power2.inOut" }, 2.7)
          .to(compact, { x: mob ? -78 : -500, y: mob ? -20 : 30, scale: 1, duration: 1.1, ease: "power2.inOut" }, 2.7)
          .to(perfume, { x: mob ? -34 : -270, y: mob ? -12 : 96, scale: 1, duration: 1.1, ease: "power2.inOut" }, 2.7)
          .to(["#heroHint", ".scroll-hint"], { autoAlpha: 0, duration: 0.45 }, 1.15)
          .to(play, { f: N - 1, duration: 0.2, onUpdate: () => draw(play.f) }, 3.6);
      });
    }, root);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => { dead = true; clearTimeout(entryTimer); window.removeEventListener("load", onLoad); seqEl.removeEventListener("dblclick", onDbl); gctx.revert(); };
  }, []);

  return (
    <div id="heroWrap" ref={rootRef}>
      <div className="entry" id="entry" aria-hidden="true">
        <div className="entry-spot" />
        <img className="entry-lip" src="/sequences/hero/frame_0001.webp" alt="" />
        <div className="entry-word">LUXURY&nbsp;BEAUTY</div>
        <div className="entry-bar"><span /></div>
      </div>
      <section id="hero" aria-label="Featured beauty scene">
        <div className="hero-panel">
          <div className="hero-bgtext" id="heroBgText" aria-hidden="true"><span>SEPHORA</span></div>
          <div className="hero-seq" id="heroSeq" aria-hidden="true">
            <canvas id="heroCanvas" ref={canvasRef} width={1280} height={720} />
            <div className="hero-callouts" id="heroCallouts">
              {CALLOUTS.map((c) => (
                <div key={c.id} className={`co ${c.dir}`} id={c.id} style={{ left: c.left, top: c.top }}>
                  <span className="dot" /><span className="line" /><span className="co-label">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-bgtext hero-bgtext-front" aria-hidden="true"><span>SEPHORA</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow fade-item">Luxury Beauty · Skin First</p>
              <h1 id="heroTitle">Beauty without <em>compromise</em></h1>
              <p className="lede">The Sephora icons you love, reimagined as a living 3D vanity. Hover any product to preview it — double-click to open it. Scroll, and watch the lipstick uncap.</p>
              <div className="hero-cta">
                <a className="btn btn-solid magnetic" href="#bestsellers">Shop Bestsellers <span className="arr">→</span></a>
                <a className="btn btn-ghost magnetic" href="#categories">Explore Collection <span className="arr">→</span></a>
              </div>
              <div className="hero-proof">
                <div className="avatars" aria-hidden="true">
                  <span style={{ background: "linear-gradient(140deg,#C97F52,#8A4A63)" }}>S</span>
                  <span style={{ background: "linear-gradient(140deg,#E75480,#7A1E42)" }}>R</span>
                  <span style={{ background: "linear-gradient(140deg,#C9973F,#7A1E42)" }}>A</span>
                  <span style={{ background: "linear-gradient(140deg,#5E1230,#2A0715)" }}>M</span>
                </div>
                <div><span className="stars">★★★★★<b>4.9</b></span><br />from Beauty Insiders everywhere</div>
              </div>
            </div>
            <div className="stage" id="stage">
              <div className="stage-tilt" id="stageTilt">
                <div className="floor" />
                <div className="petal" style={{ right: "38%", bottom: "16%" }} data-depth="14" />
                <div className="petal" style={{ right: "4%", bottom: "26%", transform: "rotate(40deg)" }} data-depth="18" />
                <div id="pearls" />
                {SIDE_PRODUCTS.map((id) => {
                  const p = PRODUCTS[id];
                  return (
                    <div key={id} className="hot" role="button" tabIndex={0} data-hot={id} data-depth="24"
                      aria-label={`${p.brand} ${p.name}. Click for details, double-click to quick view.`}>
                      <span className="ph"><img decoding="async" src={USE_HERO_TRIO_CUTOUTS ? HERO_TRIO_CUTOUTS[id] : p.img} alt={`${p.brand} ${p.name}`} /></span>
                      <span className="tip" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="hero-hint" id="heroHint">Hover a product &middot; Double-click to open</div>
          <div className="scroll-hint" aria-hidden="true">Scroll to uncap</div>
          <div className="trust-row">
            <div className="trust"><svg viewBox="0 0 24 24"><path d="M12 21c-5-3.5-8-7-8-11V5l8-2 8 2v5c0 4-3 7.5-8 11Z" /><path d="m9 11.5 2 2 4-4.5" /></svg><div><b>100% Authentic</b><span>Sourced from the brands</span></div></div>
            <div className="trust"><svg viewBox="0 0 24 24"><path d="M12 3c3 4.5 6 8 6 11a6 6 0 1 1-12 0c0-3 3-6.5 6-11Z" /></svg><div><b>Clean at Sephora</b><span>Formulas you can trust</span></div></div>
            <div className="trust"><svg viewBox="0 0 24 24"><path d="M3 8h11v9H3zM14 11h4l3 3v3h-7z" /><circle cx="7" cy="19" r="1.8" /><circle cx="17.5" cy="19" r="1.8" /></svg><div><b>Free Shipping</b><span>For Beauty Insiders</span></div></div>
            <div className="trust"><svg viewBox="0 0 24 24"><path d="M4 10a8 8 0 0 1 14-4l2 2M20 14a8 8 0 0 1-14 4l-2-2" /><path d="M20 4v4h-4M4 20v-4h4" /></svg><div><b>Easy Returns</b><span>In store &amp; online</span></div></div>
          </div>
        </div>
      </section>
    </div>
  );
}
