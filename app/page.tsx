"use client";
import Link from "next/link";
import {PRODUCTS,byId,taka,CONCERNS,SHADES,OUTLETS,INGREDIENTS,BRANDS} from "@/lib/products";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {useStore,ProductCard,Reveal,CountUp} from "@/components/Store";
import {ShieldCheck,Truck,Headset,Play,X,PackageCheck,ScanSearch,Store as StoreIcon,Phone,Gift,Crown,Mail,Truck as TruckIcon,MessageCircle,ArrowLeftRight,ArrowRight,Check,MapPin} from "lucide-react";

const WA="https://wa.me/8801716400425";
const wordV={hidden:{opacity:0,y:44,rotateX:55},show:(i:number)=>({opacity:1,y:0,rotateX:0,transition:{delay:.12+i*.13,duration:.72,ease:[.2,.8,.25,1] as const}})};
export default function Home(){
 const s=useStore();const reduce=useReducedMotion();const [par,setPar]=useState({x:0,y:0});const [reel,setReel]=useState<any>(null);
 const words=["The","trust","you","know,"];
 const recent=(s.recent.length?s.recent:["medicube-night-mask","elf-halo-filter","dr-althea-345"]).slice(0,3).map(byId);
 const picks=["ct-lipstick","elf-halo-filter","rare-highlighter","medicube-night-mask","huda-lip-stain"].map(byId);
 const best=PRODUCTS.filter(p=>p.badge).slice(0,8);
 const reels=[{t:"Mim Mahmud — founder",img:"/assets/original/mim-mahmud.webp",p:byId("elf-halo-filter")},{t:"Lip look in 60s",img:"/assets/gg/ct-lipstick.webp",p:byId("ct-lipstick")},{t:"Wedding dala & basket",img:"/assets/original/wedding-basket.webp",p:byId("rare-highlighter")},{t:"Makeup bouquet",img:"/assets/original/makeup-bouquet.webp",p:byId("elf-lip-oil")}];
 return <div className="wrap">
  {/* HERO — redesigned 2026-12-27: founder trust + problem first, original photos only */}
  <section className="hero2" onMouseMove={e=>{if(reduce||innerWidth<900)return;const r=e.currentTarget.getBoundingClientRect();setPar({x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5})}} onMouseLeave={()=>setPar({x:0,y:0})}>
   <div className="hero2-copy">
    <motion.div className="hero2-pill" initial={{opacity:0,y:-14}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
     <img src="/assets/original/logo.webp" alt="Go Go Gorgeous logo"/><span>Since 2014 · 4 outlets · Dhaka | Chattogram</span>
    </motion.div>
    <h1 className="herowords hero2-title">{words.map((w,i)=><motion.span key={w} custom={i} variants={wordV} initial="hidden" animate="show">{w}&nbsp;</motion.span>)}<motion.em custom={4} variants={wordV} initial="hidden" animate="show">now in your hands.</motion.em></h1>
    <motion.p className="lead" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.62,duration:.65}}>Mim Mahmud built Go Go Gorgeous on one promise — 100% authentic imported beauty, with honest advice. Tell us your concern, we match your solution. Prices upfront, no inbox needed.</motion.p>
    <motion.div className="hero2-concerns" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.72,duration:.55}} aria-label="Start from your concern">
     <span>What&rsquo;s your concern?</span>
     <div className="badge-row hero2-chips">
      <button className="chip" onClick={()=>s.openRoutine("acne")}>Acne &amp; marks</button>
      <button className="chip" onClick={()=>s.openRoutine("pigmentation")}>Pigmentation</button>
      <button className="chip" onClick={()=>s.openRoutine("dull")}>Dull &amp; dry</button>
      <button className="chip" onClick={()=>document.getElementById("shade")?.scrollIntoView({behavior:"smooth"})}>Find my shade</button>
      <button className="chip" onClick={s.openBouquet}>Makeup bouquet</button>
     </div>
    </motion.div>
    <motion.div className="herocta" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.82,duration:.6}}>
     <a className="btn" href="#concerns">Find my solution <ArrowRight size={16}/></a>
     <Link className="btn ghost" href="/shop">Shop bestsellers</Link>
    </motion.div>
   </div>
   <motion.div className="hero2-visual" initial={{opacity:0,scale:.95,y:24}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.9,delay:.18,ease:[.2,.8,.25,1]}} style={{x:par.x*-9,y:par.y*-7}}>
    <div className="hero2-arch">
     <img src="/assets/original/mim-mahmud.webp" alt="Mim Mahmud, founder of Go Go Gorgeous"/>
     <div className="hero2-nameplate"><b>Mim Mahmud</b><span>Founder · trusted since 2014</span></div>
    </div>
    <div className="hero2-badge"><ShieldCheck size={17}/><span><b>100% Authentic</b><small>Sealed · batch-checked</small></span></div>
    <motion.div className="hero2-badge hero2-badge-outlets" initial={{opacity:0,x:-18}} animate={{opacity:1,x:0}} transition={{delay:.75,duration:.6,ease:[.2,.8,.25,1]}}><MapPin size={17}/><span><b>4 outlets</b><small>Dhaka &amp; Chattogram</small></span></motion.div>
    <motion.div className="hero2-badge hero2-badge-shade" initial={{opacity:0,x:-18}} animate={{opacity:1,x:0}} transition={{delay:.92,duration:.6,ease:[.2,.8,.25,1]}}><MessageCircle size={17}/><span><b>Shade checked by consultant</b><small>Free on WhatsApp</small></span></motion.div>
   </motion.div>
  </section>
  {/* TRUST — two separate sections below hero image, before marquee (Md correction 2026-12-27) */}
  <motion.section className="trust-services" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-30px"}} transition={{duration:.6,ease:[.2,.8,.25,1]}} aria-label="Why shop with Go Go Gorgeous">
   <span className="trust-item"><ShieldCheck size={21}/><span><b>100% Authentic</b><small>Imported &amp; verified · sealed</small></span></span>
   <span className="trust-item"><Truck size={21}/><span><b>Fast Delivery</b><small>Inside &amp; outside Dhaka · ৳80 / ৳130</small></span></span>
   <span className="trust-item"><Headset size={21}/><span><b>Expert Advice</b><small>Free skin consultation &amp; shade check</small></span></span>
   <span className="trust-item"><StoreIcon size={21}/><span><b>Easy Outlet Pickup</b><small>Order online, pick up in store</small></span></span>
  </motion.section>
  <motion.section className="trust-statsbar" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-30px"}} transition={{duration:.6,delay:.08,ease:[.2,.8,.25,1]}} aria-label="Go Go Gorgeous in numbers">
   <span className="trust-stat"><b><CountUp to={4}/></b><small>outlets</small></span>
   <span className="trust-stat"><b><CountUp to={100} suffix="%"/></b><small>authentic</small></span>
   <span className="trust-stat"><b><CountUp to={2014}/></b><small>trusted since</small></span>
   <span className="trust-stat"><b>COD</b><small>cash on delivery</small></span>
  </motion.section>
  <div className="marquee" aria-label="Brands we carry"><div className="marquee-track">{[...BRANDS,...BRANDS].map((b,i)=><span key={i}>{b}<i/></span>)}</div></div>

  {/* RECENTLY VIEWED */}
  <Reveal><section className="block"><div className="panel grid recent">
   <div><p className="serif" style={{fontStyle:"italic",color:"var(--gold)",fontSize:20,margin:0}}>Welcome back,</p>
    <h2>your routine<br/>is waiting.</h2><p className="sub">Picked for your skin goals, based on your last visit.</p>
    <button className="btn small" style={{marginTop:14}} onClick={()=>s.openRoutine("acne")}>Resume routine →</button></div>
   {recent.map(p=><ProductCard key={p.id} p={p}/>)}
  </div></section></Reveal>

  {/* CONCERNS */}
  <Reveal><section className="block" id="concerns">
   <div className="sechead"><div><h2>What is your concern?</h2><p className="sub">Tell us, we&rsquo;ll match you right — one tap to your solution.</p></div><Link href="/shop">View all →</Link></div>
   <div className="grid concerns">
    {CONCERNS.map((c,ci)=><motion.button key={c.id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-30px"}} transition={{delay:ci*.07,duration:.55,ease:[.2,.8,.25,1]}} whileHover={{y:-6}} whileTap={{scale:.97}} className={"tile"+(c.id==="bouquet"?" dark":"")} onClick={()=>c.id==="bouquet"?s.openBouquet():c.id==="shade"?document.getElementById("shade")?.scrollIntoView({behavior:"smooth"}):s.openRoutine(c.id)}>
     <div className="im"><img src={c.img} alt={c.title} loading="lazy"/></div>
     <div className="tx"><b>{c.title} →</b><span>{c.sub}</span></div></motion.button>)}
   </div>
  </section></Reveal>

  {/* QUIZ */}
  <Reveal><section className="block"><div className="quizband">
   <div><p className="eyebrow" style={{color:"var(--gold2)"}}>60-second skin quiz</p>
    <h2>Your best skin starts<br/>with 60 seconds.</h2>
    <p>Answer 4 quick questions. Get a routine made for Bangladesh weather.</p>
    <div className="dots"><i className="on"/><i/><i/><i/></div>
    <button className="btn" style={{background:"#fff",color:"var(--maroon)",borderColor:"#fff"}} onClick={s.openQuiz}>Start skin quiz →</button>
    <p style={{fontSize:13}}>Free · personalised · no sign-up needed</p></div>
   <img src="/assets/original/new-arrivals.webp" alt="New arrivals at Go Go Gorgeous — original store photo" className="quizimg"/>
  </div></section></Reveal>

  {/* ROUTINE + SHADE */}
  <Reveal><section className="block" id="shade">
   <div className="sechead"><div><p className="eyebrow">Personalised for you</p><h2>Your 3-step routine</h2><p className="sub">Simple. Effective. Made for Bangladesh weather.</p></div></div>
   <RoutineBuilder/>
   <div className="panel" style={{marginTop:18}}>
    <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}><div><h2 style={{fontSize:30}}>Shade Finder</h2><p className="sub">Tap your skin depth — swatches across the store will match skin like yours.</p></div>
    <span className="chip on">Your depth: {SHADES[s.shade].name}</span></div>
    <div className="shades" style={{marginTop:18}}>
     {SHADES.map((sh,i)=><button key={sh.name} className={"shade"+(s.shade===i?" on":"")} onClick={()=>s.setShade(i)} aria-label={sh.name}><i style={{background:sh.hex}}/>{sh.name}</button>)}
     <div style={{display:"flex",gap:10,alignItems:"center"}}>{["#b85c48","#c97b63","#a34a3e","#d99a82"].map(c=><span key={c} title="Lip swatch on your depth" style={{width:52,height:34,borderRadius:99,background:`linear-gradient(120deg,${SHADES[s.shade].hex} 55%,${c} 56%)`,border:"2px solid #fff",boxShadow:"0 6px 14px rgba(0,0,0,.15)"}}/>)}</div>
    </div>
    <div className="vm-banner"><span><b>Try the Virtual Mirror</b><small>Scan your face, know your tone, shop your shade</small></span><Link className="btn small" href="/virtual-mirror">Open Virtual Mirror →</Link></div>
    <p className="sub">For foundation, concealer &amp; lip shades · Not sure? <a href={WA} target="_blank" rel="noreferrer" style={{color:"var(--maroon)",fontWeight:600}}>Try our live shade check on WhatsApp →</a></p>
   </div>
  </section></Reveal>

  {/* FOUNDER PICKS REELS */}
  <Reveal><section className="block">
   <div className="sechead"><div><h2>Founder&rsquo;s Picks</h2><p className="sub">Handpicked for you — watch, tap, shop the look.</p></div><Link href="/shop">View all →</Link></div>
   <div className="rail">{reels.map((r,ri)=><motion.button key={r.t} className="reel" initial={{opacity:0,y:36,rotate:ri%2?1.2:-1.2}} whileInView={{opacity:1,y:0,rotate:0}} viewport={{once:true}} transition={{delay:ri*.09,duration:.6}} whileHover={{y:-6}} onClick={()=>setReel(r)}>
     <img src={r.img} alt={r.t} loading="lazy"/><span className="play"><Play size={22} fill="currentColor"/></span>
     <span className="meta"><b>{r.t}</b><span>{r.p.brand} · {taka(r.p.price)} · + Add</span></span></motion.button>)}
   </div>
   <div className="grid products" style={{marginTop:8}}>{picks.slice(0,4).map(p=><ProductCard key={p.id} p={p}/>)}</div>
  </section></Reveal>

  {/* ORIGINAL STORE BANNERS */}
  <Reveal><section className="block">
   <div className="sechead"><div><h2>Shop the store edits</h2><p className="sub">Original Go Go Gorgeous banners — tap to shop the edit.</p></div></div>
   <div className="bannerrail">
    <Link href="/shop?q=sunscreen" className="editcard"><img src="/assets/original/sun-protection.webp" alt="Sun protection edit — original Go Go Gorgeous banner" loading="lazy"/></Link>
    <Link href="/shop" className="editcard"><img src="/assets/original/hair-care.webp" alt="Hair care edit — original Go Go Gorgeous banner" loading="lazy"/></Link>
    <button className="editcard" onClick={s.openBouquet}><img src="/assets/original/pink-bouquet.webp" alt="Pink makeup bouquet — original Go Go Gorgeous photo" loading="lazy"/></button>
    <button className="editcard" onClick={s.openBouquet}><img src="/assets/original/gift-crate.webp" alt="Gift crate by Go Go Gorgeous — original photo" loading="lazy"/></button>
   </div>
  </section></Reveal>

  {/* INGREDIENTS */}
  <Reveal><section className="block">
   <div className="sechead"><div><h2>Powered by ingredients</h2><p className="sub">Hero ingredients, proven results.</p></div></div>
   <div className="grid ingredients">
    {INGREDIENTS.map((g,i)=><Link key={g.name} href={`/shop?q=${g.q}`} className="ing" style={{background:["linear-gradient(135deg,#7a1430,#a62b4c)","linear-gradient(135deg,#d98a2b,#e8b04b)","linear-gradient(135deg,#4a1e3f,#7a2d5e)","linear-gradient(135deg,#2b5e6b,#4a90a4)"][i]}}>
     <b>{g.name}</b><span>{g.note}</span><div style={{marginTop:26,fontWeight:600}}>Shop {g.name} →</div></Link>)}
   </div>
  </section></Reveal>

  {/* BESTSELLERS */}
  <Reveal><section className="block">
   <div className="sechead"><div><h2>Bestsellers</h2><p className="sub">Loved most this week, prices upfront.</p></div><Link href="/shop">Shop all →</Link></div>
   <div className="grid products">{best.map(p=><ProductCard key={p.id} p={p}/>)}</div>
  </section></Reveal>

  {/* PROOF + OUTLET PICKUP */}
  <Reveal><section className="block" id="proof">
   <div className="sechead"><div><h2>Authentic, always.</h2><p className="sub">Proof, not just a promise.</p></div></div>
   <div className="proof">
    <div><b><PackageCheck size={20}/> Sealed parcel</b><p className="sub">Every order leaves sealed, with batch &amp; expiry checked before dispatch.</p></div>
    <div><b><ScanSearch size={20}/> Batch &amp; expiry verified</b><p className="sub">Ask us on WhatsApp and we will share your unit&rsquo;s seal and expiry before it ships.</p></div>
    <div><b><StoreIcon size={20}/> Outlet pickup</b><p className="sub">Order online, pick up from Banani, Dhanmondi, Uttara or Chattogram — or get delivery nationwide.</p></div>
   </div>
   <div className="grid outlets" style={{marginTop:16}}>
    {OUTLETS.map(o=><div className="outlet" key={o.name}><b>{o.name}</b><p>{o.address}</p>{o.phone&&<p className="phoneline"><Phone size={14}/> {o.phone}</p>}<span className="chip">Pickup available</span></div>)}
   </div>
  </section></Reveal>

  {/* REVIEWS (generic, no invented names/ratings) */}
  <Reveal><section className="block">
   <div className="sechead"><div><h2>Loved by skin across Bangladesh</h2><p className="sub">Real routines, real results — matched by skin profile, not guesswork.</p></div></div>
   <div className="grid reviews">
    {[["Combination · Acne marks","A gentle cleanser, niacinamide and patience — marks fade when the routine fits your skin, not the trend."],
      ["Oily · Pigmentation","Oil control first, brightening second. The right order matters more than more products."],
      ["Dry · Dullness","Hydration layered morning and night brings back the glow makeup alone cannot."]]
     .map(([prof,text])=><div className="review" key={prof}><span className="prof">{prof}</span><p style={{lineHeight:1.65}}>“{text}”</p><p className="sub" style={{fontSize:13}}>— The Go Go Gorgeous routine philosophy</p></div>)}
   </div>
  </section></Reveal>

  {/* EID / BRIDAL + BOUQUET */}
  <Reveal><section className="block"><div className="split">
   <button className="banner" onClick={()=>s.openRoutine("shade")}><img src="/assets/original/wedding-basket.webp" alt="Wedding dala basket by Go Go Gorgeous — original photo" style={{objectPosition:"center 38%"}}/>
    <span className="tx"><span className="eyebrow" style={{color:"var(--gold2)"}}>Eid &amp; Bridal Edit</span><h2>Glow for Eid, curated.</h2><p>Festive skin prep, soft glam &amp; gifts — handpicked for the season.</p><span className="btn small" style={{background:"#fff",color:"var(--maroon)",borderColor:"#fff"}}>Shop the look →</span></span></button>
   <button className="banner" onClick={s.openBouquet}><img src="/assets/original/bouquet-banner.webp" alt="Build your own makeup bouquet — original Go Go Gorgeous banner" style={{objectPosition:"78% center"}}/>
    <span className="tx"><span className="eyebrow" style={{color:"var(--gold2)"}}>Makeup Bouquet</span><h2>Wrap it your way.</h2><p>Some flowers fade. A bouquet of her favourite makeup doesn&rsquo;t. Classic ৳1,500 · Luxury ৳2,500 wrapping.</p><span className="btn small" style={{background:"#fff",color:"var(--maroon)",borderColor:"#fff"}}>Build your bouquet →</span></span></button>
  </div></section></Reveal>

  {/* LOYALTY */}
  <Reveal><section className="block">
   <div className="grid loyal">
    <div><b><Gift size={20}/> Free Samples</b><span>Coming soon with orders</span></div>
    <div><b><Crown size={20}/> Go Gorgeous Rewards</b><span>Earn points on every purchase — launching soon</span><div className="progress"><i style={{width:"62%"}}/></div></div>
    <div><b><Mail size={20}/> Members get early access</b><span>New launches &amp; restocks first</span></div>
    <div><b><TruckIcon size={20}/> Free delivery</b><span>On orders over ৳3,000</span></div>
   </div>
   <div className="panel" style={{marginTop:18,display:"flex",gap:22,alignItems:"center",flexWrap:"wrap"}}>
    <img src="/assets/original/mim-mahmud.webp" alt="Mim Mahmud, founder of Go Go Gorgeous" style={{width:84,height:84,objectFit:"cover",objectPosition:"center 18%",borderRadius:"50%",border:"3px solid #fff",boxShadow:"var(--shadow)"}}/>
    <div style={{flex:1,minWidth:240}}><h2 style={{fontSize:28}}>Confused where to start?</h2>
     <p className="sub">Chat with our beauty consultant on WhatsApp for free advice — shade check included.</p></div>
    <a className="btn" style={{background:"var(--green)",borderColor:"var(--green)"}} href={WA} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat on WhatsApp</a>
   </div>
  </section></Reveal>
  <AnimatePresence>{reel&&<motion.div className="reelmodal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.25,ease:"easeOut"}} onClick={e=>{if(e.target===e.currentTarget)setReel(null)}}>
   <motion.div className="reelbox" role="dialog" aria-label={reel.t} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.96}} transition={{duration:.28,ease:[.2,.8,.25,1]}}>
    {reel.video?<video src={reel.video} poster={reel.img} controls autoPlay playsInline className="reelvideo"/>
    :<><img src={reel.img} alt={reel.t} className="reelcover"/>
     <span className="reelplay"><Play size={30} fill="currentColor"/></span>
     <span className="reelsoon">Video will be added later</span></>}
    <button className="reelclose" onClick={()=>setReel(null)} aria-label="Close video"><X size={19}/></button>
    <div className="reelmeta"><b>{reel.t}</b>
     <div className="reelproduct"><img src={reel.p.img} alt=""/><span><small>{reel.p.brand}</small><b>{reel.p.name}</b><small>{taka(reel.p.price)}</small></span>
      <button className="btn small" onClick={e=>{const r=e.currentTarget.getBoundingClientRect();s.add(reel.p.id,1,{x:r.left+r.width/2,y:r.top,img:reel.p.img})}}>+ Add</button></div>
     <Link href={`/product/${reel.p.id}`} className="reelshop" onClick={()=>setReel(null)}>Shop this pick →</Link>
    </div>
   </motion.div>
  </motion.div>}</AnimatePresence>
 </div>;
}

