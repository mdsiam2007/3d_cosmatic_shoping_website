// Footer + mobile bottom navigation.
// Markup ported from the original single-file build; behaviour lives in lib/effects.ts.
export default function Footer() {
  return (
    <>
      <footer id="footer">
        <div className="foot-in">
          <p className="eyebrow" style={{color:"#E8C37A"}}>Stay in the glow</p>
          <h2 className="foot-big" id="footBig" style={{marginTop:"18px"}}>Your next ritual starts here.</h2>
          <form className="news" id="newsForm">
            <input type="email" required placeholder="Your email address" aria-label="Email address" />
            <button type="submit">Subscribe</button>
          </form>
          <div className="foot-cols">
            <div>
              <div className="foot-logo">SEPHORA.</div>
              <p className="foot-note">A redesign concept reimagining sephora.com as an interactive 3D vanity — shoppable hotspots, scroll-scrubbed product theatre and brand motion throughout.</p>
            </div>
            <div><h4>Shop</h4><a href="#categories">Makeup</a><a href="#categories">Skincare</a><a href="#categories">Fragrance</a><a href="#categories">Hair</a><a href="#offers">Sale &amp; Offers</a></div>
            <div><h4>Services</h4><a href="#shadeSec">Shade Finder</a><a href="#insider">Beauty Insider</a><a href="#faq">Shipping &amp; Returns</a><a href="#dropped">Just Dropped</a></div>
            <div><h4>Company</h4><a href="#top">About this concept</a><a href="#categories">Stores &amp; Services</a><a href="#faq">Help / FAQ</a><a href="#bestsellers">Bestsellers</a></div>
          </div>
          <div className="foot-wordmark" id="footWordmark" aria-hidden="true">SEPHORA</div>
          <div className="foot-bottom">
            <span>© 2026 Sephora Redesign Concept — a design prototype, not affiliated with Sephora. Prices shown in USD.</span>
            <div className="trust-chips"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>PayPal</span><span>Apple Pay</span></div>
          </div>
        </div>
      </footer>


      <nav id="bottomNav" aria-label="Mobile">
        <div className="bn-in">
          <a className="bn on" href="#top"><svg viewBox="0 0 24 24"><path d="m4 11 8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1Z"/></svg>Home</a>
          <button className="bn" id="bnSearch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>Search</button>
          <a className="bn" href="#insider"><svg viewBox="0 0 24 24"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>Stores</a>
          <button className="bn" id="bnBag"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>Bag<span className="badge" id="bnBadge">0</span></button>
        </div>
      </nav>


      <div className="overlay" id="overlay"></div>
    </>
  );
}
