"use client";
import React,{createContext,useContext,useEffect,useMemo,useRef,useState} from "react";
import Link from "next/link";
import {usePathname,useRouter} from "next/navigation";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {PRODUCTS,byId,taka,CONCERNS,OUTLETS,type Product} from "@/lib/products";
import {translateText} from "@/lib/i18n";
import Chatbot from "./Chatbot";
import {Search,MessageCircle,Heart,ShoppingBag,X,Home,Store as StoreIcon,Check,ArrowLeftRight,Plus,Minus,Trash2,PackageOpen,Menu,ChevronRight,MapPin,Sparkles,Gift,LayoutGrid,Tag,Loader2,Languages,Phone,ChevronDown,ShieldCheck,Truck,BadgeCheck,Banknote,ScanFace} from "lucide-react";
const IC={size:19,strokeWidth:1.9} as const;

type Ctx={cart:Record<string,number>;wish:string[];add:(id:string,q?:number,origin?:{x:number;y:number;img?:string})=>void;setQty:(id:string,q:number)=>void;clearCart:()=>void;toggleWish:(id:string)=>void;moveWishToCart:(id:string)=>void;openCart:()=>void;openSearch:()=>void;quick:(p:Product)=>void;openQuiz:()=>void;openBouquet:()=>void;openRoutine:(id:string)=>void;toast:(m:string)=>void;shade:number;setShade:(n:number)=>void;recent:string[];view:(id:string)=>void};
const C=createContext<Ctx>(null as any);
export const useStore=()=>useContext(C);
const WA="https://wa.me/8801716400425";
const I18N_ORIG=new WeakMap<object,{o:string;a:string}>();

export function Reveal({children,className="",delay=0}:{children:React.ReactNode;className?:string;delay?:number}){
 const reduce=useReducedMotion();
 return <motion.div className={"reveal-motion "+className} initial={reduce?false:{opacity:0,y:34,scale:.985}} whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true,margin:"-40px"}} transition={{duration:.72,delay,ease:[.2,.8,.25,1]}}>{children}</motion.div>;
}
export function CountUp({to,suffix=""}:{to:number;suffix?:string}){
 const ref=useRef<HTMLSpanElement>(null);const reduce=useReducedMotion();
 useEffect(()=>{const el=ref.current;if(!el)return;if(reduce){el.textContent=(to===2014?String(to):to.toLocaleString())+suffix;return}
  let raf=0;const ob=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;ob.disconnect();const t0=performance.now();
   const tick=(t:number)=>{const k=Math.min(1,(t-t0)/1300);const e=1-Math.pow(1-k,3);el.textContent=(to===2014?String(Math.round(to*e)):Math.round(to*e).toLocaleString())+suffix;if(k<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)},{threshold:.4});
  ob.observe(el);return()=>{ob.disconnect();cancelAnimationFrame(raf)}},[to,suffix,reduce]);
 return <span ref={ref}>0{suffix}</span>;
}

export function ProductCard({p}:{p:Product}){
 const s=useStore();const [burst,setBurst]=useState(0);const [adding,setAdding]=useState(false);
 const wished=s.wish.includes(p.id);
 return <motion.article className="card" whileHover={{y:-7}} whileTap={{scale:.985}} transition={{type:"spring",stiffness:320,damping:24}}>
  <div className="im" style={{background:p.bg}}>
   {p.badge&&<span className="tag">{p.badge}</span>}
   <button className={"heart"+(wished?" on":"")} aria-label="Wishlist" onClick={()=>{if(!wished)setBurst(Date.now());s.toggleWish(p.id)}}><Heart size={17} strokeWidth={1.9} fill={wished?"currentColor":"none"}/>{burst>0&&<span className="heartburst" key={burst}>{[0,1,2,3,4,5].map(i=><i key={i} style={{"--a":`${i*60}deg`} as React.CSSProperties}/>)}</span>}</button>
   <Link href={`/product/${p.id}`} onClick={()=>s.view(p.id)} aria-label={p.name}><img src={p.img} alt={`${p.brand} ${p.name}`} className={p.photo?"photo":""} loading="lazy"/></Link>
  </div>
  <div className="bd"><span className="brand">{p.brand}</span>
   <h3><Link href={`/product/${p.id}`} onClick={()=>s.view(p.id)}>{p.name}</Link></h3>
   <div className="cardfoot"><span className="price">{p.priceNote?p.priceNote+" ":""}{taka(p.price)}</span>
   <span style={{display:"flex",gap:6}}><button className="chip" onClick={()=>s.quick(p)}>Quick view</button><button className="addbtn" disabled={adding} aria-busy={adding} onClick={e=>{if(adding)return;setAdding(true);const card=e.currentTarget.closest(".card");const im=card?.querySelector(".im img") as HTMLElement|null;const r=(im||e.currentTarget).getBoundingClientRect();s.add(p.id,1,{x:r.left+r.width/2,y:r.top+r.height/2,img:p.img});setTimeout(()=>setAdding(false),1700)}}>{adding?<><Loader2 size={15} className="spin"/> Packing…</>:"+ Add"}</button></span></div>
  </div></motion.article>;
}

