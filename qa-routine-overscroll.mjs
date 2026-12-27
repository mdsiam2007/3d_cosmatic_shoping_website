import {chromium} from "playwright-core";
import fs from "node:fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe});
fs.mkdirSync("screenshots/routine-overscroll-fix",{recursive:true});
const out={};
async function page(w,h){const ctx=await b.newContext({viewport:{width:w,height:h}});const p=await ctx.newPage();
 const errs=[];p.on("pageerror",e=>errs.push(String(e)));
 await p.addInitScript(()=>sessionStorage.setItem("ggg-intro","1"));return{ctx,p,errs}}
// mobile
{
 const {ctx,p,errs}=await page(390,844);
 await p.goto("http://localhost:3115/",{waitUntil:"networkidle"});await p.waitForTimeout(800);
 await p.locator(".routinegrid").scrollIntoViewIfNeeded();await p.waitForTimeout(900);
 out.mobile=await p.evaluate(()=>{
  const conns=[...document.querySelectorAll(".connector")].map(e=>{const r=e.getBoundingClientRect();const c=getComputedStyle(e);return{x:r.x,y:r.y,w:r.width,h:r.height,overflow:c.overflow}});
  const steps=[...document.querySelectorAll(".routinestep")].map(e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom}});
  return{conns,steps,overflowX:document.documentElement.scrollWidth-innerWidth,
   htmlBg:getComputedStyle(document.documentElement).backgroundColor,
   theme:document.querySelector('meta[name="theme-color"]')?.content,
   mainPad:getComputedStyle(document.querySelector("main")).paddingBottom,
   footMargin:getComputedStyle(document.querySelector("footer.site")).marginTop,
   footShadow:getComputedStyle(document.querySelector("footer.site")).boxShadow};
 });
 await p.screenshot({path:"screenshots/routine-overscroll-fix/routine-mobile-390.png"});
 await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await p.waitForTimeout(700);
 out.bottom=await p.evaluate(()=>{const f=document.querySelector("footer.site").getBoundingClientRect();
  return{footerBottom:f.bottom,viewportH:innerHeight,gap:innerHeight-f.bottom,
   copyPad:getComputedStyle(document.querySelector(".copy")).paddingBottom,
   overflowX:document.documentElement.scrollWidth-innerWidth}});
 await p.screenshot({path:"screenshots/routine-overscroll-fix/bottom-mobile-390.png"});
 out.mobileErrs=errs;await ctx.close();
}
// desktop
{
 const {ctx,p,errs}=await page(1440,1000);
 await p.goto("http://localhost:3115/",{waitUntil:"networkidle"});await p.waitForTimeout(800);
 await p.locator(".routinegrid").scrollIntoViewIfNeeded();await p.waitForTimeout(900);
 out.desktop=await p.evaluate(()=>({conns:[...document.querySelectorAll(".connector")].map(e=>{const r=e.getBoundingClientRect();return{x:r.x,w:r.width,h:r.height}}),
  overflowX:document.documentElement.scrollWidth-innerWidth}));
 await p.screenshot({path:"screenshots/routine-overscroll-fix/routine-desktop-1440.png"});
 out.desktopErrs=errs;await ctx.close();
}
fs.writeFileSync("screenshots/routine-overscroll-fix/qa.json",JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
await b.close();
