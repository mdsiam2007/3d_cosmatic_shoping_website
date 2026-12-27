"use client";
import React,{useEffect,useRef,useState} from "react";
import Link from "next/link";
import {motion,AnimatePresence} from "framer-motion";
import {X,Send,ShoppingBag,ScanFace,Gift,HelpCircle,MapPin,Heart} from "lucide-react";

/* Elegant AI mark: rounded chat bubble with a gold sparkle inside + tiny star */
function AiMark({size=24}:{size?:number}){
 return <svg className="aimark" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M12 3.2c4.9 0 8.8 3.4 8.8 7.6 0 4.2-3.9 7.6-8.8 7.6-1 0-2-.15-2.9-.43L4.6 20.4l1.05-3.1C4.05 15.9 3.2 13.55 3.2 10.8 3.2 6.6 7.1 3.2 12 3.2Z"
   stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
  <path className="aimark-star" d="M12 6.2l1.3 3.1 3.1 1.3-3.1 1.3L12 15.1l-1.3-3.2-3.1-1.3 3.1-1.3L12 6.2Z"/>
  <path className="aimark-star small" d="M17.6 4.1l.42 1.08 1.08.42-1.08.42L17.6 7.1l-.42-1.08-1.08-.42 1.08-.42L17.6 4.1Z"/>
 </svg>;
}
import {useStore} from "./Store";
import {taka} from "@/lib/products";
import {respondToChat,GREETING,QUICK_CHIPS,chipText,productOf,type ChatReply,type Lang} from "@/lib/chatbot";

const WA="https://wa.me/8801716400425";
type Msg={id:number;role:"bot"|"user";text:string;reply?:ChatReply};
let mid=1;

