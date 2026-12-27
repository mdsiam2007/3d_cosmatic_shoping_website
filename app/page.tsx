"use client";
import Link from "next/link";
import {PRODUCTS,byId,taka,CONCERNS,SHADES,OUTLETS,INGREDIENTS,BRANDS} from "@/lib/products";
import {motion,AnimatePresence,useReducedMotion,useScroll,useTransform,useSpring,useMotionValue,useMotionValueEvent} from "framer-motion";
import {useStore,ProductCard,Reveal,CountUp} from "@/components/Store";
import {ShieldCheck,Truck,Headset,Play,X,PackageCheck,ScanSearch,Store as StoreIcon,Phone,Gift,Crown,Mail,Truck as TruckIcon,MessageCircle,ArrowLeftRight,ArrowRight,Check,MapPin,ScanFace,Sparkles,Sun,Heart} from "lucide-react";

const WA="https://wa.me/8801716400425";
/* Brand wordmark styles for marquee — typographic, brand-flavoured, no fake logo files */
const BRAND_STYLE:Record<string,string>={"Charlotte Tilbury":"bm-serif","Huda Beauty":"bm-caps","Rare Beauty":"bm-italic","Dior":"bm-luxe","e.l.f.":"bm-sans","NYX":"bm-black","Sheglam":"bm-italic","Maybelline":"bm-caps","CeraVe":"bm-sans","COSRX":"bm-black","The Ordinary":"bm-mono","Anua":"bm-italic","Medicube":"bm-sans","Beauty of Joseon":"bm-serif","Fenty Beauty":"bm-caps","Bobbi Brown":"bm-serif","NARS":"bm-luxe","YSL":"bm-luxe","Kiko Milano":"bm-italic","Haus Labs":"bm-black"};
const wordV={hidden:{opacity:0,y:44,rotateX:55},show:(i:number)=>({opacity:1,y:0,rotateX:0,transition:{delay:.12+i*.13,duration:.72,ease:[.2,.8,.25,1] as const}})};

