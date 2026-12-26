"use client";
// Concept 1A hero — Light Editorial Luxury.
// Huge photorealistic lipstick on blush silk, giant outlined GORGEOUS
// behind it, glass price tags beside (never covering) the product.
// Scroll parallax: scene drifts up + scales, giant word slides the
// other way, copy fades — no skew, scroll speed capped in page.tsx.
import { useEffect, useRef } from "react";
import { byId, fmt, type Product } from "@/lib/gg-data";

const CatIcon = {
  lipstick: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M10 3.5c1.8.6 3 2 3.4 4L13 10H9.6L9.2 6C9.1 4.8 9.4 4 10 3.5Z" />
      <path d="M8.8 10h5.4v3H8.8zM8 13h7v8H8z" />
    </svg>
  ),
  drop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M12 3.5c3.2 4 5.5 7.3 5.5 10.4a5.5 5.5 0 1 1-11 0C6.5 10.8 8.8 7.5 12 3.5Z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8Z" />
    </svg>
  ),
};

export default function Hero({ onQuick }: { onQuick: (p: Product) => void }) {
  const lipstick = byId("ct-lipstick");
  const serum = byId("arencia-vitc");
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      el.style.setProperty("--hp", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero1a" id="top" ref={root}>
      <div className="hero1a-track">
        <div className="hero1a-sticky">
          <img
            className="hero1a-scene"
            src="/assets/gg/hero-silk.webp"
            alt="A huge burgundy and gold lipstick with serum and powder compact on blush silk"
            fetchPriority="high"
          />
          <div className="hero1a-veil" aria-hidden="true" />
          <div className="hero1a-word" aria-hidden="true">GORGEOUS</div>
          <span className="petal p1" aria-hidden="true" />
          <span className="petal p2" aria-hidden="true" />
          <span className="petal p3" aria-hidden="true" />
          <div className="wrap hero1a-grid">
            <div className="hero1a-copy">
              <span className="hero1a-pill">100% Authentic Imported Beauty</span>
              <span className="eyebrow hero1a-eyebrow">
                Authentic Imported Beauty —<br />Curated for Bangladesh
              </span>
              <h1>Beauty,<br /><em>without compromise.</em></h1>
              <p>
                Luxury originals, 100% genuine — hand-picked in Dhaka and
                Chittagong, delivered nationwide.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-wine" href="#shop">Shop Bestsellers →</a>
                <a className="hero1a-link" href="#categories">Explore New In</a>
              </div>
              <div className="hero1a-trust">
                <div>
                  <b>100% Authentic</b>
                  <span>Imported originals only</span>
                </div>
                <div>
                  <b>Fast Delivery</b>
                  <span>Nationwide, easy returns</span>
                </div>
                <div>
                  <b>4 Real Outlets</b>
                  <span>Banani · Dhanmondi · Uttara · Chittagong</span>
                </div>
              </div>
            </div>
          </div>
          <button
            className="glass-tag gt-lip"
            onClick={() => onQuick(lipstick)}
            aria-label={`Quick view ${lipstick.brand} ${lipstick.name}`}
          >
            <span className="gt-dot" aria-hidden="true" />
            <span>
              <b>{lipstick.brand} {lipstick.name}</b>
              <span>{fmt(lipstick.price)} · Authentic</span>
            </span>
          </button>
          <button
            className="glass-tag gt-serum"
            onClick={() => onQuick(serum)}
            aria-label={`Quick view ${serum.brand} ${serum.name}`}
          >
            <span>
              <b>{serum.brand} Vitamin C Booster</b>
              <span>{fmt(serum.price)} · Authentic</span>
            </span>
          </button>
        </div>
      </div>
      <div className="hero1a-cats" aria-label="Shop by category">
        <a href="#shop"><span className="cat-circle">{CatIcon.lipstick}</span>Makeup</a>
        <a href="#finder"><span className="cat-circle">{CatIcon.drop}</span>Skincare</a>
        <a href="#brands"><span className="cat-circle">{CatIcon.star}</span>Brands</a>
      </div>
    </section>
  );
}
