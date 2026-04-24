import { spawnSync } from "node:child_process";
import path from "node:path";

const isRender = Boolean(process.env.RENDER);
const isProduction = process.env.NODE_ENV === "production";
const isCI = String(process.env.CI || "").toLowerCase() === "true";
const cacheDir = process.env.PUPPETEER_CACHE_DIR || path.resolve(process.cwd(), ".cache", "puppeteer");

if (!isRender && !isProduction && !isCI) {
  console.log("[install-chrome] Skipping Chrome download outside production/Render.");
  process.exit(0);
}

console.log("[install-chrome] Installing Chrome for Puppeteer...");

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(command, ["puppeteer", "browsers", "install", "chrome", "--path", cacheDir], {
  stdio: "inherit",
  shell: false,
  env: { ...process.env, PUPPETEER_CACHE_DIR: cacheDir },
});

if (result.status !== 0) {
  console.error("[install-chrome] Failed to install Chrome for Puppeteer.");
  process.exit(result.status || 1);
}

console.log("[install-chrome] Chrome installed successfully.");
