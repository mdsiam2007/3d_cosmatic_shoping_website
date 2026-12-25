// Cursor, loader, announce bar, header (icon-only search), menu, full-screen search overlay.
// Markup ported from the original single-file build; behaviour lives in lib/effects.ts.
export default function Chrome() {
  return (
    <>
      <div id="cursor" aria-hidden="true"></div>
      <div id="sceneBg" aria-hidden="true"></div>
      <div id="filmBar" aria-hidden="true"></div>
      <nav id="chapterRail" aria-label="Chapters">
        <div className="rail-track" id="railTrack"><div className="rail-fill" id="railFill"></div></div>
      </nav>

      <div id="loader" aria-hidden="true">
        <div className="lg">SEPHORA<small>REDESIGN CONCEPT</small></div>
        <div id="loadBar"><div id="loadFill"></div></div>
        <div id="loadPct">0%</div>
      </div>

      <div className="announce">Redesign concept · Illustrative pricing &nbsp;·&nbsp; Beauty Insider <b>free shipping</b> &nbsp;·&nbsp; New drops weekly</div>

      <header id="header">
        <div className="head-in">
          <button className="icon-btn" id="burger" aria-label="Open menu">
            <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h16"/></svg>
          </button>
          <a className="logo" href="#top" aria-label="Sephora home">SEPHORA<i>.</i></a>
          <nav className="main" aria-label="Primary">
            <a href="#categories">Makeup</a><a href="#categories">Skincare</a><a href="#categories">Fragrance</a>
            <a href="#categories">Hair</a><a href="#categories">Bath &amp; Body</a><a href="#categories">Tools &amp; Brushes</a>
            <a href="#offers" className="sale">Sale</a><a href="#insider">Beauty Insider</a><a href="#faq">Stores &amp; Services</a>
          </nav>
          <div className="head-actions">
            <button className="icon-btn search-icon-btn" id="searchBtn" aria-label="Search products" aria-haspopup="dialog">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            </button>
            <button className="icon-btn" aria-label="Account" data-toast="Beauty Insider sign-in is disabled in this concept.">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>
            </button>
            <button className="icon-btn" id="wishBtn" aria-label="Wishlist">
              <svg viewBox="0 0 24 24"><path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 6.9 5 5 7.6 5c1.7 0 3.4 1 4.4 2.6C13 6 14.7 5 16.4 5 19 5 21 6.9 21 9.6c0 3.7-3 6.9-9 10.9Z"/></svg>
              <span className="badge" id="wishBadge">0</span>
            </button>
            <button className="icon-btn" id="bagBtn" aria-label="Open bag">
              <svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>
              <span className="badge" id="bagBadge">0</span>
            </button>
          </div>
        </div>
      </header>

      <div id="menu" hidden role="dialog" aria-modal="true" aria-label="Menu">
        <div className="m-top">
          <span className="logo">SEPHORA<i>.</i></span>
          <button className="icon-btn" id="menuClose" aria-label="Close menu" style={{background:"#fff"}}>
            <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
        <nav id="menuNav">
          <a href="#categories"><small>01</small>Makeup</a>
          <a href="#categories"><small>02</small>Skincare</a>
          <a href="#categories"><small>03</small>Fragrance</a>
          <a href="#categories"><small>04</small>Hair</a>
          <a href="#bestsellers"><small>05</small>Bestsellers</a>
          <a href="#offers"><small>06</small>Beauty Offers</a>
          <a href="#insider"><small>07</small>Beauty Insider</a>
          <a href="#categories"><small>08</small>Bath &amp; Body</a>
          <a href="#categories"><small>09</small>Tools &amp; Brushes</a>
          <a href="#faq"><small>10</small>Stores &amp; Services</a>
        </nav>
        <p className="lede" style={{fontSize:"14px"}}>Stores &amp; Services · Bath &amp; Body · Tools &amp; Brushes · Sale</p>
      </div>


      <div id="searchOverlay" hidden role="dialog" aria-modal="true" aria-label="Search products">
        <div className="so-inner">
          <div className="so-top">
            <span className="logo">SEPHORA<i>.</i></span>
            <button className="icon-btn so-close" id="searchClose" aria-label="Close search">
              <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
          </div>
          <label className="so-bar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input id="search" type="search" placeholder="Search lipstick, serum, K18…" aria-label="Search products" autoComplete="off" />
            <button type="button" className="so-clear" id="searchClear" aria-label="Clear search" hidden>✕</button>
          </label>
          <div className="so-scroll">
            <div id="searchHome">
              <p className="so-label">Popular searches</p>
              <div className="so-chips" id="searchChips"></div>
              <p className="so-label">Trending now</p>
              <div className="so-grid" id="searchTrending"></div>
              <p className="so-label">Shop by brand</p>
              <div className="so-chips" id="searchBrands"></div>
            </div>
            <div id="searchResultsWrap" hidden>
              <p className="so-label" id="searchCount"></p>
              <div className="so-grid" id="searchResults"></div>
              <p className="so-empty" id="searchEmpty" hidden>Nothing in this vanity matches — try “lipstick”, “serum” or “K18”.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
