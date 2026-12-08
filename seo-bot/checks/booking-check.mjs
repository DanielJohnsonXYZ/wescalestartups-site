// Daily booking-path check for both sites (seo-bot). Read-only: it never books and never
// submits a lead. Analytics, lead capture (/api/forms) and Cal booking APIs are blocked.
// Usage: node seo-bot/checks/booking-check.mjs            (clean production URLs)
//        node seo-bot/checks/booking-check.mjs --bust     (adds ?bc=<ts> to bypass edge cache)
// Exit code 0 = all paths pass, 1 = at least one fails. Prints one JSON line per check.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright"); // preinstalled globally in the workspace

const bust = process.argv.includes("--bust") ? `?bc=${Date.now()}` : "";
const CAL_HOST = "cal.wescalestartups.com";
const BLOCK = /google-analytics|googletagmanager|clarity\.ms|cloudflareinsights|doubleclick|\/api\/forms|\/api\/book|\/api\/trpc\/.*book/;

const checks = [
  { name: "cal-direct", url: "https://cal.wescalestartups.com/daniel/20min", kind: "direct" },
  { name: "wss-book", url: `https://wescalestartups.com/book${bust}`, kind: "embed" },
  { name: "djx-contact", url: `https://danieljohnson.xyz/contact/${bust}`, kind: "intake" },
  { name: "djx-fractional-cmo", url: `https://danieljohnson.xyz/fractional-cmo/${bust}`, kind: "intake" }
];

async function calFrameState(page, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  let last = { found: false };
  while (Date.now() < deadline) {
    const fr = page.frames().find((f) => f.url().includes(CAL_HOST));
    if (fr) {
      try {
        last = await fr.evaluate(() => {
          const s = getComputedStyle(document.body);
          return {
            found: true,
            visibility: s.visibility,
            opacity: s.opacity,
            hasCalendar: /20-Minute Growth Call|Mon|Tue/i.test(document.body.innerText)
          };
        });
        if (last.visibility === "visible" && last.opacity !== "0" && last.hasCalendar) {
          const box = await (await fr.frameElement()).boundingBox();
          last.frameHeight = box ? Math.round(box.height) : 0;
          if (last.frameHeight > 300) return { ok: true, ...last };
        }
      } catch {
        /* frame still navigating */
      }
    }
    await page.waitForTimeout(1000);
  }
  return { ok: false, ...last };
}

const browser = await chromium.launch();
let failed = 0;
for (const c of checks) {
  for (const [vpName, viewport] of [["desktop", { width: 1280, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
    if (c.kind === "direct" && vpName === "mobile") continue;
    const page = await browser.newPage({ viewport });
    await page.route(BLOCK, (r) => r.abort());
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 120)));
    const result = { check: c.name, viewport: vpName, url: c.url };
    try {
      const resp = await page.goto(c.url, { waitUntil: "domcontentloaded", timeout: 30000 });
      result.status = resp ? resp.status() : null;
      result.cfCache = resp ? resp.headers()["cf-cache-status"] || null : null;
      if (c.kind === "direct") {
        await page.waitForTimeout(4000);
        result.ok = result.status === 200 && /20-Minute Growth Call/i.test(await page.innerText("body"));
      } else {
        if (c.kind === "intake") {
          const f = page.locator("[data-fc-intake-form]").first();
          await f.scrollIntoViewIfNeeded();
          await f.locator("input[name=name]").fill("Booking Check");
          await f.locator("input[name=email]").fill("booking-check@example.com");
          await f.locator("input[name=company]").fill("Automated check");
          await f.locator("select[name=stage]").selectOption({ index: 1 });
          await f.locator("select[name=problem_type]").selectOption({ index: 1 });
          await f.locator("button[type=submit]").click();
        } else {
          const el = page.locator("[data-cal-link]").first();
          await el.scrollIntoViewIfNeeded().catch(() => {});
        }
        Object.assign(result, await calFrameState(page));
      }
      result.scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      if (result.scrollWidth > viewport.width) result.ok = false;
    } catch (e) {
      result.ok = false;
      result.error = String(e.message || e).slice(0, 160);
    }
    if (errors.length) result.pageErrors = errors.slice(0, 3);
    if (!result.ok) failed += 1;
    console.log(JSON.stringify(result));
    await page.close();
  }
}
await browser.close();
console.log(JSON.stringify({ summary: failed ? "FAIL" : "PASS", failed }));
process.exit(failed ? 1 : 0);
