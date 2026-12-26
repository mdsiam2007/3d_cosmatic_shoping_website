import {chromium} from "playwright-core";
import fs from "fs";
const exe=process.env.HOME+"/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const base="http://localhost:3102";
fs.mkdirSync("screenshots/upgrade",{recursive:true});
const browser=await chromium.launch({executablePath:exe});
const R={checks:{},errors:[]};
async function newPage(w,h){const p=await browser.newPage({viewport:{width:w,height:h}});p.on("pageerror",e=>R.errors.push(e.message));p.on("console",m=>{if(m.type()==="error"&&!m.text().includes("ERR_TUNNEL")&&!m.text().includes("fonts.g"))R.errors.push(m.text())});return p}
async function audit(p,name){await p.waitForTimeout(650);const a=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length,bottomNavItems:document.querySelectorAll(".bottomnav > *").length}));R.checks[name]=a;return a}
for(const w of [320,350,390,768,1440]){
 const p=await newPage(w,w<700?844:1000);await p.goto(base+"/",{waitUntil:"networkidle"});await audit(p,"home-"+w);
 await p.screenshot({path:`screenshots/upgrade/hero-${w}.png`});await p.close();
}
// Mobile full flow
const m=await newPage(390,844);
await m.goto(base+"/",{waitUntil:"networkidle"});
R.checks.bottomNavLabels=await m.locator(".bottomnav").innerText();
await m.screenshot({path:"screenshots/upgrade/mobile-home-390.png"});
// add wishlist from card heart (first visible)
await m.evaluate(()=>scrollTo(0,1400));await m.waitForTimeout(700);
await m.locator(".card .heart").first().click();await m.waitForTimeout(600);
R.checks.wishBadge=await m.locator(".bottomnav").innerText();
// bottom nav wishlist
await m.locator(".bottomnav a",{hasText:"Wishlist"}).click();await m.waitForTimeout(900);
R.checks.wishlistUrl=m.url();R.checks.wishlistItems=await m.locator(".wishcell").count();
await audit(m,"wishlist-390");await m.screenshot({path:"screenshots/upgrade/mobile-wishlist-390.png",fullPage:true});
// move to cart
await m.getByRole("button",{name:/Move to bag/}).first().click();await m.waitForTimeout(600);
R.checks.afterMoveWishItems=await m.locator(".wishcell").count();
// bottom nav cart -> drawer -> checkout
await m.locator(".bottomnav button",{hasText:"Cart"}).click();await m.waitForTimeout(700);
await m.getByRole("link",{name:/Checkout securely/}).click();await m.waitForTimeout(1000);
R.checks.checkoutUrl=m.url();await audit(m,"checkout-390");
await m.screenshot({path:"screenshots/upgrade/mobile-checkout-390.png",fullPage:true});
// validation first
await m.getByRole("button",{name:/Place order/}).click();await m.waitForTimeout(500);
R.checks.validationErrors=await m.locator(".checkoutform em").count();
// fill form, outside delivery, bkash
await m.locator(".checkoutform input").nth(0).fill("Test Customer");
await m.locator(".checkoutform input").nth(1).fill("01712345678");
await m.getByRole("button",{name:"Outside · ৳130",exact:true}).click();
await m.locator(".checkoutform textarea").fill("House 1, Road 2, Test Area, Chattogram");
await m.getByRole("button",{name:/bKash/}).click();await m.waitForTimeout(400);
R.checks.checkoutTotal=await m.locator(".sumrow.total").innerText();
await m.screenshot({path:"screenshots/upgrade/mobile-checkout-filled.png",fullPage:true});
await m.getByRole("button",{name:/Place order/}).click();await m.waitForTimeout(1000);
R.checks.confirmation=await m.locator(".successbox").innerText().then(t=>t.slice(0,240)).catch(e=>"none");
await m.screenshot({path:"screenshots/upgrade/mobile-confirmation.png"});
// product detail mobile: shade, qty, badge scroll row, buy now
await m.goto(base+"/product/ct-lipstick",{waitUntil:"networkidle"});await m.waitForTimeout(800);
R.checks.badgeRow=await m.evaluate(()=>{const el=document.querySelector(".pdpchecks");const cs=getComputedStyle(el);return{flexWrap:cs.flexWrap,overflowX:cs.overflowX,scrollable:el.scrollWidth>el.clientWidth,height:el.getBoundingClientRect().height}});
R.checks.shadeOptions=await m.locator(".shadeopt").count();
await m.locator(".shadeopt").nth(2).click();
await m.locator(".pdpactions .qty button").nth(1).click();await m.waitForTimeout(400);
await audit(m,"product-390");await m.screenshot({path:"screenshots/upgrade/mobile-product-390.png",fullPage:true});
await m.locator(".stickybuy .buynow").click();await m.waitForTimeout(1000);
R.checks.buyNowUrl=m.url();R.checks.buyNowSummary=await m.locator(".ordersummary").innerText().then(t=>t.slice(0,220)).catch(e=>"none");
// bottom nav shop + home navigate
await m.locator(".bottomnav a",{hasText:"Shop"}).click();await m.waitForTimeout(1200);
R.checks.shopUrl=m.url();await audit(m,"shop-390");
await m.screenshot({path:"screenshots/upgrade/mobile-shop-390.png"});
await m.locator(".bottomnav a",{hasText:"Home"}).click();await m.waitForTimeout(900);
R.checks.homeUrl=m.url();await m.close();
// Desktop checkout + product
const d=await newPage(1440,1000);
await d.goto(base+"/product/ct-foundation",{waitUntil:"networkidle"});await d.waitForTimeout(800);
await audit(d,"product-1440");await d.screenshot({path:"screenshots/upgrade/desktop-product-1440.png"});
await d.locator(".pdpactions .buynow").click();await d.waitForTimeout(1000);
R.checks.desktopCheckoutUrl=d.url();await audit(d,"checkout-1440");
await d.screenshot({path:"screenshots/upgrade/desktop-checkout-1440.png"});
await d.close();
fs.writeFileSync("screenshots/upgrade/qa.json",JSON.stringify(R,null,2));
console.log(JSON.stringify(R,null,2));
await browser.close();
