// Full QA: every slide at its final beat (1280x720 + 1920x1080), overlays, presenter gating, reduced motion, console errors.
const { chromium } = require("playwright");
const fs = require("fs");
const BEATS = { 6: 3, 13: 2, 16: 3, 23: 3, 30: 4, 31: 3 };
(async () => {
  const out = ".audit/qa"; fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const errors = [];
  const base = "http://127.0.0.1:4173/FromPBItoFabric/";
  for (const [w, h, tag] of [[1280, 720, "720"], [1920, 1080, "1080"]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    for (let s = 1; s <= 31; s++) {
      const b = BEATS[s] || 1;
      await page.goto(`${base}#/${s}${b > 1 ? "/" + b : ""}`); await page.reload();
      await page.waitForTimeout(6200);
      await page.mouse.move(2, 2); await page.waitForTimeout(2700);
      await page.screenshot({ path: `${out}/${tag}_s${String(s).padStart(2, "0")}.png` });
    }
    await page.close();
  }
  // controls: keyboard navigation through beats, overview, presenter gating, reduced motion
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto(base + "#/5"); await page.reload(); await page.waitForTimeout(800);
  await page.keyboard.press("ArrowRight"); await page.waitForTimeout(300);
  const h1 = await page.evaluate(() => location.hash);
  await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight"); await page.waitForTimeout(300);
  const h2 = await page.evaluate(() => location.hash);
  await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(300);
  const h3 = await page.evaluate(() => location.hash);
  await page.keyboard.press("n"); await page.waitForTimeout(300);
  const notesPublic = await page.locator("[aria-label='Speaker notes']").count();
  await page.keyboard.press("o"); await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/overview.png` });
  await page.keyboard.press("Escape");
  await page.goto(base + "?presenter#/23"); await page.reload(); await page.waitForTimeout(800);
  await page.keyboard.press("n"); await page.waitForTimeout(900);
  const notesPresenter = await page.locator("[aria-label='Speaker notes']").count();
  await page.screenshot({ path: `${out}/notes.png` });
  const rm = await browser.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: "reduce" });
  rm.on("pageerror", (e) => errors.push(String(e)));
  await rm.goto(base + "#/1"); await rm.waitForTimeout(700);
  await rm.screenshot({ path: `${out}/reduced_s01.png` });
  await browser.close();
  console.log(JSON.stringify({ afterRight_from5: h1, after3Rights: h2, afterLeft: h3, notesWithoutPresenter: notesPublic, notesWithPresenter: notesPresenter }));
  console.log(errors.length ? "ERRORS:\n" + [...new Set(errors)].join("\n") : "no console errors");
})();