function Pearl({p,left,top,size,dx,dy}:{p:any,left:string,top:string,size:number,dx:number,dy:number}){
 const x=useTransform(p,[0,.15,.45,.75,.9,1],[0,dx*.3,dx*.7,dx,dx*.6,dx*.4]);
 const y=useTransform(p,[0,.15,.45,.75,.9,1],[0,dy*.3,dy*.7,dy,dy*.5,dy*.3]);
 const opacity=useTransform(p,[0,.12,.3,.75,.92,1],[.28,.9,1,1,.8,.55]);
 return <motion.span className="cr-pearl" style={{left,top,width:size,height:size,x,y,opacity}} aria-hidden="true"/>;
}
export default function Home(){
 const s=useStore();const reduce=useReducedMotion();
 useEffect(()=>{const el=document.querySelector(".marquee");if(!el)return;const io=new IntersectionObserver(es=>es.forEach(e=>el.classList.toggle("mq-live",e.isIntersecting)),{rootMargin:"80px"});io.observe(el);const vis=()=>document.documentElement.classList.toggle("mq-hidden",document.hidden);document.addEventListener("visibilitychange",vis);return()=>{io.disconnect();document.removeEventListener("visibilitychange",vis)}},[]);const [par,setPar]=useState({x:0,y:0});const [reel,setReel]=useState<any>(null);
 const words=["The","trust","you","know,"];
 const crRef=useRef<HTMLDivElement>(null);
 const {scrollYProgress:crRaw}=useScroll({target:crRef,offset:["start start","end end"]});
 const crSmooth=useSpring(crRaw,{stiffness:150,damping:30,mass:.35});
 const crZero=useMotionValue(0);
 const p=reduce?crZero:crSmooth;
 const [isMobile,setIsMobile]=useState(false);
 useEffect(()=>{const f=()=>setIsMobile(innerWidth<=680);f();addEventListener("resize",f);return()=>removeEventListener("resize",f)},[]);
 const [copyLive,setCopyLive]=useState(true);
 /* Model-first loading (Md 2026-12-27): lipstick/animation layers stay hidden
    until the model/arch image has loaded, then fade in — no lipstick sitting
    in an empty position on hard reload. */
 const [modelReady,setModelReady]=useState(false);
 useEffect(()=>{const img=document.querySelector<HTMLImageElement>(".hero2-arch img");if(img?.complete&&img.naturalWidth>0)setModelReady(true)},[]);
 useEffect(()=>{if(!modelReady)return;(window as any).__gggHeroReady=true;dispatchEvent(new Event("ggg-hero-ready"))},[modelReady]);
 useMotionValueEvent(p,"change",v=>setCopyLive(v<0.08));
 const F=[0,.15,.3,.45,.6,.75,.9,1];
 /* One long lipstick, model empty hand always: start/end held in her empty hand,
    scroll brings it out, cap reveals, then it returns to the same empty hand. */
 const lipX=useTransform(p,F,isMobile?["0vw","4vw","6vw","8vw","9vw","9.5vw","5vw","0vw"]:["0vw","-4vw","-8vw","-12vw","-16vw","-20vw","-10vw","0vw"]);
 const lipY=useTransform(p,F,isMobile?["0vh","-5vh","-8vh","-11vh","-13vh","-15vh","-7vh","0vh"]:["0vh","2vh","0vh","-1vh","-2vh","-2vh","-1vh","0vh"]);
 const lipScale=useTransform(p,F,isMobile?[.26,.52,.78,.98,1.16,1.3,.62,.26]:[.3,.56,.82,1.02,1.2,1.34,.66,.3]);
 const lipRotate=useTransform(p,F,[0,-2,-2,-3,-3,-3,-2,0]);
 const closedOpacity=useTransform(p,[0,.2,.28,.86,.94,1],[1,1,0,0,1,1]);
 const layersOpacity=useTransform(p,[0,.2,.28,.86,.94,1],[0,0,1,1,0,0]);
 const capY=useTransform(p,[0,.25,.3,.45,.6,.75,.86,1],["0%","0%","-10%","-34%","-68%","-92%","0%","0%"]);
 const capX=useTransform(p,[0,.3,.45,.6,.75,.86,1],["0%","0%","4%","55%","105%","0%","0%"]);
 const capRotate=useTransform(p,[0,.3,.45,.6,.75,.86,1],[0,0,5,20,28,0,0]);
 const capScale=useTransform(p,F,[1,1,1,.97,.85,.72,.9,1]);
 const capOpacity=useTransform(p,F,[1,1,1,1,1,.85,1,1]);
 const copyOpacity=useTransform(p,[0,.18,.32,.86,1],isMobile?[1,.4,0,0,1]:[1,.4,0,0,0]);
 const copyY=useTransform(p,[0,.4,.86,1],[0,-34,-34,0]);
 const archOpacity=useTransform(p,[0,.3,.48,.62,.85,1],[1,.9,.45,.28,.55,1]);
 const archScale=useTransform(p,[0,.6,.9,1],[1,.96,1,1]);
 const badgeOpacity=useTransform(p,[0,.12,.22,.9,1],[1,.4,0,0,1]);
 const trustOpacity=useTransform(p,[0,.56,.72,1],[0,0,1,1]);
 const trustY=useTransform(p,[0,.56,.72,1],[90,90,0,0]);
 const ringOpacity=useTransform(p,[0,.35,.5,.62,.75,.9,1],[0,0,.6,1,1,.45,.2]);
 const ringScale=useTransform(p,[0,.5,.75,.9],[.72,.92,1.08,.82]);
 const nextOpacity=useTransform(p,[0,.72,.88,1],[0,0,1,1]);
 const nextY=useTransform(p,[0,.72,.88,1],[36,36,0,0]);
 const shineOpacity=useTransform(p,[0,.3,.45,.6,.75],[0,0,.32,.22,0]);
 const shineX=useTransform(p,[.3,.6],["-90%","90%"]);

 const recent=(s.recent.length?s.recent:["medicube-night-mask","elf-halo-filter","dr-althea-345"]).slice(0,3).map(byId);
 const picks=["ct-lipstick","elf-halo-filter","rare-highlighter","medicube-night-mask","huda-lip-stain"].map(byId);
 const best=PRODUCTS.filter(p=>p.badge).slice(0,8);
 const reels=[{t:"Mim Mahmud — founder",img:"/assets/original/mim-mahmud.webp",p:byId("elf-halo-filter")},{t:"Lip look in 60s",img:"/assets/gg/ct-lipstick.webp",p:byId("ct-lipstick")},{t:"Wedding dala & basket",img:"/assets/original/wedding-basket.webp",p:byId("rare-highlighter")},{t:"Makeup bouquet",img:"/assets/original/makeup-bouquet.webp",p:byId("elf-lip-oil")}];
 const trustContent=<>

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
   </>;
 return <div className="wrap">
  <link rel="preload" as="image" href="/assets/ai/hero-consultant-empty.webp" fetchPriority="high"/>
  {/* HERO — Concept A Cap Reveal, storyboard frame-by-frame (Md approved 2026-12-27) */}
  <div className={"cr-wrap"+(reduce?" cr-static":"")+(modelReady?" model-ready":" model-loading")} ref={crRef}><div className="cr-sticky">
  <section className="hero2" onMouseMove={e=>{if(reduce||innerWidth<900)return;const r=e.currentTarget.getBoundingClientRect();setPar({x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5})}} onMouseLeave={()=>setPar({x:0,y:0})}>
   <motion.div className="hero2-copy" style={{opacity:copyOpacity,y:copyY,pointerEvents:copyLive?"auto":"none"}}>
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
   </motion.div>
   <motion.div className="hero2-visual" initial={{opacity:0,scale:.95,y:24}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.9,delay:.18,ease:[.2,.8,.25,1]}} >
    <motion.div className="hero2-arch" style={{opacity:archOpacity,scale:archScale}}>
     <img src="/assets/ai/hero-consultant-empty.webp" alt="Beauty consultant at Go Go Gorgeous" fetchPriority="high" loading="eager" decoding="async" onLoad={()=>setModelReady(true)} onError={()=>setModelReady(true)}/>
     <div className="hero2-nameplate"><b>Your beauty, guided with care</b><span>Authentic imported beauty · trusted since 2014</span></div>
    </motion.div>
    <motion.div className="hero2-badge" style={{opacity:badgeOpacity}}><ShieldCheck size={22}/><span><b>100% Authentic</b><small>Sealed · batch-checked</small></span></motion.div>
    <motion.div className="hero2-badge hero2-badge-outlets" initial={{opacity:0,x:-18}} animate={{opacity:1,x:0}} transition={{delay:.75,duration:.6,ease:[.2,.8,.25,1]}} style={{opacity:badgeOpacity}}><MapPin size={22}/><span><b>4 outlets</b><small>Dhaka &amp; Chattogram</small></span></motion.div>
    <motion.div className="hero2-badge hero2-badge-shade" initial={{opacity:0,x:-18}} animate={{opacity:1,x:0}} transition={{delay:.92,duration:.6,ease:[.2,.8,.25,1]}} style={{opacity:badgeOpacity}}><MessageCircle size={22}/><span><b>Shade checked by consultant</b><small>Free on WhatsApp</small></span></motion.div>
   </motion.div>

   <motion.div className="cr-ring" style={{opacity:ringOpacity,scale:ringScale}} aria-hidden="true"/>
   <Pearl p={p} left="50%" top="16%" size={34} dx={-70} dy={-46}/>
   <Pearl p={p} left="63%" top="10%" size={22} dx={64} dy={-58}/>
   <Pearl p={p} left="70%" top="34%" size={42} dx={86} dy={26}/>
   <Pearl p={p} left="49%" top="58%" size={27} dx={-84} dy={40}/>
   <Pearl p={p} left="66%" top="66%" size={20} dx={70} dy={58}/>
   <Pearl p={p} left="57%" top="78%" size={30} dx={-40} dy={72}/>
   <Pearl p={p} left="76%" top="52%" size={18} dx={92} dy={-20}/>
   <motion.div className="cr-lip" style={{x:lipX,y:lipY,scale:lipScale,rotate:lipRotate}} aria-hidden="true">
    <motion.div className="cr-lip-layers" style={{opacity:layersOpacity}}>
     <img className="cr-lip-open" src="/assets/hero-anim/lip-open.webp" alt="" fetchPriority="low"/>
     <motion.span className="cr-shine" style={{opacity:shineOpacity,x:shineX}}/>
     <motion.img className="cr-lip-cap" src="/assets/hero-anim/lip-cap.webp" alt="" fetchPriority="low" style={{x:capX,y:capY,rotate:capRotate,scale:capScale,opacity:capOpacity}}/>
    </motion.div>
    <motion.img className="cr-lip-closed" src="/assets/hero-anim/lip-closed.webp" alt="" fetchPriority="low" style={{opacity:closedOpacity}}/>
   </motion.div>
  </section>
  <motion.div className="cr-next" style={{opacity:nextOpacity,y:nextY}} aria-hidden="true"><span>Brands we carry</span><b>Dior · Charlotte Tilbury · Rare Beauty · COSRX · CeraVe</b></motion.div>
  <motion.div className="cr-trust" style={{opacity:trustOpacity,y:trustY}}>{trustContent}</motion.div>
  </div></div>
  <div className="cr-trust-mobile" aria-hidden="true">{trustContent}</div>
  <div className="marquee" aria-label="Brands we carry">
   <p className="marquee-label"><Sparkles size={18}/> Brands we carry <Sparkles size={18}/></p>
   <div className="marquee-viewport"><div className="marquee-track">{[...BRANDS,...BRANDS].map((b,i)=><span key={i} className={"brandmark "+(BRAND_STYLE[b]||"bm-serif")} aria-hidden={i>=BRANDS.length}>{b}<i/></span>)}</div></div>
  </div>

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
   <ShadeFinder/>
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
    <div><b><PackageCheck size={27}/> Sealed parcel</b><p className="sub">Every order leaves sealed, with batch &amp; expiry checked before dispatch.</p></div>
    <div><b><ScanSearch size={27}/> Batch &amp; expiry verified</b><p className="sub">Ask us on WhatsApp and we will share your unit&rsquo;s seal and expiry before it ships.</p></div>
    <div><b><StoreIcon size={27}/> Outlet pickup</b><p className="sub">Order online, pick up from Banani, Dhanmondi, Uttara or Chattogram — or get delivery nationwide.</p></div>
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


  {/* FOUNDER INFORMATION — verified facts from gogogorgeous.com.bd/mim-mahmud/ */}
  <Reveal><section className="block" id="founder">
   <div className="founder-card">
    <motion.div className="founder-photo" initial={{opacity:0,scale:.96,y:24}} whileInView={{opacity:1,scale:1,y:0}} viewport={{once:true,margin:"-40px"}} transition={{duration:.8,ease:[.2,.8,.25,1]}}>
     <img src="/assets/original/mim-mahmud.webp" alt="Mim Mahmud, founder of Go Go Gorgeous" loading="lazy"/>
     <span className="founder-plate"><b>Mim Mahmud</b><small>Founder, Go Go Gorgeous</small></span>
    </motion.div>
    <div className="founder-copy">
     <p className="eyebrow">Founder Information</p>
     <h2>Meet the founder behind the trust</h2>
     <p>Mim Mahmud — a mother, a wife, a businesswoman and the founder of Go Go Gorgeous — began her online cosmetics business on Facebook in 2014, when her son was still an infant. Balancing home and work, she built the brand on a simple conviction: authenticity first, and honest advice always.</p>
     <p>In 2016 she opened the first Go Go Gorgeous outlet at Finlay Square, Chattogram — among the first shops in the city to offer imported, authentic branded beauty for spot purchase. Today the brand serves customers from four outlets across Dhaka and Chattogram, bringing drugstore to high-end brands together in one place as a complete beauty solution.</p>
     <blockquote>“I would never sell anything to customers that I will not put on my own skin. Authenticity is our priority and quality service is a promise at Go Go Gorgeous.”</blockquote>
     <div className="founder-timeline">
      <span><b>2014</b><small>Started online on Facebook</small></span>
      <span><b>2016</b><small>First outlet, Finlay Square, Chattogram</small></span>
      <span><b>Today</b><small>4 outlets · Dhaka &amp; Chattogram</small></span>
     </div>
     <p className="sub" style={{fontSize:13}}>Source: <a href="https://gogogorgeous.com.bd/mim-mahmud/" target="_blank" rel="noreferrer">gogogorgeous.com.bd/mim-mahmud</a></p>
    </div>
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
    <article className="perk"><span className="perk-ic"><Gift size={27}/></span><h3>Free Samples</h3><p>Coming soon with orders</p><span className="perk-badge">Coming soon</span></article>
    <article className="perk"><span className="perk-ic"><Crown size={27}/></span><h3>Go Gorgeous Rewards</h3><p>Earn points on every purchase — launching soon</p><span className="perk-badge">Launching soon</span></article>
    <article className="perk"><span className="perk-ic"><Mail size={27}/></span><h3>Members get early access</h3><p>New launches &amp; restocks first</p><span className="perk-badge">Members first</span></article>
    <article className="perk"><span className="perk-ic"><TruckIcon size={27}/></span><h3>Free delivery</h3><p>On orders over ৳3,000</p><span className="perk-badge">৳3,000+</span></article>
   </div>
   <div className="panel" style={{marginTop:18,display:"flex",gap:22,alignItems:"center",flexWrap:"wrap"}}>
    <img src="/assets/ai/chat-consultant.webp" alt="Go Go Gorgeous beauty consultant" style={{width:84,height:84,objectFit:"cover",objectPosition:"center 18%",borderRadius:"50%",border:"3px solid #fff",boxShadow:"var(--shadow)"}}/>
    <div style={{flex:1,minWidth:240}}><h2 style={{fontSize:28}}>Confused where to start?</h2>
     <p className="sub">Chat with our beauty consultant on WhatsApp for free advice — shade check included.</p></div>
    <a className="btn" style={{background:"var(--green)",borderColor:"var(--green)"}} href={WA} target="_blank" rel="noreferrer"><MessageCircle size={22}/> Chat on WhatsApp</a>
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


