// usage: node scripts/shoot.cjs <outDir> <scene[.beat],...> [waitMs] [width] [height]
const { chromium } = require("playwright");
const fs = require("fs");
(async () => {
  const [out, list, wait = "4200", w = "1920", h = "1080"] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: +w, height: +h } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const item of list.split(",")) {
    const [s, b] = item.split(".");
    await page.goto(`http://127.0.0.1:4173/FromPBItoFabric/#/${s}${b ? "/" + b : ""}`);
    await page.reload();
    await page.waitForTimeout(+wait);
    await page.mouse.move(5, 5);
    await page.waitForTimeout(50);
    await page.screenshot({ path: `${out}/s${String(s).padStart(2, "0")}${b ? "_" + b : ""}.png` });
  }
  await browser.close();
  console.log(errors.length ? "ERRORS:\n" + [...new Set(errors)].join("\n") : "no console errors");
})();
