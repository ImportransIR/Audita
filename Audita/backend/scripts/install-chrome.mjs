import { spawnSync } from "node:child_process";

const isRender = Boolean(process.env.RENDER);
const isProduction = process.env.NODE_ENV === "production";

if (!isRender && !isProduction) {
  console.log("[install-chrome] Skipping Chrome download outside production/Render.");
  process.exit(0);
}

console.log("[install-chrome] Installing Chrome for Puppeteer...");

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(command, ["puppeteer", "browsers", "install", "chrome"], {
  stdio: "inherit",
  shell: false,
  env: process.env,
});

if (result.status !== 0) {
  console.error("[install-chrome] Failed to install Chrome for Puppeteer.");
  process.exit(result.status || 1);
}

console.log("[install-chrome] Chrome installed successfully.");
