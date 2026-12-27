"use client";
import React,{useEffect,useRef,useState} from "react";
import Link from "next/link";
import {motion,AnimatePresence} from "framer-motion";
import {Camera,Upload,ScanFace,Sparkles,ShieldCheck,RefreshCw,MessageCircle,Check,Wand2,Sun,Info,Heart} from "lucide-react";
import {useStore,ProductCard,Reveal} from "@/components/Store";
import {byId,SHADES,taka} from "@/lib/products";

const WA="https://wa.me/8801716400425?text="+encodeURIComponent("Hi Go Go Gorgeous, I tried the Virtual Mirror and want a shade check please.");

type Result={r:number;g:number;b:number;hex:string;depth:number;undertone:"Warm"|"Cool"|"Neutral";confidence:number;ita:number};

function rgbToLab(r:number,g:number,b:number){
 const f=(c:number)=>{c/=255;return c>0.04045?Math.pow((c+0.055)/1.055,2.4):c/12.92};
 const R=f(r),G=f(g),B=f(b);
 let x=(R*0.4124+G*0.3576+B*0.1805)/0.95047,y=R*0.2126+G*0.7152+B*0.0722,z=(R*0.0193+G*0.1192+B*0.9505)/1.08883;
 const t=(v:number)=>v>0.008856?Math.cbrt(v):7.787*v+16/116;
 x=t(x);y=t(y);z=t(z);
 return{L:116*y-16,a:500*(x-y),b:200*(y-z)};
}

function analyze(img:HTMLImageElement,tap:{x:number;y:number}|null):Result{
 const W=480,H=Math.max(1,Math.round(480*img.naturalHeight/img.naturalWidth));
 const cv=document.createElement("canvas");cv.width=W;cv.height=H;
 const ctx=cv.getContext("2d",{willReadFrequently:true})!;ctx.drawImage(img,0,0,W,H);
 const data=ctx.getImageData(0,0,W,H).data;
 const regions=tap?[{x:tap.x,y:tap.y,r:.09,w:3},{x:.38,y:.52,r:.05,w:1},{x:.62,y:.52,r:.05,w:1}]
  :[{x:.5,y:.30,r:.055,w:1},{x:.37,y:.52,r:.06,w:1.4},{x:.63,y:.52,r:.06,w:1.4},{x:.5,y:.47,r:.04,w:.8},{x:.5,y:.68,r:.05,w:.8}];
 let sr=0,sg=0,sb=0,sw=0,skin=0,total=0;const samples:number[][]=[];
 for(const rg of regions){
  const cx=rg.x*W,cy=rg.y*H,rad=rg.r*W;
  for(let y=Math.max(0,cy-rad);y<Math.min(H,cy+rad);y+=2)for(let x=Math.max(0,cx-rad);x<Math.min(W,cx+rad);x+=2){
   if((x-cx)**2+(y-cy)**2>rad*rad)continue;
   const i=((y|0)*W+(x|0))*4,r=data[i],g=data[i+1],b=data[i+2];total++;
   const mx=Math.max(r,g,b),mn=Math.min(r,g,b);
   const skinLike=r>55&&r>=g&&g>=b-12&&mx-mn>12&&mx-mn<130&&r-b>18;
   if(skinLike){skin++;samples.push([r,g,b,rg.w])}
  }
 }
 const pool=samples.length>40?samples:regions.flatMap(rg=>{const cx=rg.x*W,cy=rg.y*H,i=((cy|0)*W+(cx|0))*4;return[[data[i],data[i+1],data[i+2],rg.w]]});
 // trimmed average: drop brightest/darkest 15% (lighting/shadow outliers)
 pool.sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2]));
 const cut=Math.floor(pool.length*.15),trim=pool.slice(cut,pool.length-cut||undefined);
 for(const[r,g,b,w]of trim){sr+=r*w;sg+=g*w;sb+=b*w;sw+=w}
 const r=Math.round(sr/sw),g=Math.round(sg/sw),b=Math.round(sb/sw);
 const lab=rgbToLab(r,g,b);
 const ita=Math.atan2(lab.L-50,lab.b)*180/Math.PI;
 const depth=ita>55?0:ita>41?1:ita>28?2:ita>10?3:ita>-30?4:5;
 // undertone from Lab a*(pink) vs b*(yellow) balance
 const ratio=lab.b/Math.max(1,lab.a);
 const undertone=ratio>1.55?"Warm":ratio<1.05?"Cool":"Neutral";
 const confidence=Math.max(52,Math.min(94,Math.round(52+(total?skin/total:0)*48)));
 const hex="#"+[r,g,b].map(v=>v.toString(16).padStart(2,"0")).join("");
 return{r,g,b,hex,depth,undertone,confidence,ita:Math.round(ita)};
}

