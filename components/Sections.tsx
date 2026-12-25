// Categories, bestsellers, offers, serum film, shade finder, just dropped,
// quote, insider, FAQ, bag finale.
import SequenceCanvas from "@/components/SequenceCanvas";
import { SERUM_SEQUENCE, BAG_SEQUENCE, USE_SERUM_SEQUENCE, USE_BAG_SEQUENCE } from "@/lib/assets";
// Markup ported from the original single-file build; behaviour lives in lib/effects.ts.
export default function Sections() {
  return (
    <>
      <section className="sec" id="categories">
        <div className="wrap">
          <div className="sec-head rv">
            <div><p className="eyebrow">Shop by category</p><h2>Every ritual,<br /><em>beautifully</em> staged</h2></div>
            <p className="lede" style={{maxWidth:"380px"}}>Hover a category and it opens like a vanity drawer — Lips, Face, Eyes, Skincare and Hair, each with its own world inside.</p>
          </div>
          <div className="cats rv" id="cats"></div>
        </div>
      </section>


      <section className="sec" id="bestsellers">
        <div className="wrap">
          <div className="sec-head rv">
            <div><p className="eyebrow">Chosen for you</p><h2>Bestsellers &amp; <em>icons</em></h2></div>
            <span className="chip">Concept pricing · illustrative</span><div className="tabs" role="tablist" aria-label="Filter products">
              <button className="tab on" data-filter="all">All</button>
              <button className="tab" data-filter="Makeup">Makeup</button>
              <button className="tab" data-filter="Skincare">Skincare</button>
              <button className="tab" data-filter="Hair">Hair</button>
              <button className="tab" data-filter="Fragrance">Fragrance</button>
            </div>
          </div>
          <div className="grid" id="grid"></div>
        </div>
      </section>


      <section className="sec" id="offers">
        <div className="wrap">
          <div className="offers-head rv">
            <div><p className="eyebrow">Beauty offers</p><h2 style={{marginTop:"14px"}}>Offers worth <em>glowing</em> about</h2></div>
            <div className="arrows">
              <button className="arrow" id="offPrev" aria-label="Previous offers">←</button>
              <button className="arrow" id="offNext" aria-label="Next offers">→</button>
            </div>
          </div>
          <div className="rail" id="offerRail"></div>
        </div>
      </section>



      <section className="sec seq-sec" id="serumFilm" data-seq-section aria-label="Serum dropper film">
        <div className="wrap seq-grid">
          <div className="rv">
            <p className="eyebrow">Skin first</p>
            <h2 style={{margin:"14px 0 16px"}}>One drop,<br /><em>lit from within</em></h2>
            <p className="lede">Vitamin C + Hyaluronic Acid in the Lumiere Brightening Renewal Serum — scroll and watch the drop fall in slow motion.</p>
            <div className="seq-benefits">
              <span>Brightens</span><span>Deep hydration</span><span>Vitamin C + HA</span>
            </div>
            <a className="btn btn-solid magnetic" href="#bestsellers">Shop Skincare <span className="arr">→</span></a>
          </div>
          <SequenceCanvas desktopDir={SERUM_SEQUENCE.desktopDir} mobileDir={SERUM_SEQUENCE.mobileDir}
            frames={SERUM_SEQUENCE.frames} enabled={USE_SERUM_SEQUENCE} poster="/assets/cutouts/serum.png"
            className="seq-serum" label="Serum dropper slow-motion film" />
        </div>
      </section>

      <section id="shadeSec">
        <div className="wrap">
          <div className="shade-panel rv" id="shadePanel">
            <div className="shade-grid">
              <div>
                <p className="eyebrow">Shade finder</p>
                <h2 style={{margin:"14px 0 16px"}}>Find the shade<br />that feels like <em>you</em></h2>
                <p className="lede">Ten skin-tone capsules, one perfect match. Tap a tone and the whole room blushes to meet it — then we pair you with your foundation shade.</p>
                <div className="shade-result">
                  <span className="sw" id="shadeSw"></span>
                  <div><b id="shadeName">220 — Natural Beige</b><span id="shadeDesc">Warm-neutral undertone · medium coverage</span></div>
                  <button className="btn btn-solid" id="shadeCta">Shop this shade</button>
                </div>
              </div>
              <div className="capsules" id="capsules" role="listbox" aria-label="Choose your skin tone"></div>
            </div>
          </div>
        </div>
      </section>


      <section className="sec" id="dropped">
        <div className="wrap">
          <div className="sec-head rv">
            <div><p className="eyebrow">Just dropped</p><h2>Newness, <em>front row</em></h2></div>
            <a className="btn btn-ghost" href="#bestsellers">View all new <span className="arr">→</span></a>
          </div>
          <div className="editorial">
            <button className="ed-card rv" data-open="lipbalm">
              <span className="ed-scene"></span><span className="ed-floor"></span>
              <img className="ed-product" loading="lazy" decoding="async" src="/assets/extracted/img-35f26bd23e6a.webp" alt="Summer Fridays Lip Butter Balm tube" />
              <span className="bg"></span>
              <span className="in"><span className="eyebrow" style={{color:"#F6DCE6"}}>Summer Fridays</span>
                <h3>The lip balm<br />everyone's wearing</h3>
                <p>Lip Butter Balm — sheer color, deep hydration, zero stickiness. The bag essential, restaged.</p>
                <span className="o-cta">Shop now — $24 →</span></span>
            </button>
            <button className="ed-card rv" data-d="1" data-open="perfume">
              <span className="ed-scene ed-scene-pink"></span><span className="ed-floor"></span>
              <img className="ed-product ed-product-perfume" loading="lazy" decoding="async" src="/assets/extracted/img-ae13cac331b9.webp" alt="Miss Dior Eau de Parfum bottle with couture bow" />
              <span className="bg"></span>
              <span className="in"><span className="eyebrow" style={{color:"#F6DCE6"}}>Dior</span>
                <h3>Miss Dior,<br />in full bloom</h3>
                <p>A floral bouquet in a bottle — rose, peony and iris, wrapped in the house's signature bow.</p>
                <span className="o-cta">Shop now — from $65 →</span></span>
            </button>
          </div>
        </div>
      </section>


      <section className="quote-sec">
        <div className="wrap">
          <div className="q-mark" aria-hidden="true">“</div>
          <p id="quote">Beauty is not about covering up — it is about *revealing* the most *radiant* version of yourself, one ritual at a time.</p>
          <p className="quote-by">The Sephora Philosophy</p>
        </div>
      </section>


      <section id="insider">
        <div className="wrap">
          <div className="insider rv">
            <div>
              <p className="eyebrow" style={{color:"#E8C37A"}}>Beauty Insider</p>
              <h2 style={{marginTop:"14px"}}>Points that turn<br />into <em>pure glow</em></h2>
              <p>Every purchase earns points toward rewards, birthday gifts and members-only offers. Free shipping on every order, no minimum — because loyalty should feel luxurious.</p>
              <div className="hero-cta">
                <button className="btn magnetic" style={{background:"linear-gradient(135deg,#E8C37A,#C9973F)",color:"#3A0A1E"}} data-toast="Beauty Insider join is disabled in this concept.">Join free today <span className="arr">→</span></button>
              </div>
              <div className="insider-stat" aria-label="Demo Beauty Insider points balance">
                <b id="pointsCount">0</b><span>demo points<br />ready to redeem</span>
              </div>
            </div>
            <div className="perks">
              <div className="perk"><b>1 pt / $1</b><span>Earn on every purchase, in store &amp; online</span></div>
              <div className="perk"><b>Free shipping</b><span>On every order for members, no code needed</span></div>
              <div className="perk"><b>Birthday gift</b><span>Choose your celebratory mini each year</span></div>
              <div className="perk"><b>Rewards Bazaar</b><span>Redeem points for deluxe samples &amp; sets</span></div>
            </div>
          </div>
        </div>
      </section>


      <section className="sec" id="faq">
        <div className="wrap faq-grid">
          <div className="rv">
            <p className="eyebrow">Good to know</p>
            <h2 style={{margin:"14px 0 16px"}}>Questions,<br /><em>answered</em></h2>
            <p className="lede">Shipping, samples, shade matching and returns — the essentials, without the fine-print headache.</p>
          </div>
          <div className="rv" data-d="1" id="faqList"></div>
        </div>
      </section>

      <section className="sec seq-sec bag-finale" id="bagFinale" data-seq-section aria-label="Shopping bag finale">
        <div className="wrap seq-grid">
          <div className="rv">
            <p className="eyebrow">The finale</p>
            <h2 style={{margin:"14px 0 16px"}}>Your beauty,<br /><em>beautifully packed</em></h2>
            <p className="lede">Free shipping over $75. Gift wrap included. Scroll — your icons pack themselves into the striped bag.</p>
            <a className="btn btn-solid magnetic" href="#bestsellers">Check Out <span className="arr">→</span></a>
          </div>
          <SequenceCanvas desktopDir={BAG_SEQUENCE.desktopDir} mobileDir={BAG_SEQUENCE.mobileDir}
            frames={BAG_SEQUENCE.frames} enabled={USE_BAG_SEQUENCE} poster="/assets/extracted/img-1375abcaf127.webp"
            className="seq-bag" label="Products packing into the striped shopping bag" />
        </div>
      </section>
    </>
  );
}