import {chromium} from "playwright-core";
import fs from "node:fs";
const label=process.argv[2]||"after";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe});
fs.mkdirSync("screenshots/viewport-toolbar",{recursive:true});
const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const p=await ctx.newPage();
const errs=[];p.on("pageerror",e=>errs.push(String(e)));
await p.addInitScript(()=>sessionStorage.setItem("ggg-intro","1"));
await p.goto("http://localhost:3116/",{waitUntil:"networkidle"});
await p.waitForTimeout(900);
await p.evaluate(()=>window.scrollTo(0,700));
await p.waitForTimeout(700);
async function measure(tag){
  const m=await p.evaluate(()=>{
    const r=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return{top:b.top,bottom:b.bottom,height:b.height,gapBelow:innerHeight-b.bottom}};
    return{innerH:innerHeight,scrollY,
      header:r("header.site"),bottomnav:r(".bottomnav"),wafloat:r(".wafloat"),chatfab:r(".chatfab"),
      htmlBg:getComputedStyle(document.documentElement).backgroundColor,
      bodyMinH:getComputedStyle(document.body).minHeight,
      viewportMeta:document.querySelector('meta[name="viewport"]')?.content||null,
      overflowX:document.documentElement.scrollWidth-innerWidth};
  });
  await p.screenshot({path:`screenshots/viewport-toolbar/${label}-${tag}.png`});
  return m;
}
const out={};
out.at844=await measure("844");
// simulate Chrome toolbars auto-hiding: viewport grows while scrolled
await p.setViewportSize({width:390,height:900});
await p.waitForTimeout(700);
out.at900=await measure("900");
// drawer should fill the grown viewport exactly
await p.evaluate(()=>window.scrollTo(0,0));
await p.waitForTimeout(400);
const menuBtn=p.locator("header.site button").first();
await menuBtn.click().catch(()=>{});
await p.waitForTimeout(800);
out.drawer=await p.evaluate(()=>{
  const e=document.querySelector(".drawer");if(!e)return null;
  const b=e.getBoundingClientRect();
  return{top:b.top,bottom:b.bottom,height:b.height,innerH:innerHeight,gapBelow:innerHeight-b.bottom};
});
await p.screenshot({path:`screenshots/viewport-toolbar/${label}-drawer-900.png`});
await p.keyboard.press("Escape").catch(()=>{});
// page bottom: no white gap below footer
await p.setViewportSize({width:390,height:844});
await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
await p.waitForTimeout(500);
await p.setViewportSize({width:390,height:900});
await p.waitForTimeout(700);
out.pageBottom=await p.evaluate(()=>{
  const f=document.querySelector("footer.site").getBoundingClientRect();
  const nav=document.querySelector(".bottomnav").getBoundingClientRect();
  return{footerBottom:f.bottom,innerH:innerHeight,gapBelowFooter:innerHeight-f.bottom,navGapBelow:innerHeight-nav.bottom};
});
await p.screenshot({path:`screenshots/viewport-toolbar/${label}-bottom-900.png`});
out.errs=errs;
fs.writeFileSync(`screenshots/viewport-toolbar/qa-${label}.json`,JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
await b.close();
