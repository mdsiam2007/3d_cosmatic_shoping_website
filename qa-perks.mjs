import {chromium} from "playwright-core";
import fs from "node:fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe});
fs.mkdirSync("screenshots/perks",{recursive:true});
const out={};
async function shot(name,vp,lang){
  const ctx=await b.newContext({viewport:vp,isMobile:vp.width<700,hasTouch:vp.width<700});
  const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e)));
  await p.addInitScript(l=>{sessionStorage.setItem("ggg-intro","1");if(l)localStorage.setItem("ggg-lang",l);},lang);
  await p.goto("http://localhost:3117/",{waitUntil:"networkidle"});
  await p.waitForTimeout(800);
  await p.evaluate(()=>{const e=document.querySelector(".loyal");window.scrollTo({top:e.getBoundingClientRect().top+scrollY-110,behavior:"instant"})});
  await p.waitForTimeout(900);
  const m=await p.evaluate(()=>{
    const cards=[...document.querySelectorAll(".loyal .perk")].map(e=>{const r=e.getBoundingClientRect();return{w:Math.round(r.width),h:Math.round(r.height),text:e.innerText.replace(/\n/g," | ")}});
    return{cards,overflowX:document.documentElement.scrollWidth-innerWidth,progress:!!document.querySelector(".loyal .progress")};
  });
  await p.screenshot({path:`screenshots/perks/${name}.png`});
  out[name]={...m,errs};
  await ctx.close();
}
await shot("mobile-en",{width:390,height:844},null);
await shot("mobile-bn",{width:390,height:844},"bn");
await shot("mobile-320",{width:320,height:700},null);
await shot("desktop-en",{width:1440,height:900},null);
await shot("desktop-bn",{width:1440,height:900},"bn");
fs.writeFileSync("screenshots/perks/qa.json",JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
await b.close();
