// Structural checks run in CI after `vite build`.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };

const TOTAL = 31;

// scenes
const sceneFiles = readdirSync(join(root, "src/scenes")).filter((f) => /^S\d{2}\.tsx$/.test(f));
check(sceneFiles.length === TOTAL, `expected ${TOTAL} scene files, found ${sceneFiles.length}`);
const index = readFileSync(join(root, "src/scenes/index.ts"), "utf8");
for (let i = 1; i <= TOTAL; i++) {
  const n = String(i).padStart(2, "0");
  check(sceneFiles.includes(`S${n}.tsx`), `missing src/scenes/S${n}.tsx`);
  check(index.includes(`S${n}`), `S${n} not registered in src/scenes/index.ts`);
}
const sceneMeta = readFileSync(join(root, "src/content/scenes.ts"), "utf8");
const titles = sceneMeta.match(/title:\s*"/g) ?? [];
check(titles.length >= TOTAL, `scenes.ts lists ${titles.length} titles, expected ${TOTAL}`);

// notes
const notes = JSON.parse(readFileSync(join(root, "src/content/notes.json"), "utf8"));
check(Array.isArray(notes) && notes.length === TOTAL, `notes.json must hold ${TOTAL} entries`);
(notes ?? []).forEach((n, i) => check(typeof n === "string" && n.trim().length > 40, `notes for slide ${i + 1} look empty`));

// assets
const manifest = JSON.parse(readFileSync(join(root, "public/assets/manifest.json"), "utf8"));
const dist = join(root, "dist");
const hasDist = existsSync(dist);
for (const [key, { path }] of Object.entries(manifest)) {
  check(existsSync(join(root, "public", path)), `manifest asset ${key} missing in public/${path}`);
  if (hasDist) check(existsSync(join(dist, path)), `manifest asset ${key} missing in dist/${path}`);
}
for (const b of [1, 2, 3, 4, 5]) for (const w of [1280, 2560]) {
  const p = `assets/hero/b${b}_${w}.webp`;
  check(existsSync(join(root, "public", p)), `missing public/${p}`);
  if (existsSync(join(root, "public", p))) check(statSync(join(root, "public", p)).size < 700_000, `${p} exceeds 700 KB`);
}
check(existsSync(join(root, "public/assets/fabric/LICENSE")), "missing Fabric icon LICENSE");
check(existsSync(join(root, "public/fonts/OFL.txt")), "missing Selawik OFL.txt");

// build output
if (hasDist) {
  const html = readFileSync(join(dist, "index.html"), "utf8");
  check(html.includes("/FromPBItoFabric/assets/"), "dist/index.html does not reference the /FromPBItoFabric/ base path");
} else {
  check(false, "dist/ not found: run `npm run build` first");
}

if (errors.length) {
  console.error(`validate: ${errors.length} problem(s)\n - ` + errors.join("\n - "));
  process.exit(1);
}
console.log(`validate: OK · ${TOTAL} scenes · ${notes.length} notes · ${Object.keys(manifest).length} icons · base path set`);
