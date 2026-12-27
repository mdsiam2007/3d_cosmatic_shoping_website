import {chromium} from "playwright-core";
import fs from "node:fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe});
fs.mkdirSync("screenshots/shade-marquee",{recursive:true});
const out={};
async function make(w,h,lang){
 const ctx=await b.newContext({viewport:{width:w,height:h}});
 const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e)));
 await p.addInitScript(l=>{sessionStorage.setItem("ggg-intro","1");if(l)localStorage.setItem("ggg-lang",l)},lang);
 await p.goto("http://localhost:3110/",{waitUntil:"networkidle"});await p.waitForTimeout(900);
 return{ctx,p,errs};
}
const measure=p=>p.evaluate(()=>{
 const orbs=[...document.querySelectorAll(".sf-orb i")].map(e=>{const r=e.getBoundingClientRect();return{x:r.x,w:r.width,right:r.right}});
 let overlap=0,minGap=1e9;
 for(let i=1;i<orbs.length;i++){const g=orbs[i].x-orbs[i-1].right;minGap=Math.min(minGap,g);if(g<0)overlap++}
 const tips=[...document.querySelectorAll(".sf-guide>span")].map(c=>{
   const b=c.querySelector("b").getBoundingClientRect(),s=c.querySelector("small").getBoundingClientRect();
   return{titleBottom:Math.round(b.bottom),paraTop:Math.round(s.top),paraBelowTitle:s.top>=b.bottom-1,paraWidth:Math.round(s.width),cardWidth:Math.round(c.getBoundingClientRect().width)}});
 const mq=document.querySelector(".marquee-track .brandmark");
 return{overflow:document.documentElement.scrollWidth-innerWidth,orbs:orbs.map(o=>Math.round(o.w)),minOrbGap:Math.round(minGap*10)/10,overlapPairs:overlap,tips,
  marqueeFont:mq?getComputedStyle(mq).fontSize:null,marqueeLabel:document.querySelector(".marquee-label")?.textContent.trim(),
  brandmarks:document.querySelectorAll(".brandmark").length,
  broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length};
});
// mobile 390 EN
{const{ctx,p,errs}=await make(390,844,null);
 await p.locator(".marquee").scrollIntoViewIfNeeded();await p.waitForTimeout(500);
 await p.locator(".marquee").screenshot({path:"screenshots/shade-marquee/marquee-mobile.png"});
 await p.locator(".sf-spectrum").scrollIntoViewIfNeeded();await p.waitForTimeout(600);
 out.mobile390=await measure(p);
 await p.screenshot({path:"screenshots/shade-marquee/shade-orbs-mobile.png"});
 await p.locator(".sf-guide").scrollIntoViewIfNeeded();await p.waitForTimeout(500);
 await p.locator(".sf-guide").screenshot({path:"screenshots/shade-marquee/tip-cards-mobile.png"});
 out.mobileErrs=errs;await ctx.close();}
// mobile 320
{const{ctx,p,errs}=await make(320,700,null);
 await p.locator(".sf-spectrum").scrollIntoViewIfNeeded();await p.waitForTimeout(600);
 out.mobile320=await measure(p);out.w320Errs=errs;await ctx.close();}
// desktop 1440
{const{ctx,p,errs}=await make(1440,1000,null);
 await p.locator(".marquee").scrollIntoViewIfNeeded();await p.waitForTimeout(500);
 await p.locator(".marquee").screenshot({path:"screenshots/shade-marquee/marquee-desktop.png"});
 await p.locator(".sf-guide").scrollIntoViewIfNeeded();await p.waitForTimeout(500);
 out.desktop=await measure(p);
 await p.locator(".sf-guide").screenshot({path:"screenshots/shade-marquee/tip-cards-desktop.png"});
 out.desktopErrs=errs;await ctx.close();}
// mobile BN
{const{ctx,p,errs}=await make(390,844,"bn");
 await p.locator(".sf-guide").scrollIntoViewIfNeeded();await p.waitForTimeout(600);
 out.bn=await measure(p);
 await p.locator(".sf-guide").screenshot({path:"screenshots/shade-marquee/tip-cards-mobile-bn.png"});
 out.bnErrs=errs;await ctx.close();}
fs.writeFileSync("screenshots/shade-marquee/qa.json",JSON.stringify(out,null,1));
console.log(JSON.stringify(out,null,1));
await b.close();
