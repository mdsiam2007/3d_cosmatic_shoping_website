"use client";
// Go Go Gorgeous — full redesign (Next.js App Router).
// Cinematic scroll-scrubbed hero + complete shopping experience:
// categories, filter/sort/search shop, quick view, wishlist, bag with
// checkout, shade & routine finder, offers, founder story, outlets.
import { useCallback, useEffect, useRef, useState } from "react";
import Header from "@/components/gg/Header";
import Hero from "@/components/gg/Hero";
import Shop, { type ShopFilter } from "@/components/gg/Shop";
import Finder from "@/components/gg/Finder";
import {
  BrandWall, Categories, Film, Offers, Trust, Founder, Outlets, Newsletter, Footer,
} from "@/components/gg/Sections";
import { SearchOverlay, QuickView, Drawer, type CartLine } from "@/components/gg/Overlays";
import { PRODUCTS, type Product } from "@/lib/gg-data";

export default function Page() {
  const [filter, setFilter] = useState<ShopFilter>("All");
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [cart, setCart] = useState<CartLine[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawer, setDrawer] = useState<"bag" | "wishlist" | null>(null);
  const [quick, setQuick] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const [bump, setBump] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((html: string) => {
    setToast(html);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  const addToBag = useCallback((p: Product, silent = false) => {
    setCart((c) => {
      const line = c.find((l) => l.product.id === p.id);
      if (line) return c.map((l) => (l.product.id === p.id ? { ...l, qty: Math.min(9, l.qty + 1) } : l));
      return [...c, { product: p, qty: 1 }];
    });
    setBump(true);
    setTimeout(() => setBump(false), 500);
    if (!silent) showToast(`Added to bag — <b>${p.brand} ${p.name}</b>`);
  }, [showToast]);

  const toggleWish = useCallback((p: Product) => {
    setWishlist((w) => {
      const next = new Set(w);
      if (next.has(p.id)) { next.delete(p.id); showToast(`Removed from wishlist — <b>${p.name}</b>`); }
      else { next.add(p.id); showToast(`Saved to wishlist — <b>${p.name}</b>`); }
      return next;
    });
  }, [showToast]);

  const goShop = useCallback((f: ShopFilter) => {
    setFilter(f);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const openQuick = useCallback((p: Product) => {
    setSearchOpen(false);
    setDrawer(null);
    setQuick(p);
  }, []);

  // Scroll-speed cap: a fast flick cannot skip the cinematic acts.
  // Wheel deltas are clamped so the animation always plays in front of
  // the eyes. No scroll skew anywhere.
  useEffect(() => {
    const CAP = 120; // px per wheel event
    const onWheel = (e: WheelEvent) => {
      if (searchOpen || drawer || quick) return;
      if (e.ctrlKey) return; // pinch-zoom
      const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      if (Math.abs(dy) > CAP) {
        e.preventDefault();
        window.scrollBy({ top: Math.sign(dy) * CAP, behavior: "auto" });
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [searchOpen, drawer, quick]);

  // Reveal-on-scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Escape closes overlays; body scroll locks while any overlay is open
  useEffect(() => {
    const anyOpen = searchOpen || drawer !== null || quick !== null;
    document.body.style.overflow = anyOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSearchOpen(false); setDrawer(null); setQuick(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [searchOpen, drawer, quick]);

  const bagCount = cart.reduce((s, l) => s + l.qty, 0);
  const wishlistItems = PRODUCTS.filter((p) => wishlist.has(p.id));

  return (
    <>
      <Header
        wishCount={wishlist.size}
        bagCount={bagCount}
        bump={bump}
        onSearch={() => setSearchOpen(true)}
        onWishlist={() => setDrawer("wishlist")}
        onBag={() => setDrawer("bag")}
      />
      <main>
        <Hero onQuick={openQuick} />
        <BrandWall />
        <Categories go={goShop} />
        <Shop
          filter={filter} setFilter={setFilter} wishlist={wishlist}
          onWish={toggleWish} onQuick={openQuick} onAdd={(p) => addToBag(p)}
        />
        <Film
          act="act2" word="POWDER"
          eyebrow="The Finish"
          title={<>Set it. Blur it.<br /><em>Glow through it.</em></>}
          text="Watch the compact open layer by layer — mirror, powder, puff — the same ritual our best-selling setting powders bring to your bag every morning."
          callouts={[
            ["01 — Mirror", "Check the light before you commit."],
            ["02 — Powder", "Halo Glow and Easy Bake blur without flattening."],
            ["03 — Puff", "Press, don't drag — that is the airbrush secret."],
          ]}
          cta="Shop setting powders"
          onCta={() => goShop("Makeup")}
        />
        <Finder wishlist={wishlist} onWish={toggleWish} onQuick={openQuick}
          onAdd={(p) => addToBag(p)} />
        <Film
          act="act3" word="SERUM"
          eyebrow="The Ritual"
          title={<>One dropper.<br /><em>Glass skin.</em></>}
          text="K-beauty masks, vitamin C boosters and the serums Bangladesh swears by — authentic, imported, and matched to your skin by people who use them."
          callouts={[
            ["01 — Cleanse", "Start with a gentle, low-pH wash."],
            ["02 — Treat", "Niacinamide, PDRN, vitamin C — pick your active."],
            ["03 — Seal", "Cream on top locks the glow in overnight."],
          ]}
          cta="Shop skincare & K-beauty"
          onCta={() => goShop("K-Beauty")}
        />
        <Offers go={goShop} />
        <Trust />
        <Founder />
        <Outlets />
        <Newsletter />
      </main>
      <Footer go={goShop} />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onQuick={openQuick} />
      <QuickView
        product={quick}
        wished={quick ? wishlist.has(quick.id) : false}
        onClose={() => setQuick(null)}
        onWish={toggleWish}
        onAdd={addToBag}
      />
      <Drawer
        kind={drawer}
        lines={cart}
        wishlistItems={wishlistItems}
        onClose={() => setDrawer(null)}
        onQty={(id, delta) =>
          setCart((c) => c
            .map((l) => (l.product.id === id ? { ...l, qty: l.qty + delta } : l))
            .filter((l) => l.qty > 0))
        }
        onRemove={(id) => setCart((c) => c.filter((l) => l.product.id !== id))}
        onMoveToBag={(p) => { addToBag(p); setDrawer("bag"); }}
        onQuick={openQuick}
        onShop={() => { setDrawer(null); goShop(filter); }}
      />
      <nav className="bottom-nav" aria-label="Mobile">
        <a href="#top" aria-label="Home">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m4 11 8-7 8 7v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20Z" /></svg>
          Home
        </a>
        <a href="#shop" aria-label="Shop">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Z" /><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" /></svg>
          Shop
        </a>
        <button onClick={() => setDrawer("wishlist")} aria-label={`Wishlist, ${wishlist.size} items`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8Z" /></svg>
          Wishlist{wishlist.size > 0 ? ` (${wishlist.size})` : ""}
        </button>
        <button onClick={() => setDrawer("bag")} aria-label={`Bag, ${bagCount} items`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M6 8h12l1 12.5H5Z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></svg>
          Bag{bagCount > 0 ? ` (${bagCount})` : ""}
        </button>
      </nav>
      <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite"
        dangerouslySetInnerHTML={{ __html: toast }} />
    </>
  );
}