const LIP_TINTS:Record<string,string[]>={Warm:["#b85c48","#c96f4a","#a34a3e"],Cool:["#a94e63","#8e3b52","#c97b8a"],Neutral:["#b4655a","#a34a3e","#c98a72"]};

function suggestions(res:Result){
 const warm=res.undertone==="Warm",cool=res.undertone==="Cool";
 const deep=res.depth>=3;
 return[
  {id:deep?"haus-foundation":"ct-foundation",why:"Base matched to your depth — no grey cast, no orange mask."},
  {id:res.depth<=1?"maybelline-age-rewind":"sheglam-concealer",why:"Concealer depth that brightens without looking ashy on your tone."},
  {id:warm?"kiko-lip-stylo":cool?"huda-lip-stain":"ct-lipstick",why:warm?"Warm lip shades lift golden undertones beautifully.":cool?"Cool rose shades harmonise with pink undertones.":"Balanced rose-nude shades suit neutral undertones."},
  {id:"elf-blush-wand",why:"Blush flush tuned to sit naturally on your skin depth."},
  {id:"elf-halo-filter",why:"Glow base that evens tone before foundation — shade-friendly."},
  {id:"ordinary-niacinamide",why:"Keeps tone even over time, so your shade keeps matching."},
 ];
}

export default function VirtualMirror(){
 const s=useStore();
 const videoRef=useRef<HTMLVideoElement>(null);
 const streamRef=useRef<MediaStream|null>(null);
 const fileRef=useRef<HTMLInputElement>(null);
 const [mode,setMode]=useState<"idle"|"camera"|"captured"|"scanning"|"result">("idle");
 const [imgSrc,setImgSrc]=useState<string>("");
 const [camError,setCamError]=useState(false);
 const [tap,setTap]=useState<{x:number;y:number}|null>(null);
 const [res,setRes]=useState<Result|null>(null);
 const [tint,setTint]=useState(50);
 const [lipIdx,setLipIdx]=useState(0);

 const stopCam=()=>{streamRef.current?.getTracks().forEach(t=>t.stop());streamRef.current=null};
 useEffect(()=>()=>stopCam(),[]);

 async function startCamera(){
  setCamError(false);
  try{
   const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:960}},audio:false});
   streamRef.current=stream;setMode("camera");
   requestAnimationFrame(()=>{if(videoRef.current){videoRef.current.srcObject=stream;videoRef.current.play().catch(()=>{})}});
  }catch{setCamError(true);setMode("idle")}
 }
 function capture(){
  const v=videoRef.current;if(!v||!v.videoWidth)return;
  const cv=document.createElement("canvas");cv.width=v.videoWidth;cv.height=v.videoHeight;
  const ctx=cv.getContext("2d")!;ctx.translate(cv.width,0);ctx.scale(-1,1);ctx.drawImage(v,0,0);
  stopCam();setCamError(false);setImgSrc(cv.toDataURL("image/jpeg",.92));setTap(null);setRes(null);setMode("captured");
 }
 function onUpload(e:React.ChangeEvent<HTMLInputElement>){
  const f=e.target.files?.[0];if(!f)return;
  stopCam();setCamError(false);
  const rd=new FileReader();rd.onload=()=>{setImgSrc(String(rd.result));setTap(null);setRes(null);setMode("captured")};rd.readAsDataURL(f);
 }
 function runAnalysis(){
  if(!imgSrc)return;setMode("scanning");
  const img=new Image();
  img.onload=()=>{const out=analyze(img,tap);setTimeout(()=>{setRes(out);s.setShade(out.depth);try{localStorage.setItem("ggg-vm-result",JSON.stringify({depth:out.depth,undertone:out.undertone}));localStorage.setItem("ggg-shade-undertone",out.undertone)}catch{}setMode("result")},1900)};
  img.src=imgSrc;
 }
 function reset(){stopCam();setImgSrc("");setRes(null);setTap(null);setMode("idle")}

 const sugg=res?suggestions(res):[];
 const total=sugg.reduce((a,x)=>a+byId(x.id).price,0);

 return <div className="wrap">
  <section className="block vm-hero">
   <p className="eyebrow">Live Virtual Mirror · Demo</p>
   <h1 className="serif vm-title">Scan your face.<br/><i>Know your true shade.</i></h1>
   <p className="sub vm-lede">Live camera or one photo — we read your skin tone on your device and match foundation, lip and blush shades to you. Right shade, first time.</p>
   <div className="vm-steps">
    <span><ScanFace size={17}/> Scan</span><i>→</i><span><Sparkles size={17}/> Know your tone</span><i>→</i><span><Check size={17}/> Right shade first time</span>
   </div>
  </section>

  <section className="vm-layout">
   <div className="vm-mirrorwrap">
    <div className="vm-mirror">
     <div className="vm-ring"/>
     {mode==="camera"&&<video ref={videoRef} className="vm-media vm-live" playsInline muted aria-label="Live camera preview"/>}
     {(mode==="captured"||mode==="scanning"||mode==="result")&&imgSrc&&
      <div className="vm-mediawrap" onClick={e=>{if(mode!=="captured")return;const r=e.currentTarget.getBoundingClientRect();setTap({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height})}}>
       <img src={imgSrc} alt="Your photo in the virtual mirror" className="vm-media"/>
       {mode==="result"&&res&&<div className="vm-tint" style={{clipPath:`inset(0 ${100-tint}% 0 0)`,background:`linear-gradient(180deg,transparent 52%,${LIP_TINTS[res.undertone][lipIdx]}55 78%,${LIP_TINTS[res.undertone][lipIdx]}38)`}}/>}
       {tap&&mode==="captured"&&<span className="vm-tappoint" style={{left:`${tap.x*100}%`,top:`${tap.y*100}%`}}/>}
      </div>}
     {mode==="idle"&&<div className="vm-empty">
       <ScanFace size={54} strokeWidth={1.4}/>
       <b>Your mirror is ready</b>
       <small>Good daylight, no filter — that is all we need.</small>
      </div>}
     {(mode==="camera"||mode==="captured")&&<div className="vm-faceguide" aria-hidden="true"/>}
     <AnimatePresence>{mode==="scanning"&&<motion.div className="vm-scan" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
       <motion.span className="vm-scanline" animate={{top:["6%","92%","6%"]}} transition={{duration:1.7,repeat:Infinity,ease:"easeInOut"}}/>
       {[18,34,50,66,82].map((t,i)=><motion.i key={t} className="vm-scandot" style={{top:`${t}%`,left:`${38+((i*13)%26)}%`}} animate={{scale:[0,1.4,0],opacity:[0,1,0]}} transition={{duration:1.1,delay:i*.18,repeat:Infinity}}/>)}
       <span className="vm-scanlabel">Reading your skin tone…</span>
      </motion.div>}</AnimatePresence>
     {mode==="result"&&res&&<span className="vm-tonechip"><i style={{background:res.hex}}/> {SHADES[res.depth].name} · {res.undertone}</span>}
    </div>

    <div className="vm-actions">
     {mode==="idle"&&<>
      <button className="btn" onClick={startCamera}><Camera size={17}/> Start live camera</button>
      <button className="btn ghost" onClick={()=>fileRef.current?.click()}><Upload size={17}/> Upload a photo</button>
     </>}
     {mode==="camera"&&<>
      <button className="btn" onClick={capture}><Camera size={17}/> Capture</button>
      <button className="btn ghost" onClick={reset}>Cancel</button>
     </>}
     {mode==="captured"&&<>
      <button className="btn" onClick={runAnalysis}><Wand2 size={17}/> Analyse my skin tone</button>
      <button className="btn ghost" onClick={reset}><RefreshCw size={16}/> Retake</button>
     </>}
     {mode==="scanning"&&<button className="btn" disabled>Reading your skin tone…</button>}
     {mode==="result"&&<>
      <button className="btn ghost" onClick={reset}><RefreshCw size={16}/> Scan again</button>
      <button className="btn ghost" onClick={()=>fileRef.current?.click()}><Upload size={16}/> Try another photo</button>
     </>}
     <input ref={fileRef} type="file" accept="image/*" hidden onChange={onUpload} aria-label="Upload a photo"/>
    </div>
    {camError&&<p className="vm-error"><Info size={16}/> Camera is not available or permission was denied — no problem, upload a photo instead.</p>}
    {mode==="captured"&&<p className="vm-hint"><Sun size={15}/> Tip: tap your cheek on the photo for a more precise reading.</p>}
    <p className="vm-privacy"><ShieldCheck size={16}/> Private by design: analysis happens on your device only. Your photo is never uploaded or stored.</p>
   </div>

   <div className="vm-side">
    {mode!=="result"||!res?
     <div className="panel vm-how">
      <h2>How it works</h2>
      <ol>
       <li><b>Scan</b><span>Live camera or upload — face the light, keep it natural.</span></li>
       <li><b>We read your tone</b><span>Depth and undertone, matched to our six Shade Finder depths.</span></li>
       <li><b>Shop your match</b><span>Foundation, lip and blush picked for your tone — prices upfront.</span></li>
      </ol>
      <div className="vm-depths">{SHADES.map((sh,i)=><span key={sh.name} className={s.shade===i?"on":""}><i style={{background:sh.hex}}/>{sh.name}</span>)}</div>
      <p className="sub">Demo note: lighting changes readings. For a final check, our consultants verify your shade free on WhatsApp.</p>
     </div>
    :<motion.div className="panel vm-result" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,ease:[.2,.8,.25,1]}}>
      <p className="eyebrow">Your skin tone</p>
      <div className="vm-tonerow">
       <span className="vm-swatch" style={{background:res.hex}}/>
       <div><h2>{SHADES[res.depth].name} · {res.undertone} undertone</h2>
       <p className="sub">Saved to your Shade Finder — swatches across the store now match skin like yours.</p></div>
      </div>
      <div className="vm-depths">{SHADES.map((sh,i)=><span key={sh.name} className={res.depth===i?"on":""}><i style={{background:sh.hex}}/>{sh.name}</span>)}</div>
      <div className="vm-meter"><span style={{width:`${res.confidence}%`}}/><small>Reading confidence {res.confidence}% · daylight gives the truest result</small></div>
      <div className="vm-tryon">
       <b>Try-on tint preview</b><small>Demo tint only — slide to compare</small>
       <div className="vm-lips">{LIP_TINTS[res.undertone].map((c,i)=><button key={c} className={lipIdx===i?"on":""} style={{background:c}} aria-label="Lip tint shade" onClick={()=>setLipIdx(i)}/>)}</div>
       <input type="range" min={0} max={100} value={tint} onChange={e=>setTint(+e.target.value)} aria-label="Try-on tint preview"/>
      </div>
      <a className="btn vm-wa" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Confirm my shade on WhatsApp — free</a>
     </motion.div>}
   </div>
  </section>

  {mode==="result"&&res&&<Reveal><section className="block">
   <div className="sechead"><div><p className="eyebrow">Matched to your tone</p>
    <h2>Picked for {SHADES[res.depth].name} skin, {res.undertone.toLowerCase()} undertone</h2>
    <p className="sub">Authentic imported, sealed and batch-checked — prices shown upfront, no inbox needed.</p></div>
    <span className="chip on">Full match · {taka(total)}</span></div>
   <div className="grid products vm-grid">
    {sugg.map(x=>{const p=byId(x.id);return <div key={x.id} className="vm-sugg">
      <p className="vm-why"><Sparkles size={14}/> {x.why}</p>
      <ProductCard p={p}/>
     </div>})}
   </div>
   <div className="vm-cta">
    <button className="btn" onClick={e=>{const r=e.currentTarget.getBoundingClientRect();sugg.forEach((x,i)=>setTimeout(()=>s.add(x.id,1,{x:r.left+r.width/2,y:r.top,img:byId(x.id).img}),i*260));setTimeout(()=>s.openCart(),sugg.length*260+1500)}}>Add my full match to bag · {taka(total)}</button>
    <Link className="btn ghost" href="/shop">Keep browsing</Link>
   </div>
   <p className="vm-disclaimer"><Heart size={14}/> This is a demo of shade matching. Your consultant confirms the exact shade before dispatch — that is the Go Go Gorgeous promise since 2014.</p>
  </section></Reveal>}
 </div>;
}