export default function Store({children}:{children:React.ReactNode}){
 const [cart,setCart]=useState<Record<string,number>>({});
 const [wish,setWish]=useState<string[]>([]);
 const [recent,setRecent]=useState<string[]>([]);
 const [shade,setShadeState]=useState(2);
 const [panel,setPanel]=useState<null|"cart"|"search"|"quiz"|"bouquet"|"routine"|"menu"|"stores">(null);
 const pathname=usePathname();const router=useRouter();
 const [pack,setPack]=useState<{id:number;x:number;y:number;bx:number;by:number;tx:number;ty:number;img:string;brand:string}|null>(null);
 const reduceMotion=useReducedMotion();
 const [bagPulse,setBagPulse]=useState(0);
 const [intro,setIntro]=useState(true);
 const [lang,setLang]=useState<"en"|"bn">("en");
 const [langOpen,setLangOpen]=useState(false);
 useEffect(()=>{try{const l=localStorage.getItem("ggg-lang");if(l==="bn")setLang("bn")}catch{}},[]);
 useEffect(()=>{try{localStorage.setItem("ggg-lang",lang)}catch{}document.documentElement.lang=lang==="bn"?"bn":"en";document.title=lang==="bn"?"GO GO Gorgeous — যে বিশ্বাসটা চেনেন, এখন অনলাইনে":"GO GO Gorgeous — The trust you know, now online";
  const orig=I18N_ORIG;
  const applyNode=(n:Text)=>{if((n.parentElement as HTMLElement)?.closest("[data-no-i18n]"))return;
   const cur=n.nodeValue||"";let rec=orig.get(n);
   if(!rec||(cur!==rec.a&&cur!==rec.o)){rec={o:cur,a:cur};orig.set(n,rec)}
   const next=translateText(rec.o,lang);rec.a=next;if(cur!==next)n.nodeValue=next};
  const applyAttr=(el:Element)=>{if((el as HTMLElement).closest("[data-no-i18n]"))return;
   for(const at of ["placeholder","aria-label","title","alt"]){const v=el.getAttribute(at);if(!v)continue;
    const key="data-i18n-"+at;const o=el.getAttribute(key)||v;if(!el.getAttribute(key))el.setAttribute(key,o);
    const next=translateText(o,lang);if(v!==next)el.setAttribute(at,next)}};
  const walk=(root:Node)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n:Node|null;while((n=w.nextNode()))applyNode(n as Text);
   if(root instanceof Element){applyAttr(root);root.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach(applyAttr)}};
  walk(document.body);
  const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")applyNode(m.target as Text);
   m.addedNodes.forEach(n=>walk(n))}});
  mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  return()=>mo.disconnect()},[lang,pathname]);
 const chooseLang=(l:"en"|"bn")=>{setLang(l);setLangOpen(false)};
 useEffect(()=>{if(!langOpen)return;const h=(e:MouseEvent)=>{if(!(e.target as HTMLElement).closest(".langwrap"))setLangOpen(false)};
  document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h)},[langOpen]);
 const [routeLoad,setRouteLoad]=useState(false);
 const firstPath=useRef(true);
 const [qv,setQv]=useState<Product|null>(null);
 const [routineId,setRoutineId]=useState("acne");
 const [msg,setMsg]=useState("");
 useEffect(()=>{try{const d=JSON.parse(localStorage.getItem("ggg")||"{}");if(d.cart)setCart(d.cart);if(d.wish)setWish(d.wish);if(d.recent)setRecent(d.recent);if(typeof d.shade==="number")setShadeState(d.shade)}catch{}},[]);
 /* Intro/spinner on EVERY full load (incl. desktop hard reload — Md 2026-12-27):
    SSR-rendered so it covers first paint, stays a minimum ~850ms, and on the
    homepage waits until the hero model image is ready (2.4s fallback). */
 useEffect(()=>{const t0=performance.now();let heroReady=pathname!=="/"||(window as any).__gggHeroReady===true;let timer:ReturnType<typeof setTimeout>|undefined;
  const maybe=()=>{if(!heroReady)return;const wait=Math.max(0,850-(performance.now()-t0));timer=setTimeout(()=>setIntro(false),wait)};
  const onReady=()=>{heroReady=true;maybe()};
  addEventListener("ggg-hero-ready",onReady);
  const fallback=setTimeout(()=>{heroReady=true;maybe()},2400);
  maybe();
  return()=>{removeEventListener("ggg-hero-ready",onReady);clearTimeout(fallback);if(timer)clearTimeout(timer)}},[]);
 useEffect(()=>{document.body.dataset.page=pathname.startsWith("/product")?"product":"site"},[pathname]);
 useEffect(()=>{if(firstPath.current){firstPath.current=false;return}setRouteLoad(true);const t=setTimeout(()=>setRouteLoad(false),520);return()=>clearTimeout(t)},[pathname]);
 useEffect(()=>{try{localStorage.setItem("ggg",JSON.stringify({cart,wish,recent,shade}))}catch{}},[cart,wish,recent,shade]);
 const toast=(m:string)=>{setMsg(m);setTimeout(()=>setMsg(""),2600)};
 const ctx:Ctx={cart,wish,recent,shade,
  add:(id,q=1,origin)=>{setCart(c=>({...c,[id]:(c[id]||0)+q}));
   if(origin&&typeof document!=="undefined"&&!reduceMotion){
    const targets=[...document.querySelectorAll<HTMLElement>("[data-bag-target]")].filter(el=>el.offsetParent!==null||getComputedStyle(el).position==="fixed");
    const el=targets.find(e=>e.getBoundingClientRect().width>0);
    const r=el?.getBoundingClientRect();
    const tx=r?r.left+r.width/2:innerWidth-48, ty=r?r.top+r.height/2:innerHeight-70;
    const bx=innerWidth/2, by=innerHeight-(innerWidth<700?318:292);
    const fid=Date.now()+Math.random();
    setPack({id:fid,x:origin.x,y:origin.y,bx,by,tx,ty,img:origin.img||byId(id).img,brand:byId(id).brand});
    setTimeout(()=>toast(`${byId(id).brand} packed into your bag`),1180);
    setTimeout(()=>setBagPulse(Date.now()),1500);
    setTimeout(()=>setPack(f=>f?.id===fid?null:f),1680);
   }else{setBagPulse(Date.now());toast(`${byId(id).brand} packed into your bag`);}},
  setQty:(id,q)=>setCart(c=>{const n={...c};if(q<=0)delete n[id];else n[id]=q;return n}),
  clearCart:()=>setCart({}),
  moveWishToCart:id=>{setWish(w=>w.filter(x=>x!==id));setCart(c=>({...c,[id]:(c[id]||0)+1}));toast(`${byId(id).brand} moved to your bag`)},
  toggleWish:id=>{setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);toast(wish.includes(id)?"Removed from wishlist":"Saved to wishlist")},
  openCart:()=>setPanel("cart"),openSearch:()=>setPanel("search"),quick:p=>{setQv(p);ctx.view(p.id)},
  openQuiz:()=>setPanel("quiz"),openBouquet:()=>router.push("/bouquet"),
  openRoutine:id=>{setRoutineId(id);setPanel("routine")},toast,
  setShade:n=>{setShadeState(n);toast("Shade preference saved — swatches will match your depth")},
  view:id=>setRecent(r=>[id,...r.filter(x=>x!==id)].slice(0,8))};
 useEffect(()=>{if(!panel&&!qv)return;const b=document.body,h=document.documentElement;
  const sbw=innerWidth-h.clientWidth;
  const prev={bo:b.style.overflow,ho:h.style.overflow,pr:b.style.paddingRight};
  h.style.overflow="hidden";b.style.overflow="hidden";if(sbw>0)b.style.paddingRight=sbw+"px";
  return()=>{h.style.overflow=prev.ho;b.style.overflow=prev.bo;b.style.paddingRight=prev.pr}},[panel,qv]);
 useEffect(()=>{const h=(e:KeyboardEvent)=>{if(e.key==="Escape"){setPanel(null);setQv(null);setLangOpen(false)}};addEventListener("keydown",h);return()=>removeEventListener("keydown",h)},[]);
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const subtotal=Object.entries(cart).reduce((a,[id,q])=>a+byId(id).price*q,0);
 return <C.Provider value={ctx}>
  <AnimatePresence>{intro&&<motion.div className="intro" role="status" aria-label="Loading Go Go Gorgeous" onClick={()=>setIntro(false)} exit={{opacity:0,y:-26}} transition={{duration:.42,ease:[.2,.8,.25,1]}}>
   <motion.img src="/assets/original/logo.webp" alt="Go Go Gorgeous logo" initial={{scale:.72,opacity:0,rotate:-6}} animate={{scale:1,opacity:1,rotate:0}} transition={{type:"spring",stiffness:210,damping:17}}/>
   <motion.div className="intro-brand" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.16,duration:.5}}>GO GO <i>Gorgeous</i></motion.div>
   <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}}>The trust you know, now in your hands</motion.p>
   <span className="intro-spinner" aria-hidden="true"><Loader2 size={26} strokeWidth={2.2} className="spin"/></span>
   <div className="intro-bar"><motion.i initial={{x:"-110%"}} animate={{x:"0%"}} transition={{duration:1.05,ease:"easeInOut"}}/></div>
   <span className="intro-skip">Tap to skip</span>
  </motion.div>}</AnimatePresence>
  <AnimatePresence>{routeLoad&&<motion.div className="routeload" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} aria-hidden="true">
   <motion.i initial={{x:"-100%"}} animate={{x:"0%"}} transition={{duration:.48,ease:"easeOut"}}/>
   <span className="routeload-pill"><Loader2 size={15} className="spin"/> Loading…</span>
  </motion.div>}</AnimatePresence>
  <header className="site"><div className="wrap">
   <nav className="nav">
    <button className="iconbtn burger" aria-label="Open menu" aria-expanded={panel==="menu"} onClick={()=>setPanel("menu")}><Menu {...IC}/></button>
    <Link href="/" className="logo"><b>GO GO</b> <i>Gorgeous</i><small>BANGLADESH · LUXURY BEAUTY</small></Link>
    <div className="links"><Link href="/shop">Shop</Link><Link href="/shop?cat=Brands">Brands</Link><a href="/#concerns">Concerns</a><Link href="/bouquet">Bouquet</Link><Link href="/virtual-mirror">Virtual Mirror</Link><button type="button" onClick={()=>setPanel("stores")} aria-haspopup="dialog">Outlets</button></div>
    <button className="iconbtn searchicon" aria-label="Search" onClick={()=>setPanel("search")}><Search {...IC}/></button>
    <button className="iconbtn desktoponly" aria-label="Our Stores" onClick={()=>setPanel("stores")}><MapPin {...IC}/></button>
    <Link className="iconbtn desktoponly" href="/wishlist" aria-label="Wishlist"><Heart {...IC} fill={wish.length?"currentColor":"none"}/>{wish.length>0&&<span className="badge">{wish.length}</span>}</Link>
    <span className="langwrap" data-no-i18n>
     <button className="iconbtn langbtn" aria-label={lang==="en"?"Change language":"ভাষা বদলান"} aria-haspopup="menu" aria-expanded={langOpen} onClick={()=>setLangOpen(o=>!o)}><Languages size={19} strokeWidth={1.9}/></button>
     <AnimatePresence>{langOpen&&<motion.span className="langmenu" role="menu" initial={{opacity:0,y:-6,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-4,scale:.97}} transition={{duration:.22,ease:[.2,.8,.25,1]}}>
      <button role="menuitemradio" aria-checked={lang==="bn"} className={lang==="bn"?"on":""} onClick={()=>chooseLang("bn")}><span>বাংলা</span>{lang==="bn"&&<Check size={16} strokeWidth={2.6}/>}</button>
      <button role="menuitemradio" aria-checked={lang==="en"} className={lang==="en"?"on":""} onClick={()=>chooseLang("en")}><span>English</span>{lang==="en"&&<Check size={16} strokeWidth={2.6}/>}</button>
     </motion.span>}</AnimatePresence>
    </span>
    <button className="iconbtn bagbtn" data-bag-target aria-label="Cart" onClick={()=>setPanel("cart")}><motion.span key={"h"+bagPulse} className="bagicon" animate={bagPulse?{rotate:[0,-14,12,-7,0],scale:[1,1.28,1.12,1]}:{}} transition={{duration:.55}}><ShoppingBag {...IC}/></motion.span>{bagPulse>0&&<motion.span key={"hc"+bagPulse} className="bagcheck" initial={{scale:0,opacity:0}} animate={{scale:[0,1.25,1],opacity:[0,1,0]}} transition={{duration:.9}}><Check size={12} strokeWidth={3}/></motion.span>}{count>0&&<motion.span key={count} className="badge" initial={{scale:.4}} animate={{scale:[.4,1.4,1]}} transition={{duration:.45}}>{count}</motion.span>}</button>
   </nav>
  </div></header>
  <main>{children}</main>
  <footer className="site" id="outlets"><div className="wrap">
   <div className="foot">
    <div className="footcol footbrand"><Link href="/" className="logo"><b style={{color:"#fff"}}>GO GO</b> <i>Gorgeous</i><small style={{color:"#d9aeb9"}}>BANGLADESH · LUXURY BEAUTY</small></Link>
     <p style={{marginTop:14}}>Authentic imported cosmetics, loved across Bangladesh since 2014.</p>
     <p className="footstory">Mim Mahmud built Go Go Gorgeous on trust — sealed, batch-checked beauty with honest advice, online and in store.</p>
     <div className="footchips"><span>100% Authentic</span><span>Sealed &amp; verified</span><span>Since 2014</span></div>
     <p className="footmail">info@gogogorgeous.com.bd</p></div>
    <div className="footcol"><h4>Shop</h4><Link href="/shop">Bestsellers</Link><Link href="/shop?cat=Skincare">Skincare</Link><Link href="/shop?cat=Makeup">Makeup</Link><Link href="/shop?cat=Lips">Lips</Link><Link href="/shop?cat=K-Beauty">K-Beauty</Link><Link href="/shop?cat=Brands">Brands A–Z</Link></div>
    <div className="footcol"><h4>Help</h4><a href="#concerns">Find my solution</a><button className="footlinkbtn" onClick={()=>setPanel("quiz")}>60-second skin quiz</button><a href="#proof">How we verify</a><a href="#outlets">Outlet pickup</a><div className="footdelivery"><span className="footdelivery-icon"><Truck size={18} strokeWidth={1.9}/></span><span><b>Fast delivery, nationwide</b><small>৳80 Dhaka &amp; Chattogram · ৳130 elsewhere</small></span></div></div>
    {[["Our Outlets",OUTLETS.slice(0,2)],["Visit Us",OUTLETS.slice(2,4)]].map(([h,list]:any)=><div className="footcol footstores" key={h}><h4>{h}</h4>
     <div className="stores-list stores-static">
      {list.map((o:any)=><div className="storecard" key={o.name}><b>{o.name}</b><p>{o.address}</p>
       <span className="storeactions">{o.phone&&<a href={`tel:${o.phone}`}><Phone size={13}/> Call {o.phone}</a>}
       <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Go Go Gorgeous "+o.address)}`} target="_blank" rel="noreferrer"><MapPin size={13}/> Directions</a></span></div>)}
     </div></div>)}
   </div>
   <div className="waband">
    <span className="waavatar waband-avatar"><img src="/assets/pay/whatsapp.svg" alt="WhatsApp" width={30} height={30}/><i/></span>
    <div className="waband-copy">
     <h4>Chat with our beauty consultant</h4>
     <p>Chat with our beauty consultant on WhatsApp for free advice — shade check included.</p>
     <div className="footperks waband-perks">
      <span><Truck size={16} strokeWidth={1.9}/> Delivery across Bangladesh</span>
      <span><StoreIcon size={16} strokeWidth={1.9}/> Outlet pickup available</span>
      <span><ShieldCheck size={16} strokeWidth={1.9}/> Sealed &amp; batch-checked</span>
     </div>
    </div>
    <a className="wabtn waband-btn" href={WA} target="_blank" rel="noreferrer"><img src="/assets/pay/whatsapp.svg" alt="" width={19} height={19}/> Chat on WhatsApp</a>
   </div>
   <div className="paystrip" aria-label="Secure payments via SSLCommerz">
    <div className="payhead">
     <span className="paylock"><ShieldCheck size={20} strokeWidth={1.9}/></span>
     <div><b>Secure payments via SSLCommerz</b><small>Pay with bKash, Nagad, Rocket, cards &amp; more — or cash on delivery.</small></div>
     <span className="payverified"><span>Verified by</span><img src="/assets/pay/sslcommerz.png" alt="SSLCOMMERZ" className="ssllogo"/></span>
    </div>
    <div className="paylogos" data-no-i18n>
     {[["bkash.svg","bKash"],["nagad.svg","Nagad"],["rocket.svg","Rocket"],["upay.svg","Upay"],["visa.svg","Visa"],["mastercard.svg","Mastercard"],["amex.png","American Express"],["unionpay.svg","UnionPay"],["nexus.svg","DBBL Nexus"],["dinersclub.svg","Diners Club"],["qcash.svg","QCash"],["mtb.svg","MTB"],["stpay.svg","ST Pay"],["rupalicash.png","Rupali Cash"],["mycash.svg","MyCash"],["mcash.svg","MCash"],["tapnpay.svg","Tap'n Pay"],["pathaopay.png","Pathao Pay"],["okwallet.svg","OK Wallet"],["ipay.svg","iPay"],["gpay.png","Google Pay"],["islamicwallet.svg","Islamic Wallet"],["dmoney.svg","Dmoney"],["lenden.png","Lenden"]].map(([f,n])=><span className="paytile" key={f} title={n}><img src={`/assets/pay/${f}`} alt={n} loading="lazy"/></span>)}
     <span className="paytile paycod"><Banknote size={18} strokeWidth={1.9}/> COD</span>
    </div>
   </div>
   <div className="copy"><span>© {new Date().getFullYear()} Go Go Gorgeous. All rights reserved.</span><span>100% Authentic · Sealed &amp; Verified · Made with care in Bangladesh</span></div>
  </div></footer>
  {!pathname.startsWith("/product")&&<motion.nav className="bottomnav" aria-label="Mobile navigation" initial={{y:80,opacity:0}} animate={{y:0,opacity:1}} transition={{type:"spring",stiffness:260,damping:26,delay:.15}}>
   <Link href="/" className={pathname==="/"?"active":""} aria-current={pathname==="/"?"page":undefined}><Home size={20} strokeWidth={1.9}/>Home</Link>
   <Link href="/shop" className={pathname.startsWith("/shop")||pathname.startsWith("/product")?"active":""} aria-current={pathname.startsWith("/shop")?"page":undefined}><StoreIcon size={20} strokeWidth={1.9}/>Shop</Link>
   <button onClick={()=>setPanel("stores")} aria-haspopup="dialog"><MapPin size={20} strokeWidth={1.9}/>Stores</button>
   <Link href="/wishlist" className={pathname.startsWith("/wishlist")?"active":""} aria-current={pathname.startsWith("/wishlist")?"page":undefined}><span className="bnbag"><Heart size={20} strokeWidth={1.9} fill={wish.length?"currentColor":"none"}/>{wish.length>0&&<motion.i key={wish.length} initial={{scale:.4}} animate={{scale:[.4,1.4,1]}}>{wish.length}</motion.i>}</span>Wishlist</Link>
   <button data-bag-target onClick={()=>setPanel("cart")} className={pathname.startsWith("/checkout")?"active":""}><span className="bnbag"><motion.span key={"b"+bagPulse} className="bagicon" animate={bagPulse?{rotate:[0,-16,13,-8,0],scale:[1,1.35,1.15,1]}:{}} transition={{duration:.55}}><ShoppingBag size={20} strokeWidth={1.9}/></motion.span>{bagPulse>0&&<motion.span key={"bc"+bagPulse} className="bagcheck" initial={{scale:0,opacity:0}} animate={{scale:[0,1.3,1],opacity:[0,1,0]}} transition={{duration:.9}}><Check size={11} strokeWidth={3}/></motion.span>}{count>0&&<motion.i key={count} initial={{scale:.4}} animate={{scale:[.4,1.4,1]}}>{count}</motion.i>}</span>Cart</button>
  </motion.nav>}
  <AnimatePresence>{pack&&<React.Fragment key={pack.id}>
   {/* product lifts, arcs over the bag mouth, drops inside */}
   <motion.span className="packfly" aria-hidden="true"
    initial={{x:pack.x-46,y:pack.y-54,scale:1,rotate:0,opacity:1}}
    animate={{x:[pack.x-46,(pack.x+pack.bx)/2-40,pack.bx-32,pack.bx-27],y:[pack.y-54,Math.min(pack.y,pack.by)-250,pack.by-168,pack.by-86],scale:[1,.8,.6,.44],rotate:[0,-8,5,0],opacity:[1,1,1,0]}}
    exit={{opacity:0}}
    transition={{duration:1.08,times:[0,.45,.78,1],ease:[.3,.7,.3,1]}}>
    <img src={pack.img} alt=""/><i className="packfly-ring"/>
   </motion.span>
   {/* photorealistic Go Go Gorgeous paper bag: pops up, product drops into opening, shakes packed, flies to cart */}
   <motion.div className="packbag" aria-hidden="true"
    initial={{x:pack.bx-84,y:pack.by+170,scale:.55,rotate:-4,opacity:0}}
    animate={{x:[pack.bx-84,pack.bx-84,pack.bx-88,pack.bx-80,pack.bx-84,pack.tx-22],y:[pack.by+170,pack.by-118,pack.by-118,pack.by-112,pack.by-118,pack.ty-30],scale:[.55,1,1.04,.98,1,.14],rotate:[-4,0,-2.2,1.8,0,10],opacity:[0,1,1,0]}}
    exit={{opacity:0}}
    transition={{duration:1.62,times:[0,.2,.68,.76,.84,1],ease:[.25,.8,.3,1],opacity:{duration:1.62,times:[0,.1,.9,1],ease:"linear"}}}>
    <img className="packbag-img" src="/assets/original/pack-bag.webp" alt=""/>
    <motion.span className="packbag-check" initial={{scale:0,opacity:0}} animate={{scale:[0,1.35,1],opacity:[0,1,1]}} transition={{delay:1.04,duration:.34,ease:"backOut"}}><Check size={17} strokeWidth={3.2}/></motion.span>
    <motion.span className="packbag-packed" initial={{opacity:0,y:8}} animate={{opacity:[0,0,1],y:[8,8,0]}} transition={{delay:1.02,duration:.3}}>Packed</motion.span>
    {[0,1,2,3,4].map(i=><motion.i key={i} className="packbag-spark" style={{left:`${14+i*18}%`}} initial={{opacity:0,y:0,scale:.4}} animate={{opacity:[0,1,0],y:-34-i*5,scale:[.4,1,.5]}} transition={{delay:1.02+i*.045,duration:.5}}/>)}
   </motion.div>
  </React.Fragment>}</AnimatePresence>
  <Chatbot lang={lang} onStores={()=>setPanel("stores")} onQuiz={()=>setPanel("quiz")}/>
  <a className="wafloat" href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp"><img src="/assets/pay/whatsapp.svg" alt="" width={28} height={28}/></a>
  <AnimatePresence>{msg&&<motion.div className="toast" role="status" initial={{opacity:0,x:"-50%",y:26,scale:.94}} animate={{opacity:1,x:"-50%",y:0,scale:1}} exit={{opacity:0,x:"-50%",y:16,scale:.96}} transition={{type:"spring",stiffness:380,damping:28}}>{msg}</motion.div>}</AnimatePresence>
  <AnimatePresence>
  {panel&&<motion.div key="overlay" className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} onClick={()=>setPanel(null)}/>}
  {panel==="stores"&&<StoresSheet key="stores" close={()=>setPanel(null)}/>}
  {panel==="menu"&&<MenuDrawer key="menu" close={()=>setPanel(null)} openSearch={()=>setPanel("search")} openBouquet={()=>{setPanel(null);router.push("/bouquet")}} openQuiz={()=>setPanel("quiz")} openStores={()=>setPanel("stores")} wishCount={wish.length} cartCount={count} openCart={()=>setPanel("cart")} lang={lang} chooseLang={chooseLang}/>}
  {panel==="cart"&&<CartDrawer key="cart" close={()=>setPanel(null)} subtotal={subtotal}/>}
  {panel==="search"&&<SearchModal key="search" close={()=>setPanel(null)}/>}
  {panel==="quiz"&&<QuizModal key="quiz" close={()=>setPanel(null)}/>}
  {panel==="routine"&&<RoutineModal key="routine" id={routineId} close={()=>setPanel(null)}/>}
  {qv&&<motion.div key="qvoverlay" className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} onClick={()=>setQv(null)}/>}
  {qv&&<QuickView key="qv" p={qv} close={()=>setQv(null)}/>}
  </AnimatePresence>
 </C.Provider>;
}

