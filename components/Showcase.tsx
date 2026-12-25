// Brand marquee + pinned exploded-lipstick showcase film.
import SequenceCanvas from "@/components/SequenceCanvas";
import { SHOWCASE_SEQUENCE, USE_SHOWCASE_SEQUENCE } from "@/lib/assets";
// Markup ported from the original single-file build; behaviour lives in lib/effects.ts.
export default function Showcase() {
  return (
    <>
      <div className="marquee-zone" aria-label="Brands at Sephora">
        <span className="eyebrow">The brands you love, all in one place</span>
        <div className="mq" id="mq1"><div className="mq-track"></div></div>
        <div className="mq row2" id="mq2"><div className="mq-track"></div></div>
      </div>


      <section id="showcase" aria-label="3D product showcase film">
        <div className="film-sticky">
          <div className="film-panel" id="filmPanel">
            <div className="film-ring" aria-hidden="true"></div>
            <div className="film-ring r2" aria-hidden="true"></div>
            <div className="film-floor" aria-hidden="true"></div>
            <div id="filmParticles" aria-hidden="true"></div>

            <div className="film-head">
              <p className="eyebrow">The Showcase Film</p>
              <h2 className="film-title">One lipstick, <em>four acts</em></h2>
              <p className="film-act">Act <b id="filmActNum">01</b> — <span id="filmActName">The Reveal</span></p>
            </div>

            <div className="film-stage" id="filmStage" data-seq-section>
              {USE_SHOWCASE_SEQUENCE && (
                <SequenceCanvas desktopDir={SHOWCASE_SEQUENCE.desktopDir} mobileDir={SHOWCASE_SEQUENCE.mobileDir}
                  frames={SHOWCASE_SEQUENCE.frames} poster="/sequences/hero/frame_0096.webp"
                  className="seq-showcase" label="Exploded lipstick showcase film" />
              )}
              <div className="film-shadow" id="filmShadow" aria-hidden="true"></div>
              <div className="film-product" id="filmProduct" aria-hidden="true">
                <span className="fp-part p-base" id="fpBase"><img loading="lazy" decoding="async" src="/assets/extracted/img-534464f808e7.webp" alt="" /></span>
                <span className="fp-part p-collar" id="fpCollar"><img loading="lazy" decoding="async" src="/assets/extracted/img-534464f808e7.webp" alt="" /></span>
                <span className="fp-part p-bullet" id="fpBullet"><img className="shade-layer" loading="lazy" decoding="async" src="/assets/extracted/img-534464f808e7.webp" alt="" style={{filter:"hue-rotate(-16deg) saturate(.5) brightness(1.32)"}} /><img className="shade-layer" loading="lazy" decoding="async" src="/assets/extracted/img-534464f808e7.webp" alt="" style={{filter:"hue-rotate(-4deg) saturate(1.02) brightness(.78)",opacity:"0"}} /><img className="shade-layer" loading="lazy" decoding="async" src="/assets/extracted/img-534464f808e7.webp" alt="" style={{filter:"hue-rotate(2deg) saturate(1.35) brightness(1.06)",opacity:"0"}} /></span>
                <img className="fp-cap" id="fpCap" loading="lazy" decoding="async" src="/assets/extracted/img-c48bb64dda2a.webp" alt="" />
                <span className="fp-sweep" id="fpSweep"></span>
                <div className="callout left" data-co="cap" data-dx="-58" data-dy="-64" style={{left:"27%",top:"13%"}}><span className="co-dot"></span><span className="co-line"></span><span className="co-txt">Burgundy cap</span></div>
                <div className="callout" data-co="bullet" data-dx="0" data-dy="-52" style={{left:"71%",top:"25%"}}><span className="co-dot"></span><span className="co-line"></span><span className="co-txt">Matte bullet</span></div>
                <div className="callout left" data-co="collar" data-dx="0" data-dy="-8" style={{left:"39%",top:"48%"}}><span className="co-dot"></span><span className="co-line"></span><span className="co-txt">Gold collar</span></div>
                <div className="callout" data-co="base" data-dx="0" data-dy="48" style={{left:"73%",top:"79%"}}><span className="co-dot"></span><span className="co-line"></span><span className="co-txt">Burgundy case</span></div>
              </div>
            </div>

            <div className="film-shades" id="filmShades">
              <span className="fs-name" id="filmShadeName">Pillow Talk</span>
              <div className="fs-dots">
                <button className="fs-dot on" data-shade-idx="0" style={{background:"#C97B84"}} aria-label="Shade Pillow Talk"></button>
                <button className="fs-dot" data-shade-idx="1" style={{background:"#7E0A2C"}} aria-label="Shade Ruby Wine"></button>
                <button className="fs-dot" data-shade-idx="2" style={{background:"#C21807"}} aria-label="Shade Scarlet Spell"></button>
              </div>
            </div>

            <div className="film-finale" id="filmFinale">
              <p className="ff-brand">Charlotte Tilbury</p>
              <h3>Matte Revolution Lipstick</h3>
              <p className="ff-shade" id="filmFinaleShade">Pillow Talk</p>
              <div className="ff-price"><b>$37.00</b><s>$46.00</s><span>Save $9.00</span></div>
              <p>The award-winning matte lipstick with a 3D glow pigment — cashmere-soft, long-wearing and never drying.</p>
              <div className="ff-actions">
                <button className="btn btn-gold magnetic" id="filmAdd">Add to Bag — $37</button>
                <button className="btn btn-line" id="filmQuick">Quick view</button>
              </div>
            </div>

            <div className="film-progress" aria-hidden="true">
              <span id="filmPct">00%</span>
              <div className="fp-track"><div className="fp-fill" id="filmFill"></div></div>
              <span>SCROLL = PLAYHEAD</span>
            </div>
            <div className="film-scrollhint" aria-hidden="true">Keep scrolling</div>
            <div className="film-grain" aria-hidden="true"></div>
          </div>
        </div>
      </section>
    </>
  );
}
