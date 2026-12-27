import {chromium} from "playwright-core";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const b=await chromium.launch({executablePath:exe,args:["--use-fake-ui-for-media-stream"]});
const out={};
async function flow(w,h,name,lang){
 const ctx=await b.newContext({viewport:{width:w,height:h}});
 const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e)));
 if(lang)await p.addInitScript(l=>localStorage.setItem("ggg-lang",l),lang);
 await p.goto("http://localhost:3107/virtual-mirror",{waitUntil:"networkidle"});await p.waitForTimeout(2400);
 out[name+"Overflow"]=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 await p.screenshot({path:`screenshots/virtual-mirror/${name}-idle.png`});
 // camera denied/no-device state
 await p.locator(".vm-actions .btn").first().click();await p.waitForTimeout(1200);
 out[name+"CamState"]=await p.evaluate(()=>({video:!!document.querySelector("video"),err:document.querySelector(".vm-error")?.textContent||null}));
 // upload face photo
 await p.locator('input[type=file]').setInputFiles("public/assets/original/mim-mahmud.webp");
 await p.waitForTimeout(700);
 await p.screenshot({path:`screenshots/virtual-mirror/${name}-captured.png`});
 await p.locator(".vm-actions .btn").first().click();await p.waitForTimeout(900);
 await p.screenshot({path:`screenshots/virtual-mirror/${name}-scanning.png`});
 await p.waitForTimeout(2200);
 out[name+"Result"]=await p.evaluate(()=>({tone:document.querySelector(".vm-result h2")?.textContent,chip:document.querySelector(".vm-tonechip")?.textContent,sugg:document.querySelectorAll(".vm-sugg").length,overflow:document.documentElement.scrollWidth-innerWidth}));
 await p.screenshot({path:`screenshots/virtual-mirror/${name}-result.png`});
 await p.evaluate(()=>document.querySelector(".vm-grid")?.scrollIntoView());await p.waitForTimeout(900);
 await p.screenshot({path:`screenshots/virtual-mirror/${name}-suggestions.png`});
 out[name+"Errors"]=errs;await ctx.close();
}
await flow(390,844,"mobile");
await flow(1440,1000,"desktop");
await flow(390,844,"mobile-bn","bn");
console.log(JSON.stringify(out,null,1));await b.close();
