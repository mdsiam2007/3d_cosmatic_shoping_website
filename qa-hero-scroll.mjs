import {chromium} from "playwright-core";
import fs from "node:fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe});
fs.mkdirSync("screenshots/hero-scroll-anim",{recursive:true});
const out={};
async function run(name,vp,lang,reduced=false){
  const ctx=await b.newContext({viewport:vp,isMobile:vp.width<700,hasTouch:vp.width<700,reducedMotion:reduced?"reduce":"no-preference"});
  const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e)));
  await p.addInitScript(l=>{sessionStorage.setItem("ggg-intro","1");if(l)localStorage.setItem("ggg-lang",l);},lang);
  await p.goto("http://localhost:3117/",{waitUntil:"networkidle"});
  await p.waitForTimeout(1100);
  const hero=await p.evaluate(()=>{const e=document.querySelector(".hero2");const r=e.getBoundingClientRect();return{top:r.top+scrollY,height:r.height}});
  const frames={};
  for(const f of [0,.25,.5,.75,1]){
    await p.evaluate(({top,height,f})=>window.scrollTo({top:f===0?0:Math.max(0,top+height*f-10),behavior:"instant"}),{...hero,f});
    await p.waitForTimeout(850);
    frames[f]=await p.evaluate(()=>{
      const cap=document.querySelector(".hero-lip-cap").getBoundingClientRect();
      const stage=document.querySelector(".hero-lipstage").getBoundingClientRect();
      const title=document.querySelector(".hero2-title").getBoundingClientRect();
      return{scrollY:Math.round(scrollY),cap:{x:Math.round(cap.x),y:Math.round(cap.y),w:Math.round(cap.width)},
        stage:{x:Math.round(stage.x),y:Math.round(stage.y),w:Math.round(stage.width),h:Math.round(stage.height)},
        stageOpacity:getComputedStyle(document.querySelector(".hero-lipstage")).opacity,
        titleY:Math.round(title.y),overflowX:document.documentElement.scrollWidth-innerWidth};
    });
    await p.screenshot({path:`screenshots/hero-scroll-anim/${name}-${Math.round(f*100)}.png`});
  }
  // frame timing during smooth scroll through hero
  await p.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  await p.waitForTimeout(600);
  const timing=await p.evaluate(()=>new Promise(res=>{
    const deltas=[];let last=performance.now();const start=last;
    function step(t){deltas.push(t-last);last=t;window.scrollBy(0,14);
      if(t-start<1800)requestAnimationFrame(step);
      else{const s=[...deltas].sort((a,b)=>a-b);res({frames:deltas.length,medianMs:+s[Math.floor(s.length/2)].toFixed(1),p95Ms:+s[Math.floor(s.length*.95)].toFixed(1),jank50:deltas.filter(d=>d>50).length});}}
    requestAnimationFrame(step);
  }));
  out[name]={hero,frames,timing,errs};
  await ctx.close();
}
await run("desktop",{width:1440,height:900},null);
await run("mobile",{width:390,height:844},null);
await run("mobile-bn",{width:390,height:844},"bn");
await run("mobile-320",{width:320,height:700},null);
await run("reduced",{width:390,height:844},null,true);
fs.writeFileSync("screenshots/hero-scroll-anim/qa.json",JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
await b.close();
