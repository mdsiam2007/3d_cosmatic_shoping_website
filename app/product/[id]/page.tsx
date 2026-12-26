"use client";
import {use, useState} from "react";
import Link from "next/link";
import {PRODUCTS,byId,taka,SHADES,OUTLETS} from "@/lib/products";
import {useStore,ProductCard} from "@/components/Store";
import {MessageCircle,Heart,Plus,Minus,Check} from "lucide-react";
const WA="https://wa.me/8801716400425";
export default function ProductPage({params}:{params:Promise<{id:string}>}){
 const {id}=use(params);const s=useStore();const [q,setQ]=useState(1);
 const p=PRODUCTS.find(x=>x.id===id);
 if(!p)return <div className="wrap" style={{padding:60,textAlign:"center"}}><h2>Product not found</h2><Link className="btn" href="/shop" style={{marginTop:16}}>Back to shop</Link></div>;
 const related=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 return <div className="wrap">
  <p className="sub" style={{marginTop:22}}><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {p.cat} / <b style={{color:"var(--maroon)"}}>{p.brand}</b></p>
  <div className="pdp">
   <div className="im" style={{background:p.bg}}><img src={p.img} alt={`${p.brand} ${p.name}`} style={p.photo?{width:"100%",height:"100%",objectFit:"cover",maxHeight:"none",borderRadius:28}:{}}/></div>
   <div>
    <span className="brand">{p.brand} · {p.cat}{p.badge?` · ${p.badge}`:""}</span>
    <h1 className="serif" style={{fontSize:"clamp(32px,4vw,48px)",color:"var(--maroon)",marginTop:8}}>{p.name}</h1>
    <p className="price" style={{fontSize:30,margin:"14px 0"}}>{p.priceNote?p.priceNote+" ":""}{taka(p.price)}</p>
    <p style={{lineHeight:1.7,color:"#5c4650",fontSize:16.5}}>{p.desc}</p>
    <div className="panel" style={{marginTop:18}}>
     <b style={{color:"var(--maroon)"}}>Is this my shade?</b>
     <p className="sub">Your saved depth is <b>{SHADES[s.shade].name}</b>. Tap another depth, or let a consultant check before dispatch.</p>
     <div className="shades" style={{marginTop:12}}>{SHADES.map((sh,i)=><button key={sh.name} className={"shade"+(s.shade===i?" on":"")} onClick={()=>s.setShade(i)} style={{width:56}}><i style={{background:sh.hex,width:48,height:48}}/>{sh.name}</button>)}</div>
     <a className="btn small" style={{background:"var(--green)",borderColor:"var(--green)",marginTop:14}} href={WA} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Shade check on WhatsApp</a>
    </div>
    <ul style={{lineHeight:2,color:"#5c4650",paddingLeft:18}}>
     <li>100% authentic imported · sealed &amp; batch-checked</li>
     <li>Delivery ৳80 Dhaka &amp; Chattogram · ৳130 elsewhere · free over ৳3,000</li>
     <li>Pickup: {OUTLETS.map(o=>o.name).join(", ")}</li>
     <li>Price shown upfront — no inbox needed</li>
    </ul>
    <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",marginTop:10}}>
     <span className="qty"><button aria-label="Decrease" onClick={()=>setQ(Math.max(1,q-1))}><Minus size={15}/></button>{q}<button aria-label="Increase" onClick={()=>setQ(q+1)}><Plus size={15}/></button></span>
     <button className="btn" onClick={()=>{s.add(p.id,q);s.openCart()}}>Add to bag · {taka(p.price*q)}</button>
     <button className="btn ghost" onClick={()=>s.toggleWish(p.id)}><Heart size={16} fill={s.wish.includes(p.id)?"currentColor":"none"}/> {s.wish.includes(p.id)?"Saved":"Wishlist"}</button>
    </div>
   </div>
  </div>
  <section className="block"><div className="sechead"><h2>You may also love</h2><Link href="/shop">View all →</Link></div>
   <div className="grid products">{related.map(r=><ProductCard key={r.id} p={r}/>)}</div></section>
 </div>;
}
