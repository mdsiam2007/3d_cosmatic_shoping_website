import { chromium } from "playwright-core";
import fs from "node:fs";
const BASE="http://localhost:3100", OUT="screenshots-mobile-fix";
fs.mkdirSync(OUT,{recursive:true});
const { execSync } = await import("node:child_process");
const p = execSync("ls ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null || ls ~/.cache/ms-playwright/chromium-*/chrome-linux/chrome").toString().trim().split("\n")[0];
const browser = await chromium.launch({ executablePath:p.replace("~",process.env.HOME), args:["--no-sandbox"] });
async function shoot(name,w,h,fn){
  const page=await browser.newPage({viewport:{width:w,height:h}});
  const errors=[];
  page.on("pageerror",e=>errors.push(String(e)));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url())});
  await page.goto(BASE,{waitUntil:"networkidle",timeout:60000}).catch(()=>{});
  await page.waitForTimeout(900);
  await fn(page);
  await page.screenshot({path:`${OUT}/${name}.png`});
  const broken=await page.evaluate(()=>[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src));
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  console.log(name,"errors:",errors.filter(e=>!/fonts|ERR_/.test(e)).slice(0,4),"broken:",broken.slice(0,3),"x-overflow:",overflow);
  await page.close();
}
const gotoAct=async(pg,id,frac)=>{
  const y=await pg.evaluate(([id,frac])=>{
    const el=document.getElementById(id);
    const top=el.getBoundingClientRect().top+window.scrollY;
    const y=top+(el.offsetHeight-window.innerHeight)*frac;
    window.__glideTo(y,true); return y;
  },[id,frac]);
  await pg.waitForFunction((y)=>Math.abs(window.scrollY-y)<60,y,{timeout:40000}).catch(()=>{});
  await pg.waitForTimeout(900);
};
for(const act of ["act1","act2","act3","act4"]){
  await shoot(`mobile390-${act}-start`,390,844,async pg=>gotoAct(pg,act,0.02));
  await shoot(`mobile390-${act}-mid`,390,844,async pg=>gotoAct(pg,act,0.5));
  await shoot(`mobile390-${act}-landing`,390,844,async pg=>gotoAct(pg,act,1));
}
await shoot("mobile350-act1-landing",350,740,async pg=>gotoAct(pg,"act1",1));
await shoot("mobile430-act1-landing",430,932,async pg=>gotoAct(pg,"act1",1));
await shoot("mobile390-commerce",390,844,async pg=>{
  await pg.evaluate(()=>{const el=document.getElementById("bestsellers");const y=el.getBoundingClientRect().top+window.scrollY-80;if(window.__glideTo)window.__glideTo(y,true);else window.scrollTo(0,y);});
  await pg.waitForTimeout(1600);
});
await shoot("desktop-act1-landing",1534,847,async pg=>gotoAct(pg,"act1",1));
await shoot("desktop-act4-landing",1534,847,async pg=>gotoAct(pg,"act4",1));
await browser.close();
