"use client";
import { useState } from "react";
import Sequence from "./Sequence";
import { BRANDS, OUTLETS, byId, type Product } from "@/lib/gg-data";
import type { ShopFilter } from "./Shop";

export function BrandWall() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <div className="marquee" id="brands" aria-label="Brands available at Go Go Gorgeous">
      <div className="mq-track">
        {row.map((b, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 52 }}>
            <span style={{ padding: 0 }}>{i % 3 === 1 ? <i>{b}</i> : b}</span>
            <b aria-hidden="true">✦</b>
          </span>
        ))}
      </div>
    </div>
  );
}

const CATS: { title: string; eyebrow: string; text: string; filter: ShopFilter; img: string; bg: string; wide?: boolean }[] = [
  { title: "Makeup", eyebrow: "Best-selling makeup", filter: "Makeup", wide: true,
    text: "Foundation, concealer, glow — the icons Bangladesh reaches for every day.",
    img: byId("elf-halo-filter").img,
    bg: "linear-gradient(140deg,#5e1230,#b83a5e)" },
  { title: "Lips", eyebrow: "Best-selling lipsticks", filter: "Lips",
    text: "Matte, gloss, stain and oil — every finish, every shade mood.",
    img: byId("ct-lipstick").img,
    bg: "linear-gradient(140deg,#7a1a3e,#d45d7e)" },
  { title: "Skincare", eyebrow: "Pamper your skin", filter: "Skincare",
    text: "Serums and creams that earn their place on your shelf.",
    img: "/assets/cutouts/serum.png",
    bg: "linear-gradient(140deg,#8a5a2b,#c99a4a)" },
  { title: "K-Beauty", eyebrow: "Glass-skin edit", filter: "K-Beauty",
    text: "Medicube, Dr. Althea, Arencia — Seoul's viral shelf, now in Dhaka.",
    img: byId("medicube-night-mask").img,
    bg: "linear-gradient(140deg,#4a2a5e,#8a5aa8)" },
  { title: "Trending Now", eyebrow: "Internet sensation", filter: "Trending",
    text: "What everyone is adding to bag this week.",
    img: byId("elf-blush-wand").img,
    bg: "linear-gradient(140deg,#3d0a1d,#7a1a3e)" },
  { title: "New Arrival", eyebrow: "Just dropped", filter: "New", wide: true,
    text: "Fresh off the shelf — Haus Labs, Kiko, Rare Beauty and more, just landed.",
    img: byId("rare-highlighter").img,
    bg: "linear-gradient(140deg,#6d1538,#c99a4a)" },
];