function RoutineBuilder(){
 const s=useStore();
 const [items,setItems]=useStateSafe();
 const total=items.reduce((a,id)=>a+byId(id).price,0);
 const swap=(i:number)=>{const pool=PRODUCTS.filter(p=>!items.includes(p.id));const next=pool[(i*5+items.join().length)%pool.length];setItems(items.map((x,j)=>j===i?next.id:x))};
 return <div className="routinegrid">
  {items.map((id,i)=>{const p=byId(id);return <motion.div className="step routinestep" key={id+i} layout initial={{opacity:0,y:26,rotateY:14}} animate={{opacity:1,y:0,rotateY:0}} transition={{delay:i*.12,duration:.55}}>{i<2&&<span className="connector"><i/></span>}
   <div className="no">{`STEP 0${i+1} · ${["CLEANSE","TREAT","PROTECT"][i]}`}</div>
   <img src={p.img} alt={p.name}/><div className="brand">{p.brand}</div>
   <b style={{display:"block",minHeight:42}}>{p.name}</b><div className="price">{taka(p.price)}</div>
   <button className="chip" style={{marginTop:10}} onClick={()=>swap(i)}><ArrowLeftRight size={14}/> Swap</button></motion.div>})}
  <div className="totalbox"><span>Total routine</span><span className="big">{taka(total)}</span>
   <span style={{opacity:.85,fontSize:13.5}}>Free delivery over ৳3,000 · sealed &amp; batch-checked</span>
   <button className="btn" style={{background:"#fff",color:"var(--maroon)",borderColor:"#fff",justifyContent:"center"}} onClick={()=>{items.forEach(id=>s.add(id));s.openCart()}}>Add all 3 to bag →</button>
   <a href={WA} target="_blank" rel="noreferrer" style={{color:"#f3d3dc",fontSize:13.5}}>Check this routine with a consultant →</a></div>
 </div>;
}
import {useState} from "react";
function useStateSafe(){return useState<string[]>(["dr-althea-345","ordinary-niacinamide","elf-halo-filter"])}