function StoresSheet({close}:{close:()=>void}){
 return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} className="modal storessheet" onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="modalbox storesbox" role="dialog" aria-label="Our Stores">
  <div className="storeshead"><div><span className="eyebrow">Our Stores</span><h2>Find a store near you</h2>
  <p className="sub">4 outlets · order online, pick up in store — or just walk in, apu.</p></div>
  <button className="iconbtn" onClick={close} aria-label="Close"><X size={18} strokeWidth={1.9}/></button></div>
  <div className="storesgrid">{OUTLETS.map((o,i)=><motion.div className="storesheet-card" key={o.name} initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:i*.07,duration:.45,ease:[.2,.8,.25,1]}}>
   <span className="storepin"><MapPin size={19} strokeWidth={1.9}/></span>
   <div style={{flex:1,minWidth:0}}><b>{o.name}</b><p>{o.address}</p>
   <span className="storeactions light">{o.phone&&<a href={`tel:${o.phone}`}><Phone size={13}/> Call {o.phone}</a>}
   <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Go Go Gorgeous "+o.address)}`} target="_blank" rel="noreferrer"><MapPin size={13}/> Directions</a></span></div>
  </motion.div>)}</div>
 </div></motion.div>;
}

function CartDrawer({close,subtotal}:{close:()=>void;subtotal:number}){
 const s=useStore();const items=Object.entries(s.cart);
 const delivery=subtotal===0?0:80;
 return <motion.aside className="drawer" aria-label="Shopping bag" initial={{x:70,opacity:0}} animate={{x:0,opacity:1}} exit={{x:70,opacity:0}} transition={{duration:.3,ease:[.2,.8,.25,1]}}>
  <div className="drawerhead"><h2 style={{fontSize:26}}>Your bag</h2><button className="iconbtn" onClick={close} aria-label="Close"><X size={18} strokeWidth={1.9}/></button></div>
  <div className="drawerbody">
   {items.length===0?<div style={{textAlign:"center",padding:"50px 10px"}}><div className="emptybag"><PackageOpen size={44} strokeWidth={1.4}/></div><p className="sub">Your bag is empty — your glow-up is waiting.</p><Link className="btn" href="/shop" onClick={close}>Shop bestsellers</Link></div>
   :items.map(([id,q],idx)=>{const p=byId(id);return <motion.div className="cartline" key={id} initial={{opacity:0,x:34}} animate={{opacity:1,x:0}} transition={{delay:idx*.07,duration:.42,ease:[.2,.8,.25,1]}}><img src={p.img} alt=""/><div style={{flex:1}}>
     <span className="brand">{p.brand}</span><div style={{fontWeight:600}}>{p.name}</div>
     <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
      <span className="qty"><button aria-label="Decrease" onClick={()=>s.setQty(id,q-1)}><Minus size={15}/></button>{q}<button aria-label="Increase" onClick={()=>s.setQty(id,q+1)}><Plus size={15}/></button></span>
      <b style={{color:"var(--maroon)"}}>{taka(p.price*q)}</b></div></div></motion.div>})}
  </div>
  {items.length>0&&<div className="drawerfoot">
   <div className="progress"><i style={{width:Math.min(100,subtotal/30)+"%"}}/></div>
   <p className="sub" style={{fontSize:13}}>{subtotal>=3000?"You unlocked free delivery":`Add ${taka(3000-subtotal)} more for free delivery`}</p>
   <div style={{display:"flex",justifyContent:"space-between"}}><span>Subtotal</span><b>{taka(subtotal)}</b></div>
   <div style={{display:"flex",justifyContent:"space-between",color:"var(--muted)"}}><span>Delivery (Dhaka/Chattogram)</span><span>{subtotal>=3000?"Free":taka(delivery)}</span></div>
   <div style={{display:"flex",justifyContent:"space-between",fontSize:19,margin:"8px 0 14px"}}><b>Total</b><b style={{color:"var(--maroon)"}}>{taka(subtotal+(subtotal>=3000?0:delivery))}</b></div>
   <Link className="btn" style={{width:"100%",justifyContent:"center"}} href="/checkout" onClick={close}>Checkout securely →</Link>
   <p className="sub" style={{fontSize:12.5,textAlign:"center"}}>Sealed &amp; batch-checked before dispatch · COD, bKash, Nagad, cards</p>
  </div>}
 </motion.aside>;
}

