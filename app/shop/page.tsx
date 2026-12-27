"use client";
import {Suspense,useEffect,useMemo,useState} from "react";
import {motion,AnimatePresence} from "framer-motion";
import {useSearchParams} from "next/navigation";
import {Search,SlidersHorizontal,X,Check} from "lucide-react";
import {PRODUCTS} from "@/lib/products";
import {ProductCard} from "@/components/Store";

const CONCERN_FILTERS:{label:string;keys:string[]}[]=[
 {label:"Glow & radiance",keys:["glow","radiant","shine","highlighter"]},
 {label:"Matte finish",keys:["matte"]},
 {label:"Full coverage",keys:["full coverage"]},
 {label:"Hydration & repair",keys:["moisturizer","mask","repair","collagen","pdrn","serum"]},
 {label:"Sensitive skin",keys:["sensitive"]},
];
const MAXP=11000;

function ShopInner(){
 const sp=useSearchParams();
 const rawCat=sp.get("cat")||"All";
 const [cat,setCat]=useState(rawCat==="Brands"?"All":rawCat);
 const [q,setQ]=useState(sp.get("q")||"");
 const [sort,setSort]=useState("featured");
 const [max,setMax]=useState(MAXP);
 const [brandSel,setBrandSel]=useState<string[]>([]);
 const [concernSel,setConcernSel]=useState<string[]>([]);
 const [brandQ,setBrandQ]=useState("");
 const [panel,setPanel]=useState(true);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),650);return()=>clearTimeout(t)},[]);
 useEffect(()=>{if(innerWidth<900)setPanel(false)},[]);
 useEffect(()=>{
  if(panel&&innerWidth<900){const prev=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=prev}}
 },[panel]);
 const cats=["All","Makeup","Lips","Skincare","K-Beauty"];
 const brands=[...new Set(PRODUCTS.map(p=>p.brand))].sort();
 const shownBrands=brands.filter(b=>b.toLowerCase().includes(brandQ.toLowerCase()));
 const list=useMemo(()=>{
  let l=PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&p.price<=max
   &&(brandSel.length===0||brandSel.includes(p.brand))
   &&(concernSel.length===0||concernSel.some(c=>{const f=CONCERN_FILTERS.find(x=>x.label===c);return f?.keys.some(k=>p.tags.join(" ").includes(k))})));
  if(q.trim()){const t=q.toLowerCase();l=l.filter(p=>(p.brand+" "+p.name+" "+p.cat+" "+p.tags.join(" ")).toLowerCase().includes(t))}
  if(sort==="low")l=[...l].sort((a,b)=>a.price-b.price);
  if(sort==="high")l=[...l].sort((a,b)=>b.price-a.price);
  if(sort==="name")l=[...l].sort((a,b)=>a.name.localeCompare(b.name));
  return l;
 },[cat,q,sort,max,brandSel,concernSel]);
 const toggle=(arr:string[],set:(v:string[])=>void,v:string)=>set(arr.includes(v)?arr.filter(x=>x!==v):[...arr,v]);
 const activeCount=(cat!=="All"?1:0)+brandSel.length+concernSel.length+(max<MAXP?1:0);
 const clearAll=()=>{setQ("");setCat("All");setMax(MAXP);setBrandSel([]);setConcernSel([]);setSort("featured")};
 const chips:{label:string;clear:()=>void}[]=[
  ...(cat!=="All"?[{label:cat,clear:()=>setCat("All")}]:[]),
  ...brandSel.map(b=>({label:b,clear:()=>toggle(brandSel,setBrandSel,b)})),
  ...concernSel.map(c=>({label:c,clear:()=>toggle(concernSel,setConcernSel,c)})),
  ...(max<MAXP?[{label:`Up to ৳${max.toLocaleString()}`,clear:()=>setMax(MAXP)}]:[]),
 ];
 return <div className="wrap" style={{paddingTop:30}}>
  <p className="eyebrow">Shop · 100% authentic imported</p>
  <h1 className="serif" style={{fontSize:"clamp(34px,5vw,56px)",color:"var(--maroon)"}}>{rawCat==="Brands"&&cat==="All"?"Brands A–Z":cat==="All"?"Shop all beauty":cat}</h1>
  <p className="sub">Prices shown upfront. Sealed &amp; batch-checked before dispatch.</p>

  {/* Big search bar + filter icon */}
  <div className="shopsearch">
   <label className="shopsearch-box">
    <Search size={20}/>
    <input placeholder="Search product, brand or concern…" value={q} onChange={e=>setQ(e.target.value)} aria-label="Search products"/>
    {q&&<button className="shopsearch-clear" onClick={()=>setQ("")} aria-label="Clear search"><X size={16}/></button>}
   </label>
   <button className={"filterbtn"+(panel?" on":"")} onClick={()=>setPanel(!panel)} aria-expanded={panel} aria-label="Filters">
    <SlidersHorizontal size={19}/><span>Filters</span>
    {activeCount>0&&<i className="filtercount">{activeCount}</i>}
   </button>
  </div>

  {chips.length>0&&<div className="badge-row activechips">
   {chips.map(c=><button key={c.label} className="chip on" onClick={c.clear}>{c.label}<X size={13}/></button>)}
   <button className="chip" onClick={clearAll}>Clear all</button>
  </div>}

  <div className={"shop-layout"+(panel?" panel-open":" panel-closed")}>
   {panel&&<div className="filter-overlay" onClick={()=>setPanel(false)}/>}
   <aside className={"filter-panel"+(panel?" open":"")} aria-label="Product filters">
    <div className="filter-head">
     <b>Filters</b>
     <span className="sub">{list.length} product(s)</span>
     <button className="iconbtn" onClick={()=>setPanel(false)} aria-label="Close filters"><X size={18}/></button>
    </div>
    <div className="filter-scroll">
     <label className="filter-search"><Search size={16}/>
      <input placeholder="Search within results…" value={q} onChange={e=>setQ(e.target.value)} aria-label="Search within results"/>
     </label>
     <details open className="filter-group"><summary>Category</summary>
      <div className="filter-opts">
       {cats.map(c=><button key={c} className={"filter-opt"+(cat===c?" on":"")} onClick={()=>setCat(c)}>
        <span className="filter-check">{cat===c&&<Check size={13}/>}</span>{c}
        <small>{c==="All"?PRODUCTS.length:PRODUCTS.filter(p=>p.cat===c).length}</small></button>)}
      </div>
     </details>
     <details open className="filter-group"><summary>Brand</summary>
      <label className="filter-search small"><Search size={14}/>
       <input placeholder="Search brands…" value={brandQ} onChange={e=>setBrandQ(e.target.value)} aria-label="Search brands"/>
      </label>
      <div className="filter-opts scroll">
       {shownBrands.map(b=><button key={b} className={"filter-opt"+(brandSel.includes(b)?" on":"")} onClick={()=>toggle(brandSel,setBrandSel,b)}>
        <span className="filter-check">{brandSel.includes(b)&&<Check size={13}/>}</span>{b}
        <small>{PRODUCTS.filter(p=>p.brand===b).length}</small></button>)}
       {shownBrands.length===0&&<p className="sub">No brand matches.</p>}
      </div>
     </details>
     <details open className="filter-group"><summary>Concern</summary>
      <div className="filter-opts">
       {CONCERN_FILTERS.map(f=><button key={f.label} className={"filter-opt"+(concernSel.includes(f.label)?" on":"")} onClick={()=>toggle(concernSel,setConcernSel,f.label)}>
        <span className="filter-check">{concernSel.includes(f.label)&&<Check size={13}/>}</span>{f.label}</button>)}
      </div>
     </details>
     <details open className="filter-group"><summary>Price</summary>
      <div className="filter-price">
       <span>Up to</span><b>৳{max.toLocaleString()}</b>
       <input type="range" min={500} max={MAXP} step={250} value={max} onChange={e=>setMax(+e.target.value)} aria-label="Maximum price"/>
       <div className="filter-pricerow"><small>৳500</small><small>৳{MAXP.toLocaleString()}</small></div>
      </div>
     </details>
     <details open className="filter-group"><summary>Sort by</summary>
      <div className="filter-opts">
       {[["featured","Featured"],["low","Price: low to high"],["high","Price: high to low"],["name","Name A–Z"]].map(([v,l])=>
        <button key={v} className={"filter-opt"+(sort===v?" on":"")} onClick={()=>setSort(v)}>
         <span className="filter-check">{sort===v&&<Check size={13}/>}</span>{l}</button>)}
      </div>
     </details>
    </div>
    <div className="filter-foot">
     <button className="btn ghost small" onClick={clearAll}>Clear all</button>
     <button className="btn small" onClick={()=>setPanel(false)}>Show {list.length} result(s)</button>
    </div>
   </aside>

   <main className="shop-main">
    <div className="shop-count"><span>{list.length} product(s)</span>
     <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort">
      <option value="featured">Featured</option><option value="low">Price: low to high</option>
      <option value="high">Price: high to low</option><option value="name">Name A–Z</option>
     </select>
    </div>
    {loading?<div className="grid products shop-products" aria-label="Loading products">{Array.from({length:8}).map((_,i)=><div className="skeletoncard" key={i}><i/><b/><span/><span className="short"/></div>)}</div>
    :list.length===0?<div className="panel" style={{textAlign:"center",padding:50}}><h2>No match found</h2><p className="sub">Try a different brand, concern or price — or ask us on WhatsApp, we will find it for you.</p>
     <button className="btn" onClick={clearAll}>Clear filters</button></div>
    :<motion.div className="grid products shop-products" layout><AnimatePresence mode="popLayout">{list.map((p,i)=><motion.div key={p.id} layout initial={{opacity:0,y:26,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,scale:.94}} transition={{delay:Math.min(i,11)*.045,duration:.45,ease:[.2,.8,.25,1]}}><ProductCard p={p}/></motion.div>)}</AnimatePresence></motion.div>}
   </main>
  </div>
 </div>;
}
export default function Shop(){return <Suspense fallback={<div className="wrap pagepad"><div className="skel-line" style={{width:180}}/><div className="skel-line big"/><div className="grid products" style={{marginTop:22}}>{Array.from({length:8}).map((_,i)=><div className="skeletoncard" key={i}><i/><b/><span/><span className="short"/></div>)}</div></div>}><ShopInner/></Suspense>}
