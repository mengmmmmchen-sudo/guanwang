import { readFileSync } from "node:fs";
import path from "node:path";

const faviconPath = path.join(process.cwd(), "public/favicon-32.png");

export function getFaviconDataUrl(): string {
  const base64 = readFileSync(faviconPath).toString("base64");
  return `data:image/png;base64,${base64}`;
}
