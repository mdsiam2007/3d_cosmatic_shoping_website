// Quick-view modal, bag drawer, pack-into-bag stage, toast.
// Markup ported from the original single-file build; behaviour lives in lib/effects.ts.
export default function Overlays() {
  return (
    <>
      <div id="modal" role="dialog" aria-modal="true" aria-labelledby="mName" hidden>
        <div className="modal-card" id="modalCard">
          <div className="m-visual" id="mVisual">
            <span className="m-off" id="mOff"></span>
            <span id="mArt"></span>
            <div className="m-thumbs" id="mThumbs"></div>
          </div>
          <div className="m-body">
            <button className="m-close" id="mClose" aria-label="Close quick view">✕</button>
            <p className="m-crumb" id="mCrumb">Home / Makeup</p>
            <p className="m-brand" id="mBrand"></p>
            <h3 id="mName"></h3>
            <p className="m-shade-line" id="mShadeLine"></p>
            <div className="m-meta"><span className="stars" id="mStars"></span><span id="mReviews"></span><span id="mSku"></span></div>
            <div className="m-price"><b id="mPrice"></b><s id="mWas"></s><span className="save" id="mSave"></span></div>
            <p className="m-desc" id="mDesc"></p>
            <p className="m-label">Shade: <span id="mShadeName"></span></p>
            <div className="swatches" id="mSwatches"></div>
            <ul className="m-benefits" id="mBenefits"></ul>
            <div className="m-buy">
              <div className="qty" aria-label="Quantity">
                <button id="qMinus" aria-label="Decrease quantity">−</button><b id="qVal">1</b><button id="qPlus" aria-label="Increase quantity">+</button>
              </div>
              <span className="stock"><i></i>In stock · ships free for Insiders</span>
            </div>
            <div className="m-actions">
              <button className="btn btn-solid" id="mAdd">Add to Bag</button>
              <button className="btn btn-ghost" id="mOrder">Order Now</button>
            </div>
            <div className="m-badges">
              <div className="m-badge"><b>100% Authentic</b>Sourced directly from the brand</div>
              <div className="m-badge"><b>Free samples</b>Choose 2 minis with every order</div>
            </div>
          </div>
        </div>
      </div>


      <aside id="drawer" aria-label="Shopping bag" aria-hidden="true">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
            <img className="drawer-bag-img" loading="lazy" decoding="async" src="/assets/extracted/img-1375abcaf127.webp" alt="Sephora striped shopping bag" />
            <h3>Your Bag</h3>
          </div>
          <button className="icon-btn" id="drawerClose" aria-label="Close bag" style={{background:"#fff"}}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </div>
        <div className="bag-items" id="bagItems"></div>
        <div className="bag-foot">
          <div className="bag-total"><span>Subtotal</span><span id="bagTotal">$0.00</span></div>
          <button className="btn btn-solid" id="checkoutBtn">Checkout</button>
          <p style={{textAlign:"center",fontSize:"12.5px",color:"var(--mut)",marginTop:"12px"}}>Concept prototype — no real checkout.</p>
        </div>
      </aside>

      <div id="packBag" aria-hidden="true">
        <span className="pb-glow"></span><span className="pb-shadow"></span>
        <img className="pb-img" decoding="async" src="/assets/extracted/img-1375abcaf127.webp" alt="" />
        <span className="pb-plus" id="packPlus">+1</span>
      </div>
      <div id="packFront" aria-hidden="true">
        <img className="pb-img" decoding="async" src="/assets/extracted/img-1375abcaf127.webp" alt="" />
      </div>
      <div id="toast" role="status" aria-live="polite"></div>
    </>
  );
}