export function Categories({ go }: { go: (f: ShopFilter) => void }) {
  return (
    <section className="section" id="categories" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Discover</span>
            <h2>Start with a <em>mood</em></h2>
            <p>Four outlets, one promise — if it is on our shelf, it is 100% authentic and imported.</p>
          </div>
        </div>
        <div className="cat-grid">
          {CATS.map((c) => (
            <button key={c.title} className={`cat-tile reveal${c.wide ? " wide" : ""}`}
              style={{ "--tile-bg": c.bg } as React.CSSProperties}
              onClick={() => go(c.filter)}
              aria-label={`Shop ${c.title}`}>
              <img src={c.img} alt="" loading="lazy" />
              <span className="eyebrow">{c.eyebrow}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="go">Shop now →</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Film({
  act, word, eyebrow, title, text, callouts, cta, onCta,
}: {
  act: "act2" | "act3"; word: string; eyebrow: string;
  title: React.ReactNode; text: string;
  callouts: [string, string][]; cta: string; onCta: () => void;
}) {
  return (
    <section className="film">
      <div className="film-track" data-seq-track>
        <div className="film-sticky">
          <div className="film-word" aria-hidden="true">{word}</div>
          <div className="wrap film-grid">
            <div className="film-stage">
              <div className="hero-glow" aria-hidden="true" />
              <Sequence act={act} label={`${word} product film, scrubbed by scroll`} />
            </div>
            <div className="film-copy">
              <span className="eyebrow">{eyebrow}</span>
              <h2>{title}</h2>
              <p>{text}</p>
              <div className="callouts">
                {callouts.map(([b, s]) => (
                  <div className="callout" key={b}><b>{b}</b><span>{s}</span></div>
                ))}
              </div>
              <button className="btn btn-gold" style={{ marginTop: 30 }} onClick={onCta}>{cta} →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Offers({ go }: { go: (f: ShopFilter) => void }) {
  const offers = [
    { title: "Big Deals", text: "Our deal shelf — luxury icons and everyday heroes at prices worth rushing for.",
      img: byId("ct-setting-spray").img, bg: "linear-gradient(140deg,#fdf0e6,#f3dad6)", f: "Trending" as ShopFilter },
    { title: "Combo & Gift Deals", text: "Curated combos and gift-ready sets for the beauty lover in your life.",
      img: "/assets/cutouts/perfume.png", bg: "linear-gradient(140deg,#fbf3df,#efd9ae)", f: "New" as ShopFilter },
    { title: "Makeup Bouquet", text: "A bouquet, but make it beauty — build one in store with our team.",
      img: byId("elf-lip-oil").img, bg: "linear-gradient(140deg,#fbe9ee,#f3c9d4)", f: "Lips" as ShopFilter },
  ];
  return (
    <section className="section" id="offers">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Offers</span>
            <h2>Worth <em>rushing</em> for</h2>
          </div>
        </div>
        <div className="offer-grid">
          {offers.map((o) => (
            <button key={o.title} className="offer reveal" style={{ background: o.bg }}
              onClick={() => go(o.f)} aria-label={`Explore ${o.title}`}>
              <img src={o.img} alt="" loading="lazy" />
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <span className="go">Explore →</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const TRUST = [
  { t: "100% Authentic", p: "Every product is authentic and imported — never a copy, never a compromise. That is the whole promise.",
    icon: <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z" /> },
  { t: "Nationwide Delivery", p: "Fast delivery across Bangladesh, from Dhaka to every district — your shelf, restocked.",
    icon: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></> },
  { t: "Easy Returns", p: "Changed your mind? Easy return support through our outlets and customer care.",
    icon: <path d="M4 10a8 8 0 1 1 2 6M4 16v-6h6" /> },
  { t: "Real Outlets, Real Advice", p: "Banani, Dhanmondi, Uttara and Chittagong — swatch, shade-match and ask our team in person.",
    icon: <><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></> },
];

export function Trust() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="trust-grid">
          {TRUST.map((t) => (
            <div className="trust reveal" key={t.t}>
              <div className="t-ico">
                <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">{t.icon}</svg>
              </div>
              <h3>{t.t}</h3>
              <p>{t.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section className="section founder" id="story">
      <div className="wrap founder-grid">
        <div className="reveal">
          <span className="eyebrow">Our Story</span>
          <h2>From a Facebook page<br />to <em>four outlets.</em></h2>
          <p>
            What began in 2014 with a Facebook page and a dream has grown into a
            trusted beauty destination — a 360° beauty solution, from drugstore
            essentials to luxury brands, all 100% authentic and imported.
          </p>
          <blockquote>
            “I will never sell anything I wouldn’t use myself, because your skin
            deserves care, not compromise.”
          </blockquote>
          <p>
            Go Go Gorgeous stands for authenticity, quality, and empowering
            confidence — one genuine product at a time.
          </p>
          <div className="founder-sign">
            <b>Mim Mahmud</b>
            <span>Founder &amp; CEO, Go Go Gorgeous</span>
          </div>
        </div>
        <div className="founder-visual reveal" aria-hidden="true">
          <div className="ring" /><div className="ring ring2" />
          <img src="/assets/cutouts/perfume.png" alt="" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function Outlets() {
  return (
    <section className="section" id="outlets">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Visit Us</span>
            <h2>Four outlets, <em>one promise</em></h2>
            <p>Swatch it, shade-match it, take it home today.</p>
          </div>
          <a className="btn btn-ghost" href="mailto:info@gogogorgeous.com.bd">info@gogogorgeous.com.bd</a>
        </div>
        <div className="outlet-grid">
          {OUTLETS.map((o) => (
            <div className="outlet reveal" key={o.name}>
              <span className="city">{o.city}</span>
              <h3>{o.name}</h3>
              <p>{o.address}</p>
              {o.phone ? (
                <a className="call" href={`tel:${o.phone}`}>☎ {o.phone}</a>
              ) : (
                <a className="call" href="mailto:info@gogogorgeous.com.bd">✉ Email us</a>
              )}
              <a className="call" style={{ marginTop: 0 }}
                href={`https://www.google.com/maps/search/${encodeURIComponent("Go Go Gorgeous " + o.address)}`}
                target="_blank" rel="noreferrer">
                Get directions ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMsg("Please enter a valid email address.");
      return;
    }
    setMsg(`Welcome to the gorgeous list, ${email.trim()} — first dibs on drops and deals are yours.`);
    setEmail("");
  };
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="newsletter reveal">
          <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>The Gorgeous List</span>
          <h2>First dibs on <em>every drop</em></h2>
          <p>New arrivals, big deals and restock alerts — straight to your inbox.
            No spam, only gorgeous.</p>
          <form className="news-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com" aria-label="Email address" />
            <button className="btn btn-gold" type="submit">Join the list</button>
          </form>
          <p className="news-msg" aria-live="polite">{msg}</p>
        </div>
      </div>
    </section>
  );
}

export function Footer({ go }: { go: (f: ShopFilter) => void }) {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#top">
              <span className="lg-top">GO GO <i className="script">Gorgeous</i></span>
              <span className="lg-sub">Beauty Without Compromise</span>
            </a>
            <p className="footer-note">
              100% authentic makeup, skincare and beauty — imported, trusted and
              loved across Bangladesh since 2014.
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              {(["Makeup", "Lips", "Skincare", "K-Beauty", "Trending", "New"] as ShopFilter[]).map((f) => (
                <li key={f}><button onClick={() => go(f)}>{f === "New" ? "New Arrival" : f}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#finder">Shade &amp; Routine Finder</a></li>
              <li><a href="#offers">Offers</a></li>
              <li><a href="#story">Our Story</a></li>
              <li><a href="#outlets">Outlets</a></li>
              <li><a href="https://gogogorgeous.com.bd/" target="_blank" rel="noreferrer">gogogorgeous.com.bd ↗</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:01716400425">Banani — 01716400425</a></li>
              <li><a href="tel:01336440505">Dhanmondi — 01336440505</a></li>
              <li><a href="tel:01329950805">Uttara — 01329950805</a></li>
              <li><a href="mailto:info@gogogorgeous.com.bd">info@gogogorgeous.com.bd</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Go Go Gorgeous. Beauty without compromise.</span>
          <span>Redesign concept — prices &amp; products from gogogorgeous.com.bd</span>
        </div>
      </div>
    </footer>
  );
}
