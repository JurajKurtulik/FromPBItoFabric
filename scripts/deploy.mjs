// Build, validate and publish dist/ to the gh-pages branch (GitHub Pages "deploy from branch").
import { execSync } from "node:child_process";
import { writeFileSync, rmSync } from "node:fs";

const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", ...opts });
const remote = execSync("git remote get-url origin").toString().trim();
const sha = execSync("git rev-parse --short HEAD").toString().trim();

run("npm run build");
run("npm test");
writeFileSync("dist/.nojekyll", "");
rmSync("dist/.git", { recursive: true, force: true });
const git = (args) => run(`git ${args}`, { cwd: "dist" });
git("init -q -b gh-pages");
git("add -A");
git(`-c user.name="${execSync("git config user.name").toString().trim()}" -c user.email="${execSync("git config user.email").toString().trim()}" commit -q -m "Deploy ${sha}"`);
git(`push -f ${remote} gh-pages`);
rmSync("dist/.git", { recursive: true, force: true });
console.log(`deployed ${sha} to gh-pages`);