function SearchModal({close}:{close:()=>void}){
 const s=useStore();const [q,setQ]=useState("");
 const res=useMemo(()=>{const t=q.trim().toLowerCase();if(!t)return PRODUCTS.slice(0,5);
  return PRODUCTS.filter(p=>(p.brand+" "+p.name+" "+p.cat+" "+p.tags.join(" ")).toLowerCase().includes(t)).slice(0,24)},[q]);
 return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} className="modal searchmodal" onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="modalbox searchbox">
  <div className="searchhead">
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2 style={{fontSize:28}}>Search</h2><button className="iconbtn" onClick={close} aria-label="Close search"><X size={18} strokeWidth={1.9}/></button></div>
   <input className="searchinput" autoFocus placeholder="Try “niacinamide”, “lipstick”, “Charlotte Tilbury”…" value={q} onChange={e=>setQ(e.target.value)} style={{marginTop:14}}/>
   <div className="badge-row" style={{marginTop:12}}>{["sunscreen","niacinamide","lipstick","foundation","vitamin C","concealer"].map(t=><button key={t} className="chip" onClick={()=>setQ(t)}>{t}</button>)}</div>
   <p className="sub searchcount">{q.trim()?`${res.length} result${res.length===1?"":"s"} for “${q.trim()}”`:"Popular right now"}</p>
  </div>
  <div className="searchresults">
  {res.length===0?<div className="searchempty"><p className="sub">No match for “{q}” — try a brand or concern, or ask us on WhatsApp.</p></div>
  :res.map(p=><button key={p.id} className="sresult" onClick={()=>{close();s.quick(p)}}><img src={p.img} alt=""/><span style={{flex:1}}><span className="brand">{p.brand}</span><br/><b>{p.name}</b></span><b style={{color:"var(--maroon)"}}>{taka(p.price)}</b></button>)}
  </div>
 </div></motion.div>;
}

