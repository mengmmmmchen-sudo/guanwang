#!/usr/bin/env node
/**
 * 导出整页 PNG + 与屏幕一致的 PDF（Puppeteer 全页截图 → PDF）
 * 用法：npm run export:page
 */
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");
const { execSync } = require("child_process");

const root = path.join(__dirname, "..");
const exportsDir = path.join(root, "..", "exports");
const url = process.env.EXPORT_URL || "http://127.0.0.1:3001/";
const png = path.join(exportsDir, "yuri-v3-full.png");
const pdf = path.join(exportsDir, "yuri-v3-full.pdf");
const chrome =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

async function main() {
  fs.mkdirSync(exportsDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ["--no-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
    await page.screenshot({ path: png, fullPage: true });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    console.log("Captured", height, "px →", png);
  } finally {
    await browser.close();
  }

  execSync(
    `python3 -c "from PIL import Image; im=Image.open('${png}').convert('RGB'); im.save('${pdf}', 'PDF', resolution=144.0)"`,
    { stdio: "inherit" },
  );

  console.log("PDF →", pdf);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
