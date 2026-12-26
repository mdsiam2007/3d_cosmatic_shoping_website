"use client";
import { useEffect, useState } from "react";

const MESSAGES = [
  <>✦&nbsp; 100% authentic imported beauty &nbsp;✦&nbsp; Banani · Dhanmondi · Uttara · Chittagong &nbsp;✦&nbsp; Since 2014 &nbsp;✦</>,
  <>✦&nbsp; Fast nationwide delivery · easy returns &nbsp;✦&nbsp; Beauty without compromise &nbsp;✦</>,
];

export const Icon = {
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8Z" /></svg>
  ),
  bag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Z" />
      <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" strokeLinecap="round" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  ),
};

export default function Header({
  wishCount, bagCount, bump, onSearch, onWishlist, onBag,
}: {
  wishCount: number; bagCount: number; bump: boolean;
  onSearch: () => void; onWishlist: () => void; onBag: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [msg, setMsg] = useState(0);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 4200);
    return () => { window.removeEventListener("scroll", onScroll); clearInterval(t); };
  }, []);

  const links: [string, string][] = [
    ["Shop", "#shop"], ["Brands", "#brands"], ["Skincare", "#finder"],
    ["Makeup", "#categories"], ["Hair & Body", "#offers"], ["Sale", "#offers"],
  ];

  return (
    <>
      <div className="announce" aria-live="polite">{MESSAGES[msg]}</div>
      <header className={`site${scrolled ? " scrolled" : ""}`}>
        <div className="wrap header-in">
          <button className="icon-btn burger" aria-label="Open menu" onClick={() => setMenu(true)}>
            {Icon.menu}
          </button>
          <a className="logo" href="#top" aria-label="Go Go Gorgeous home">
            <span className="lg-top">GO GO <i className="script">Gorgeous</i></span>
            <span className="lg-sub">Beauty Without Compromise</span>
          </a>
          <nav className="main" aria-label="Main">
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Search products" onClick={onSearch}>{Icon.search}</button>
            <button className="icon-btn" aria-label={`Wishlist, ${wishCount} items`} onClick={onWishlist}>
              <span style={{ display: "grid" }} className="wish-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  <path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8Z" />
                </svg>
              </span>
              {wishCount > 0 && <span className="badge">{wishCount}</span>}
            </button>
            <button className="icon-btn" aria-label={`Shopping bag, ${bagCount} items`} onClick={onBag}>
              {Icon.bag}
              {bagCount > 0 && <span className={`badge${bump ? " bump" : ""}`}>{bagCount}</span>}
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu${menu ? " on" : ""}`} aria-hidden={!menu}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="logo"><span className="lg-top">GO GO <i className="script">Gorgeous</i></span></span>
          <button className="close-x" aria-label="Close menu" onClick={() => setMenu(false)}>×</button>
        </div>
        <nav>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
          ))}
        </nav>
        <p style={{ marginTop: "auto", color: "var(--muted)" }}>
          Banani 01716400425 · Dhanmondi 01336440505 · Uttara 01329950805
        </p>
      </div>
    </>
  );
}
