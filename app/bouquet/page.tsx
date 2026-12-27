"use client";
import {useMemo,useRef,useState} from "react";
import Link from "next/link";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {Search,Plus,Minus,X,Rotate3d,Gift,Download} from "lucide-react";
import {PRODUCTS,byId,taka,bouquetImg} from "@/lib/products";
import {useStore} from "@/components/Store";

// Bouquet styles (Md 2026-12-27): red wrap + 5 uploaded dala styles.
// Empty bases: uploaded photos edited to remove products (flowers/wrap kept),
// white background keyed transparent. Products are transparent reference
// cutouts tucked behind the front layer of each dala.
const PATTERN=[
 {dx:0,dy:0,s:1,r:0,z:24},{dx:-13,dy:4,s:.92,r:-8,z:22},{dx:13,dy:4,s:.92,r:8,z:22},
 {dx:-21,dy:11,s:.88,r:-13,z:26},{dx:21,dy:11,s:.88,r:13,z:26},{dx:-7,dy:8,s:.98,r:-4,z:30},
 {dx:7,dy:8,s:.98,r:4,z:30},{dx:-15,dy:17,s:.94,r:-10,z:34},{dx:15,dy:17,s:.94,r:10,z:34},
 {dx:0,dy:15,s:1.05,r:0,z:38},{dx:-8,dy:23,s:.96,r:-6,z:42},{dx:8,dy:23,s:.96,r:6,z:42},
];
type BqStyle={id:string;name:string;base:string;thumb:string;top:number;spread:number;front:number;h:number};
const STYLES:BqStyle[]=[
 {id:"red",name:"Classic Red Wrap",base:"/assets/original/bouquet-wrap.webp",thumb:"/assets/bouquet/styles/thumb-red.webp",top:6,spread:1,front:43,h:1},
 {id:"pink-bag",name:"Pink Bag Basket",base:"/assets/bouquet/styles/pink-bag.webp",thumb:"/assets/bouquet/styles/thumb-pink-bag.webp",top:15,spread:.7,front:56,h:.92},
 {id:"pink-wrap",name:"Blush Pink Wrap",base:"/assets/bouquet/styles/pink-wrap.webp",thumb:"/assets/bouquet/styles/thumb-pink-wrap.webp",top:9,spread:.95,front:49,h:1},
 {id:"crate",name:"Wooden Crate",base:"/assets/bouquet/styles/crate.webp",thumb:"/assets/bouquet/styles/thumb-crate.webp",top:30,spread:.85,front:59,h:1.22},
 {id:"white-wrap",name:"White & Blush Wrap",base:"/assets/bouquet/styles/white-wrap.webp",thumb:"/assets/bouquet/styles/thumb-white-wrap.webp",top:9,spread:.95,front:49,h:1},
 {id:"basket",name:"Woven Flower Basket",base:"/assets/bouquet/styles/basket.webp",thumb:"/assets/bouquet/styles/thumb-basket.webp",top:7,spread:.88,front:54,h:1.08},
];
const slotFor=(st:BqStyle,i:number)=>{const o=PATTERN[i%PATTERN.length];
 return {x:50+o.dx*st.spread,y:st.top+o.dy,s:o.s,r:o.r,z:o.z};};
const loadImg=(src:string)=>new Promise<HTMLImageElement>((res,rej)=>{
 const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src;});