function QuickView({p,close}:{p:Product;close:()=>void}){
 const s=useStore();const [q,setQ]=useState(1);
 return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} className="modal" onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="modalbox"><div className="qv">
  <div className="im" style={{background:p.bg}}><img src={p.img} alt={`${p.brand} ${p.name}`} className={p.photo?"photo":""} style={p.photo?{width:"100%",height:"100%",objectFit:"cover",maxHeight:"none"}:{}}/></div>
  <div className="bd">
   <div style={{display:"flex",justifyContent:"space-between"}}><span className="brand">{p.brand} · {p.cat}</span><button className="iconbtn" onClick={close} aria-label="Close"><X size={18} strokeWidth={1.9}/></button></div>
   <h2 style={{fontSize:32,marginTop:8}}>{p.name}</h2>
   <p className="price" style={{fontSize:24,margin:"12px 0"}}>{p.priceNote?p.priceNote+" ":""}{taka(p.price)}</p>
   <p style={{lineHeight:1.65,color:"#5c4650"}}>{p.desc}</p>
   <ul className="checklist"><li><Check size={15}/>100% authentic imported · sealed &amp; batch-checked</li><li><Check size={15}/>Prices shown upfront — no inbox needed</li><li><Check size={15}/>Delivery ৳80 Dhaka/Chattogram · ৳130 elsewhere</li></ul>
   <div style={{display:"flex",gap:12,alignItems:"center",marginTop:18,flexWrap:"wrap"}}>
    <span className="qty"><button aria-label="Decrease" onClick={()=>setQ(Math.max(1,q-1))}><Minus size={15}/></button>{q}<button aria-label="Increase" onClick={()=>setQ(q+1)}><Plus size={15}/></button></span>
    <button className="btn" onClick={()=>{s.add(p.id,q);close();s.openCart()}}>Add to bag · {taka(p.price*q)}</button>
    <button className="btn ghost" onClick={()=>s.toggleWish(p.id)}><Heart size={16} strokeWidth={1.9} fill={s.wish.includes(p.id)?"currentColor":"none"}/> {s.wish.includes(p.id)?"Saved":"Wishlist"}</button>
   </div>
   <Link href={`/product/${p.id}`} onClick={close} style={{display:"inline-block",marginTop:16,color:"var(--maroon)",fontWeight:600}}>Full details &amp; shade help →</Link>
  </div></div></div></motion.div>;
}

