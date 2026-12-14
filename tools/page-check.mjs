import { chromium } from "playwright";
const url = process.argv[2], browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const errors = [], bad = [];
page.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));
page.on("response", (r) => r.status() >= 400 && !r.url().endsWith("/health") && bad.push(r.status() + " " + r.url().slice(0, 120)));
await page.route("**/*.supabase.co/**", (r) => r.abort());
const res = await page.goto(url, { timeout: 120000 }); await page.waitForTimeout(45000);
const info = await page.evaluate(() => ({ title: document.title, config: !!window.KM_CONFIG?.supabaseUrl, canvas: document.querySelectorAll("canvas").length }));
let offline = "failed";
try { await page.evaluate(() => Promise.race([navigator.serviceWorker.ready, new Promise((_, n) => setTimeout(() => n(new Error("not cached in time")), 180000))]));
  await page.context().setOffline(true); await page.reload({ timeout: 120000 }); await page.waitForTimeout(15000);
  offline = await page.evaluate(() => (document.querySelectorAll("canvas").length && !document.getElementById("kmload")) ? "ok" : "broken");
} catch (e) { offline = e.message.slice(0, 150); }
console.log(`::notice title=offline::server blocked, then offline reload: ${offline}`);
console.log(`::notice title=page::HTTP ${res.status()} ${JSON.stringify(info)}%0Aerrors: ${JSON.stringify(errors)}%0Afailed requests: ${JSON.stringify(bad)}`);
await browser.close(); process.exit(errors.length || bad.length || !info.config || offline !== "ok" ? 1 : 0);
