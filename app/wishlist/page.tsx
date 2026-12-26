"use client";
import Link from "next/link";
import {motion,AnimatePresence} from "framer-motion";
import {Heart,ShoppingBag,Trash2,ArrowRight,Sparkles} from "lucide-react";
import {byId,taka} from "@/lib/products";
import {useStore,ProductCard,Reveal} from "@/components/Store";

export default function WishlistPage(){
 const s=useStore();
 const items=s.wish.map(byId).filter(Boolean);
 return <div className="wrap pagepad">
  <p className="eyebrow">Saved for your glow</p>
  <h1 className="serif pagetitle">Your wishlist</h1>
  <p className="sub">{items.length?`${items.length} saved item(s) — move them to your bag whenever you are ready.`:"Products you love will live here, saved on this device."}</p>
  {items.length===0?<Reveal><div className="panel emptywish">
    <motion.span className="emptyheart" animate={{scale:[1,1.14,1],rotate:[0,-5,5,0]}} transition={{duration:2.2,repeat:Infinity,ease:"easeInOut"}}><Heart size={54} strokeWidth={1.35}/></motion.span>
    <h2>Nothing saved yet</h2>
    <p className="sub">Tap the heart on any product and it will wait for you here.</p>
    <Link className="btn" href="/shop">Discover bestsellers <ArrowRight size={16}/></Link>
  </div></Reveal>
  :<><motion.div className="grid products wishgrid" layout>
    <AnimatePresence mode="popLayout">{items.map((p,i)=><motion.div key={p.id} layout initial={{opacity:0,y:28,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,x:60,scale:.92}} transition={{delay:i*.06,duration:.45,ease:[.2,.8,.25,1]}} className="wishcell">
      <ProductCard p={p}/>
      <div className="wishactions">
        <button className="btn small" onClick={()=>s.moveWishToCart(p.id)}><ShoppingBag size={15}/> Move to bag · {taka(p.price)}</button>
        <button className="btn small ghost" onClick={()=>s.toggleWish(p.id)} aria-label={`Remove ${p.name}`}><Trash2 size={15}/> Remove</button>
      </div>
    </motion.div>)}</AnimatePresence>
   </motion.div>
   <Reveal><div className="panel wishcta"><Sparkles size={22}/><div><b>Not sure which shade?</b><p className="sub">Ask a consultant on WhatsApp before you buy — shade check included.</p></div>
   <a className="btn small" href="https://wa.me/8801716400425" target="_blank" rel="noreferrer">Ask on WhatsApp</a></div></Reveal></>}
 </div>;
}
