"use client";
import {use,useMemo,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {motion,AnimatePresence} from "framer-motion";
import {BadgeCheck,Check,Heart,MessageCircle,Minus,PackageCheck,Plus,RotateCcw,ShieldCheck,ShoppingBag,Truck,Zap} from "lucide-react";
import {PRODUCTS,byId,taka,SHADES,OUTLETS,CONCERNS} from "@/lib/products";
import {useStore,ProductCard,Reveal} from "@/components/Store";
const WA="https://wa.me/8801716400425";

export default function ProductPage({params}:{params:Promise<{id:string}>}){
 const {id}=use(params);const s=useStore();const router=useRouter();
 const [q,setQ]=useState(1);const [view,setView]=useState(0);const [zoom,setZoom]=useState({x:50,y:50,on:false});
 const p=PRODUCTS.find(x=>x.id===id);
 const shades=useMemo(()=>p?.cat==="Lips"?["Pillow Rose","Brick Rose","Nude Silk","Berry Wine"]:p?.cat==="Makeup"?["Fair 01","Light 02","Medium 03","Tan 04","Deep 05"]:["Original","Sensitive","Glow"],[p]);
 const [shadeName,setShadeName]=useState(1);
 if(!p)return <div className="wrap pagepad" style={{textAlign:"center"}}><h2>Product not found</h2><Link className="btn" href="/shop" style={{marginTop:16}}>Back to shop</Link></div>;
 const related=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 const pairing=(CONCERNS.find(c=>c.routine.includes(p.id))?.routine.filter(x=>x!==p.id)||["ordinary-niacinamide","elf-halo-filter"]).slice(0,2).map(byId);
 const gallery=[{src:p.img,label:"Product"},{src:"/assets/original/mim-mahmud.webp",label:"Founder"},{src:"/assets/original/trending-now.webp",label:"Trending now"},{src:"/assets/original/makeup-bouquet.webp",label:"Gift wrap"}];
 const wished=s.wish.includes(p.id);
 const buyNow=()=>{s.add(p.id,q);router.push("/checkout")};
 return <div className="wrap">
  <p className="sub" style={{marginTop:22}}><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {p.cat} / <b style={{color:"var(--maroon)"}}>{p.brand}</b></p>
  <div className="pdp">
   <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{duration:.6,ease:[.2,.8,.25,1]}}>
    <div className="im gallerymain" style={{background:p.bg}}
      onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();setZoom({x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100,on:true})}}
      onMouseLeave={()=>setZoom(z=>({...z,on:false}))}>
     <AnimatePresence mode="wait"><motion.img key={view} src={gallery[view].src} alt={`${p.brand} ${p.name} — ${gallery[view].label}`}
       initial={{opacity:0,scale:1.06}} animate={{opacity:1,scale:zoom.on&&view===0?1.65:1}} exit={{opacity:0,scale:.98}}
       transition={{duration:.45,ease:[.2,.8,.25,1]}}
       style={{transformOrigin:`${zoom.x}% ${zoom.y}%`}} className={view>0||p.photo?"galleryphoto":""}/></AnimatePresence>
     {p.badge&&<span className="tag">{p.badge}</span>}
     <span className="zoomhint">Hover to zoom</span>
    </div>
    <div className="thumbs">{gallery.map((g,i)=><motion.button key={g.label} whileHover={{y:-3}} whileTap={{scale:.95}} className={view===i?"on":""} onClick={()=>setView(i)} aria-label={g.label}>
      <img src={g.src} alt=""/><span>{g.label}</span></motion.button>)}</div>
   </motion.div>
   <motion.div initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{duration:.6,delay:.08,ease:[.2,.8,.25,1]}}>
    <span className="brand">{p.brand} · {p.cat}{p.badge?` · ${p.badge}`:""}</span>
    <h1 className="serif pdptitle">{p.name}</h1>
    <p className="price" style={{fontSize:30,margin:"14px 0"}}>{p.priceNote?p.priceNote+" ":""}{taka(p.price)}</p>
    <p style={{lineHeight:1.7,color:"#5c4650",fontSize:16.5}}>{p.desc}</p>

    <div className="panel" style={{marginTop:18}}>
     <b style={{color:"var(--maroon)"}}>Choose your shade</b>
     <div className="shadeoptions">{shades.map((name,i)=><motion.button key={name} whileTap={{scale:.94}} className={"shadeopt"+(shadeName===i?" on":"")} onClick={()=>setShadeName(i)}>
       <i style={{background:["#c97b63","#a34a3e","#d99a82","#7d2d3e","#5c3428"][i%5]}}/>{name}{shadeName===i&&<Check size={14}/>}</motion.button>)}</div>
     <p className="sub" style={{marginTop:16}}>Is this my shade? Your saved depth is <b>{SHADES[s.shade].name}</b> — tap another depth, swatches follow you across the store.</p>
     <div className="shades" style={{marginTop:12}}>{SHADES.map((sh,i)=><motion.button key={sh.name} whileHover={{y:-3}} whileTap={{scale:.92}} className={"shade"+(s.shade===i?" on":"")} onClick={()=>s.setShade(i)} style={{width:56}}>
       <motion.i layout style={{background:sh.hex,width:48,height:48}} animate={{scale:s.shade===i?1.14:1}} transition={{type:"spring",stiffness:320,damping:18}}/>{sh.name}</motion.button>)}
       <span className="depthswatch" style={{background:`linear-gradient(120deg,${SHADES[s.shade].hex} 55%,#a34a3e 56%)`}} title="Swatch on your depth"/></div>
     <a className="btn small" style={{background:"var(--green)",borderColor:"var(--green)",marginTop:14}} href={WA} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Shade check on WhatsApp</a>
     <Link className="btn small ghost" style={{marginTop:14,marginLeft:8}} href="/virtual-mirror">Not sure of your shade? Scan in the Virtual Mirror</Link>
    </div>

    <ul className="checklist pdpchecks">
     <li><ShieldCheck size={16}/>100% authentic imported · sealed &amp; batch-checked before dispatch</li>
     <li><BadgeCheck size={16}/>Batch &amp; expiry verified — ask on WhatsApp for your unit&rsquo;s seal photo</li>
     <li><Truck size={16}/>Delivery ৳80 Dhaka &amp; Chattogram · ৳130 elsewhere · free over ৳3,000</li>
     <li><PackageCheck size={16}/>Pickup: {OUTLETS.map(o=>o.name.replace(" Outlet","")).join(", ")}</li>
     <li><RotateCcw size={16}/>Price shown upfront — no inbox needed</li>
    </ul>
    <div className="pdpactions">
     <span className="qty"><button aria-label="Decrease" onClick={()=>setQ(Math.max(1,q-1))}><Minus size={15}/></button>{q}<button aria-label="Increase" onClick={()=>setQ(q+1)}><Plus size={15}/></button></span>
     <motion.button className="btn" whileHover={{y:-2}} whileTap={{scale:.97}} onClick={e=>{const r=e.currentTarget.getBoundingClientRect();s.add(p.id,q,{x:r.left+r.width/2,y:r.top,img:p.img});setTimeout(()=>s.openCart(),1750)}}><ShoppingBag size={16}/> Add to bag · {taka(p.price*q)}</motion.button>
     <motion.button className="btn buynow" whileHover={{y:-2}} whileTap={{scale:.97}} onClick={buyNow}><Zap size={16}/> Buy now</motion.button>
     <motion.button className="btn ghost" whileTap={{scale:.94}} onClick={()=>s.toggleWish(p.id)}><Heart size={16} fill={wished?"currentColor":"none"}/> {wished?"Saved":"Wishlist"}</motion.button>
    </div>
   </motion.div>
  </div>

  <Reveal><section className="block">
   <div className="sechead"><div><h2>Pairs beautifully with</h2><p className="sub">Complete the routine, matched by our consultants.</p></div></div>
   <div className="grid products pairing">{pairing.map(r=><ProductCard key={r.id} p={r}/>)}</div>
  </section></Reveal>
  <Reveal><section className="block"><div className="sechead"><h2>You may also love</h2><Link href="/shop">View all →</Link></div>
   <div className="grid products">{related.map(r=><ProductCard key={r.id} p={r}/>)}</div></section></Reveal>

  <motion.div className="stickybuy" initial={{y:90}} animate={{y:0}} transition={{type:"spring",stiffness:260,damping:26,delay:.25}}>
   <img src={p.img} alt=""/><div><b>{p.brand}</b><span>{taka(p.price)} · {shades[shadeName]}</span></div>
   <button className="btn small" onClick={e=>{const r=e.currentTarget.getBoundingClientRect();s.add(p.id,q,{x:r.left+r.width/2,y:r.top,img:p.img});setTimeout(()=>s.openCart(),1750)}}>Add to bag</button>
   <button className="btn small buynow" onClick={buyNow}>Buy now</button>
  </motion.div>
 </div>;
}