const QUIZ=[{q:"How does your skin usually feel by midday?",o:[["Tight & dry","dull"],["Shiny, especially T-zone","oily"],["Breakouts or marks","acne"],["Mostly fine, want glow","pigmentation"]]},
{q:"Your biggest concern right now?",o:[["Acne & dark marks","acne"],["Uneven tone / pigmentation","pigmentation"],["Dullness & dryness","dull"],["Oil & visible pores","oily"]]},
{q:"How much time for your routine?",o:[["3 simple steps","routine"],["I love a full ritual","dull"],["Makeup-first, skin prep","shade"],["Gift for someone","bouquet"]]},
{q:"Your budget comfort?",o:[["Under ৳2,000","oily"],["৳2,000–৳5,000","acne"],["Premium picks","pigmentation"],["Luxury, no compromise","dull"]]}];
function QuizModal({close}:{close:()=>void}){
 const s=useStore();const [step,setStep]=useState(0);const [ans,setAns]=useState<string[]>([]);
 const done=step>=QUIZ.length;
 const result=useMemo(()=>{const count:Record<string,number>={};ans.forEach(a=>count[a]=(count[a]||0)+1);
  return Object.entries(count).sort((a,b)=>b[1]-a[1])[0]?.[0]||"acne"},[ans]);
 const concern=CONCERNS.find(c=>c.id===result)||CONCERNS[0];
 return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} className="modal" onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="modalbox" style={{width:"min(620px,100%)",padding:32}}>
  <div style={{display:"flex",justifyContent:"space-between"}}><span className="eyebrow">60-second skin quiz</span><button className="iconbtn" onClick={close} aria-label="Close"><X size={18} strokeWidth={1.9}/></button></div>
  {!done?<><div className="dots">{QUIZ.map((_,i)=><i key={i} className={i<=step?"on":""} style={{background:i<=step?"var(--maroon)":"var(--blush2)"}}/>)}</div>
   <h2 style={{fontSize:30}}>{QUIZ[step].q}</h2>
   {QUIZ[step].o.map(([label,val])=><button key={label} className="quizopt" onClick={()=>{setAns(a=>[...a,val]);setStep(step+1)}}>{label} →</button>)}
   <p className="sub">Free · personalised · no sign-up needed</p></>
  :<><h2 style={{fontSize:32}}>Your match: {concern.title}</h2><p className="sub">{concern.sub}. Here is your 3-step routine, made for Bangladesh weather.</p>
   {concern.routine.map((id,i)=>{const p=byId(id);return <div className="sresult" key={id} style={{cursor:"default"}}><img src={p.img} alt=""/><span style={{flex:1}}><span className="brand">Step 0{i+1} · {p.brand}</span><br/><b>{p.name}</b></span><b style={{color:"var(--maroon)"}}>{taka(p.price)}</b></div>})}
   <div style={{display:"flex",gap:12,marginTop:20,flexWrap:"wrap"}}>
    <button className="btn" onClick={()=>{concern.routine.forEach(id=>s.add(id));close();s.openCart()}}>Add full routine · {taka(concern.routine.reduce((a,id)=>a+byId(id).price,0))}</button>
    <button className="btn ghost" onClick={()=>{setStep(0);setAns([])}}>Retake</button></div></>}
 </div></motion.div>;
}

