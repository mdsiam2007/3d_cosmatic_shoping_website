import { chromium } from "playwright-core";
import fs from "node:fs";
const BASE = "http://localhost:3100", OUT = "screenshots-v3";
fs.mkdirSync(OUT, { recursive: true });
const { execSync } = await import("node:child_process");
const p = execSync("ls ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null || ls ~/.cache/ms-playwright/chromium-*/chrome-linux/chrome").toString().trim().split("\n")[0];
const browser = await chromium.launch({ executablePath: p.replace("~", process.env.HOME), args: ["--no-sandbox"] });
const wait = (pg, ms) => pg.waitForTimeout(ms);

async function shoot(name, w, h, fn) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("response", (r) => { if (r.status() >= 400) errors.push(r.status() + " " + r.url()); });
  await page.goto(BASE, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
  await wait(page, 900);
  await fn(page);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
  console.log(name, "errors:", errors.slice(0, 5), "broken:", broken.slice(0, 5));
  await page.close();
}
// jump (bypass scroll cap via direct scrollTo + wait for damped playhead)
const gotoAct = async (pg, id, frac) => {
  await pg.evaluate(([id, frac]) => {
    const el = document.getElementById(id);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + (el.offsetHeight - window.innerHeight) * frac;
    if (window.__glideTo) window.__glideTo(y, true); else window.scrollTo(0, y);
  }, [id, frac]);
  await pg.waitForFunction((id) => {
    const el = document.getElementById(id);
    return el.classList.contains("landing");
  }, id, { timeout: 30000 }).catch(() => {});
  await wait(pg, 900);
};
const hotCenter = (pg, id) => pg.evaluate((id) => {
  const r = document.querySelector(`#${id} .act-hot`).getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}, id);

await shoot("desktop-act1-start", 1534, 847, async (pg) => { await wait(pg, 800); });
await shoot("desktop-act1-landing", 1534, 847, async (pg) => gotoAct(pg, "act1", 1));
await shoot("desktop-act1-hover-popup", 1534, 847, async (pg) => {
  await gotoAct(pg, "act1", 1);
  const c = await hotCenter(pg, "act1");
  await pg.mouse.move(c.x, c.y, { steps: 10 }); await wait(pg, 700);
  await pg.mouse.click(c.x, c.y); await wait(pg, 700);
  console.log("act1 pop", await pg.evaluate(() => {
    const el = document.querySelector(".act-pop"); if (!el) return null;
    const r = el.getBoundingClientRect();
    return { side: el.dataset.side, box: [r.left, r.top, r.right, r.bottom].map(Math.round), vw: innerWidth, vh: innerHeight };
  }));
});
await shoot("desktop-act2-landing", 1534, 847, async (pg) => gotoAct(pg, "act2", 1));
await shoot("desktop-act3-landing", 1534, 847, async (pg) => gotoAct(pg, "act3", 1));
await shoot("desktop-act4-landing-hover", 1534, 847, async (pg) => {
  await gotoAct(pg, "act4", 1);
  const c = await hotCenter(pg, "act4");
  await pg.mouse.move(c.x, c.y, { steps: 10 }); await wait(pg, 700);
  await pg.mouse.click(c.x, c.y); await wait(pg, 700);
  console.log("act4 pop", await pg.evaluate(() => {
    const el = document.querySelector(".act-pop"); if (!el) return null;
    const r = el.getBoundingClientRect();
    return { side: el.dataset.side, box: [r.left, r.top, r.right, r.bottom].map(Math.round), vw: innerWidth, vh: innerHeight };
  }));
});
await shoot("desktop-commerce", 1534, 847, async (pg) => {
  await pg.evaluate(() => window.__glideToElement(document.getElementById("bestsellers"), true));
  await wait(pg, 3200);
});
await shoot("mobile390-act1", 390, 780, async (pg) => { await wait(pg, 800); });
await shoot("mobile390-act1-landing-popup", 390, 780, async (pg) => {
  await gotoAct(pg, "act1", 1);
  const c = await hotCenter(pg, "act1");
  await pg.touchscreen.tap(c.x, c.y).catch(() => pg.mouse.click(c.x, c.y));
  await wait(pg, 800);
  console.log("mobile pop", await pg.evaluate(() => {
    const el = document.querySelector(".act-pop"); if (!el) return null;
    const r = el.getBoundingClientRect();
    return { side: el.dataset.side, box: [r.left, r.top, r.right, r.bottom].map(Math.round), vw: innerWidth, vh: innerHeight };
  }));
});
await browser.close();
console.log("QA done");
