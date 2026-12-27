import {chromium} from "playwright-core";
import fs from "fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const browser=await chromium.launch({executablePath:exe});
const dir="screenshots/loading-order/";fs.mkdirSync(dir,{recursive:true});
const out={errors:[]};
async function run(w,h,label){
 const ctx=await browser.newContext({viewport:{width:w,height:h}});
 const p=await ctx.newPage();
 p.on("pageerror",e=>out.errors.push(label+String(e)));
 let delayModel=true;
 await p.route("**/assets/ai/hero-consultant-empty.webp",async route=>{
  if(delayModel)await new Promise(r=>setTimeout(r,1600));
  await route.continue();
 });
 const t0=Date.now();
 await p.goto("http://localhost:3107/",{waitUntil:"commit"});
 await p.waitForSelector(".cr-lip",{state:"attached",timeout:8000});
 await p.waitForTimeout(250);
 const during=await p.evaluate(()=>({
  intro:!!document.querySelector(".intro"),
  spinner:!!document.querySelector(".intro-spinner"),
  wrapClass:document.querySelector(".cr-wrap")?.className,
  lipOpacity:getComputedStyle(document.querySelector(".cr-lip")).opacity,
  modelComplete:document.querySelector(".hero2-arch img")?.complete,
 }));
 await p.screenshot({path:`${dir}${label}-spinner.png`});
 // remove intro overlay only to visually prove no lipstick-before-model underneath
 await p.evaluate(()=>{const el=document.querySelector(".intro");if(el)el.style.display="none"});
 await p.waitForTimeout(120);
 await p.screenshot({path:`${dir}${label}-model-loading-no-lipstick.png`});
 delayModel=false;
 await p.waitForFunction(()=>document.querySelector(".cr-wrap")?.classList.contains("model-ready"),null,{timeout:8000});
 await p.waitForTimeout(700); // lipstick fade-in
 const after=await p.evaluate(()=>({
  lipOpacity:getComputedStyle(document.querySelector(".cr-lip")).opacity,
  overflow:document.documentElement.scrollWidth-innerWidth,
 }));
 await p.screenshot({path:`${dir}${label}-ready.png`});
 // hard-reload simulation: full reload, spinner must show again briefly
 const t1=Date.now();
 await p.reload({waitUntil:"commit"});
 await p.waitForTimeout(350);
 const reloadIntro=await p.evaluate(()=>!!document.querySelector(".intro")&&!!document.querySelector(".intro-spinner"));
 await p.screenshot({path:`${dir}${label}-reload-spinner.png`});
 await p.waitForFunction(()=>!document.querySelector(".intro"),null,{timeout:8000});
 const introMs=Date.now()-t1;
 out[label]={during,after,reloadIntro,introVisibleMsApprox:introMs,firstLoadMs:Date.now()-t0};
 await ctx.close();
}
await run(1440,1000,"desktop");
await run(390,844,"mobile");
fs.writeFileSync(dir+"qa.json",JSON.stringify(out,null,1));
console.log(JSON.stringify(out,null,1));
await browser.close();