function RoutineModal({id,close}:{id:string;close:()=>void}){
 const s=useStore();const concern=CONCERNS.find(c=>c.id===id)||CONCERNS[0];
 const [items,setItems]=useState<string[]>(concern.routine);
 const swap=(i:number)=>{const pool=PRODUCTS.filter(p=>!items.includes(p.id));const next=pool[(i*7+items.join().length)%pool.length];setItems(it=>it.map((x,j)=>j===i?next.id:x))};
 const total=items.reduce((a,x)=>a+byId(x).price,0);
 return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} className="modal" onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="modalbox" style={{padding:32}}>
  <div style={{display:"flex",justifyContent:"space-between"}}><div><span className="eyebrow">Concern → solution</span><h2 style={{fontSize:32,marginTop:6}}>{concern.title}</h2><p className="sub">{concern.sub} · 3-step routine, swap any step.</p></div><button className="iconbtn" onClick={close} aria-label="Close"><X size={18} strokeWidth={1.9}/></button></div>
  <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",marginTop:20}}>
   {items.map((pid,i)=>{const p=byId(pid);return <div className="step" key={i}><div className="no">{`STEP 0${i+1}`}</div><img src={p.img} alt=""/>
    <div className="brand" style={{marginTop:8}}>{p.brand}</div><b style={{display:"block",minHeight:44}}>{p.name}</b>
    <div className="price">{taka(p.price)}</div>
    <button className="chip" style={{marginTop:10}} onClick={()=>swap(i)}><ArrowLeftRight size={14} strokeWidth={1.9}/> Swap</button></div>})}
  </div>
  <div style={{display:"flex",gap:14,alignItems:"center",marginTop:22,flexWrap:"wrap"}}>
   <button className="btn" onClick={()=>{items.forEach(x=>s.add(x));close();s.openCart()}}>Add all 3 to bag · {taka(total)}</button>
   <a className="btn ghost" href={WA} target="_blank" rel="noreferrer">Check with consultant</a>
  </div>
 </div></motion.div>;
}

