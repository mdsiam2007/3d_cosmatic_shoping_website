"use client";
import Link from "next/link";
import {useMemo,useState} from "react";
import {motion,AnimatePresence} from "framer-motion";
import {Banknote,CheckCircle2,CreditCard,Loader2,MapPin,Minus,PackageCheck,Phone,Plus,ShieldCheck,Smartphone,User,Wallet} from "lucide-react";
import {byId,taka} from "@/lib/products";
import {useStore,Reveal} from "@/components/Store";

type Pay="cod"|"bkash"|"nagad"|"card";
const PAYMENTS:{id:Pay;label:string;note:string;icon:React.ReactNode}[]=[
 {id:"cod",label:"Cash on Delivery",note:"Pay when your parcel arrives",icon:<Banknote size={21}/>},
 {id:"bkash",label:"bKash",note:"Mobile banking — confirm on WhatsApp",icon:<Smartphone size={21}/>},
 {id:"nagad",label:"Nagad",note:"Mobile banking — confirm on WhatsApp",icon:<Wallet size={21}/>},
 {id:"card",label:"Card",note:"Visa / Mastercard at confirmation",icon:<CreditCard size={21}/>},
];

export default function CheckoutPage(){
 const s=useStore();
 const items=Object.entries(s.cart);
 const subtotal=items.reduce((a,[id,q])=>a+byId(id).price*q,0);
 const [area,setArea]=useState<"inside"|"outside">("inside");
 const delivery=subtotal===0||subtotal>=3000?0:area==="inside"?80:130;
 const total=subtotal+delivery;
 const [form,setForm]=useState({name:"",phone:"",address:"",city:"Dhaka",note:""});
 const [pay,setPay]=useState<Pay>("cod");
 const [errors,setErrors]=useState<Record<string,string>>({});
 const [placed,setPlaced]=useState<null|{no:string;total:number;pay:string;items:number;name:string}>(null);
 const [placing,setPlacing]=useState(false);
 const set=(k:string,v:string)=>{setForm(f=>({...f,[k]:v}));setErrors(e=>({...e,[k]:""}))};
 const summary=useMemo(()=>items.map(([id,q])=>({p:byId(id),q})),[s.cart]);

 function placeOrder(e:React.FormEvent){
  e.preventDefault();
  const er:Record<string,string>={};
  if(form.name.trim().length<3)er.name="Please enter your full name";
  if(!/^01[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g,"")))er.phone="Enter a valid Bangladeshi mobile number (01XXXXXXXXX)";
  if(form.address.trim().length<10)er.address="Please enter your full delivery address";
  if(!form.city.trim())er.city="Please enter your city / area";
  setErrors(er);
  if(Object.keys(er).length)return;
  if(placing)return;setPlacing(true);
  const no="GGG-"+Date.now().toString().slice(-8);
  const snapshot={no,total,pay:PAYMENTS.find(x=>x.id===pay)!.label,items:items.reduce((a,[,q])=>a+q,0),name:form.name};
  setTimeout(()=>{setPlaced(snapshot);setPlacing(false);s.clearCart();scrollTo({top:0,behavior:"smooth"})},950);
 }

 if(placed)return <div className="wrap pagepad"><Reveal><div className="panel successbox">
   <motion.span className="successicon" initial={{scale:0,rotate:-30}} animate={{scale:1,rotate:0}} transition={{type:"spring",stiffness:220,damping:14}}><CheckCircle2 size={58} strokeWidth={1.5}/></motion.span>
   <p className="eyebrow">Order placed</p>
   <h1 className="serif pagetitle">Thank you, {placed.name.split(" ")[0]}.</h1>
   <p className="sub">Order <b>{placed.no}</b> · {placed.items} item(s) · {taka(placed.total)} · {placed.pay}</p>
   <p className="sub">This is a front-end demo checkout — no real charge was made. Our consultant will confirm sealed stock, batch &amp; expiry on WhatsApp before dispatch.</p>
   <div className="successactions"><Link className="btn" href="/shop">Continue shopping</Link>
   <a className="btn ghost" href="https://wa.me/8801716400425" target="_blank" rel="noreferrer">Confirm on WhatsApp</a></div>
 </div></Reveal></div>;

 if(items.length===0)return <div className="wrap pagepad"><Reveal><div className="panel emptywish">
   <span className="emptyheart"><PackageCheck size={52} strokeWidth={1.35}/></span>
   <h2>Your bag is empty</h2><p className="sub">Add something you love, then come back to checkout.</p>
   <Link className="btn" href="/shop">Shop bestsellers</Link></div></Reveal></div>;

 return <div className="wrap pagepad">
  <p className="eyebrow">Secure checkout · front-end demo</p>
  <h1 className="serif pagetitle">Checkout</h1>
  <p className="sub">Prices upfront, sealed &amp; batch-checked before dispatch. No real charge in this demo.</p>
  <form className="checkoutgrid" onSubmit={placeOrder} noValidate>
   <motion.section className="panel checkoutform" initial={{opacity:0,x:-28}} animate={{opacity:1,x:0}} transition={{duration:.55,ease:[.2,.8,.25,1]}}>
    <h2 className="formtitle"><User size={20}/> Delivery details</h2>
    <label>Full name<input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Your full name" autoComplete="name"/>{errors.name&&<em>{errors.name}</em>}</label>
    <label>Mobile number<input value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel"/>{errors.phone&&<em>{errors.phone}</em>}</label>
    <label>Delivery area
      <span className="areatoggle">
        <button type="button" className={area==="inside"?"on":""} onClick={()=>setArea("inside")}>Dhaka / Chattogram · ৳80</button>
        <button type="button" className={area==="outside"?"on":""} onClick={()=>setArea("outside")}>Outside · ৳130</button>
      </span></label>
    <label>City / area<input value={form.city} onChange={e=>set("city",e.target.value)} placeholder="Dhaka"/>{errors.city&&<em>{errors.city}</em>}</label>
    <label>Full address<textarea value={form.address} onChange={e=>set("address",e.target.value)} placeholder="House, road, block, area…" rows={3}/>{errors.address&&<em>{errors.address}</em>}</label>
    <label>Order note <small>(optional)</small><input value={form.note} onChange={e=>set("note",e.target.value)} placeholder="Shade help, gift wrap, delivery time…"/></label>
    <h2 className="formtitle" style={{marginTop:26}}><CreditCard size={20}/> Payment method</h2>
    <div className="paygrid">{PAYMENTS.map(p=><motion.button type="button" key={p.id} whileTap={{scale:.97}} className={"paycard"+(pay===p.id?" on":"")} onClick={()=>setPay(p.id)} aria-pressed={pay===p.id}>
      <span className="payicon">{p.icon}</span><b>{p.label}</b><small>{p.note}</small>{pay===p.id&&<motion.span className="paycheck" layoutId="paycheck"><CheckCircle2 size={18}/></motion.span>}
    </motion.button>)}</div>
    <p className="sub demo-note"><ShieldCheck size={15}/> Demo checkout: placing an order shows confirmation only. Real COD / bKash / Nagad / card payment connects at launch.</p>
   </motion.section>

   <motion.aside className="panel ordersummary" initial={{opacity:0,x:28}} animate={{opacity:1,x:0}} transition={{duration:.55,delay:.08,ease:[.2,.8,.25,1]}}>
    <h2 className="formtitle"><PackageCheck size={20}/> Order summary</h2>
    <AnimatePresence>{summary.map(({p,q},i)=><motion.div className="sumline" key={p.id} layout initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,x:40}} transition={{delay:i*.06}}>
      <img src={p.img} alt=""/>
      <div style={{flex:1,minWidth:0}}><span className="brand">{p.brand}</span><b className="sumname">{p.name}</b>
        <span className="qty smallqty"><button type="button" aria-label="Decrease" onClick={()=>s.setQty(p.id,q-1)}><Minus size={13}/></button>{q}<button type="button" aria-label="Increase" onClick={()=>s.setQty(p.id,q+1)}><Plus size={13}/></button></span></div>
      <b style={{color:"var(--maroon)"}}>{taka(p.price*q)}</b>
    </motion.div>)}</AnimatePresence>
    <div className="progress"><motion.i animate={{width:Math.min(100,subtotal/30)+"%"}} transition={{duration:.6}}/></div>
    <p className="sub" style={{fontSize:13}}>{subtotal>=3000?"Free delivery unlocked":`Add ${taka(3000-subtotal)} more for free delivery`}</p>
    <div className="sumrow"><span>Subtotal</span><b>{taka(subtotal)}</b></div>
    <div className="sumrow"><span>{`Delivery (${area==="inside"?"Dhaka/Chattogram":"outside"})`}</span><b>{delivery===0?"Free":taka(delivery)}</b></div>
    <div className="sumrow total"><span>Total</span><motion.b key={total} initial={{scale:1.18}} animate={{scale:1}}>{taka(total)}</motion.b></div>
    <motion.button className="btn placeorder" type="submit" disabled={placing} aria-busy={placing} whileHover={{y:-2}} whileTap={{scale:.98}}>{placing?<><Loader2 size={18} className="spin"/> Packing your order…</>:`Place order · ${taka(total)}`}</motion.button>
    <p className="sub" style={{fontSize:12.5,textAlign:"center"}}><MapPin size={13}/> Outlet pickup also available · <Phone size={13}/> consultant confirms before dispatch</p>
   </motion.aside>
  </form>
 </div>;
}
