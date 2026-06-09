import { JUNCTIONS, STAR_CORE, YURI_LOGO_PATH } from "@/lib/yuri-logo-geometry";

export type PathPoint = { x: number; y: number; tx: number; ty: number };

export function splitSubpaths(d: string): string[] {
  return d
    .split(/(?= M )/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function createPath(d: string): SVGPathElement {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  return path;
}

/** 每条子路径最多 36 个采样点，避免生成百万级 DOM */
export function sampleSubpath(d: string, maxPoints = 36): PathPoint[] {
  const path = createPath(d);
  const len = path.getTotalLength();
  if (len <= 0) return [];

  const pts: PathPoint[] = [];
  const count = Math.max(2, maxPoints);
  const eps = Math.max(len * 0.008, 0.5);

  for (let i = 0; i < count; i++) {
    const l = (i / (count - 1)) * len;
    const p = path.getPointAtLength(l);
    const p2 = path.getPointAtLength(Math.min(l + eps, len));
    let tx = p2.x - p.x;
    let ty = p2.y - p.y;
    const tlen = Math.hypot(tx, ty) || 1;
    pts.push({ x: p.x, y: p.y, tx: tx / tlen, ty: ty / tlen });
  }

  return pts;
}

export function heatAt(x: number, y: number): number {
  let junctionHeat = 0;
  for (const j of JUNCTIONS) {
    const d = Math.hypot(x - j.p[0], y - j.p[1]);
    junctionHeat = Math.max(
      junctionHeat,
      j.intensity * Math.exp(-d / (j.glowR * 0.55)),
    );
  }
  const [cx, cy] = STAR_CORE;
  const coreProx = Math.exp(-Math.hypot(x - cx, y - cy) / 55);
  return Math.min(1, Math.max(0, junctionHeat * 0.82 + coreProx * 0.18));
}

export function heatToColor(t: number): string {
  if (t >= 0.55) {
    const u = (t - 0.55) / 0.45;
    return lerpColor("#d4a96a", "#fffbe6", u);
  }
  const u = t / 0.55;
  return lerpColor("#7a4a18", "#d4a96a", u);
}

function lerpColor(a: string, b: string, t: number): string {
  const pa = hex(a);
  const pb = hex(b);
  const r = Math.round(pa.r + (pb.r - pa.r) * t);
  const g = Math.round(pa.g + (pb.g - pa.g) * t);
  const bl = Math.round(pa.b + (pb.b - pa.b) * t);
  return `rgb(${r},${g},${bl})`;
}

function hex(h: string) {
  const n = parseInt(h.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export type SubpathEndpoints = {
  start: PathPoint;
  end: PathPoint;
  length: number;
};

export function getSubpathEndpoints(d: string): SubpathEndpoints | null {
  const path = createPath(d);
  const len = path.getTotalLength();
  if (len <= 0) return null;

  const p0 = path.getPointAtLength(0);
  const p1 = path.getPointAtLength(Math.min(0.6, len));
  let tx = p1.x - p0.x;
  let ty = p1.y - p0.y;
  const tlen = Math.hypot(tx, ty) || 1;

  const pe = path.getPointAtLength(len);
  const pe1 = path.getPointAtLength(Math.max(len - 0.6, 0));
  const txe = pe.x - pe1.x;
  const tye = pe.y - pe1.y;
  const tlene = Math.hypot(txe, tye) || 1;

  return {
    start: { x: p0.x, y: p0.y, tx: tx / tlen, ty: ty / tlen },
    end: { x: pe.x, y: pe.y, tx: txe / tlene, ty: tye / tlene },
    length: len,
  };
}

export const ALL_SUBPATHS = splitSubpaths(YURI_LOGO_PATH);

export const VW = 240;
export const VH = 240;

export function createViewMap(canvasW: number, canvasH: number) {
  const scale = Math.min(canvasW / VW, canvasH / VH);
  const dw = VW * scale;
  const dh = VH * scale;
  return {
    scale,
    ox: (canvasW - dw) / 2,
    oy: (canvasH - dh) / 2,
  };
}

export function toCanvas(
  map: { scale: number; ox: number; oy: number },
  x: number,
  y: number,
): [number, number] {
  return [map.ox + x * map.scale, map.oy + y * map.scale];
}