export default function Chatbot({lang,onStores,onQuiz}:{lang:Lang;onStores:()=>void;onQuiz:()=>void}){
 const s=useStore();
 const [open,setOpen]=useState(false);
 const [typing,setTyping]=useState(false);
 const [input,setInput]=useState("");
 const [msgs,setMsgs]=useState<Msg[]>([]);
 const [unread,setUnread]=useState(1);
 const bodyRef=useRef<HTMLDivElement>(null);
 const inputRef=useRef<HTMLInputElement>(null);
 const L=(en:string,bn:string)=>lang==="bn"?bn:en;

 useEffect(()=>{if(open){setUnread(0);
   if(msgs.length===0)setMsgs([{id:mid++,role:"bot",text:GREETING.text[lang],reply:GREETING}]);
   setTimeout(()=>inputRef.current?.focus(),350);
  }},[open]); // eslint-disable-line
 useEffect(()=>{const el=bodyRef.current;if(el)el.scrollTo({top:el.scrollHeight,behavior:"smooth"})},[msgs,typing,open]);
 useEffect(()=>{if(!open)return;const h=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};
  addEventListener("keydown",h);return()=>removeEventListener("keydown",h)},[open]);

 async function ask(raw:string,chipId?:string){
  const label=chipId?chipText(chipId,lang):raw.trim();
  if(!label||typing)return;
  setMsgs(m=>[...m,{id:mid++,role:"user",text:label}]);
  setInput("");setTyping(true);
  const [reply]=await Promise.all([respondToChat(chipId||raw),new Promise(r=>setTimeout(r,850+Math.random()*500))]);
  setTyping(false);
  setMsgs(m=>[...m,{id:mid++,role:"bot",text:reply.text[lang],reply}]);
 }
 const addFromChat=(id:string,e:React.MouseEvent)=>{
  const card=(e.currentTarget as HTMLElement).closest(".chatprod");
  const im=card?.querySelector("img") as HTMLElement|null;
  const r=(im||e.currentTarget as HTMLElement).getBoundingClientRect();
  s.add(id,1,{x:r.left+r.width/2,y:r.top+r.height/2,img:productOf(id).img});
 };
 const waLink=(ctx?:string)=>WA+"?text="+encodeURIComponent(ctx||L("Hello Go Go Gorgeous, I need some advice please.","হ্যালো Go Go Gorgeous, আমার একটু পরামর্শ দরকার।"));

 return <div data-no-i18n>
  <AnimatePresence>{open&&<motion.section className="chatpanel" role="dialog" aria-label={L("Gorgeous Assistant chat","Gorgeous Assistant চ্যাট")}
    initial={{opacity:0,y:34,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:22,scale:.97}}
    transition={{type:"spring",stiffness:320,damping:28}}>
   <header className="chathead">
    <span className="chatavatar"><AiMark size={23}/><i/></span>
    <div className="chattitle"><b>{L("Gorgeous Assistant","Gorgeous Assistant")}</b>
     <small><i className="chatdot"/>{L("Online · replies instantly","অনলাইন · সঙ্গে সঙ্গে উত্তর দেয়")}</small></div>
    <button className="iconbtn chatclose" onClick={()=>setOpen(false)} aria-label={L("Close chat","চ্যাট বন্ধ করুন")}><X size={18} strokeWidth={1.9}/></button>
   </header>
   <div className="chatbody" ref={bodyRef}>
    {msgs.map(m=><div key={m.id} className={"chatrow "+m.role}>
     {m.role==="bot"&&<span className="chatmini"><AiMark size={15}/></span>}
     <div className="chatbubblewrap">
      <motion.p className="chatbubble" initial={{opacity:0,y:10,scale:.97}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.32,ease:[.2,.8,.25,1]}}>{m.text}</motion.p>
      {m.reply?.productIds&&<div className="chatprods">
       {m.reply.productIds.map((id,i)=>{const p=productOf(id);return <motion.article className="chatprod" key={id}
         initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.12+i*.09,duration:.4,ease:[.2,.8,.25,1]}}>
        <Link href={`/product/${p.id}`} onClick={()=>{s.view(p.id);setOpen(false)}} className="chatprod-im" style={{background:p.bg}}>
         <img src={p.img} alt={`${p.brand} ${p.name}`} className={p.photo?"photo":""}/></Link>
        <div className="chatprod-bd">
         <span className="brand">{p.brand}</span>
         <Link href={`/product/${p.id}`} onClick={()=>{s.view(p.id);setOpen(false)}}><b>{p.name}</b></Link>
         {m.reply?.why?.[id]&&<small className="chatwhy">{m.reply.why[id][lang]}</small>}
         <span className="chatprod-foot"><span className="price">{taka(p.price)}</span>
          <span className="chatprod-btns">
           <button aria-label={L("Save to wishlist","উইশলিস্টে রাখুন")} className={"chatwish"+(s.wish.includes(p.id)?" on":"")} onClick={()=>s.toggleWish(p.id)}>
            <Heart size={15} strokeWidth={1.9} fill={s.wish.includes(p.id)?"currentColor":"none"}/></button>
           <button className="addbtn chatadd" onClick={e=>addFromChat(p.id,e)}><ShoppingBag size={14} strokeWidth={2}/> {L("Add","যোগ করুন")}</button>
          </span></span>
        </div></motion.article>})}
       {m.reply.addAll&&<button className="btn small chataddall" onClick={e=>{m.reply!.productIds!.forEach((id,i)=>setTimeout(()=>s.add(id),i*160))}}>
        {L("Add full routine to bag","পুরো routine ব্যাগে যোগ করুন")} · {taka(m.reply.productIds.reduce((a,id)=>a+productOf(id).price,0))}</button>}
      </div>}
      {m.reply?.action==="human"&&<a className="btn small chataction wa" href={waLink()} target="_blank" rel="noreferrer">
       <img src="/assets/pay/whatsapp.svg" alt="" width={17} height={17}/> {L("Chat with a human on WhatsApp","WhatsApp-এ মানুষের সঙ্গে কথা বলুন")}</a>}
      {m.reply?.action==="mirror"&&<Link className="btn small chataction" href="/virtual-mirror" onClick={()=>setOpen(false)}>
       <ScanFace size={16} strokeWidth={1.9}/> {L("Open Virtual Mirror","Virtual Mirror খুলুন")}</Link>}
      {m.reply?.action==="bouquet"&&<Link className="btn small chataction" href="/bouquet" onClick={()=>setOpen(false)}>
       <Gift size={16} strokeWidth={1.9}/> {L("Build your bouquet","আপনার বুকেট বানান")}</Link>}
      {m.reply?.action==="quiz"&&<button className="btn small chataction" onClick={()=>{setOpen(false);onQuiz()}}>
       <HelpCircle size={16} strokeWidth={1.9}/> {L("Start 60-second quiz","60-second quiz শুরু করুন")}</button>}
      {m.reply?.action==="stores"&&<button className="btn small chataction" onClick={()=>{setOpen(false);onStores()}}>
       <MapPin size={16} strokeWidth={1.9}/> {L("See outlets & directions","আউটলেট ও directions দেখুন")}</button>}
      {m.reply?.chips&&<div className="chatfollow">
       {m.reply.chips.map(id=><button key={id} className="chip" onClick={()=>ask("",id)}>{chipText(id,lang)}</button>)}
      </div>}
     </div>
    </div>)}
    {typing&&<div className="chatrow bot"><span className="chatmini"><AiMark size={15}/></span>
     <p className="chatbubble typing" aria-label={L("Assistant is typing","Assistant লিখছে")}><i/><i/><i/></p></div>}
   </div>
   <div className="chatquick" aria-label={L("Quick questions","Quick question")}>
    {QUICK_CHIPS.map(c=><button key={c.id} className="chip" onClick={()=>ask("",c.id)}>{c.label[lang]}</button>)}
   </div>
   <form className="chatinput" onSubmit={e=>{e.preventDefault();ask(input)}}>
    <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)}
     placeholder={L("Ask about skin, shade, delivery…","স্কিন, শেড, ডেলিভারি নিয়ে জিজ্ঞেস করুন…")}
     aria-label={L("Type your question","আপনার প্রশ্ন লিখুন")}/>
    <button type="submit" className="chatsend" aria-label={L("Send","পাঠান")} disabled={!input.trim()||typing}><Send size={17} strokeWidth={2}/></button>
   </form>
   <p className="chatnote">{L("Demo assistant with preset answers — a human consultant is one tap away on WhatsApp.",
     "Preset উত্তরের demo assistant — human consultant WhatsApp-এ এক tap দূরে।")}</p>
  </motion.section>}</AnimatePresence>
  <motion.button className="chatfab" onClick={()=>setOpen(o=>!o)} aria-expanded={open}
   aria-label={open?L("Close chat","চ্যাট বন্ধ করুন"):L("Chat with Gorgeous Assistant","Gorgeous Assistant-এর সঙ্গে চ্যাট করুন")}
   whileHover={{y:-3,scale:1.04}} whileTap={{scale:.94}}>
   {open?<X size={23} strokeWidth={2}/>:<><AiMark size={28}/><i className="chatfab-ai">AI</i></>}
   {!open&&<span className="chatfab-label">{L("Ask Gorgeous","জিজ্ঞেস করুন")}</span>}
   {!open&&unread>0&&<motion.i className="chatfab-badge" initial={{scale:0}} animate={{scale:[0,1.3,1]}} transition={{delay:.6,duration:.45}}>{unread}</motion.i>}
  </motion.button>
 </div>;
}