function BouquetModal({close}:{close:()=>void}){
 const s=useStore();const [sel,setSel]=useState<string[]>(["ct-lipstick","elf-lip-oil"]);
 const [wrap,setWrap]=useState<"classic"|"luxury">("classic");
 const toggle=(id:string)=>setSel(x=>x.includes(id)?x.filter(y=>y!==id):[...x,id]);
 const wrapPrice=wrap==="classic"?1500:2500;
 const total=sel.reduce((a,id)=>a+byId(id).price,0)+wrapPrice;
 return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22,ease:"easeOut"}} className="modal" onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="modalbox" style={{padding:32}}>
  <div style={{display:"flex",justifyContent:"space-between"}}><div><span className="eyebrow">Makeup Bouquet</span><h2 style={{fontSize:32,marginTop:6}}>Build your bouquet</h2><p className="sub">Pick favourites, we wrap them like flowers. Classic wrapping ৳1,500 (5–9 items) · Luxury ৳2,500 (10+ items).</p></div><button className="iconbtn" onClick={close} aria-label="Close"><X size={18} strokeWidth={1.9}/></button></div>
  <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",marginTop:18,maxHeight:340,overflow:"auto",paddingRight:4}}>
   {PRODUCTS.slice(0,16).map(p=><button key={p.id} onClick={()=>toggle(p.id)} style={{background:sel.includes(p.id)?"var(--blush)":"#fff",border:`2px solid ${sel.includes(p.id)?"var(--maroon)":"var(--line)"}`,borderRadius:16,padding:12,textAlign:"center"}}>
    <img src={p.img} alt="" style={{height:74,objectFit:"contain"}}/><div style={{fontSize:12.5,fontWeight:600,minHeight:32}}>{p.brand} {p.name.split(" ").slice(0,3).join(" ")}</div><b style={{color:"var(--maroon)",fontSize:13}}>{taka(p.price)} {sel.includes(p.id)&&<Check size={14} strokeWidth={2.4} style={{verticalAlign:-2}}/>}</b></button>)}
  </div>
  <div style={{display:"flex",gap:10,marginTop:18,flexWrap:"wrap"}}>
   <button className={"chip"+(wrap==="classic"?" on":"")} onClick={()=>setWrap("classic")}>Classic wrap · ৳1,500</button>
   <button className={"chip"+(wrap==="luxury"?" on":"")} onClick={()=>setWrap("luxury")}>Luxury wrap · ৳2,500</button>
  </div>
  <div style={{display:"flex",gap:14,alignItems:"center",marginTop:20,flexWrap:"wrap"}}>
   <button className="btn" disabled={sel.length===0} onClick={()=>{sel.forEach(id=>s.add(id));close();s.openCart();s.toast(`Bouquet added · wrapping ${taka(wrapPrice)} confirmed on WhatsApp`)}}>Add bouquet · {taka(total)}</button>
   <span className="sub">{sel.length} item(s) selected</span>
  </div>
 </div></motion.div>;
}


function MenuDrawer({close,openSearch,openBouquet,openQuiz,openStores,wishCount,cartCount,openCart,lang,chooseLang}:{close:()=>void;openSearch:()=>void;openBouquet:()=>void;openQuiz:()=>void;openStores:()=>void;wishCount:number;cartCount:number;openCart:()=>void;lang:"en"|"bn";chooseLang:(l:"en"|"bn")=>void}){
 const [langOpen,setLangOpen]=useState(false);
 const item=(icon:React.ReactNode,label:string,sub:string,fn:()=>void)=>
  <button key={label} className="menuitem" onClick={fn}><span className="menuicon">{icon}</span><span className="menutx"><b>{label}</b><small>{sub}</small></span><ChevronRight size={17} strokeWidth={1.9}/></button>;
 const link=(icon:React.ReactNode,label:string,sub:string,href:string)=>
  <Link key={label} className="menuitem" href={href} onClick={close}><span className="menuicon">{icon}</span><span className="menutx"><b>{label}</b><small>{sub}</small></span><ChevronRight size={17} strokeWidth={1.9}/></Link>;
 return <motion.aside className="drawer menudrawer" aria-label="Menu" initial={{x:-70,opacity:0}} animate={{x:0,opacity:1}} exit={{x:-70,opacity:0}} transition={{duration:.3,ease:[.2,.8,.25,1]}}>
  <div className="drawerhead">
   <Link href="/" className="logo" onClick={close}><b>GO GO</b> <i>Gorgeous</i><small>BANGLADESH · LUXURY BEAUTY</small></Link>
   <button className="iconbtn" onClick={close} aria-label="Close menu"><X size={18} strokeWidth={1.9}/></button>
  </div>
  <div className="drawerbody menubody">
   <button className="menusearch" onClick={openSearch}><Search size={17} strokeWidth={1.9}/> Search product, brand or concern…</button>
   <p className="menulabel">Menu</p>
   {link(<StoreIcon size={19} strokeWidth={1.9}/>,"Shop","All beauty · filters & categories","/shop")}
   {link(<Tag size={19} strokeWidth={1.9}/>,"Brands","Brands A–Z","/shop?cat=Brands")}
   {link(<Sparkles size={19} strokeWidth={1.9}/>,"Concerns","Problem → solution, one tap","/#concerns")}
   {item(<Gift size={19} strokeWidth={1.9}/>,"Makeup Bouquet","Build & wrap your gift",openBouquet)}
   {link(<ScanFace size={19} strokeWidth={1.9}/>,"Virtual Mirror","Live camera shade scan, on your device","/virtual-mirror")}
   {item(<MapPin size={19} strokeWidth={1.9}/>,"Outlets","Banani · Dhanmondi · Uttara · Chattogram",openStores)}
   <p className="menulabel">Help &amp; account</p>
   {item(<Sparkles size={19} strokeWidth={1.9}/>,"60-second skin quiz","Personal routine, no sign-up",openQuiz)}
   {link(<Heart size={19} strokeWidth={1.9}/>,"Wishlist",wishCount?`${wishCount} saved item(s)`:"Your saved products","/wishlist")}
   {item(<ShoppingBag size={19} strokeWidth={1.9}/>,"Your bag",cartCount?`${cartCount} item(s)`:"Your bag is empty",openCart)}
   <div data-no-i18n>
    <button className="menuitem" aria-haspopup="menu" aria-expanded={langOpen} onClick={()=>setLangOpen(o=>!o)}><span className="menuicon"><Languages size={19} strokeWidth={1.9}/></span><span className="menutx"><b>{lang==="en"?"Language":"ভাষা"}</b><small>{lang==="en"?"Choose your language":"আপনার ভাষা বেছে নিন"}</small></span><ChevronDown size={17} strokeWidth={1.9} style={{transform:langOpen?"rotate(180deg)":"none",transition:".25s"}}/></button>
    <AnimatePresence initial={false}>{langOpen&&<motion.div className="menulang" role="menu" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.32,ease:[.2,.8,.25,1]}}>
     <button role="menuitemradio" aria-checked={lang==="bn"} className={lang==="bn"?"on":""} onClick={()=>chooseLang("bn")}><span>বাংলা</span>{lang==="bn"&&<Check size={16} strokeWidth={2.6}/>}</button>
     <button role="menuitemradio" aria-checked={lang==="en"} className={lang==="en"?"on":""} onClick={()=>chooseLang("en")}><span>English</span>{lang==="en"&&<Check size={16} strokeWidth={2.6}/>}</button>
    </motion.div>}</AnimatePresence>
   </div>
   <a className="menuwa" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={19} strokeWidth={1.9}/><span><b>Chat on WhatsApp</b><small>Free advice · shade check included</small></span></a>
   <p className="menunote">Since 2014 · 4 outlets · 100% authentic imported<br/>Prices shown upfront — no inbox needed.</p>
  </div>
 </motion.aside>;
}
