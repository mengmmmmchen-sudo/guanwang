#!/usr/bin/env node
/**
 * 生成 Hero 专用 Logo 路径：纵向拉高、线宽收窄、结构关系不变
 * 用法：npm run generate:hero-logo
 */
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const potrace = require("potrace");

const root = path.join(__dirname, "..");
const traceInput = path.join(root, "public/yuri-hero-trace-input.png");
const pyScript = path.join(__dirname, "prepare-hero-logo.py");

execSync(`python3 "${pyScript}"`, { stdio: "inherit" });

potrace.trace(
  traceInput,
  { turdSize: 4, optTolerance: 0.1, color: "#000000", background: "transparent" },
  (err, svg) => {
    if (err) throw err;
    const m = svg.match(/d="([^"]+)"/);
    if (!m) throw new Error("No path in traced SVG");

    const viewBox = "0 0 240 336";
    const heroPath = m[1];

    const outPath = path.join(root, "src/components/ui/yuri-hero-logo-path.ts");
    fs.writeFileSync(
      outPath,
      `/** Hero 专用：纵向拉高 ~35%、线宽约 40%、结构关系同 yuri-icon */\nexport const YURI_HERO_LOGO_PATH = ${JSON.stringify(heroPath)};\nexport const YURI_HERO_LOGO_VIEWBOX = ${JSON.stringify(viewBox)};\n`,
    );

    fs.writeFileSync(
      path.join(root, "public/yuri-hero-logo.svg"),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none">\n  <path d="${heroPath}" fill="currentColor" fill-rule="evenodd"/>\n</svg>`,
    );

    console.log("Generated hero logo →", outPath);
  },
);
