import {chromium} from "playwright-core";
import fs from "node:fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe});
fs.mkdirSync("screenshots/icon-fix",{recursive:true});
const out={};
async function page(w,h){const ctx=await b.newContext({viewport:{width:w,height:h}});const p=await ctx.newPage();
 const errs=[];p.on("pageerror",e=>errs.push(String(e)));
 await p.addInitScript(()=>sessionStorage.setItem("ggg-intro","1"));return{ctx,p,errs}}
const cs=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const c=getComputedStyle(e);
 return{color:c.color,bg:c.backgroundColor}},sel);
// desktop: fabs + chat hover states
{
 const {ctx,p,errs}=await page(1440,1000);
 await p.goto("http://localhost:3108/",{waitUntil:"networkidle"});await p.waitForTimeout(900);
 out.waSvgFill=await p.evaluate(async()=>{const t=await(await fetch("/assets/pay/whatsapp.svg")).text();return t.slice(0,40)});
 out.fab=await cs(p,".chatfab");out.wa=await cs(p,".wafloat");
 await p.screenshot({path:"screenshots/icon-fix/desktop-fabs.png",clip:{x:1050,y:700,width:390,height:300}});
 await p.locator(".wafloat").hover();await p.waitForTimeout(350);
 out.waHover=await cs(p,".wafloat");
 await p.locator(".chatfab").hover();await p.waitForTimeout(350);
 out.fabHover=await cs(p,".chatfab");
 await p.locator(".chatfab").click();await p.waitForTimeout(700);
 await p.locator(".chatquick .chip").first().hover();await p.waitForTimeout(350);
 out.quickChipHover=await cs(p,".chatquick .chip");
 await p.screenshot({path:"screenshots/icon-fix/desktop-chat-hover.png"});
 await p.locator(".chatquick .chip",{hasText:"Talk to a human"}).click();await p.waitForTimeout(1700);
 await p.locator(".chataction.wa").hover();await p.waitForTimeout(350);
 out.waActionHover=await cs(p,".chataction.wa");
 await p.locator(".chatclose").hover();await p.waitForTimeout(350);
 out.closeHover=await cs(p,".chatclose");
 await p.screenshot({path:"screenshots/icon-fix/desktop-chat-human.png"});
 out.desktopErrs=errs;await ctx.close();
}
// mobile fabs + chat
{
 const {ctx,p,errs}=await page(390,844);
 await p.goto("http://localhost:3108/",{waitUntil:"networkidle"});await p.waitForTimeout(900);
 out.mobileOverflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 await p.screenshot({path:"screenshots/icon-fix/mobile-fabs.png"});
 await p.locator(".chatfab").click();await p.waitForTimeout(700);
 await p.locator(".chatquick .chip",{hasText:"Trending now"}).click();await p.waitForTimeout(1800);
 out.mobileProds=await p.evaluate(()=>document.querySelectorAll(".chatprod").length);
 await p.screenshot({path:"screenshots/icon-fix/mobile-chat.png"});
 out.mobileErrs=errs;await ctx.close();
}
{
 const {ctx,p,errs}=await page(390,844);
 await p.goto("http://localhost:3108/#concerns",{waitUntil:"networkidle"});await p.waitForTimeout(1200);
 await p.locator("#concerns").scrollIntoViewIfNeeded();await p.waitForTimeout(700);
 out.concern=await p.evaluate(()=>{const c=document.querySelector(".concerns");const t=document.querySelector(".concerns .tile");
  return{containerH:c.getBoundingClientRect().height,scrollH:c.scrollHeight,clientH:c.clientHeight,tileH:t.getBoundingClientRect().height,
  overflowY:getComputedStyle(c).overflowY,pageOverflow:document.documentElement.scrollWidth-innerWidth}});
 await p.screenshot({path:"screenshots/icon-fix/mobile-concern.png"});
 out.concernErrs=errs;await ctx.close();
}
fs.writeFileSync("screenshots/icon-fix/qa.json",JSON.stringify(out,null,1));
console.log(JSON.stringify(out,null,1));
await b.close();
