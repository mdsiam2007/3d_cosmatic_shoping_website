"use client";
import {useMemo,useRef,useState} from "react";
import Link from "next/link";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {Search,Plus,Minus,X,Rotate3d,Gift} from "lucide-react";
import {PRODUCTS,byId,taka} from "@/lib/products";
import {useStore} from "@/components/Store";

const SLOTS=[
 {x:50,y:6,s:1.05,r:0,z:30},{x:32,y:12,s:.95,r:-9,z:26},{x:68,y:12,s:.95,r:9,z:26},
 {x:18,y:24,s:.9,r:-16,z:22},{x:82,y:24,s:.9,r:16,z:22},{x:41,y:20,s:1,r:-5,z:34},
 {x:59,y:20,s:1,r:5,z:34},{x:26,y:34,s:.92,r:-12,z:38},{x:74,y:34,s:.92,r:12,z:38},
 {x:50,y:30,s:1.08,r:0,z:42},{x:37,y:40,s:.95,r:-7,z:46},{x:63,y:40,s:.95,r:7,z:46},
];
export default function BouquetPage(){
 const s=useStore();const reduce=useReducedMotion();
 const [sel,setSel]=useState<Record<string,number>>({});
 const [q,setQ]=useState("");const [cat,setCat]=useState("All");
 const [note,setNote]=useState("");const [rot,setRot]=useState(0);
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
 };
 return <div className="wrap" style={{paddingTop:30}}>
  <p className="eyebrow">Makeup Bouquet · wrapped like flowers</p>
  <h1 className="serif" style={{fontSize:"clamp(34px,5vw,56px)",color:"var(--maroon)"}}>Build your bouquet</h1>
  <p className="sub">Pick her favourites and watch the bouquet come together — just like arranging it in our shop. Drag the bouquet to turn it.</p>
  <div className="bouquet-layout">
   <section className="bouquet-stage" aria-label="Your bouquet preview">
    <div className="bouquet-scene"
     onPointerDown={e=>{drag.current={x:e.clientX,rot};(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)}}
     onPointerMove={e=>{if(drag.current)setRot(Math.max(-30,Math.min(30,drag.current.rot+(e.clientX-drag.current.x)*0.22)))}}
     onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
     <motion.div className="bouquet-3d" animate={{rotateY:rot}} transition={reduce?{duration:0}:{type:"spring",stiffness:120,damping:18}}>
      <div className="bq-fan bq-fan-l"/><div className="bq-fan bq-fan-c"/><div className="bq-fan bq-fan-r"/>
      <span className="bq-flower f1"/><span className="bq-flower f2"/><span className="bq-flower f3"/>
      <span className="bq-flower f4"/><span className="bq-flower f5"/><span className="bq-leaf l1"/><span className="bq-leaf l2"/>
      <AnimatePresence>
      {flat.slice(0,12).map((it,i)=>{const p=byId(it.id),slot=SLOTS[i];
       return <motion.img key={it.key} src={p.img} alt={`${p.brand} ${p.name}`} className="bq-product"
        style={{left:`${slot.x}%`,top:`${slot.y}%`,zIndex:slot.z}}
        initial={{opacity:0,scale:.3,y:-70,rotate:slot.r*2}}
        animate={{opacity:1,scale:slot.s,y:0,rotate:slot.r}}
        exit={{opacity:0,scale:.3,y:-50}}
        transition={reduce?{duration:0}:{type:"spring",stiffness:210,damping:17}}/>})}
      </AnimatePresence>
      {count===0&&<div className="bq-empty"><Gift size={30}/><span>Add products and they will stand in your bouquet</span></div>}
      <div className="bq-wrap"/><div className="bq-wrap-fold"/>
      <div className="bq-ribbon"><i/><b>GO GO <em>Gorgeous</em></b><i/></div>
     </motion.div>
     <div className="bq-shadow"/>
    </div>
    <p className="bq-hint"><Rotate3d size={15}/> Drag to rotate · {count} item(s) in your bouquet</p>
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
    <p className="sub" style={{textAlign:"center"}}>Sealed &amp; batch-checked · <Link href="/checkout" style={{color:"var(--maroon)",fontWeight:700}}>Go to checkout</Link> after adding</p>
   </section>
  </div>
 </div>;
}
