import {chromium} from "playwright-core";
import fs from "fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const browser=await chromium.launch({executablePath:exe});
const dir="screenshots/cap-reveal-hand/";fs.mkdirSync(dir,{recursive:true});
const out={errors:[]};
async function frames(w,h,label){
 const p=await browser.newPage({viewport:{width:w,height:h}});
 p.on("pageerror",e=>out.errors.push(label+String(e)));
 await p.addInitScript(()=>{sessionStorage.setItem("ggg-intro","1");localStorage.setItem("ggg-lang","en")});
 await p.goto("http://localhost:3107/",{waitUntil:"networkidle"});await p.waitForTimeout(2200);
 const geo=await p.evaluate(()=>{const r=document.querySelector(".cr-wrap").getBoundingClientRect();return{top:r.top+scrollY,height:r.height,vh:innerHeight,overflow:document.documentElement.scrollWidth-innerWidth}});
 out[label]=geo;
 for(const f of [0,.15,.3,.45,.6,.75,.9,1]){
  const y=geo.top+f*(geo.height-geo.vh);
  await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(1500);
  await p.screenshot({path:`${dir}${label}-${Math.round(f*100)}.png`});
 }
 await p.close();
}
await frames(1440,1000,"desktop");
await frames(390,844,"mobile");
fs.writeFileSync(dir+"qa.json",JSON.stringify(out,null,1));
console.log(JSON.stringify(out,null,1));
await browser.close();