const DEPTH_DESC=[
 "Porcelain-fair skin that burns easily — soft rose and peach shades glow.",
 "Light skin with a gentle glow — rosy neutrals and soft coral suit you.",
 "Golden-medium skin — warm nude and terracotta shades melt in beautifully.",
 "Sun-kissed tan skin — caramel, bronze and warm berry shades shine.",
 "Deep, rich skin — bold berry, copper and warm red shades pop gorgeously.",
 "Rich, deep skin — jewel tones, copper glow and deep plum look stunning.",
];
const UNDERTONE_DESC:Record<string,string>={
 Warm:"Golden or yellow hints — gold jewellery loves your skin.",
 Cool:"Pink or rosy hints — silver jewellery loves your skin.",
 Neutral:"A balanced mix — both gold and silver look lovely on you.",
};
const LIP_BY_UNDERTONE:Record<string,string[]>={Warm:["#b85c48","#c96f4a","#a34a3e","#d98a5f"],Cool:["#a94e63","#8e3b52","#c97b8a","#9c4a5e"],Neutral:["#b4655a","#a34a3e","#c98a72","#a85d50"]};

function ShadeFinder(){
 const s=useStore();
 const [undertone,setUndertone]=useState<"Warm"|"Cool"|"Neutral">("Neutral");
 const [scan,setScan]=useState<{depth:number;undertone:string}|null>(null);
 useEffect(()=>{
  try{
   const vm=JSON.parse(localStorage.getItem("ggg-vm-result")||"null");
   if(vm&&typeof vm.depth==="number"&&vm.undertone){setScan(vm);setUndertone(vm.undertone);return}
   const u=localStorage.getItem("ggg-shade-undertone");
   if(u==="Warm"||u==="Cool"||u==="Neutral")setUndertone(u);
  }catch{}
 },[]);
 const pickUndertone=(u:"Warm"|"Cool"|"Neutral")=>{setUndertone(u);try{localStorage.setItem("ggg-shade-undertone",u)}catch{}};
 const depth=s.shade, warm=undertone==="Warm", cool=undertone==="Cool";
 const matches=[
  {id:depth>=3?"haus-foundation":"ct-foundation",role:"Foundation",why:"Base matched to your depth — no grey cast, no orange mask."},
  {id:depth<=1?"maybelline-age-rewind":depth<=3?"sheglam-concealer":"nyx-concealer",role:"Concealer",why:"Concealer depth that brightens without looking ashy on your tone."},
  {id:warm?"kiko-lip-stylo":cool?"huda-lip-stain":"ct-lipstick",role:"Lip shade",why:warm?"Warm lip shades lift golden undertones beautifully.":cool?"Cool rose shades harmonise with pink undertones.":"Balanced rose-nude shades suit neutral undertones."},
  {id:depth>=3||warm?"ct-blush-wand":"elf-blush-wand",role:"Blush",why:"Blush flush tuned to sit naturally on your skin depth."},
 ];
 return <div className="sf-panel">
  <div className="sf-head">
   <div><p className="eyebrow">Shade Finder</p><h2>Find your exact shade match</h2>
   <p className="sub">Pick your skin depth and undertone — get your 100% shade match for foundation, concealer, lip and blush, matched to skin like yours.</p></div>
   <span className="chip on sf-yourdepth">Your depth: {SHADES[depth].name}</span>
  </div>
  <div className="sf-spectrum" role="radiogroup" aria-label="Skin depth">
   <div className="sf-band" style={{background:`linear-gradient(90deg,${SHADES.map(sh=>sh.hex).join(",")})`}}/>
   <motion.span className="sf-thumb" animate={{left:`${(depth+.5)/6*100}%`,backgroundColor:SHADES[depth].hex}} transition={{type:"spring",stiffness:260,damping:24}} aria-hidden="true"/>
   <div className="sf-orbs">
    {SHADES.map((sh,i)=><button key={sh.name} role="radio" aria-checked={depth===i} className={"sf-orb"+(depth===i?" on":"")} onClick={()=>s.setShade(i)} aria-label={sh.name}>
     <motion.i style={{background:`radial-gradient(circle at 32% 28%,#ffffff88,transparent 46%),${sh.hex}`}} animate={{scale:depth===i?1.04:1}} transition={{type:"spring",stiffness:320,damping:20}}/>
     <span>{sh.name}</span>{depth===i&&<Check size={18} className="sf-orbcheck"/>}
    </button>)}
   </div>
  </div>
  <AnimatePresence mode="wait"><motion.div key={depth+undertone} className="sf-detail" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3}}>
   <span className="sf-detail-swatch" style={{background:`radial-gradient(circle at 32% 28%,#ffffff88,transparent 46%),${SHADES[depth].hex}`}}/>
   <div><b>{SHADES[depth].name} · {undertone}</b><p>{DEPTH_DESC[depth]}</p></div>
   <div className="sf-lips" aria-label="Lip swatches on your depth">{LIP_BY_UNDERTONE[undertone].map(c=><span key={c} title="Lip swatch on your depth" style={{background:`linear-gradient(120deg,${SHADES[depth].hex} 55%,${c} 56%)`}}/>)}</div>
  </motion.div></AnimatePresence>
  <div className="sf-under">
   <span className="sf-under-label">Your undertone</span>
   <div className="sf-pills" role="radiogroup" aria-label="Undertone">
    {(["Warm","Cool","Neutral"] as const).map(u=><button key={u} role="radio" aria-checked={undertone===u} className={"sf-pill"+(undertone===u?" on":"")} onClick={()=>pickUndertone(u)}>
     <i style={{background:u==="Warm"?"linear-gradient(135deg,#e8b04b,#c97b3f)":u==="Cool"?"linear-gradient(135deg,#e8a7b8,#b85c7a)":"linear-gradient(135deg,#d9b48f,#b4655a)"}}/>{u}</button>)}
   </div>
   <p className="sf-under-desc">{UNDERTONE_DESC[undertone]}</p>
  </div>
  <div className="sf-matches-head"><Sparkles size={22}/><b>Matched for you</b><span>{SHADES[depth].name} · {undertone}</span></div>
  <div className="grid products sf-matches" key={depth+undertone}>
   {matches.map((m,i)=><motion.div key={m.id} className="sf-match" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:i*.08,duration:.45,ease:[.2,.8,.25,1]}}>
    <span className="sf-role">{m.role}</span><ProductCard p={byId(m.id)}/><p className="sf-why">{m.why}</p></motion.div>)}
  </div>
  <div className="vm-banner sf-vm">
   <span><b>Not sure? Scan your face</b><small>{scan?`Your scan: ${SHADES[scan.depth].name} · ${scan.undertone}`:"Scan your face, know your tone, shop your shade"}</small></span>
   <Link className="btn sf-vmbtn" href="/virtual-mirror"><ScanFace size={19}/> Try Virtual Mirror directly</Link>
  </div>
  <div className="sf-guide">
   <span><Sun size={16}/><b>Test on your jawline</b><small>Swatch where face meets neck, in daylight — the shade that disappears is yours.</small></span>
   <span><Heart size={16}/><b>Wait five minutes</b><small>Foundation settles and can deepen slightly — check again before you decide.</small></span>
   <span><MessageCircle size={16}/><b>Free shade check</b><small>Still unsure? A consultant confirms your shade free on WhatsApp.</small></span>
  </div>
  <p className="sub sf-foot">For foundation, concealer &amp; lip shades · Not sure? <a href={WA} target="_blank" rel="noreferrer">Try our live shade check on WhatsApp →</a></p>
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
import {useState,useEffect,useRef} from "react";
function useStateSafe(){return useState<string[]>(["dr-althea-345","ordinary-niacinamide","elf-halo-filter"])}
