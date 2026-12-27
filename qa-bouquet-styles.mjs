import {chromium} from "playwright-core";
import fs from "node:fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe});
fs.mkdirSync("screenshots/bouquet-styles",{recursive:true});
const results={};
// Desktop: add 5 products, cycle styles
const p=await b.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});
const errors=[];p.on("pageerror",e=>errors.push(e.message));
await p.goto("http://localhost:3116/bouquet",{waitUntil:"networkidle"});await p.waitForTimeout(2000);
const adds=p.locator(".bq-card .btn");
for(let i=0;i<5;i++){await adds.nth(i).click();await p.waitForTimeout(420);}
await p.waitForTimeout(800);
for(const style of ["red","pink-bag","pink-wrap","crate","white-wrap","basket"]){
  await p.locator(".bq-style").nth(["red","pink-bag","pink-wrap","crate","white-wrap","basket"].indexOf(style)).click();
  await p.waitForTimeout(900);
  await p.locator(".bouquet-stage").scrollIntoViewIfNeeded();await p.waitForTimeout(350);
  await p.screenshot({path:`screenshots/bouquet-styles/style-${style}-desktop.png`});
  results[style]=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,
    products:document.querySelectorAll(".bq-product").length,
    broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length,
    base:document.querySelector(".bq-base")?.getAttribute("src")}));
}
// Download PNG (basket style selected)
const [dl]=await Promise.all([p.waitForEvent("download",{timeout:15000}),p.locator(".bq-download").click()]);
await dl.saveAs("screenshots/bouquet-styles/downloaded-bouquet.png");
const buf=fs.readFileSync("screenshots/bouquet-styles/downloaded-bouquet.png");
results.download={suggested:dl.suggestedFilename(),bytes:buf.length,pngMagic:buf.slice(0,4).toString("hex")};
// Outlets nav text -> stores popup
await p.goto("http://localhost:3116/",{waitUntil:"networkidle"});await p.waitForTimeout(1600);
await p.locator(".links button",{hasText:"Outlets"}).click();await p.waitForTimeout(900);
results.outletsPopup=await p.evaluate(()=>!!document.querySelector(".storesbox"));
await p.screenshot({path:"screenshots/bouquet-styles/outlets-popup-desktop.png"});
await p.keyboard.press("Escape");await p.mouse.click(60,60);await p.waitForTimeout(600);
// Footer close-up: outlet pills + WhatsApp band
await p.evaluate(()=>document.querySelector("footer.site")?.scrollIntoView());await p.waitForTimeout(900);
await p.screenshot({path:"screenshots/bouquet-styles/footer-desktop.png"});
results.pills=await p.evaluate(()=>{
  const info=el=>{if(!el)return null;const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
    return {w:Math.round(r.width),h:Math.round(r.height),display:cs.display,padL:cs.paddingLeft,padR:cs.paddingRight,lineHeight:cs.lineHeight};};
  return {call:info(document.querySelector("footer.site .storeactions a")),
          wa:info(document.querySelector("footer.site .waband-btn")),
          overflow:document.documentElement.scrollWidth-innerWidth};
});
await p.locator("footer.site .stores-static").screenshot({path:"screenshots/bouquet-styles/footer-outlets-close.png"}).catch(e=>results.footerCloseErr=e.message);
await p.close();
// Mobile pink-bag + Bangla labels
const m=await b.newPage({viewport:{width:390,height:844}});
m.on("pageerror",e=>errors.push("mobile:"+e.message));
await m.goto("http://localhost:3116/bouquet",{waitUntil:"networkidle"});await m.waitForTimeout(2000);
const madds=m.locator(".bq-card .btn");
for(let i=0;i<5;i++){await madds.nth(i).click();await m.waitForTimeout(380);}
await m.locator(".bq-style").nth(1).click();await m.waitForTimeout(900);
await m.locator(".bouquet-stage").scrollIntoViewIfNeeded();await m.waitForTimeout(350);
await m.screenshot({path:"screenshots/bouquet-styles/style-pink-bag-mobile.png"});
results.mobile=await m.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,
  products:document.querySelectorAll(".bq-product").length,
  broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length,
  downloadVisible:!!document.querySelector(".bq-download")}));
await m.close();
results.errors=errors;
fs.writeFileSync("screenshots/bouquet-styles/qa.json",JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
await b.close();