export default function BouquetPage(){
 const s=useStore();const reduce=useReducedMotion();
 const [sel,setSel]=useState<Record<string,number>>({});
 const [q,setQ]=useState("");const [cat,setCat]=useState("All");
 const [note,setNote]=useState("");const [rot,setRot]=useState(0);
 const [styleId,setStyleId]=useState("red");const [downloading,setDownloading]=useState(false);
 const style=STYLES.find(x=>x.id===styleId)||STYLES[0];
 const drag=useRef<{x:number;rot:number}|null>(null);
 const count=Object.values(sel).reduce((a,b)=>a+b,0);
 const subtotal=Object.entries(sel).reduce((a,[id,n])=>a+byId(id).price*n,0);
 const wrapFee=count>=10?2500:1500;
 const total=subtotal+(count?wrapFee:0);
 const flat=Object.entries(sel).flatMap(([id,n])=>Array.from({length:n},(_,i)=>({id,key:id+"-"+i})));
 const list=useMemo(()=>PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&
  (!q.trim()||(p.brand+" "+p.name+" "+p.cat+" "+p.tags.join(" ")).toLowerCase().includes(q.toLowerCase()))),[q,cat]);
 const setQty=(id:string,n:number)=>setSel(x=>{const c={...x};if(n<=0)delete c[id];else c[id]=Math.min(n,6);return c});
 const addToBag=(e:React.MouseEvent)=>{
  const entries=Object.entries(sel);if(!entries.length)return;
  const r=(e.currentTarget as HTMLElement).getBoundingClientRect();
  entries.forEach(([id,n],i)=>s.add(id,n,i===0?{x:innerWidth/2,y:innerHeight*0.42,img:byId(id).img}:undefined));
  s.toast(note.trim()?`Bouquet added · your message card is saved`:`Bouquet added · wrapping ${taka(wrapFee)} confirmed on WhatsApp`);
  setTimeout(()=>s.openCart(),1750);
 }; const downloadBouquet=async()=>{
  if(!count||downloading)return;setDownloading(true);
  try{
   const S=1200,cv=document.createElement("canvas");cv.width=S;cv.height=S;
   const ctx=cv.getContext("2d")!;
   const grad=ctx.createLinearGradient(0,0,0,S);
   grad.addColorStop(0,"#fff8f3");grad.addColorStop(1,"#fde7ee");
   ctx.fillStyle=grad;ctx.fillRect(0,0,S,S);
   const base=await loadImg(style.base);
   ctx.save();ctx.shadowColor="rgba(109,16,40,.25)";ctx.shadowBlur=36;ctx.shadowOffsetY=22;
   ctx.drawImage(base,0,0,S,S);ctx.restore();
   const items=flat.slice(0,12);
   for(let i=0;i<items.length;i++){
    const slot=slotFor(style,i),im=await loadImg(bouquetImg(items[i].id));
    const ph=S*0.27*slot.s*style.h,pw=ph*im.naturalWidth/im.naturalHeight;
    ctx.save();ctx.translate(slot.x/100*S,slot.y/100*S);ctx.rotate(slot.r*Math.PI/180);
    ctx.shadowColor="rgba(70,6,26,.35)";ctx.shadowBlur=18;ctx.shadowOffsetY=12;
    ctx.drawImage(im,-pw/2,0,pw,ph);ctx.restore();
   }
   // front layer with feathered top edge so products look tucked inside
   const front=document.createElement("canvas");front.width=S;front.height=S;
   const fx=front.getContext("2d")!;fx.drawImage(base,0,0,S,S);
   fx.globalCompositeOperation="destination-in";
   const mask=fx.createLinearGradient(0,S*(style.front-4)/100,0,S*(style.front+5)/100);
   mask.addColorStop(0,"rgba(0,0,0,0)");mask.addColorStop(1,"rgba(0,0,0,1)");
   fx.fillStyle=mask;fx.fillRect(0,0,S,S);
   ctx.drawImage(front,0,0);
   ctx.fillStyle="#6d1028";ctx.textAlign="center";
   ctx.font="600 44px Fraunces, Georgia, serif";
   ctx.fillText("GO GO Gorgeous",S/2,S-64);
   ctx.font="500 27px Manrope, Arial, sans-serif";ctx.fillStyle="#8a5a68";
   ctx.fillText(`Makeup Bouquet · ${style.name} · ${count} item(s)`,S/2,S-24);
   const blob=await new Promise<Blob|null>(r=>cv.toBlob(r,"image/png"));
   if(!blob)throw new Error("no blob");
   const url=URL.createObjectURL(blob),a=document.createElement("a");
   a.href=url;a.download=`go-go-gorgeous-bouquet-${style.id}.png`;
   document.body.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),4000);
   s.toast("Bouquet image downloaded");
  }catch{s.toast("Download failed — please try again");}
  setDownloading(false);
 };
 return <div className="wrap" style={{paddingTop:30}}>
  <p className="eyebrow">Makeup Bouquet · wrapped like flowers</p>
  <h1 className="serif" style={{fontSize:"clamp(34px,5vw,56px)",color:"var(--maroon)"}}>Build your bouquet</h1>
  <p className="sub">Pick her favourites and watch the bouquet come together — just like arranging it in our shop. Drag the bouquet to turn it.</p>
  <div className="bouquet-layout">
   <section className="bouquet-stage" aria-label="Your bouquet preview">
    <p className="bq-style-label">Choose your bouquet style</p>
    <div className="bq-styles" role="radiogroup" aria-label="Bouquet style">
     {STYLES.map(st=><button key={st.id} type="button" role="radio" aria-checked={styleId===st.id}
       className={"bq-style"+(styleId===st.id?" on":"")} onClick={()=>setStyleId(st.id)}>
       <img src={st.thumb} alt="" loading="lazy"/><span>{st.name}</span></button>)}
    </div>
    <div className="bouquet-scene"
     onPointerDown={e=>{drag.current={x:e.clientX,rot};(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)}}
     onPointerMove={e=>{if(drag.current)setRot(Math.max(-14,Math.min(14,drag.current.rot+(e.clientX-drag.current.x)*0.22)))}}
     onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
     <motion.div className="bouquet-3d" style={{"--front":style.front+"%","--bqh":style.h} as React.CSSProperties} animate={{rotateY:rot}} transition={reduce?{duration:0}:{type:"spring",stiffness:120,damping:18}}>
      <img key={style.id} className="bq-base" src={style.base} alt="" aria-hidden="true" draggable={false}/>
      <AnimatePresence>
      {flat.slice(0,12).map((it,i)=>{const p=byId(it.id),slot=slotFor(style,i);
       return <motion.img key={it.key} src={bouquetImg(it.id)} alt={`${p.brand} ${p.name}`} className="bq-product"
        style={{left:`${slot.x}%`,top:`${slot.y}%`,zIndex:slot.z}}
        initial={{opacity:0,scale:.3,x:"-50%",y:-70,rotate:slot.r*2}}
        animate={{opacity:1,scale:slot.s,x:"-50%",y:0,rotate:slot.r}}
        exit={{opacity:0,scale:.3,x:"-50%",y:-50}}
        transition={reduce?{duration:0}:{type:"spring",stiffness:210,damping:17}}/>})}
      </AnimatePresence>
      {count===0&&<div className="bq-empty"><Gift size={30}/><span>Add products and they will stand in your bouquet</span></div>}
      <img key={"f-"+style.id} className="bq-front" src={style.base} alt="" aria-hidden="true" draggable={false}/>
     </motion.div>
     <div className="bq-shadow"/>
    </div>
    <p className="bq-hint"><Rotate3d size={15}/> Drag to rotate · {count} item(s) in your bouquet</p>
    <button type="button" className="bq-download" disabled={!count||downloading} onClick={downloadBouquet}>
     <Download size={17}/> {downloading?"Preparing image…":"Download bouquet image"}</button>
    <div className="bq-progress"><i style={{width:`${Math.min(100,count/5*100)}%`}}/></div>
    <p className="sub" style={{textAlign:"center"}}>
     {count<5?`Add ${5-count} more item(s) — bouquets start at 5 pieces, wrapping ৳1,500`
      :count<10?`Classic wrapping ৳1,500 · add ${10-count} more for Luxury wrapping ৳2,500`
      :"Luxury wrapping ৳2,500 · a full, gorgeous bouquet"}
    </p>
   </section>

   <section className="bouquet-picker">
    <label className="shopsearch-box" style={{minHeight:52}}><Search size={19}/>
     <input placeholder="Search product, brand or concern…" value={q} onChange={e=>setQ(e.target.value)} aria-label="Search products"/>
     {q&&<button className="shopsearch-clear" onClick={()=>setQ("")} aria-label="Clear search"><X size={15}/></button>}
    </label>
    <div className="badge-row" style={{margin:"12px 0",gap:8}}>
     {["All","Makeup","Lips","Skincare","K-Beauty"].map(c=>
      <button key={c} className={"chip"+(cat===c?" on":"")} onClick={()=>setCat(c)}>{c}</button>)}
    </div>
    <div className="bq-grid">
     {list.map(p=>{const n=sel[p.id]||0;return <div key={p.id} className={"bq-card"+(n?" on":"")}>
      <img src={p.img} alt={`${p.brand} ${p.name}`} loading="lazy"/>
      <small>{p.brand}</small><b>{p.name}</b><span className="price">{taka(p.price)}</span>
      {n===0?<button className="btn small" onClick={()=>setQty(p.id,1)}><Plus size={15}/> Add to bouquet</button>
      :<span className="qty bq-qty"><button aria-label="Decrease" onClick={()=>setQty(p.id,n-1)}><Minus size={15}/></button>{n}
        <button aria-label="Increase" onClick={()=>setQty(p.id,n+1)}><Plus size={15}/></button></span>}
     </div>})}
     {list.length===0&&<p className="sub">No match found — try another search.</p>}
    </div>
    {count>0&&<div className="bq-selected">
     <b>Your bouquet · {count} item(s)</b>
     {Object.entries(sel).map(([id,n])=>{const p=byId(id);return <div key={id} className="bq-line">
      <img src={p.img} alt=""/><span>{p.brand} {p.name}</span><small>× {n}</small><b>{taka(p.price*n)}</b>
      <button aria-label="Remove" onClick={()=>setQty(id,0)}><X size={15}/></button></div>})}
    </div>}
    <label className="bq-note"><span>Message card note</span>
     <textarea value={note} onChange={e=>setNote(e.target.value)} rows={2} maxLength={160}
      placeholder="Write a sweet note for her card…"/></label>
    <div className="bq-totals">
     <div><span>Products</span><b>{taka(subtotal)}</b></div>
     <div><span>Wrapping</span><b>{count?taka(wrapFee):"—"}</b></div>
     <div className="bq-grand"><span>Total</span><b>{taka(total)}</b></div>
    </div>
    <button className="btn bq-add" disabled={count<5} onClick={addToBag}>
     {count<5?`Add ${5-count} more to complete your bouquet`:`Add bouquet to bag · ${taka(total)}`}
    </button>
    <p className="sub" style={{textAlign:"center"}}>Sealed &amp; batch-checked · <Link href="/checkout" style={{color:"var(--maroon)",fontWeight:600}}>Go to checkout</Link> after adding</p>
   </section>
  </div>
 </div>;
}
