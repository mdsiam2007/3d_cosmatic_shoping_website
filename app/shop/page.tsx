"use client";
import {Suspense,useEffect,useMemo,useState} from "react";
import {motion,AnimatePresence} from "framer-motion";
import {useSearchParams} from "next/navigation";
import {PRODUCTS} from "@/lib/products";
import {ProductCard,Reveal} from "@/components/Store";

function ShopInner(){
 const sp=useSearchParams();
 const [cat,setCat]=useState(sp.get("cat")||"All");
 const [q,setQ]=useState(sp.get("q")||"");
 const [sort,setSort]=useState("featured");
 const [max,setMax]=useState(11000);const [loading,setLoading]=useState(true);
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),650);return()=>clearTimeout(t)},[]);
 const cats=["All","Makeup","Lips","Skincare","K-Beauty","Brands"];
 const brands=[...new Set(PRODUCTS.map(p=>p.brand))].sort();
 const list=useMemo(()=>{
  let l=PRODUCTS.filter(p=>(cat==="All"||cat==="Brands"||p.cat===cat)&&p.price<=max);
  if(q.trim()){const t=q.toLowerCase();l=l.filter(p=>(p.brand+" "+p.name+" "+p.cat+" "+p.tags.join(" ")).toLowerCase().includes(t))}
  if(sort==="low")l=[...l].sort((a,b)=>a.price-b.price);
  if(sort==="high")l=[...l].sort((a,b)=>b.price-a.price);
  if(sort==="name")l=[...l].sort((a,b)=>a.name.localeCompare(b.name));
  return l;
 },[cat,q,sort,max]);
 return <div className="wrap" style={{paddingTop:30}}>
  <p className="eyebrow">Shop · 100% authentic imported</p>
  <h1 className="serif" style={{fontSize:"clamp(36px,5vw,58px)",color:"var(--maroon)"}}>{cat==="Brands"?"Brands A–Z":cat==="All"?"Shop all beauty":cat}</h1>
  <p className="sub">Prices shown upfront. Sealed &amp; batch-checked before dispatch.</p>
  {cat==="Brands"&&<div className="filters">{brands.map(b=><button key={b} className="chip" onClick={()=>setQ(b)}>{b}</button>)}</div>}
  <div className="filters">
   {cats.map(c=><button key={c} className={"chip"+(cat===c?" on":"")} onClick={()=>setCat(c)}>{c}</button>)}
   <input className="searchinput" style={{width:230,padding:"9px 16px",borderRadius:999}} placeholder="Search product or brand…" value={q} onChange={e=>setQ(e.target.value)}/>
   <label style={{fontSize:14,color:"var(--muted)"}}><span>Max</span> ৳{max.toLocaleString()} <input type="range" min={500} max={11000} step={250} value={max} onChange={e=>setMax(+e.target.value)}/></label>
   <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort">
    <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name A–Z</option>
   </select>
   <span className="sub">{list.length} product(s)</span>
  </div>
  {loading?<div className="grid products" aria-label="Loading products">{Array.from({length:8}).map((_,i)=><div className="skeletoncard" key={i}><i/><b/><span/><span className="short"/></div>)}</div>
  :list.length===0?<div className="panel" style={{textAlign:"center",padding:50}}><h2>No match found</h2><p className="sub">Try a different brand, concern or price — or ask us on WhatsApp, we will find it for you.</p>
   <button className="btn" onClick={()=>{setQ("");setCat("All");setMax(11000)}}>Clear filters</button></div>
  :<motion.div className="grid products" layout><AnimatePresence mode="popLayout">{list.map((p,i)=><motion.div key={p.id} layout initial={{opacity:0,y:26,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,scale:.94}} transition={{delay:Math.min(i,11)*.045,duration:.45,ease:[.2,.8,.25,1]}}><ProductCard p={p}/></motion.div>)}</AnimatePresence></motion.div>}
 </div>;
}
export default function Shop(){return <Suspense fallback={<div className="wrap pagepad"><div className="skel-line" style={{width:180}}/><div className="skel-line big"/><div className="grid products" style={{marginTop:22}}>{Array.from({length:8}).map((_,i)=><div className="skeletoncard" key={i}><i/><b/><span/><span className="short"/></div>)}</div></div>}><ShopInner/></Suspense>}
