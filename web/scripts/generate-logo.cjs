#!/usr/bin/env node
/**
 * 从 ../yuri-icon.png（或 ../../yuri-icon.png）生成 SVG logo + favicon
 * 用法：npm run generate:logo
 */
const potrace = require("potrace");
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = path.join(__dirname, "..");
const src = fs.existsSync(path.join(root, "../yuri-icon.png"))
  ? path.join(root, "../yuri-icon.png")
  : path.join(root, "../../yuri-icon.png");
const traceInput = path.join(root, "public/yuri-trace-input.png");

execSync(
  `python3 -c "from PIL import Image, ImageOps; im=Image.open('${src}').convert('L'); ImageOps.invert(im).point(lambda p:0 if p<128 else 255,'1').convert('L').save('${traceInput}')"`,
  { stdio: "inherit" },
);

potrace.trace(
  traceInput,
  { turdSize: 2, optTolerance: 0.08, color: "#000000", background: "transparent" },
  (err, svg) => {
    if (err) throw err;
    const cleaned = svg
      .replace(/fill="#000000"/g, 'fill="currentColor"')
      .replace(/<rect[^>]*\/>/g, "")
      .replace(
        /<svg[^>]*>/,
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none">',
      );
    fs.writeFileSync(path.join(root, "public/yuri-logo.svg"), cleaned);
    fs.writeFileSync(
      path.join(root, "../../yuri-logo.svg"),
      cleaned.replace('fill="currentColor"', 'fill="#ffffff"'),
    );

    const appDir = path.join(root, "src/app");
    execSync(`python3 "${path.join(__dirname, "generate-favicon.py")}"`, {
      stdio: "inherit",
    });
    const m = cleaned.match(/d="([^"]+)"/);
    if (m) {
      const tsPath = path.join(root, "src/components/ui/yuri-logo-path.ts");
      fs.writeFileSync(
        tsPath,
        `export const YURI_LOGO_PATH = ${JSON.stringify(m[1])};\n`,
      );
    }
    console.log("Generated logo + favicon from", src);
  },
);
